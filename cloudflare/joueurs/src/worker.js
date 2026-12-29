// Joueurs de la semaine — le passage entre le hub et la routine Claude
// (Cloudflare Worker + réserve KV). Cahier des charges : docs/joueurs-spec.md.
//
// CE QUE LE WORKER FAIT, ET RIEN DE PLUS :
//   — il vérifie que c'est bien Noé, par la session Supabase du hub ;
//   — il lance la routine, dont lui seul connaît le jeton ;
//   — il contrôle ce que Claude dépose (src/controles.js) et le garde 7 jours.
// Il n'écrit RIEN dans Supabase : c'est le site qui enregistre, avec la session
// de Noé. Claude, lui, ne reçoit qu'un secret qui permet de déposer.
//
// AUCUN JOURNAL ne porte un nom, un compte ou un jeton.
//
// LA RÉSERVE KV N'EST PAS UN VERROU : une écriture peut mettre une minute à se
// voir partout. Deux demandes à la même seconde peuvent donc passer ici ; ce qui
// l'interdit vraiment est l'index unique de `recherches_joueurs`.

import {
  DELAI_RECHERCHE_MS, cleDuMatch, controlerDemande, controlerResultat, estUnIdentifiant, texteDeLaRoutine,
} from './controles.js';

const GARDE_S = 7 * 24 * 3600;
const DUREE_JETON_MS = 60 * 1000;      // une session vérifiée est crue une minute
const TAILLE_MAX = 1024 * 1024;
const ROUTINE = /^https:\/\/api\.anthropic\.com\/v1\/claude_code\/routines\/trig_[A-Za-z0-9]+\/fire$/;

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const cors = entetesCors(req, env);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });

    try {
      // Fermé tant qu'il n'est pas réglé : un secret absent ne doit jamais
      // devenir une porte ouverte.
      if (!env.JOUEURS || !env.UTILISATEUR_ID || !env.ROUTINE_JETON || !ROUTINE.test(env.ROUTINE_URL || '')
        || (env.DEPOT_JETON || '').length < 32) {
        return json({ erreur: 'Le Worker n’est pas entièrement réglé (voir son README).' }, 503, cors);
      }

      const [, dossier, id, reste] = url.pathname.split('/');

      // Le dépôt de Claude : son propre secret, jamais la session de Noé.
      if (dossier === 'resultats' && req.method === 'POST' && reste === undefined) {
        if (!(await jetonDeDepot(req, env))) return json({ erreur: 'Dépôt non autorisé.' }, 401);
        return await deposer(req, env, id);
      }

      const utilisateur = await verifierSession(req, env);
      if (!utilisateur) return json({ erreur: 'Session absente ou expirée.' }, 401, cors);

      if (dossier === 'recherches' && reste === undefined) {
        if (req.method === 'POST' && id === undefined) return await lancer(req, env, cors);
        if (req.method === 'GET' && id) return await relire(env, id, cors);
      }
      return json({ erreur: 'Adresse inconnue.' }, 404, cors);
    } catch {
      // Le détail d'une erreur peut contenir ce qu'on traitait : on ne le rend pas.
      return json({ erreur: 'Erreur du Worker.' }, 500, cors);
    }
  },
};

// --- La réserve ------------------------------------------------------------------
// UNE CLÉ PAR FAIT, jamais réécrite : la session arrive pendant que le résultat
// peut déjà tomber, et une fiche unique ferait effacer l'un par l'autre. KV
// n'accepte d'ailleurs qu'une écriture par seconde sur une même clé.
//   demande:<id> · session:<id> · echec:<id> · refus:<id> · resultat:<id> · match:…

const garder = (env, cle, valeur) => env.JOUEURS.put(cle, JSON.stringify(valeur), { expirationTtl: GARDE_S });
const reprendre = (env, cle) => env.JOUEURS.get(cle, 'json');

