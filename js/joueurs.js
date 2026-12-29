// Les joueurs de la semaine — `#yuno/joueurs` (29 décembre 2026,
// docs/joueurs-spec.md).
//
// DEUX ÉTAPES, une seule à l'écran : les matchs, puis les joueurs. Noé écrit
// DEPUIS LA LISTE, en voyant les minutes et le compte (30 décembre 2026) : il
// coche une fois son message parti. Il lance la
// recherche de Claude, la suit, et enregistre son résultat dès qu'il est prêt —
// ou à la prochaine ouverture : le Worker le garde sept jours. Pour chaque joueur
// coché, il prépare le message, ouvre son Instagram et note l'envoi. AUCUN
// message ne part d'ici : c'est Noé qui écrit, lui-même.
//
// Il se monte dans un hôte que le site réécrit à chaque rendu, comme le
// carrousel : son état vit ici, au niveau du module.

import * as api from './api.js';
import { echapper, echeanceLisible, versDateISO } from './format.js';
import { messageAnnulable, messageCourt } from './bulle.js';
import { CRAYON_DETAIL } from './calendrier-commun.js';
import { modifierAussitot } from './ecriture.js';
import { lancerRecherche, lireRecherche } from './joueurs-cloud.js';
import { statutApresEnvoi } from './envois.js';
import { LOGOS_CLUBS } from './logos-clubs.js';
import {
  adresseInstagram,
  ageLe,
  cleDuNom,
  compteInstagram,
  comptesConnus,
  contactDuJoueur,
  dansLaListe,
  depuisCombien,
  derniersMatchs,
  ficheDuJoueur,
  jamaisPartie,
  jourDuMatch,
  messageDuResultat,
  messagePour,
  minutesDuJoueur,
  modelePourJoueur,
  planDEnregistrement,
  semaineDesAffiches,
  statutAge,
  trierLesJoueurs,
} from './joueurs-regles.js';

const DIVISIONS = {
  ligue1: 'Ligue 1', ligue2: 'Ligue 2', ligue3: 'Ligue 3', belgique: 'Belgique',
  suisse: 'Suisse', allemagne: 'Allemagne', italie: 'Italie', espagne: 'Espagne',
};
// Revenir sur la page relit la base, mais pas à chaque redessin du site.
const RELIRE_APRES_MS = 15 * 1000;
// Une recherche dure de cinq à quinze minutes : trois regards par minute suffisent.
const SUIVRE_TOUS_LES_MS = 20 * 1000;

const signe = (trace, taille = 18) => `<svg viewBox="0 0 24 24" width="${taille}" height="${taille}" fill="none"
  stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${trace}</svg>`;
const SIGNES = {
  jour: signe('<path d="M20 11a8 8 0 0 0-14.3-4L3 9.5M3 4v5.5h5.5M4 13a8 8 0 0 0 14.3 4l2.7-2.5M21 20v-5.5h-5.5"/>'),
  savoir: signe('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.8v.1"/>'),
  masquer: signe('<path d="M6 6l12 12M18 6 6 18"/>', 13),
  copier: signe('<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15a2 2 0 0 1-1-1.700V6a2 2 0 0 1 2-2h7.300A2 2 0 0 1 15 5"/>', 15),
  deplier: signe('<path d="m6 9 6 6 6-6"/>', 13),
};

const ETAPES = { matchs: 'Matchs', joueurs: 'Joueurs' };

// L'ÉTAPE ET LES MATCHS SE GARDENT SUR L'APPAREIL : au retour d'Instagram, un
// téléphone recharge souvent l'application, et il faudrait tout rechoisir. Une
// commodité d'affichage, donc pas en base.
const CLE_REPRISE = 'yuno-joueurs';
function lireLaReprise() {
  try { return JSON.parse(localStorage.getItem(CLE_REPRISE)) ?? {}; } catch { return {}; }
}
function garderLaReprise() {
  try {
    localStorage.setItem(CLE_REPRISE, JSON.stringify({ etape: etat.etape, matchs: [...(etat.selection ?? [])] }));
  } catch { /* Sans stockage, on repart de la première étape. */ }
}

// LES JOUEURS MASQUÉS VIVENT EN BASE (`joueurs.masque`), donc sur tous les
// appareils. Ils ont vécu une journée sur l'appareil seul : ce qu'il en garde
// monte en base à la première ouverture, puis s'efface d'ici.
const CLE_MASQUES = 'yuno-joueurs-masques';
async function monterLesMasquesDeLAppareil(joueurs) {
  let ids = [];
  try { ids = JSON.parse(localStorage.getItem(CLE_MASQUES)) ?? []; } catch { /* rien à reprendre */ }
  if (!ids.length) return;
  for (const joueur of joueurs) if (ids.includes(joueur.id)) joueur.masque = true;
  try {
    await api.masquerLesJoueurs(ids);
    localStorage.removeItem(CLE_MASQUES);
  } catch (erreur) {
    // Rien n'est perdu : ce sera repris à la prochaine ouverture.
    console.error('Reprise des joueurs masqués impossible', erreur);
  }
}

// L'un après l'autre : « Annuler » touché aussitôt ne doit pas doubler le masque.
let ecritureDesMasques = Promise.resolve();
function masquer(id, masque) {
  const joueur = etat.joueurs.find((j) => j.id === id);
  if (!joueur) return;
  modifierAussitot(joueur, { masque }, () => {
    const ecriture = ecritureDesMasques.then(() => api.modifierJoueur(id, { masque }));
    ecritureDesMasques = ecriture.catch(() => {});
    return ecriture.then(() => null);
  }, retours);
}

const etat = {
  etape: 'matchs',
  details: new Set(), // ce qui est déplié : un joueur, une note, des masqués
  charge: false,
  echec: false,
  chargeLe: 0,
  affiches: [],      // { id, date, journee, division, clubs: [{ pisteId, nom }] }
  joueurs: [],
  recherches: [],
  choix: [],
  contacts: [],
  modeles: [],
  pistes: new Map(),  // nom du club → son identifiant dans le vivier
  lancements: new Set(), // les affiches dont l'appel est en route
  selection: null,   // Set d'identifiants de matchs ; null = pas encore décidé
  division: 'ligue1',
  equipe: '',
  tri: 'total',
  collage: null,     // le joueur dont on colle l'Instagram
};

