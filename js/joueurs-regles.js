// Les règles des joueurs de la semaine (docs/joueurs-spec.md) — sans réseau, sans
// session, sans DOM : `node tools/essai-joueurs.mjs` les éprouve hors écran.

import { ajouterJours, depuisDateISO, versDateISO } from './format.js';

// Un joueur se reconnaît à son nom sans accents ni majuscules.
export function cleDuNom(nom = '') {
  return nom
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

// L'âge LE JOUR DU MATCH, et non aujourd'hui : c'est ce jour-là qu'on le
// photographie. Deux textes ISO se comparent sans fuseau.
export function ageLe(naissance, jour) {
  if (!naissance || !jour) return null;
  const [an, ...reste] = naissance.split('-');
  const [anJour, ...resteJour] = jour.split('-');
  return Number(anJour) - Number(an) - (resteJour.join('-') < reste.join('-') ? 1 : 0);
}

// Moins de 18 ans, ou date inconnue : ni Instagram, ni case à cocher. L'âge se
// recalcule ici, jamais depuis ce qu'une recherche a déclaré.
export function statutAge(naissance, jour) {
  const age = ageLe(naissance, jour);
  if (age === null) return 'inconnu';
  return age < 18 ? 'mineur' : 'majeur';
}

// Ce que Noé colle — une adresse complète, avec ses paramètres de partage, ou un
// simple @nom — devient l'adresse propre du profil. `null` : ce n'en est pas une.
const PAS_UN_PROFIL = ['p', 'reel', 'reels', 'stories', 'explore', 'accounts', 'tv', 'direct'];
export function adresseInstagram(saisie = '') {
  const texte = saisie.trim();
  const trouve =
    texte.match(/^(?:https?:\/\/)?(?:www\.|m\.)?instagram\.com\/([A-Za-z0-9._]{1,30})(?:[/?#].*)?$/i) ??
    texte.match(/^@?([A-Za-z0-9._]{1,30})$/);
  if (!trouve || PAS_UN_PROFIL.includes(trouve[1].toLowerCase())) return null;
  // « instagram.com » tout court passerait pour un nom de compte.
  if (/^(www\.)?instagram\.com$/i.test(trouve[1])) return null;
  return `https://www.instagram.com/${trouve[1]}/`;
}

export function compteInstagram(adresse) {
  const propre = adresse ? adresseInstagram(adresse) : null;
  return propre ? propre.split('/')[3] : null;
}

// Les matchs d'un club, du plus récent au plus ancien, cinq au plus. Ils se
// lisent dans les minutes de ses joueurs : aucune table de plus.
export function derniersMatchs(joueurs, nombre = 5) {
  const parDate = new Map();
  for (const joueur of joueurs) {
    for (const temps of joueur.temps ?? []) {
      const deja = parDate.get(temps.date);
      parDate.set(temps.date, {
        date: temps.date,
        adversaire: temps.adversaire,
        competition: temps.competition,
        controle: (deja?.controle ?? true) && temps.controle !== false,
      });
    }
  }
  return [...parDate.values()]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, nombre);
}

// UNE MINUTE INCONNUE VAUT `null`, JAMAIS 0 : elle ne compte pas dans le total,
// et `incomplet` permet de dire que ce total est un plancher.
export function minutesDuJoueur(joueur, matchs) {
  const parDate = new Map((joueur.temps ?? []).map((temps) => [temps.date, temps.minutes]));
  const detail = matchs.map(({ date }) => parDate.get(date) ?? null);
  return {
    detail,
    dernier: detail.length ? detail[0] : null,
    total: detail.reduce((somme, minutes) => somme + (minutes ?? 0), 0),
    incomplet: detail.some((minutes) => minutes === null),
  };
}

export function trierLesJoueurs(lignes, tri = 'total') {
  const parNom = (a, b) => a.joueur.nom.localeCompare(b.joueur.nom, 'fr');
  if (tri === 'nom') return [...lignes].sort(parNom);
  const cle = tri === 'dernier' ? 'dernier' : 'total';
  return [...lignes].sort(
    (a, b) =>
      (b.minutes[cle] ?? -1) - (a.minutes[cle] ?? -1) ||
      b.minutes.total - a.minutes.total ||
      parNom(a, b),
  );
}

// La semaine qu'on prépare : d'aujourd'hui au dimanche qui vient. `decalage`
// ouvre la suivante, quand celle-ci n'a plus d'affiche (une trêve).
export function semaineDesAffiches(reference = new Date(), decalage = 0) {
  const jours = (7 - reference.getDay()) % 7;
  const dimanche = ajouterJours(reference, jours + 7 * decalage);
  const debut = decalage ? ajouterJours(dimanche, -6) : reference;
  return { debut: versDateISO(debut), fin: versDateISO(dimanche) };
}

export const jourDuMatch = (iso) =>
  depuisDateISO(iso).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });

// --- Enregistrer une recherche (étape 3) ---------------------------------------
// `planDEnregistrement` dit ce qu'il faut écrire, `js/api.js` l'écrit. Rejouer le
// même résultat ne crée ni doublon ni perte : c'est ce qui permet de reprendre un
// enregistrement coupé au milieu par une page qu'on ferme.

// Ce que Noé a posé, et tout compte confirmé : une recherche n'y touche JAMAIS.
export const instagramIntouchable = (joueur) =>
  joueur.instagram_source === 'main' || (joueur.instagram_etat === 'confirme' && Boolean(joueur.instagram));

// Un joueur se reconnaît à son nom et à sa date de naissance, ou à son club si
// elle manque. Rend `null` si c'est un nouveau.
function retrouver(recu, pisteId, candidats, seulASonNom) {
  const naissance = recu.date_naissance;
  const duClub = candidats.filter((j) => j.piste_id === pisteId);
  const seul = seulASonNom && duClub.length === 1 ? duClub[0] : null;
  if (!naissance) return duClub.find((j) => !j.date_naissance) ?? seul;
  return candidats.find((j) => j.date_naissance === naissance)
    ?? duClub.find((j) => !j.date_naissance)
    // Même nom, même club, une date qui diffère, et personne d'autre à ce nom :
    // une source s'est trompée, ce n'est pas un second joueur.
    ?? seul;
}

// Deux dates qui se contredisent : on garde la plus récente, donc le plus jeune.
// Se tromper dans ce sens cache un lien ; dans l'autre, il montrerait un mineur.
const naissanceSure = (a, b) => (a && b ? (a > b ? a : b) : a ?? b ?? null);

function instagramAEcrire(recu, naissance, dateMatch, existant) {
  if (existant && instagramIntouchable(existant)) return null;
  const majeur = statutAge(naissance, dateMatch) === 'majeur';
  const adresse = majeur && recu.instagram ? adresseInstagram(recu.instagram) : null;
  if (adresse) {
    if (existant?.instagram === adresse && existant.instagram_etat === recu.instagram_etat) return null;
    return { instagram: adresse, instagram_etat: recu.instagram_etat, instagram_source: 'recherche' };
  }
  if (!majeur) {
    return existant?.instagram ? { instagram: null, instagram_etat: null, instagram_source: null } : null;
  }
  // Rien trouvé cette fois : un compte déjà connu, même à vérifier, reste.
  if (existant?.instagram || existant?.instagram_etat === 'introuvable' || !recu.instagram_etat) return null;
  return { instagram: null, instagram_etat: 'introuvable', instagram_source: 'recherche' };
}

/**
 * @param resultat  ce que le Worker a contrôlé
 * @param existants les joueurs en base portant un de ces noms, tous clubs, avec `temps`
 * @param pisteDe   (nom du club) => son identifiant dans le vivier
 */
export function planDEnregistrement(resultat, existants, pisteDe, { nouvelId, maintenant }) {
  const plan = { nouveaux: [], fiches: [], instagrams: [], temps: [] };
  const restants = new Set(existants);

  for (const club of resultat.clubs) {
    const pisteId = pisteDe(club.nom);
    if (!pisteId) throw new Error(`${club.nom} n'est pas dans le vivier.`);
    const cles = club.joueurs.map((j) => cleDuNom(j.nom));

    club.joueurs.forEach((recu, rang) => {
      const nom_cle = cles[rang];
      const candidats = [...restants].filter((j) => j.nom_cle === nom_cle);
      const existant = retrouver(recu, pisteId, candidats, cles.filter((c) => c === nom_cle).length === 1);
      if (existant) restants.delete(existant);

      const id = existant?.id ?? nouvelId();
      const date_naissance = naissanceSure(recu.date_naissance, existant?.date_naissance);
      const fiche = {
        id, piste_id: pisteId, nom: recu.nom, nom_cle, date_naissance,
        poste: recu.poste ?? existant?.poste ?? null, remarque: recu.remarque ?? null, maj_le: maintenant,
      };
      const instagram = instagramAEcrire(recu, date_naissance, resultat.date_match, existant);
      if (existant) {
        plan.fiches.push(fiche);
        if (instagram) plan.instagrams.push({ id, champs: instagram });
      } else {
        plan.nouveaux.push({ ...fiche, instagram: null, instagram_etat: null, instagram_source: null, ...instagram });
      }

      const deja = new Map((existant?.temps ?? []).map((t) => [t.date, t.minutes]));
      for (const match of club.matchs) {
        const minutes = recu.minutes[match.date] ?? null;
        // Une minute devenue inconnue n'efface pas celle qu'on connaissait.
        if (minutes === null && typeof deja.get(match.date) === 'number') continue;
        plan.temps.push({
          joueur_id: id, date: match.date, adversaire: match.adversaire, competition: match.competition,
          minutes, controle: match.controle, source: match.sources[0] ?? null,
        });
      }
    });
  }
  return plan;
}

// Les comptes qu'on donne à Claude pour qu'il ne les recherche pas.
export function comptesConnus(joueurs, clubs, dateMatch) {
  const nomDuClub = new Map(clubs.map((club) => [club.pisteId, club.nom]));
  return joueurs
    .filter((j) => nomDuClub.has(j.piste_id) && ['confirme', 'a_verifier'].includes(j.instagram_etat)
      && adresseInstagram(j.instagram ?? '') && statutAge(j.date_naissance, dateMatch) === 'majeur')
    .map((j) => ({
      nom: j.nom, club: nomDuClub.get(j.piste_id), compte: adresseInstagram(j.instagram), etat: j.instagram_etat,
    }));
}

// Ce que l'écran garde d'une recherche finie, une phrase par ligne.
export const messageDuResultat = (resultat) =>
  [...(resultat.alertes ?? []).filter((a) => !/problème\(s\) signalé/.test(a)), ...(resultat.problemes ?? [])].join('\n') || null;

// Une recherche que le Worker ne connaît pas n'est jamais partie. Deux minutes de
// marge : sa réserve peut mettre une minute à se voir partout.
export const jamaisPartie = (recherche, maintenant = Date.now()) =>
  maintenant - new Date(recherche.lancee_le).getTime() > 2 * 60 * 1000;

export function depuisCombien(iso, maintenant = Date.now()) {
  const minutes = Math.max(0, Math.floor((maintenant - new Date(iso).getTime()) / 60000));
  return minutes < 1 ? 'lancée à l’instant' : `lancée il y a ${minutes} min`;
}

// La liste d'une équipe : ceux qui ont joué sur ces matchs, et ceux dont les
// minutes sont inconnues. Un joueur d'une recherche ancienne, sans ligne sur
// aucun de ces matchs, n'y est plus.
export function dansLaListe(joueur, minutes, matchs) {
  if (minutes.total > 0) return true;
  const dates = new Set(matchs.map((m) => m.date));
  return minutes.detail.every((m) => m === null) && (joueur.temps ?? []).some((t) => dates.has(t.date));
}

// --- Écrire au joueur (étape 4) --------------------------------------------------

// Le modèle vit dans `modeles_messages`, où Noé le corrige : c'est le premier qui
// contient {adversaire}, quel que soit son titre. Celui-ci sert s'il n'y en a pas.
export const MESSAGE_JOUEUR =
  "Salut boss, ça va ?\n\nÇa t'intéresse d'avoir un photographe pour ton match contre {adversaire} {jour} ?";

export const modelePourJoueur = (modeles = []) =>
  modeles.find((modele) => modele.corps?.includes('{adversaire}'))?.corps ?? MESSAGE_JOUEUR;

// Comme on le dit à un joueur : « contre Nice », pas « contre OGC Nice ».
const CLUBS_DITS = {
  'Olympique de Marseille': "l'OM", 'Olympique Lyonnais': "l'OL", 'Paris Saint-Germain': 'le PSG',
  'Paris FC': 'le Paris FC', 'Stade Brestois': 'Brest', 'Stade Rennais': 'Rennes', 'Stade de Reims': 'Reims',
  'Stade Lavallois': 'Laval', 'Red Star FC': 'le Red Star', 'Clermont Foot 63': 'Clermont',
  'Grenoble Foot 38': 'Grenoble', 'FC Sochaux-Montbéliard': 'Sochaux', 'AS Nancy-Lorraine': 'Nancy',
  'AC Milan': "l'AC Milan", 'Inter Milan': "l'Inter", 'AS Roma': 'la Roma', 'Real Madrid': 'le Real Madrid',
  'Atlético de Madrid': "l'Atlético de Madrid", 'Lazio Rome': 'la Lazio', 'Juventus': 'la Juventus',
  'Fiorentina': 'la Fiorentina', 'La Gantoise': 'La Gantoise',
};
export function clubDit(nom) {
  if (CLUBS_DITS[nom]) return CLUBS_DITS[nom];
  const court = nom
    .replace(/^(?:AJ|AS|FC|RC|OGC|LOSC|ESTAC|EA|USL?|SC|SM|SSC|RSC|KRC|BSC)\s+/, '')
    .replace(/\s+(?:AC|FC|SCO|HSC|FCO|CF|AF|VF|SC|\d+)$/, '');
  return court || nom;
}

// « samedi » dans la semaine, la date en plus au-delà : dit huit jours avant,
// « samedi » désignerait le mauvais.
export function jourDit(dateMatch, aujourdhui = versDateISO()) {
  if (dateMatch === aujourdhui) return "aujourd'hui";
  if (dateMatch === versDateISO(ajouterJours(depuisDateISO(aujourdhui), 1))) return 'demain';
  const proche = dateMatch > aujourdhui && dateMatch < versDateISO(ajouterJours(depuisDateISO(aujourdhui), 7));
  return depuisDateISO(dateMatch).toLocaleDateString('fr-FR',
    proche ? { weekday: 'long' } : { weekday: 'long', day: 'numeric', month: 'long' });
}

export function messagePour(modele, { adversaire, dateMatch, aujourdhui }) {
  // Par fonction : un « $ » dans un nom ne doit rien déclencher.
  return modele
    .replaceAll('{adversaire}', () => clubDit(adversaire))
    .replaceAll('{jour}', () => jourDit(dateMatch, aujourdhui));
}

// La fiche du réseau d'un joueur : par son lien, puis par son compte, puis par
// son nom. Un même nom avec un AUTRE compte est un homonyme, pas sa fiche.
export function contactDuJoueur(joueur, contacts) {
  const compte = compteInstagram(joueur.instagram)?.toLowerCase() ?? null;
  const comptesDe = (contact) => (contact.instagram ?? '').split(/\s+\/\s+/)
    .map((v) => compteInstagram(v)?.toLowerCase()).filter(Boolean);
  const joueurs = contacts.filter((c) => c.type === 'joueur');
  return (joueur.contact_id && contacts.find((c) => c.id === joueur.contact_id))
    || (compte && joueurs.find((c) => comptesDe(c).includes(compte)))
    || joueurs.find((c) => cleDuNom(c.nom) === joueur.nom_cle
      && (!compte || !comptesDe(c).length || comptesDe(c).includes(compte)))
    || null;
}

// La forme des fiches déjà dans le réseau : « @compte », et le club en structure.
export function ficheDuJoueur(joueur, club) {
  const compte = compteInstagram(joueur.instagram);
  return { nom: joueur.nom, type: 'joueur', structure: club, instagram: compte ? `@${compte}` : null, statut: 'pas_de_contact' };
}
