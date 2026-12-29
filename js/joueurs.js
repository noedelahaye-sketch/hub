// Les joueurs de la semaine — `#yuno/joueurs` (29 décembre 2026,
// docs/joueurs-spec.md).
//
// Noé choisit ses affiches du week-end, voit les joueurs des deux équipes avec
// leurs minutes et leur Instagram, et coche ceux qu'il va contacter. Il lance la
// recherche de Claude, la suit, et enregistre son résultat dès qu'il est prêt —
// ou à la prochaine ouverture : le Worker le garde sept jours. Pour chaque joueur
// coché, il prépare le message, ouvre son Instagram et note l'envoi. AUCUN
// message ne part d'ici : c'est Noé qui écrit, lui-même.
//
// Il se monte dans un hôte que le site réécrit à chaque rendu, comme le
// carrousel : son état vit ici, au niveau du module.

import * as api from './api.js';
import { depuisDateISO, echapper, echeanceLisible } from './format.js';
import { messageCourt } from './bulle.js';
import { modifierAussitot, retirerAussitot, ajouterAussitot } from './ecriture.js';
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
const TRIS = { total: 'Total', dernier: 'Dernier match', nom: 'Nom' };
// Revenir sur la page relit la base, mais pas à chaque redessin du site.
const RELIRE_APRES_MS = 15 * 1000;
// Une recherche dure de cinq à quinze minutes : trois regards par minute suffisent.
const SUIVRE_TOUS_LES_MS = 20 * 1000;