let hote = null;
let enCours = null;
let minuterie = null;
let suiviEnVol = false;
let surEnvoi = () => {};

// --- Le chargement -----------------------------------------------------------

async function affichesDeLaSemaine() {
  for (const decalage of [0, 1, 2, 3]) {
    const { debut, fin } = semaineDesAffiches(new Date(), decalage);
    const matchs = await api.matchsEntre(debut, fin);
    if (matchs.length) return matchs;
  }
  return [];
}

async function charger() {
  if (enCours) return enCours;
  enCours = (async () => {
    try {
      const [matchs, pistes, contacts, modeles] = await Promise.all([
        affichesDeLaSemaine(), api.pistesToutes(), api.contactsTous(), api.modelesTous(),
      ]);
      const parId = new Map(pistes.map((piste) => [piste.id, piste]));
      const parNom = new Map(pistes.map((piste) => [piste.nom, piste]));
      const affiches = matchs
        .filter((match) => parId.has(match.piste_id))
        .map((match) => {
          const recoit = parId.get(match.piste_id);
          return {
            id: match.id,
            date: match.date,
            division: recoit.division,
            clubs: [
              { pisteId: recoit.id, nom: recoit.nom },
              { pisteId: parNom.get(match.adversaire)?.id ?? null, nom: match.adversaire },
            ],
          };
        });
      const ids = affiches.map((affiche) => affiche.id);
      const clubs = affiches.flatMap((a) => a.clubs.map((c) => c.pisteId)).filter(Boolean);
      const [joueurs, desAffiches, choix, enAttente] = await Promise.all([
        api.joueursDesClubs([...new Set(clubs)]),
        api.recherchesDesMatchs(ids),
        api.joueursChoisis(ids),
        api.recherchesEnCours(),
      ]);
      const recherches = [...desAffiches, ...enAttente.filter((r) => !desAffiches.some((d) => d.id === r.id))];
      await monterLesMasquesDeLAppareil(joueurs);
      Object.assign(etat, {
        affiches, joueurs, recherches, choix, contacts, modeles,
        pistes: new Map(pistes.map((piste) => [piste.nom, piste.id])),
        charge: true, echec: false, chargeLe: Date.now(),
      });
      if (!etat.selection) {
        const reprise = lireLaReprise();
        const gardes = affiches.filter((a) => reprise.matchs?.includes(a.id));
        // Une nouvelle semaine n'a aucun de ces matchs : on repart de l'étape 1,
        // avec ce qui a déjà ses joueurs, ou les attend.
        if (gardes.length && ETAPES[reprise.etape]) etat.etape = reprise.etape;
        etat.selection = new Set((gardes.length ? gardes
          : affiches.filter((a) => ['terminee', 'en_cours'].includes(rechercheDe(a)?.etat))).map((a) => a.id));
      }
      const divisions = new Set(affiches.map((a) => a.division));
      if (!divisions.has(etat.division)) etat.division = [...divisions][0] ?? 'ligue1';
    } catch (erreur) {
      console.error('Chargement des joueurs de la semaine impossible', erreur);
      etat.echec = true;
    } finally {
      enCours = null;
      dessiner();
      suivre();
    }
  })();
  return enCours;
}

// La dernière recherche d'une affiche : l'API les rend de la plus récente à la
// plus ancienne. Une recherche échouée ne cache pas les joueurs déjà là.
function rechercheDe(affiche) {
  const siennes = etat.recherches.filter((r) => r.match_id === affiche.id);
  return siennes.find((r) => r.etat !== 'echouee') ?? siennes[0] ?? null;
}

const choixDe = (joueurId, matchId) =>
  etat.choix.find((c) => c.joueur_id === joueurId && c.match_id === matchId);

const contactDe = (joueur) => contactDuJoueur(joueur, etat.contacts);

// --- La recherche ------------------------------------------------------------

const seulEnCours = (r) => r.etat === 'en_cours';
const derniereDe = (affiche) => etat.recherches.find((r) => r.match_id === affiche.id) ?? null;

// LA LIGNE EN BASE D'ABORD, LE WORKER ENSUITE : l'index unique refuse une seconde
// recherche pour ce match, c'est lui qui arrête un double clic ou un second
// onglet. Chaque appel au Worker ouvre une session Claude.
async function chercher(affiche) {
  if (etat.lancements.has(affiche.id) || derniereDe(affiche)?.etat === 'en_cours') return;
  etat.lancements.add(affiche.id);
  dessinerLesListes();
  let recherche = null;
  try {
    recherche = await api.creerRecherche(affiche.id);
    etat.recherches.unshift(recherche);
    const [domicile, exterieur] = affiche.clubs;
    const { statut, corps } = await lancerRecherche({
      recherche_id: recherche.id,
      club_domicile: domicile.nom,
      club_exterieur: exterieur.nom,
      date_match: affiche.date,
      comptes_connus: comptesConnus(etat.joueurs, affiche.clubs, affiche.date),
    });
    if (statut === 202) {
      if (corps.session_url) {
        recherche.session_url = corps.session_url;
        await api.modifierRechercheEnCours(recherche.id, { session_url: corps.session_url });
      }
    } else {
      await fermer(recherche, 'echouee', [corps.erreur, ...(corps.details ?? [])].filter(Boolean).join('\n'));
    }
  } catch (erreur) {
    console.error('Lancement de la recherche impossible', erreur);
    if (erreur?.code === '23505') {
      messageCourt('Une recherche est déjà en cours pour ce match.');
      charger();
    } else if (!recherche) messageCourt("La recherche n'a pas pu être lancée.");
    // Sinon on ne sait pas si elle est partie : le suivi le demandera au Worker,
    // et rien n'est relancé d'ici là.
  } finally {
    etat.lancements.delete(affiche.id);
    redessinerLeSuivi();
    hote?.querySelector(`[data-jds-recherche="${affiche.id}"]`)?.focus({ preventScroll: true });
    programmerLeSuivi();
  }
}

async function fermer(recherche, issue, message, quand = new Date().toISOString()) {
  const champs = { etat: issue, message: message || null, terminee_le: quand };
  await api.modifierRechercheEnCours(recherche.id, champs);
  Object.assign(recherche, champs, { souci: false });
}

function programmerLeSuivi() {
  clearTimeout(minuterie);
  minuterie = null;
  if (hote?.isConnected && !document.hidden && etat.recherches.some(seulEnCours)) {
    minuterie = setTimeout(suivre, SUIVRE_TOUS_LES_MS);
  }
}

