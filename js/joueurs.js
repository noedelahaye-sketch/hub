// Les joueurs de la semaine — `#yuno/joueurs` (29 décembre 2026,
// docs/joueurs-spec.md).
//
// Noé choisit ses affiches du week-end, voit les joueurs des deux équipes avec
// leurs minutes et leur Instagram, et coche ceux qu'il va contacter. L'écran NE
// LANCE PAS ENCORE la recherche (étapes 2 et 3) et n'aide pas encore à écrire
// (étape 4) : il ne montre donc aucun bouton pour ça.
//
// Il se monte dans un hôte que le site réécrit à chaque rendu, comme le
// carrousel : son état vit ici, au niveau du module.

import * as api from './api.js';
import { depuisDateISO, echapper, echeanceLisible } from './format.js';
import { messageCourt } from './bulle.js';
import { modifierAussitot, retirerAussitot, ajouterAussitot } from './ecriture.js';
import { LOGOS_CLUBS } from './logos-clubs.js';
import {
  adresseInstagram,
  ageLe,
  cleDuNom,
  compteInstagram,
  derniersMatchs,
  jourDuMatch,
  minutesDuJoueur,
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

const etat = {
  charge: false,
  echec: false,
  chargeLe: 0,
  affiches: [],      // { id, date, journee, division, clubs: [{ pisteId, nom }] }
  joueurs: [],
  recherches: [],
  choix: [],
  contacts: [],
  selection: null,   // Set d'identifiants de matchs ; null = pas encore décidé
  division: 'ligue1',
  equipe: '',
  tri: 'total',
  cherche: '',
  collage: null,     // le joueur dont on colle l'Instagram
};

let hote = null;
let enCours = null;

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
      const [matchs, pistes, contacts] = await Promise.all([
        affichesDeLaSemaine(), api.pistesToutes(), api.contactsTous(),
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
      const [joueurs, recherches, choix] = await Promise.all([
        api.joueursDesClubs([...new Set(clubs)]),
        api.recherchesDesMatchs(ids),
        api.joueursChoisis(ids),
      ]);
      Object.assign(etat, {
        affiches, joueurs, recherches, choix, contacts,
        charge: true, echec: false, chargeLe: Date.now(),
      });
      // À la première visite, on ouvre ce qui a déjà ses joueurs.
      etat.selection ??= new Set(affiches.filter((a) => rechercheDe(a)?.etat === 'terminee').map((a) => a.id));
      const divisions = new Set(affiches.map((a) => a.division));
      if (!divisions.has(etat.division)) etat.division = [...divisions][0] ?? 'ligue1';
    } catch (erreur) {
      console.error('Chargement des joueurs de la semaine impossible', erreur);
      etat.echec = true;
    } finally {
      enCours = null;
      dessiner();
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

// La fiche du réseau, si elle existe : par son lien, sinon par son nom.
function contactDe(joueur) {
  return etat.contacts.find((c) => c.id === joueur.contact_id)
    ?? etat.contacts.find((c) => c.type === 'joueur' && cleDuNom(c.nom) === joueur.nom_cle)
    ?? null;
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
    .filter(({ minutes }) => minutes.total > 0 || minutes.detail.every((m) => m === null));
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

function listes() {
  const affiches = affichesChoisies();
  if (!affiches.length) return `<p class="vide">Choisis une affiche pour voir ses joueurs.</p>`;
  const choisis = new Set(
    etat.choix.filter((c) => etat.affiches.some((a) => a.id === c.match_id)).map((c) => c.joueur_id),
  ).size;
  return `
    <p class="jds-discret jds-compte-choisis" role="status">${choisis
      ? `<span class="chiffre">${choisis}</span> joueur${choisis > 1 ? 's' : ''} à contacter cette semaine`
      : 'Coche les joueurs que tu veux contacter'} · repère : 5 à 8</p>
    ${affiches
      .map((affiche) => ({ affiche, clubs: affiche.clubs.filter((c) => !etat.equipe || c.nom === etat.equipe) }))
      .filter(({ clubs }) => clubs.length)
      .map(({ affiche, clubs }) => `
        <section class="jds-bloc">
          <h2 class="jds-titre">${echapper(nomDe(affiche))}
            <span class="jds-discret">${echapper(jourDuMatch(affiche.date))}</span></h2>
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
    ? `${blocAffiches()}<div data-jds-outils>${outils()}</div><div data-jds-listes>${listes()}</div>`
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
  const cle = ['jdsChoisir', 'jdsColler', 'jdsConfirmer'].find((nom) => actif?.dataset[nom]);
  const { jdsPour } = actif?.dataset ?? {};
  const valeur = cle ? actif.dataset[cle] : null;
  zone.innerHTML = listes();
  if (!cle) return;
  [...zone.querySelectorAll('input, button')]
    .find((el) => el.dataset[cle] === valeur && (!jdsPour || el.dataset.jdsPour === jdsPour))
    ?.focus({ preventScroll: true });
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
  else if (dataset.jdsDivision) {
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

function auClavier(evenement) {
  if (evenement.key === 'Escape' && evenement.target.closest('[data-jds-collage]')) {
    evenement.stopPropagation();
    fermerLeCollage();
  }
}

export default {
  /** @param {HTMLElement} element */
  monter(element) {
    // L'hôte est neuf à chaque rendu du site : ses écouteurs le sont aussi.
    hote = element;
    hote.addEventListener('click', auClic);
    hote.addEventListener('change', auChangement);
    hote.addEventListener('submit', aLEnvoi);
    hote.addEventListener('input', aLaSaisie);
    hote.addEventListener('keydown', auClavier);
    dessiner();
    if (Date.now() - etat.chargeLe > RELIRE_APRES_MS) charger();
  },
};