async function etatDeLaRecherche(env, id) {
  const demande = await reprendre(env, `demande:${id}`);
  if (!demande) return null;
  const [resultat, echec] = await Promise.all([reprendre(env, `resultat:${id}`), reprendre(env, `echec:${id}`)]);
  if (resultat) return { etat: 'terminee', demande, resultat };
  if (echec) return { etat: 'echouee', demande, message: echec.message };
  if (Date.now() - demande.lancee_le > DELAI_RECHERCHE_MS) {
    return { etat: 'echouee', demande, message: 'Aucun résultat au bout de 30 minutes.' };
  }
  return { etat: 'en_cours', demande };
}

// --- Lancer ------------------------------------------------------------------------

async function lancer(req, env, cors) {
  const { erreurs, demande } = controlerDemande(await lireJson(req));
  if (erreurs.length) return json({ erreur: 'Demande refusée.', details: erreurs }, 422, cors);
  const id = demande.recherche_id;

  if (await reprendre(env, `demande:${id}`)) return json({ erreur: 'Cette recherche a déjà été lancée.' }, 409, cors);
  const autre = await reprendre(env, cleDuMatch(demande));
  if (autre && (await etatDeLaRecherche(env, autre.recherche_id))?.etat === 'en_cours') {
    return json({ erreur: 'Une recherche est déjà en cours pour ce match.', recherche_id: autre.recherche_id }, 409, cors);
  }

  // On écrit AVANT d'appeler : un second clic doit trouver la place prise.
  await garder(env, `demande:${id}`, { ...demande, comptes_connus: undefined, lancee_le: Date.now() });
  await garder(env, cleDuMatch(demande), { recherche_id: id });

  // JAMAIS DE SECOND ESSAI : chaque appel réussi ouvre une session, et une
  // réponse perdue ne dit pas si elle s'est ouverte.
  let reponse = null;
  try {
    reponse = await fetch(env.ROUTINE_URL, {
      method: 'POST',
      headers: {
        authorization: 'Bearer ' + env.ROUTINE_JETON,
        'anthropic-version': '2026-10-21',
        'content-type': 'application/json',
      },
      body: JSON.stringify({ text: texteDeLaRoutine(demande) }),
    });
  } catch { /* traité juste en dessous */ }

  if (!reponse?.ok) {
    const message = messageDeLaRoutine(reponse?.status);
    await garder(env, `echec:${id}`, { message });
    return json({ erreur: message }, 502, cors);
  }

  const corps = await reponse.json().catch(() => ({}));
  const adresse = String(corps?.claude_code_session_url || '');
  const session = /^https:\/\/claude\.ai\/code\/[\w-]+$/.test(adresse) ? adresse : null;
  if (session) await garder(env, `session:${id}`, { session_url: session });
  return json({ recherche_id: id, etat: 'en_cours', session_url: session }, 202, cors);
}

function messageDeLaRoutine(statut) {
  if (statut === 400) return 'La routine a refusé l’appel : elle est sans doute en pause.';
  if (statut === 401) return 'Le jeton de la routine n’est plus valable.';
  if (statut === 403 || statut === 404) return 'La routine est introuvable ou inaccessible.';
  if (statut === 429) return 'Trop de recherches lancées : réessaie plus tard.';
  return 'La routine n’a pas répondu. Vérifie sur claude.ai qu’aucune session ne tourne avant de relancer.';
}

// --- Déposer -------------------------------------------------------------------------

async function deposer(req, env, id) {
  const suivi = estUnIdentifiant(id) ? await etatDeLaRecherche(env, id) : null;
  if (!suivi) return json({ erreur: 'Recherche inconnue.' }, 404);
  if (suivi.etat === 'terminee') return json({ erreur: 'Le résultat de cette recherche est déjà déposé.' }, 409);
  if (suivi.etat !== 'en_cours') return json({ erreur: 'Cette recherche n’est plus en cours.' }, 409);

  const { erreurs, resultat } = controlerResultat(await lireJson(req), suivi.demande);
  if (erreurs.length) {
    const details = erreurs.slice(0, 30);
    // Garder la raison sert à la comprendre ; ne pas y arriver n'y change rien.
    await garder(env, `refus:${id}`, { details, le: Date.now() }).catch(() => {});
    return json({ erreur: 'Résultat refusé.', details }, 422);
  }
  await garder(env, `resultat:${id}`, { ...resultat, depose_le: Date.now() });
  return json({ ok: true }, 201);
}