async function suivre() {
  if (suiviEnVol) return;
  suiviEnVol = true;
  let change = false;
  try {
    for (const recherche of etat.recherches.filter(seulEnCours)) {
      if (etat.lancements.has(recherche.match_id)) continue;
      try {
        change = (await suivreUne(recherche)) || change;
      } catch (erreur) {
        // Le résultat reste chez le Worker : on réessaie au tour suivant.
        console.error('Suivi de la recherche impossible', erreur);
        change = change || !recherche.souci;
        recherche.souci = true;
      }
    }
  } finally {
    suiviEnVol = false;
    if (change) redessinerLeSuivi();
    else mettreLesDureesAJour();
    programmerLeSuivi();
  }
}

// Rend `true` quand l'écran a quelque chose de neuf à dire.
async function suivreUne(recherche) {
  const { statut, corps } = await lireRecherche(recherche.id);
  if (statut === 404) {
    if (!jamaisPartie(recherche)) return false;
    await fermer(recherche, 'echouee', "Elle n'est pas partie, ou son résultat a plus de sept jours.");
    return true;
  }
  if (statut !== 200) throw new Error(corps.erreur ?? `Le Worker a répondu ${statut}.`);

  let change = Boolean(recherche.souci);
  recherche.souci = false;
  if (corps.session_url && !recherche.session_url) {
    await api.modifierRechercheEnCours(recherche.id, { session_url: corps.session_url });
    recherche.session_url = corps.session_url;
    change = true;
  }
  if (corps.etat === 'echouee') {
    await fermer(recherche, 'echouee', [corps.message, ...(corps.refus ?? [])].filter(Boolean).join('\n'));
    return true;
  }
  if (corps.etat !== 'terminee') return change;

  await enregistrer(corps.resultat);
  await fermer(recherche, 'terminee', messageDuResultat(corps.resultat), new Date(corps.resultat.depose_le).toISOString());
  const clubs = etat.affiches.flatMap((a) => a.clubs.map((c) => c.pisteId)).filter(Boolean);
  etat.joueurs = await api.joueursDesClubs([...new Set(clubs)]);
  messageCourt(`Les joueurs de ${corps.resultat.clubs.map((c) => c.nom).join(' – ')} sont arrivés.`);
  return true;
}

async function enregistrer(resultat, dernierEssai = false) {
  const cles = [...new Set(resultat.clubs.flatMap((club) => club.joueurs.map((j) => cleDuNom(j.nom))))];
  const plan = planDEnregistrement(
    resultat, await api.joueursParNoms(cles), (nom) => etat.pistes.get(nom),
    { nouvelId: () => crypto.randomUUID(), maintenant: new Date().toISOString() },
  );
  try {
    await api.enregistrerLesJoueurs(plan);
  } catch (erreur) {
    // Un autre onglet vient d'enregistrer les mêmes : on relit, et on complète.
    if (erreur?.code !== '23505' || dernierEssai) throw erreur;
    await enregistrer(resultat, true);
  }
}

// --- Le dessin ---------------------------------------------------------------

function ecusson(nom) {
  const fichier = LOGOS_CLUBS[nom];
  return fichier
    ? `<img class="club-ecusson" src="img/clubs/${fichier}" alt="" aria-hidden="true" loading="lazy" width="20" height="20">`
    : '';
}

const nomDe = (affiche) => affiche.clubs.map((club) => club.nom).join(' – ');

function ligneAffiche(affiche) {
  const recherche = rechercheDe(affiche);
  const suivi =
    recherche?.etat === 'terminee'
      ? `à jour ${echeanceLisible(new Date(recherche.terminee_le ?? recherche.lancee_le))}`
      : recherche?.etat === 'en_cours'
        ? 'recherche en cours'
        : '';
  return `
    <li>
      <label class="jds-affiche">
        <input type="checkbox" data-jds-match="${echapper(affiche.id)}"
          ${etat.selection?.has(affiche.id) ? 'checked' : ''}>
        <span class="jds-affiche-clubs">
          ${affiche.clubs.map((c) => `<span>${ecusson(c.nom)}${echapper(c.nom)}</span>`).join('')}
        </span>
        <span class="jds-affiche-quand">
          <span>${echapper(jourDuMatch(affiche.date))}</span>
          ${suivi ? `<span class="jds-suivi">${echapper(suivi)}</span>` : ''}
        </span>
      </label>
    </li>`;
}

function blocAffiches() {
  const divisions = Object.keys(DIVISIONS).filter((cle) => etat.affiches.some((a) => a.division === cle));
  const visibles = etat.affiches.filter((a) => a.division === etat.division);
  return `
    <section class="jds-bloc">
      <h2 class="hors-ecran">Les matchs</h2>
      ${divisions.length > 1
        ? `<div class="jds-puces" role="group" aria-label="Championnat">
            ${divisions.map((cle) => `
              <button type="button" class="car-puce${cle === etat.division ? ' actif' : ''}"
                data-jds-division="${cle}" aria-pressed="${cle === etat.division}">${DIVISIONS[cle]}</button>`).join('')}
          </div>`
        : ''}
      <ul class="jds-affiches">${visibles.map(ligneAffiche).join('')}</ul>
    </section>`;
}

function lienDeSession(recherche) {
  return recherche.session_url?.startsWith('https://claude.ai/')
    ? `<a href="${echapper(recherche.session_url)}" target="_blank" rel="noopener noreferrer">Voir la session</a>`
    : '';
}