const etat = {
  charge: false,
  echec: false,
  chargeLe: 0,
  affiches: [],      // { id, date, journee, division, clubs: [{ pisteId, nom }] }
  joueurs: [],
  recherches: [],
  choix: [],
  contacts: [],
  modeles: [],
  contactsReplies: false,
  pistes: new Map(),  // nom du club → son identifiant dans le vivier
  lancements: new Set(), // les affiches dont l'appel est en route
  selection: null,   // Set d'identifiants de matchs ; null = pas encore décidé
  division: 'ligue1',
  equipe: '',
  tri: 'total',
  cherche: '',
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
      Object.assign(etat, {
        affiches, joueurs, recherches, choix, contacts, modeles,
        pistes: new Map(pistes.map((piste) => [piste.nom, piste.id])),
        charge: true, echec: false, chargeLe: Date.now(),
      });
      // À la première visite, on ouvre ce qui a déjà ses joueurs, ou les attend.
      etat.selection ??= new Set(affiches.filter((a) => ['terminee', 'en_cours'].includes(rechercheDe(a)?.etat)).map((a) => a.id));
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
      <h2 class="jds-titre">Les affiches</h2>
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
  return cadre(`
    ${bouton('Mettre à jour les joueurs', 'car-puce')}
    ${lignes.length
      ? `<details class="jds-note"><summary>À savoir sur cette recherche (${lignes.length})</summary>
          <ul>${lignes.map((ligne) => `<li>${texteRemarque(ligne)}</li>`).join('')}</ul></details>`
      : ''}`);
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
        <button type="button" class="lien-discret" data-jds-annuler>Annuler</button>
      </form>`;
  }
  if (!compte) {
    return `<button type="button" class="lien-discret" data-jds-coller="${id}"
      aria-label="Coller l'Instagram de ${echapper(joueur.nom)}">Coller un lien</button>`;
  }
  const aVerifier = joueur.instagram_etat !== 'confirme';
  return `
    <span class="jds-compte">
      <a href="${echapper(adresseInstagram(joueur.instagram))}" target="_blank" rel="noopener noreferrer">@${echapper(compte)}</a>
      ${aVerifier
        ? `<span class="jds-discret">à vérifier</span>
          <button type="button" class="car-puce car-puce-mini" data-jds-confirmer="${id}"
            aria-label="C'est lui : confirmer @${echapper(compte)} pour ${echapper(joueur.nom)}">C'est lui</button>`
        : ''}
      <button type="button" class="jds-corriger" data-jds-coller="${id}"
        aria-label="Corriger l'Instagram de ${echapper(joueur.nom)}">Corriger</button>
    </span>`;
}

const minute = (valeur) => (valeur === null ? '?' : String(valeur));

function ligneJoueur({ joueur, minutes }, affiche, matchs) {
  const age = statutAge(joueur.date_naissance, affiche.date);
  const ans = ageLe(joueur.date_naissance, affiche.date);
  const choisi = choixDe(joueur.id, affiche.id);
  const envoi = contactDe(joueur)?.date_dernier_envoi;
  const service = [joueur.poste, ans === null ? null : `${ans} ans`].filter(Boolean).join(' · ');
  return `
    <tr class="${choisi ? 'jds-choisi' : ''}">
      <td class="jds-case">
        ${age === 'majeur'
          ? `<label><input type="checkbox" data-jds-choisir="${echapper(joueur.id)}"
                data-jds-pour="${echapper(affiche.id)}" ${choisi ? 'checked' : ''} ${choisi?.enVol ? 'disabled' : ''}>
              <span class="hors-ecran">Je contacte ${echapper(joueur.nom)}</span></label>`
          : ''}
      </td>
      <th scope="row" class="jds-nom">
        <span>${echapper(joueur.nom)}</span>
        <span class="jds-discret">${echapper(service)}</span>
        ${envoi ? `<span class="jds-suivi">écrit ${echapper(echeanceLisible(depuisDateISO(envoi)))}</span>` : ''}
        ${joueur.remarque
          ? `<details class="jds-note"><summary>Note</summary><p>${texteRemarque(joueur.remarque)}</p></details>`
          : ''}
      </th>
      <td class="jds-insta">${celluleInstagram(joueur, age)}</td>
      <td class="jds-total" data-titre="Total">${minutes.total}${minutes.incomplet ? '<span title="Une minute est inconnue"> +?</span>' : ''}</td>
      ${minutes.detail.map((valeur, rang) => `
        <td class="jds-minute${rang === 0 ? ' jds-dernier' : ''}${valeur === 0 ? ' jds-zero' : ''}"
          data-titre="${rang === 0 ? 'Dernier' : jourMois(matchs[rang].date)}">${minute(valeur)}</td>`).join('')}
    </tr>`;
}

const jourMois = (iso) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}`;

function tableauEquipe(club, affiche) {
  const joueurs = club.pisteId ? etat.joueurs.filter((j) => j.piste_id === club.pisteId) : [];
  const matchs = derniersMatchs(joueurs);
  const cherche = cleDuNom(etat.cherche);
  // Un joueur gardé d'une recherche ancienne, sans une minute sur ces cinq
  // matchs, n'est plus de la liste : la règle est « au moins une minute ».
  const actifs = joueurs
    .map((joueur) => ({ joueur, minutes: minutesDuJoueur(joueur, matchs) }))
    .filter(({ joueur, minutes }) => dansLaListe(joueur, minutes, matchs));
  const lignes = trierLesJoueurs(actifs.filter(({ joueur }) => joueur.nom_cle.includes(cherche)), etat.tri);

  return `
    <section class="jds-equipe">
      <h3>${ecusson(club.nom)}${echapper(club.nom)}
        <span class="jds-discret">${actifs.length ? `${lignes.length} joueur${lignes.length > 1 ? 's' : ''}` : ''}</span></h3>
      ${!actifs.length
        ? `<p class="vide">Ses joueurs s'afficheront ici.</p>`
        : !lignes.length
          ? `<p class="vide">Personne à ce nom dans cette équipe.</p>`
          : `<table class="jds-table">
              <thead><tr>
                <th scope="col"><span class="hors-ecran">Je le contacte</span></th>
                <th scope="col">Joueur</th>
                <th scope="col">Instagram</th>
                <th scope="col" class="jds-total">Total</th>
                ${matchs.map((m) => `
                  <th scope="col" class="jds-minute" title="${echapper(`${m.adversaire} · ${m.competition ?? ''}`)}">
                    ${jourMois(m.date)}<span>${echapper(m.adversaire)}</span>
                    ${m.controle ? '' : '<span class="jds-suivi">à vérifier</span>'}</th>`).join('')}
              </tr></thead>
              <tbody>${lignes.map((ligne) => ligneJoueur(ligne, affiche, matchs)).join('')}</tbody>
            </table>
            ${matchs.some((m) => !m.controle)
              ? `<p class="jds-discret">Minutes à vérifier : ${matchs.filter((m) => !m.controle)
                  .map((m) => `${jourMois(m.date)} ${echapper(m.adversaire)}`).join(', ')}.</p>`
              : ''}`}
    </section>`;
}

const affichesChoisies = () => etat.affiches.filter((a) => etat.selection?.has(a.id));

function outils() {
  const affiches = affichesChoisies();
  if (!affiches.length) return '';
  const clubs = affiches.flatMap((a) => a.clubs.map((c) => c.nom));
  if (etat.equipe && !clubs.includes(etat.equipe)) etat.equipe = '';
  return `
    <div class="jds-outils">
      <input type="search" class="jds-cherche" data-jds-cherche value="${echapper(etat.cherche)}"
        placeholder="Chercher un joueur" aria-label="Chercher un joueur"
        autocomplete="off" spellcheck="false">
      <div class="jds-puces" role="group" aria-label="Équipe">
        ${['', ...clubs].map((nom) => `
          <button type="button" class="car-puce${nom === etat.equipe ? ' actif' : ''}"
            data-jds-equipe="${echapper(nom)}" aria-pressed="${nom === etat.equipe}">${nom ? echapper(nom) : 'Toutes'}</button>`).join('')}
      </div>
      <div class="jds-puces" role="group" aria-label="Trier par">
        <span class="jds-discret">Trier</span>
        ${Object.entries(TRIS).map(([cle, nom]) => `
          <button type="button" class="car-puce${cle === etat.tri ? ' actif' : ''}"
            data-jds-tri="${cle}" aria-pressed="${cle === etat.tri}">${nom}</button>`).join('')}
      </div>
    </div>`;
}

// --- Écrire aux joueurs cochés ---

function carteContact({ choix, joueur, affiche }) {
  const id = echapper(choix.id);
  const cadre = (contenu) => `<li class="jds-carte${choix.envoye_le ? ' jds-parti' : ''}" data-jds-carte="${id}" tabindex="-1">${contenu}</li>`;
  const club = affiche.clubs.find((c) => c.pisteId === joueur.piste_id);
  const tete = `<div class="jds-carte-nom"><strong>${echapper(joueur.nom)}</strong>
    <span class="jds-discret">${echapper(club?.nom ?? '')}</span></div>`;
  // Coché majeur, puis une date de naissance corrigée : plus de message direct.
  if (statutAge(joueur.date_naissance, affiche.date) !== 'majeur') {
    return cadre(`${tete}<p class="jds-discret">Âge à vérifier, passer par le club.</p>`);
  }
  if (choix.envoye_le) {
    return cadre(`${tete}<p class="jds-suivi">Message envoyé ${echapper(echeanceLisible(new Date(choix.envoye_le)))}</p>`);
  }
  const dernier = contactDe(joueur)?.date_dernier_envoi;
  const adresse = adresseInstagram(joueur.instagram ?? '');
  const nom = echapper(joueur.nom);
  return cadre(`${tete}
    ${dernier ? `<p class="jds-suivi">Déjà écrit ${echapper(echeanceLisible(depuisDateISO(dernier)))}</p>` : ''}
    <div class="jds-gestes">
      <button type="button" class="car-puce" data-jds-copier="${id}" aria-label="Copier le message pour ${nom}">Copier le message</button>
      ${adresse
        ? `<a class="car-puce" href="${echapper(adresse)}" target="_blank" rel="noopener noreferrer"
            aria-label="Ouvrir l'Instagram de ${nom}">Ouvrir Instagram</a>`
        : `<span class="jds-discret">Pas encore d'Instagram</span>`}
      <button type="button" class="car-puce" data-jds-envoye="${id}" ${choix.enVol ? 'disabled' : ''}
        aria-label="Message envoyé à ${nom}">Message envoyé</button>
    </div>`);
}

// Un choix, avec son joueur et son affiche. Un joueur parti d'un club suivi, ou
// une affiche passée, n'a plus de carte.
function choixComplet(choix) {
  const joueur = etat.joueurs.find((j) => j.id === choix.joueur_id);
  const affiche = etat.affiches.find((a) => a.id === choix.match_id);
  return joueur && affiche ? { choix, joueur, affiche } : null;
}

function blocContacts() {
  const cartes = etat.choix.map(choixComplet).filter(Boolean)
    .sort((a, b) => Boolean(a.choix.envoye_le) - Boolean(b.choix.envoye_le)
      || a.affiche.date.localeCompare(b.affiche.date) || a.joueur.nom.localeCompare(b.joueur.nom, 'fr'));
  if (!cartes.length) return '';
  const envoyes = cartes.filter(({ choix }) => choix.envoye_le).length;
  const { affiche } = cartes[0];
  const exemple = messagePour(modelePourJoueur(etat.modeles), {
    adversaire: adversaireDe(cartes[0].joueur, affiche), dateMatch: affiche.date,
  });
  return `
    <details class="jds-contacts" data-jds-contacts ${etat.contactsReplies ? '' : 'open'}>
      <summary><span class="jds-contacts-titre">À contacter</span>
        <span class="jds-discret">${cartes.length} joueur${cartes.length > 1 ? 's' : ''}${envoyes ? ` · ${envoyes} message${envoyes > 1 ? 's' : ''} envoyé${envoyes > 1 ? 's' : ''}` : ''}</span></summary>
      <p class="jds-message">${echapper(exemple)}</p>
      <p class="jds-discret">L'adversaire et le jour se remplissent pour chacun.
        <a href="#yuno/messages">Modifier le modèle</a></p>
      <ul class="jds-cartes">${cartes.map(carteContact).join('')}</ul>
    </details>`;
}

const adversaireDe = (joueur, affiche) =>
  affiche.clubs.find((club) => club.pisteId !== joueur.piste_id)?.nom ?? '';

function listes() {
  const affiches = affichesChoisies();
  if (!affiches.length) return `${blocContacts()}<p class="vide">Choisis une affiche pour voir ses joueurs.</p>`;
  const choisis = new Set(
    etat.choix.filter((c) => etat.affiches.some((a) => a.id === c.match_id)).map((c) => c.joueur_id),
  ).size;
  return `
    <p class="jds-discret jds-compte-choisis" role="status">${choisis
      ? `<span class="chiffre">${choisis}</span> joueur${choisis > 1 ? 's' : ''} à contacter cette semaine`
      : 'Coche les joueurs que tu veux contacter'} · repère : 5 à 8</p>
    ${blocContacts()}
    ${affiches
      .map((affiche) => ({ affiche, clubs: affiche.clubs.filter((c) => !etat.equipe || c.nom === etat.equipe) }))
      .filter(({ clubs }) => clubs.length)
      .map(({ affiche, clubs }) => `
        <section class="jds-bloc">
          <h2 class="jds-titre">${echapper(nomDe(affiche))}
            <span class="jds-discret">${echapper(jourDuMatch(affiche.date))}</span></h2>
          ${blocRecherche(affiche)}
          ${clubs.map((club) => tableauEquipe(club, affiche)).join('')}
        </section>`)
      .join('')}`;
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
  hote.innerHTML = etat.affiches.length
    ? `<div data-jds-affiches>${blocAffiches()}</div><div data-jds-outils>${outils()}</div><div data-jds-listes>${listes()}</div>`
    : `<p class="vide">Les prochaines affiches de tes clubs s'afficheront ici.</p>`;
}