// Les deux empreintes ont la même longueur : la comparaison ne dit rien du secret.
async function jetonDeDepot(req, env) {
  const recu = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  const [a, b] = await Promise.all([recu, env.DEPOT_JETON].map(async (v) =>
    new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v)))));
  let ecart = 0;
  for (let i = 0; i < a.length; i++) ecart |= a[i] ^ b[i];
  return ecart === 0;
}

// --- Relire --------------------------------------------------------------------------

async function relire(env, id, cors) {
  const suivi = estUnIdentifiant(id) ? await etatDeLaRecherche(env, id) : null;
  if (!suivi) return json({ erreur: 'Recherche inconnue.' }, 404, cors);
  const [session, refus] = await Promise.all([reprendre(env, `session:${id}`), reprendre(env, `refus:${id}`)]);
  return json({
    recherche_id: id,
    etat: suivi.etat,
    lancee_le: new Date(suivi.demande.lancee_le).toISOString(),
    session_url: session?.session_url ?? null,
    message: suivi.message ?? null,
    refus: suivi.etat === 'terminee' ? null : refus?.details ?? null,
    resultat: suivi.resultat ?? null,
  }, 200, cors);
}

// --- La session (reprise de cloudflare/photos) ------------------------------------------
// On demande à Supabase QUI porte ce jeton, plutôt que de vérifier sa signature
// soi-même : une requête de plus, mais aucune clé à recopier ni à faire tourner.

const sessionsCrues = new Map();

async function verifierSession(req, env) {
  const jeton = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (!jeton) return null;

  const deja = sessionsCrues.get(jeton);
  if (deja && deja.jusqua > Date.now()) return deja.utilisateur;

  const r = await fetch(env.SUPABASE_URL + '/auth/v1/user', {
    headers: { apikey: env.SUPABASE_ANON_KEY, authorization: 'Bearer ' + jeton },
  });
  if (!r.ok) return null;
  const utilisateur = await r.json();
  // Ici la seconde serrure est OBLIGATOIRE : une recherche coûte de l'abonnement.
  if (utilisateur.id !== env.UTILISATEUR_ID) return null;

  if (sessionsCrues.size > 50) sessionsCrues.clear();
  sessionsCrues.set(jeton, { utilisateur, jusqua: Date.now() + DUREE_JETON_MS });
  return utilisateur;
}

// --- Les petits outils --------------------------------------------------------------------

function entetesCors(req, env) {
  const origine = req.headers.get('origin') || '';
  const permises = String(env.ORIGINES || '').split(',').map((s) => s.trim()).filter(Boolean);
  const h = {
    'access-control-allow-methods': 'GET, POST, OPTIONS',
    'access-control-allow-headers': 'authorization, content-type',
    'access-control-max-age': '86400',
    vary: 'origin',
  };
  if (permises.includes(origine)) h['access-control-allow-origin'] = origine;
  return h;
}

// Un corps illisible ou trop lourd devient `null`, que les contrôles refusent.
async function lireJson(req) {
  if (Number(req.headers.get('content-length')) > TAILLE_MAX) return null;
  const texte = await req.text();
  if (texte.length > TAILLE_MAX) return null;
  try { return JSON.parse(texte); } catch { return null; }
}

function json(corps, statut = 200, entetes = {}) {
  return new Response(JSON.stringify(corps), {
    status: statut,
    headers: { ...entetes, 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
}