function blocRecherche(affiche) {
  const recherche = derniereDe(affiche);
  const cadre = (contenu) =>
    `<div class="jds-recherche" data-jds-recherche="${echapper(affiche.id)}" tabindex="-1">${contenu}</div>`;
  if (etat.lancements.has(affiche.id)) return cadre('<p role="status">Lancement de la recherche…</p>');
  if (recherche?.etat === 'en_cours') {
    return cadre(`
      <p role="status">Recherche en cours, <span data-jds-depuis="${echapper(recherche.lancee_le)}">${depuisCombien(recherche.lancee_le)}</span>.
        Tu peux fermer le site, le résultat t'attendra. ${lienDeSession(recherche)}</p>
      ${recherche.souci ? '<p class="jds-discret">Le dernier essai de lecture n\'a pas abouti. Le site réessaie tout seul.</p>' : ''}`);
  }
  const inconnu = affiche.clubs.find((club) => !club.pisteId);
  if (inconnu) {
    return cadre(`<p class="jds-discret">${echapper(inconnu.nom)} n'est pas dans ton vivier : la recherche demande les deux clubs.</p>`);
  }
  const bouton = (nom, classe) =>
    `<button type="button" class="${classe}" data-jds-chercher="${echapper(affiche.id)}"
      aria-label="${nom}, ${echapper(nomDe(affiche))}">${nom}</button>`;
  if (!recherche) return cadre(bouton('Chercher les joueurs', 'car-bouton-or'));

  const lignes = (recherche.message ?? '').split('\n').filter(Boolean);
  if (recherche.etat === 'echouee') {
    return cadre(`
      <p>La dernière recherche n'a pas abouti. ${lignes.length ? texteRemarque(lignes[0]) : ''} ${lienDeSession(recherche)}</p>
      ${bouton('Relancer la recherche', 'car-puce')}`);
  }
  // À jour : les deux gestes sont des icônes, à côté du titre.
  return lignes.length && etat.details.has(cleDeLaNote(affiche))
    ? `<ul class="jds-savoir">${lignes.map((ligne) => `<li>${texteRemarque(ligne)}</li>`).join('')}</ul>`
    : '';
}

const cleDeLaNote = (affiche) => `note:${affiche.id}`;

function gestesDeLaRecherche(affiche) {
  const recherche = derniereDe(affiche);
  if (recherche?.etat !== 'terminee' || etat.lancements.has(affiche.id)) return '';
  const nom = echapper(nomDe(affiche));
  const cle = cleDeLaNote(affiche);
  return `
    ${affiche.clubs.every((club) => club.pisteId)
      ? `<button type="button" class="jds-icone" data-jds-chercher="${echapper(affiche.id)}"
          title="Mettre à jour les joueurs" aria-label="Mettre à jour les joueurs, ${nom}">${SIGNES.jour}</button>` : ''}
    ${recherche.message
      ? `<button type="button" class="jds-icone" data-jds-detail="${echapper(cle)}" aria-expanded="${etat.details.has(cle)}"
          title="À savoir sur cette recherche" aria-label="À savoir sur la recherche, ${nom}">${SIGNES.savoir}</button>` : ''}`;
}