// Un geste dans un tableau ne redessine que les tableaux : le champ de recherche
// garde son curseur, et la page sa place.
function dessinerLesListes() {
  const zone = hote?.querySelector('[data-jds-listes]');
  if (!zone) return dessiner();
  // Le focus revient sur le même contrôle : au clavier, cocher un joueur ne doit
  // pas renvoyer en haut de la page.
  const actif = zone.contains(document.activeElement) ? document.activeElement : null;
  const cle = ['jdsChoisir', 'jdsColler', 'jdsConfirmer', 'jdsCopier', 'jdsEnvoye'].find((nom) => actif?.dataset[nom]);
  const { jdsPour } = actif?.dataset ?? {};
  const valeur = cle ? actif.dataset[cle] : null;
  // Un résultat peut arriver pendant qu'on colle un compte : la saisie survit.
  const saisie = etat.collage ? zone.querySelector('[data-jds-collage] input') : null;
  zone.innerHTML = listes();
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
  if (!zone) return dessiner();
  const match = zone.contains(document.activeElement) ? document.activeElement.dataset.jdsMatch : null;
  zone.innerHTML = blocAffiches();
  if (match) zone.querySelector(`[data-jds-match="${match}"]`)?.focus({ preventScroll: true });
  dessinerLesListes();
}

function mettreLesDureesAJour() {
  for (const el of hote?.querySelectorAll('[data-jds-depuis]') ?? []) {
    el.textContent = depuisCombien(el.dataset.jdsDepuis);
  }
}

// --- Les gestes --------------------------------------------------------------

const retours = { rendre: dessinerLesListes, echouer: (texte) => messageCourt(texte) };

function choisir(joueurId, matchId) {
  const deja = choixDe(joueurId, matchId);
  if (deja?.enVol) return;
  if (deja) {
    retirerAussitot(etat.choix, deja, () => api.retirerJoueurChoisi(deja.id), retours);
  } else {
    ajouterAussitot(etat.choix, { joueur_id: joueurId, match_id: matchId },
      () => api.choisirJoueur(joueurId, matchId), retours);
  }
}

async function copier(choixId) {
  const complet = choixComplet(etat.choix.find((c) => c.id === choixId) ?? {});
  if (!complet) return;
  const { joueur, affiche } = complet;
  const texte = messagePour(modelePourJoueur(etat.modeles), {
    adversaire: adversaireDe(joueur, affiche), dateMatch: affiche.date,
  });
  try {
    await navigator.clipboard.writeText(texte);
    messageCourt(`Message pour ${joueur.nom} copié.`);
  } catch (erreur) {
    console.error('Copie impossible', erreur);
    messageCourt("Le message n'a pas pu être copié.");
  }
}