// Une remarque cite souvent ses sources en clair : l'adresse entière prendrait
// trois lignes, on n'en montre que le site. Tout le reste est échappé.
function texteRemarque(texte) {
  return texte
    .split(/(https?:\/\/[^\s<>"]+)/)
    .map((bout, rang) => {
      if (rang % 2 === 0) return echapper(bout);
      try {
        const adresse = new URL(bout);
        return `<a href="${echapper(adresse.href)}" target="_blank" rel="noopener noreferrer">${echapper(adresse.hostname.replace(/^www\./, ''))}</a>`;
      } catch {
        return echapper(bout);
      }
    })
    .join('');
}

function celluleInstagram(joueur, age) {
  if (age !== 'majeur') {
    return `<span class="jds-discret">${age === 'mineur' ? 'mineur' : 'âge à vérifier'}, passer par le club</span>`;
  }
  const id = echapper(joueur.id);
  const compte = compteInstagram(joueur.instagram);
  if (etat.collage === joueur.id) {
    return `
      <form class="jds-collage" data-jds-collage="${id}" novalidate>
        <input type="text" name="instagram" value="${compte ? `@${echapper(compte)}` : ''}"
          placeholder="Lien ou @compte" aria-label="Instagram de ${echapper(joueur.nom)}"
          autocomplete="off" autocapitalize="none" spellcheck="false">
        <button type="submit" class="car-puce">Garder</button>
        <button type="button" class="jds-icone" data-jds-annuler aria-label="Annuler" title="Annuler">✕</button>
      </form>`;
  }
  // Le crayon corrige un compte, ou en pose un quand il manque.
  const crayon = (nom, texte = '') => `
      <button type="button" class="jds-icone${texte ? ' jds-icone-texte' : ''}" data-jds-coller="${id}"
        title="${nom}" aria-label="${nom} de ${echapper(joueur.nom)}">${CRAYON_DETAIL}${texte}</button>`;
  if (!compte) return crayon("Ajouter l'Instagram", 'Ajouter');
  return `
    <span class="jds-compte">
      <a href="${echapper(adresseInstagram(joueur.instagram))}" target="_blank" rel="noopener noreferrer">@${echapper(compte)}</a>
      ${crayon("Corriger l'Instagram")}
    </span>`;
}

const minute = (valeur) => (valeur === null ? '?' : String(valeur));

// UNE LIGNE PAR JOUEUR, LE NOM D'ABORD. La case dit « message envoyé », LE NOM
// OUVRE SON INSTAGRAM, et la flèche le détail : le compte et son crayon, les cinq
// matchs, la remarque. Sans compte, le nom ouvre le détail, où l'ajouter.
function ligneJoueur({ joueur, minutes }, affiche, matchs) {
  const age = statutAge(joueur.date_naissance, affiche.date);
  const ans = ageLe(joueur.date_naissance, affiche.date);
  const choix = choixDe(joueur.id, affiche.id);
  const envoi = contactDe(joueur)?.date_dernier_envoi;
  const service = [joueur.poste, ans === null ? null : `${ans} ans`].filter(Boolean).join(' · ');
  const id = echapper(joueur.id);
  const nom = echapper(joueur.nom);
  const ouvert = etat.details.has(joueur.id);
  const adresse = age === 'majeur' ? adresseInstagram(joueur.instagram ?? '') : null;
  const aConfirmer = adresse && joueur.instagram_etat !== 'confirme';
  return `
    <tbody class="jds-joueur${ouvert ? ' jds-ouvert' : ''}">
    <tr>
      <td class="jds-plus">
        <button type="button" class="jds-icone" data-jds-masquer="${id}"
          title="Masquer" aria-label="Masquer ${nom}">${SIGNES.masquer}</button></td>
      <th scope="row" class="jds-nom">${adresse
        ? `<a href="${echapper(adresse)}" target="_blank" rel="noopener noreferrer" title="Ouvrir son Instagram">${nom}</a>`
        : `<button type="button" class="jds-nom-seul" data-jds-detail="${id}">${nom}</button>`}<button type="button"
          class="jds-deplier" data-jds-detail="${id}" aria-expanded="${ouvert}" title="Détail" aria-label="Détail de ${nom}">${SIGNES.deplier}</button></th>
      <td class="jds-poste">${echapper(service)}${envoi ? ` <span class="jds-suivi" title="Dernier message envoyé"><span class="hors-ecran">message envoyé le </span>${jourMois(envoi)}</span>` : ''}</td>
      <td class="jds-total">${minutes.total}${minutes.incomplet ? '<span title="Une minute est inconnue">+?</span>' : ''}</td>
      ${minutes.detail.map((valeur, rang) => `
        <td class="jds-minute${rang === 0 ? ' jds-dernier' : ''}${valeur === 0 ? ' jds-zero' : ''}">${minute(valeur)}</td>`).join('')}
      <td class="jds-case">
        ${age === 'majeur' || choix?.envoye_le
          ? `<label title="Message envoyé"><input type="checkbox" data-jds-envoi="${id}"
                data-jds-pour="${echapper(affiche.id)}" ${choix?.envoye_le ? 'checked' : ''} ${choix?.enVol ? 'disabled' : ''}>
              <span class="hors-ecran">Message envoyé à ${nom}</span></label>`
          : ''}
      </td>
    </tr>
    ${ouvert
      ? `<tr class="jds-remarque"><td></td><td colspan="${4 + matchs.length}">
          <div class="jds-insta">${celluleInstagram(joueur, age)}
            ${aConfirmer ? '<span>compte à vérifier</span>' : age === 'majeur' && !adresse ? '<span>sans Instagram</span>' : ''}</div>
          <ul class="jds-matchs">${matchs.map((m, rang) => `
            <li><span>${jourMois(m.date)} ${echapper(m.adversaire)}</span> <strong>${minute(minutes.detail[rang])}</strong></li>`).join('')}</ul>
          ${joueur.remarque ? `<p>${texteRemarque(joueur.remarque)}</p>` : ''}
          ${aConfirmer ? `<button type="button" class="car-puce" data-jds-confirmer="${id}">Confirmer @${echapper(compteInstagram(joueur.instagram))}</button>` : ''}</td></tr>`
      : ''}
    </tbody>`;
}

const jourMois = (iso) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}`;

// LE TRI VIT DANS LES EN-TÊTES : une rangée de puces de moins au-dessus de la liste.
const triPar = (cle) => (cle === etat.tri ? `aria-sort="${cle === 'nom' ? 'ascending' : 'descending'}"` : '');
const boutonTri = (cle, nom, pour) =>
  `<button type="button" class="jds-tri" data-jds-tri="${cle}" aria-label="Trier par ${pour}">${nom}</button>`;

function tableauEquipe(club, affiche) {
  const joueurs = club.pisteId ? etat.joueurs.filter((j) => j.piste_id === club.pisteId) : [];
  const matchs = derniersMatchs(joueurs);
  // Un joueur gardé d'une recherche ancienne, sans une minute sur ces cinq
  // matchs, n'est plus de la liste : la règle est « au moins une minute ».
  const actifs = joueurs
    .map((joueur) => ({ joueur, minutes: minutesDuJoueur(joueur, matchs) }))
    .filter(({ joueur, minutes }) => dansLaListe(joueur, minutes, matchs));
  const lignes = trierLesJoueurs(actifs.filter(({ joueur }) => !joueur.masque), etat.tri);
  const masques = trierLesJoueurs(actifs.filter(({ joueur }) => joueur.masque), 'nom');
  const cleMasques = `masques:${club.pisteId}`;

  return `
    <section class="jds-equipe">
      <h3>${ecusson(club.nom)}${echapper(club.nom)}
        <span class="jds-discret">${actifs.length ? `${lignes.length} joueur${lignes.length > 1 ? 's' : ''}` : ''}</span>
        ${lignes.length
          ? `<button type="button" class="car-puce jds-copier" data-jds-copier="${echapper(club.pisteId)}" data-jds-pour="${echapper(affiche.id)}"
              aria-label="Copier le message pour les joueurs de ${echapper(club.nom)}">${SIGNES.copier}Message</button>` : ''}</h3>
      ${!actifs.length
        ? `<p class="vide">Ses joueurs s'afficheront ici.</p>`
        : !lignes.length
          ? `<p class="vide">Tous ses joueurs sont masqués.</p>`
          : `<table class="jds-table">
              <thead><tr>
                <th scope="col" class="jds-plus"><span class="hors-ecran">Masquer</span></th>
                <th scope="col" class="jds-nom" ${triPar('nom')}>${boutonTri('nom', 'Joueur', 'nom')}</th>
                <th scope="col">Poste</th>
                <th scope="col" class="jds-total" ${triPar('total')}>${boutonTri('total', 'Total', 'total de minutes')}</th>
                ${matchs.map((m, rang) => `
                  <th scope="col" class="jds-minute${rang === 0 ? ' jds-dernier' : ''}" title="${echapper(`${m.adversaire} · ${m.competition ?? ''}`)}" ${rang === 0 ? triPar('dernier') : ''}>
                    ${rang === 0 ? boutonTri('dernier', jourMois(m.date), 'minutes du dernier match') : jourMois(m.date)}<span>${echapper(m.adversaire)}</span>
                    ${m.controle ? '' : '<span class="jds-suivi">à vérifier</span>'}</th>`).join('')}
                <th scope="col" class="jds-case">Écrit</th>
              </tr></thead>
              ${lignes.map((ligne) => ligneJoueur(ligne, affiche, matchs)).join('')}
            </table>
            ${matchs.some((m) => !m.controle)
              ? `<p class="jds-discret">Minutes à vérifier : ${matchs.filter((m) => !m.controle)
                  .map((m) => `${jourMois(m.date)} ${echapper(m.adversaire)}`).join(', ')}.</p>`
              : ''}`}
      ${masques.length
        ? `<button type="button" class="jds-masques" data-jds-detail="${echapper(cleMasques)}"
            aria-expanded="${etat.details.has(cleMasques)}">${masques.length} masqué${masques.length > 1 ? 's' : ''} ${SIGNES.deplier}</button>
          ${etat.details.has(cleMasques)
            ? `<ul class="jds-remettre">${masques.map(({ joueur }) => `
                <li><span>${echapper(joueur.nom)}</span><button type="button" class="car-puce" data-jds-remettre="${echapper(joueur.id)}"
                  aria-label="Remettre ${echapper(joueur.nom)} dans la liste">Remettre</button></li>`).join('')}</ul>` : ''}` : ''}
    </section>`;
}

const affichesChoisies = () => etat.affiches.filter((a) => etat.selection?.has(a.id));

// LE RÉCAP ET LE FILTRE NE FONT QU'UN : chaque équipe porte le nombre de messages
// partis pour les matchs choisis, et la toucher n'affiche qu'elle.
function recap() {
  const affiches = affichesChoisies();
  if (!affiches.length) return '';
  const clubs = affiches.flatMap((a) => a.clubs);
  if (etat.equipe && !clubs.some((c) => c.nom === etat.equipe)) etat.equipe = '';
  const envoyes = etat.choix.filter((c) => c.envoye_le).map(choixComplet)
    .filter((c) => c && etat.selection.has(c.affiche.id));
  const puce = (nom, contenu, compte, dit) => `
    <button type="button" class="car-puce${nom === etat.equipe ? ' actif' : ''}" data-jds-equipe="${echapper(nom)}"
      aria-pressed="${nom === etat.equipe}" title="${echapper(dit)}" aria-label="${echapper(dit)}, ${compte} message${compte > 1 ? 's' : ''} envoyé${compte > 1 ? 's' : ''}">
      ${contenu}<strong>${compte}</strong></button>`;
  const total = envoyes.length;
  return `
    <section class="jds-recap" aria-label="Messages envoyés">
      <p role="status">${total
        ? `<strong>${total}</strong> message${total > 1 ? 's' : ''} envoyé${total > 1 ? 's' : ''}`
        : 'Tes messages envoyés se compteront ici'}</p>
      <div class="jds-puces" role="group" aria-label="Équipe">
        ${puce('', 'Tous', total, 'Toutes les équipes')}
        ${clubs.map((c) => puce(c.nom,
          LOGOS_CLUBS[c.nom] ? `${ecusson(c.nom)}<span class="jds-puce-nom">${echapper(c.nom)}</span>` : echapper(c.nom),
          envoyes.filter(({ joueur }) => joueur.piste_id === c.pisteId).length, c.nom)).join('')}
      </div>
    </section>`;
}

// Un choix, avec son joueur et son affiche.
function choixComplet(choix) {
  const joueur = etat.joueurs.find((j) => j.id === choix.joueur_id);
  const affiche = etat.affiches.find((a) => a.id === choix.match_id);
  return joueur && affiche ? { choix, joueur, affiche } : null;
}

const adversaireDe = (joueur, affiche) =>
  affiche.clubs.find((club) => club.pisteId !== joueur.piste_id)?.nom ?? '';

function listes() {
  const affiches = affichesChoisies();
  if (!affiches.length) return `<p class="vide">Choisis un match à l'étape 1 pour voir ses joueurs.</p>`;
  return recap() + affiches
    .map((affiche) => ({ affiche, clubs: affiche.clubs.filter((c) => !etat.equipe || c.nom === etat.equipe) }))
    .filter(({ clubs }) => clubs.length)
    .map(({ affiche, clubs }) => `
      <section class="jds-bloc">
        <div class="jds-tete"><h2 class="jds-titre">${echapper(nomDe(affiche))}
          <span class="jds-discret">${echapper(jourDuMatch(affiche.date))}</span></h2>
          ${gestesDeLaRecherche(affiche)}</div>
        ${blocRecherche(affiche)}
        <div class="jds-face">${clubs.map((club) => tableauEquipe(club, affiche)).join('')}</div>
      </section>`)
    .join('') + '<p class="jds-discret"><a href="#yuno/messages">Modifier le message</a></p>';
}

// --- Les étapes ---

function ditDeLEtape(cle) {
  if (cle === 'matchs') {
    const n = affichesChoisies().length;
    return n ? `${n} choisi${n > 1 ? 's' : ''}` : 'à choisir';
  }
  const n = etat.choix.filter((c) => c.envoye_le && etat.selection?.has(c.match_id)).length;
  return n ? `${n} écrit${n > 1 ? 's' : ''}` : 'à contacter';
}

const rangDesEtapes = () => `
  <nav class="jds-etapes" aria-label="Étapes">
    ${Object.entries(ETAPES).map(([cle, nom], rang) => `
      <button type="button" data-jds-etape="${cle}" ${cle === etat.etape ? 'aria-current="step"' : ''}>
        <span class="jds-etape-nom">${rang + 1}. ${nom}</span>
        <span class="jds-etape-dit" data-jds-dit="${cle}">${ditDeLEtape(cle)}</span></button>`).join('')}
  </nav>`;

const suite = () => (etat.etape === 'matchs'
  ? `<button type="button" class="car-bouton-or" data-jds-etape="joueurs" ${affichesChoisies().length ? '' : 'disabled'}>Voir les joueurs</button>`
  : '');

// Les comptes du rang et le bouton de suite, sans toucher au reste.
function mettreLesEtapesAJour() {
  for (const el of hote?.querySelectorAll('[data-jds-dit]') ?? []) el.textContent = ditDeLEtape(el.dataset.jdsDit);
  const bouton = hote?.querySelector('[data-jds-suite] button');
  if (bouton) bouton.disabled = !affichesChoisies().length;
}

function allerA(etape) {
  etat.etape = etape;
  etat.collage = null;
  garderLaReprise();
  dessiner();
  window.scrollTo(0, 0);
  hote.querySelector(`.jds-etapes [data-jds-etape="${etape}"]`)?.focus({ preventScroll: true });
}

function dessiner() {
  if (!hote?.isConnected) return;
  if (!etat.charge) {
    hote.innerHTML = etat.echec
      ? `<p class="vide">Les joueurs n'ont pas pu être chargés.
          <button type="button" class="lien-discret" data-jds-recharger>Réessayer</button></p>`
      : `<p class="vide" role="status">Chargement…</p>`;
    return;
  }
  if (!etat.affiches.length) {
    hote.innerHTML = `<p class="vide">Les prochaines affiches de tes clubs s'afficheront ici.</p>`;
    return;
  }
  const corps = etat.etape === 'matchs'
    ? `<div data-jds-affiches>${blocAffiches()}</div>`
    : `<div data-jds-listes>${listes()}</div>`;
  hote.innerHTML = `${rangDesEtapes()}${corps}<div class="jds-suite" data-jds-suite>${suite()}</div>`;
}

// Un geste dans un tableau ne redessine que les tableaux : le champ de recherche
// garde son curseur, et la page sa place.
function dessinerLesListes() {
  mettreLesEtapesAJour();
  const zone = hote?.querySelector('[data-jds-listes]');
  if (!zone) return;
  // Le focus revient sur le même contrôle : au clavier, cocher un joueur ne doit
  // pas renvoyer en haut de la page.
  const actif = zone.contains(document.activeElement) ? document.activeElement : null;
  const cle = ['jdsEnvoi', 'jdsColler', 'jdsConfirmer', 'jdsDetail', 'jdsChercher', 'jdsEquipe'].find((nom) => nom in (actif?.dataset ?? {}));
  const { jdsPour } = actif?.dataset ?? {};
  const valeur = cle ? actif.dataset[cle] : null;
  // Un résultat peut arriver pendant qu'on colle un compte : la saisie survit.
  const saisie = etat.collage ? zone.querySelector('[data-jds-collage] input') : null;
  // La rangée des équipes garde sa place : toucher la dernière ne ramène pas au début.
  const glisse = zone.querySelector('.jds-recap .jds-puces')?.scrollLeft ?? 0;
  zone.innerHTML = listes();
  const rangee = zone.querySelector('.jds-recap .jds-puces');
  if (rangee) rangee.scrollLeft = glisse;
  const champ = saisie && zone.querySelector('[data-jds-collage] input');
  if (champ && champ.closest('form').dataset.jdsCollage === saisie.closest('form')?.dataset.jdsCollage) {
    champ.value = saisie.value;
    if (actif === saisie) champ.focus({ preventScroll: true });
  }
  if (!cle) return;
  [...zone.querySelectorAll('input, button')]
    .find((el) => el.dataset[cle] === valeur && (!jdsPour || el.dataset.jdsPour === jdsPour))
    ?.focus({ preventScroll: true });
}

// Ce que le suivi change : l'état d'une affiche en haut, sa section en dessous.
function redessinerLeSuivi() {
  const zone = hote?.querySelector('[data-jds-affiches]');
  if (!zone) return dessinerLesListes();
  const match = zone.contains(document.activeElement) ? document.activeElement.dataset.jdsMatch : null;
  zone.innerHTML = blocAffiches();
  if (match) zone.querySelector(`[data-jds-match="${match}"]`)?.focus({ preventScroll: true });
  mettreLesEtapesAJour();
}

function mettreLesDureesAJour() {
  for (const el of hote?.querySelectorAll('[data-jds-depuis]') ?? []) {
    el.textContent = depuisCombien(el.dataset.jdsDepuis);
  }
}

// --- Les gestes --------------------------------------------------------------

const retours = { rendre: dessinerLesListes, echouer: (texte) => messageCourt(texte) };

// LE MESSAGE EST LE MÊME POUR TOUTE UNE ÉQUIPE : il ne change que d'adversaire et
// de jour. On le copie une fois, puis on ouvre les comptes un à un.
async function copier(pisteId, matchId) {
  const affiche = etat.affiches.find((a) => a.id === matchId);
  if (!affiche) return;
  const texte = messagePour(modelePourJoueur(etat.modeles), {
    adversaire: adversaireDe({ piste_id: pisteId }, affiche), dateMatch: affiche.date,
  });
  try {
    await navigator.clipboard.writeText(texte);
    messageCourt(`Message copié, pour les joueurs de ${affiche.clubs.find((c) => c.pisteId === pisteId).nom}.`);
  } catch (erreur) {
    console.error('Copie impossible', erreur);
    messageCourt("Le message n'a pas pu être copié.");
  }
}

// L'ENVOI SE POSE D'ABORD, LE RÉSEAU SUIT : la base n'accepte la marque qu'une
// fois, donc un double clic ou un second onglet ne comptent pas deux messages.
async function noterEnvoye(joueurId, matchId) {
  let choix = choixDe(joueurId, matchId);
  if (choix?.enVol || choix?.envoye_le) return;
  const nouveau = !choix;
  if (nouveau) {
    choix = { joueur_id: joueurId, match_id: matchId };
    etat.choix.push(choix);
  }
  const { joueur, affiche } = choixComplet(choix);
  choix.enVol = true;
  choix.envoye_le = new Date().toISOString();
  dessinerLesListes();

  let marque = null;
  try {
    if (nouveau) Object.assign(choix, { id: (await api.choisirJoueur(joueurId, matchId)).id });
    marque = await api.marquerEnvoye(choix.id);
    if (!marque) {
      messageCourt('Ce message était déjà noté.');
      charger();
      return;
    }
    let contact = contactDe(joueur);
    if (!contact) {
      const club = affiche.clubs.find((c) => c.pisteId === joueur.piste_id)?.nom ?? null;
      contact = await api.creerContact(ficheDuJoueur(joueur, club));
      etat.contacts.push(contact);
    }
    if (joueur.contact_id !== contact.id) {
      await api.modifierJoueur(joueur.id, { contact_id: contact.id });
      joueur.contact_id = contact.id;
    }
    const { contact: aJour } = await api.enregistrerEnvoi({ contact, statut: statutApresEnvoi(contact.statut) });
    // Ce qu'il était avant : décocher le rend tel quel.
    choix.avant = { statut: contact.statut, date_dernier_envoi: contact.date_dernier_envoi };
    Object.assign(contact, aJour);
    surEnvoi();
    messageCourt(`Message à ${joueur.nom} noté dans ton réseau.`);
  } catch (erreur) {
    if (erreur?.code === '23505') {
      messageCourt('Ce joueur vient d’être noté depuis un autre écran.');
      charger();
      return;
    }
    console.error('Envoi impossible à noter', erreur);
    choix.envoye_le = null;
    if (marque) await api.retirerLaMarque(choix.id).catch((souci) => console.error('Marque restée posée', souci));
    if (!choix.id) etat.choix.splice(etat.choix.indexOf(choix), 1);
    messageCourt("L'envoi n'a pas pu être noté.");
  } finally {
    delete choix.enVol;
    dessinerLesListes();
  }
}

// Une case cochée par erreur se décoche : l'envoi quitte aussi le réseau.
async function annulerEnvoi(joueurId, matchId) {
  const choix = choixDe(joueurId, matchId);
  if (!choix?.envoye_le || choix.enVol) return;
  const { joueur } = choixComplet(choix);
  const quand = choix.envoye_le;
  choix.enVol = true;
  choix.envoye_le = null;
  dessinerLesListes();
  try {
    const contact = contactDe(joueur);
    if (contact) {
      Object.assign(contact, await api.retirerEnvoi({ contact, date: versDateISO(new Date(quand)), avant: choix.avant }));
      delete choix.avant;
      surEnvoi();
    }
    await api.retirerLaMarque(choix.id);
    messageCourt(`Le message à ${joueur.nom} n'est plus noté.`);
  } catch (erreur) {
    console.error('Envoi impossible à retirer', erreur);
    choix.envoye_le = quand;
    messageCourt("Ça n'a pas pu être retiré.");
  } finally {
    delete choix.enVol;
    dessinerLesListes();
  }
}

// CE QUE NOÉ POSE LUI-MÊME VAUT `confirme`, et sa source dit « main » : une
// recherche à venir ne l'écrasera pas.
function garderInstagram(joueur, adresse) {
  const champs = { instagram: adresse, instagram_etat: 'confirme', instagram_source: 'main' };
  modifierAussitot(joueur, champs, async () => {
    await api.modifierJoueur(joueur.id, champs);
  }, retours);
}

function auClic(evenement) {
  const cible = evenement.target.closest('button');
  if (!cible) return;
  const { dataset } = cible;
  if (dataset.jdsEtape) allerA(dataset.jdsEtape);
  else if (dataset.jdsDetail) {
    if (!etat.details.delete(dataset.jdsDetail)) etat.details.add(dataset.jdsDetail);
    else if (etat.collage === dataset.jdsDetail) etat.collage = null;
    dessinerLesListes();
  } else if ('jdsRecharger' in dataset) { etat.echec = false; dessiner(); charger(); }
  else if (dataset.jdsCopier) copier(dataset.jdsCopier, dataset.jdsPour);
  else if (dataset.jdsMasquer) {
    const joueur = etat.joueurs.find((j) => j.id === dataset.jdsMasquer);
    masquer(dataset.jdsMasquer, true);
    messageAnnulable(`${joueur?.nom ?? 'Joueur'} masqué`, 5000, (e) => {
      e.target.closest('.message-court')?.remove();
      masquer(dataset.jdsMasquer, false);
    });
  } else if (dataset.jdsRemettre) masquer(dataset.jdsRemettre, false);
  else if (dataset.jdsChercher) {
    const affiche = etat.affiches.find((a) => a.id === dataset.jdsChercher);
    if (affiche) chercher(affiche);
  } else if (dataset.jdsDivision) {
    etat.division = dataset.jdsDivision;
    dessiner();
    hote.querySelector(`[data-jds-division="${etat.division}"]`)?.focus();
  } else if (dataset.jdsTri) {
    // Un en-tête par équipe : le focus revient sur celui qu'on a touché.
    const rang = [...hote.querySelectorAll('[data-jds-tri]')].indexOf(cible);
    etat.tri = dataset.jdsTri;
    dessinerLesListes();
    hote.querySelectorAll('[data-jds-tri]')[rang]?.focus({ preventScroll: true });
  } else if ('jdsEquipe' in dataset) {
    etat.equipe = dataset.jdsEquipe;
    dessinerLesListes();
  } else if (dataset.jdsColler) {
    etat.collage = dataset.jdsColler;
    dessinerLesListes();
    const champ = hote.querySelector('[data-jds-collage] input');
    champ?.focus();
    champ?.select();
  } else if ('jdsAnnuler' in dataset) fermerLeCollage();
  else if (dataset.jdsConfirmer) {
    const joueur = etat.joueurs.find((j) => j.id === dataset.jdsConfirmer);
    if (joueur) garderInstagram(joueur, adresseInstagram(joueur.instagram));
  }
}

function fermerLeCollage() {
  const id = etat.collage;
  etat.collage = null;
  dessinerLesListes();
  hote.querySelector(`[data-jds-coller="${id}"]`)?.focus({ preventScroll: true });
}

function auChangement(evenement) {
  const { dataset, checked } = evenement.target;
  if (dataset.jdsMatch) {
    if (checked) etat.selection.add(dataset.jdsMatch);
    else etat.selection.delete(dataset.jdsMatch);
    garderLaReprise();
    mettreLesEtapesAJour();
  } else if (dataset.jdsEnvoi) (checked ? noterEnvoye : annulerEnvoi)(dataset.jdsEnvoi, dataset.jdsPour);
}

function aLEnvoi(evenement) {
  const formulaire = evenement.target.closest('[data-jds-collage]');
  if (!formulaire) return;
  evenement.preventDefault();
  evenement.stopPropagation();
  const champ = formulaire.elements.instagram;
  const adresse = adresseInstagram(champ.value);
  if (!adresse) {
    champ.setCustomValidity('Colle l’adresse d’un profil Instagram, ou son @compte.');
    champ.reportValidity();
    return;
  }
  const joueur = etat.joueurs.find((j) => j.id === formulaire.dataset.jdsCollage);
  etat.collage = null;
  if (joueur) garderInstagram(joueur, adresse);
}

function aLaSaisie(evenement) {
  evenement.target.setCustomValidity?.('');
}

function auClavier(evenement) {
  if (evenement.key === 'Escape' && evenement.target.closest('[data-jds-collage]')) {
    evenement.stopPropagation();
    fermerLeCollage();
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) clearTimeout(minuterie);
  else if (hote?.isConnected && etat.recherches.some(seulEnCours)) suivre();
});

export default {
  /**
   * @param {HTMLElement} element
   * @param {{ surEnvoi?: () => void }} [options] prévenu quand le réseau vient de changer
   */
  monter(element, options = {}) {
    surEnvoi = options.surEnvoi ?? (() => {});
    // L'hôte est neuf à chaque rendu du site : ses écouteurs le sont aussi.
    hote = element;
    hote.addEventListener('click', auClic);
    hote.addEventListener('change', auChangement);
    hote.addEventListener('submit', aLEnvoi);
    hote.addEventListener('input', aLaSaisie);
    hote.addEventListener('keydown', auClavier);
    dessiner();
    if (Date.now() - etat.chargeLe > RELIRE_APRES_MS) charger();
    else programmerLeSuivi();
  },
};