// L'ENVOI SE POSE D'ABORD, LE RÉSEAU SUIT : la base n'accepte la marque qu'une
// fois, donc un double clic ou un second onglet ne comptent pas deux messages.
async function noterEnvoye(choixId) {
  const complet = choixComplet(etat.choix.find((c) => c.id === choixId) ?? {});
  if (!complet || complet.choix.enVol || complet.choix.envoye_le) return;
  const { choix, joueur, affiche } = complet;
  choix.enVol = true;
  choix.envoye_le = new Date().toISOString();
  dessinerLesListes();
  hote?.querySelector(`[data-jds-carte="${choixId}"]`)?.focus({ preventScroll: true });

  let marque = null;
  try {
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
    Object.assign(contact, aJour);
    surEnvoi();
    messageCourt(`Message à ${joueur.nom} noté dans ton réseau.`);
  } catch (erreur) {
    console.error('Envoi impossible à noter', erreur);
    choix.envoye_le = null;
    if (marque) await api.retirerLaMarque(choix.id).catch((souci) => console.error('Marque restée posée', souci));
    messageCourt("L'envoi n'a pas pu être noté.");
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
  if ('jdsRecharger' in dataset) { etat.echec = false; dessiner(); charger(); }
  else if (dataset.jdsCopier) copier(dataset.jdsCopier);
  else if (dataset.jdsEnvoye) noterEnvoye(dataset.jdsEnvoye);
  else if (dataset.jdsChercher) {
    const affiche = etat.affiches.find((a) => a.id === dataset.jdsChercher);
    if (affiche) chercher(affiche);
  } else if (dataset.jdsDivision) {
    etat.division = dataset.jdsDivision;
    dessiner();
    hote.querySelector(`[data-jds-division="${etat.division}"]`)?.focus();
  } else if ('jdsEquipe' in dataset || dataset.jdsTri) {
    if (dataset.jdsTri) etat.tri = dataset.jdsTri;
    else etat.equipe = dataset.jdsEquipe;
    // Les puces changent d'état sans se redessiner : le focus reste dessus.
    for (const puce of cible.parentElement.querySelectorAll('.car-puce')) {
      puce.classList.toggle('actif', puce === cible);
      puce.setAttribute('aria-pressed', String(puce === cible));
    }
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
    hote.querySelector('[data-jds-outils]').innerHTML = outils();
    dessinerLesListes();
  } else if (dataset.jdsChoisir) choisir(dataset.jdsChoisir, dataset.jdsPour);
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
  if ('jdsCherche' in evenement.target.dataset) {
    etat.cherche = evenement.target.value;
    dessinerLesListes();
  } else evenement.target.setCustomValidity?.('');
}

// `toggle` ne remonte pas : on l'attrape en capture. Le pli survit aux redessins.
function auPli(evenement) {
  if ('jdsContacts' in evenement.target.dataset) etat.contactsReplies = !evenement.target.open;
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
    hote.addEventListener('toggle', auPli, true);
    dessiner();
    if (Date.now() - etat.chargeLe > RELIRE_APRES_MS) charger();
    else programmerLeSuivi();
  },
};
