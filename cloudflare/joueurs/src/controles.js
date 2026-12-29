// Les contrôles des « joueurs de la semaine » (docs/joueurs-spec.md) — sans
// réseau, sans réserve KV, sans session : `node tools/essai-worker-joueurs.mjs`
// les éprouve hors ligne, avec des joueurs inventés.
//
// CLAUDE PEUT VARIER D'UNE SEMAINE À L'AUTRE, CE FICHIER NON. C'est lui qui
// garantit ce qui arrive au hub, jamais la consigne.
//
// Les messages de refus disent OÙ est l'erreur (« clubs[0].joueurs[3] »), jamais
// un nom ni un compte : ils repartent vers la routine et se relisent à l'écran.

import { adresseInstagram, cleDuNom, compteInstagram, statutAge } from '../../../js/joueurs-regles.js';

// À monter en même temps que la version de docs/consigne-routine-joueurs.md.
export const VERSION_CONSIGNE = 4;
export const DELAI_RECHERCHE_MS = 30 * 60 * 1000;

const MATCHS_ATTENDUS = 5;
const JOUEURS_ATTENDUS = 14;
const JOUEURS_MAX = 60;
const COMPTES_MAX = 150;
const TEXTE_FIRE_MAX = 65536;   // la limite de /fire
const CHANGEMENTS_TARDIFS = 6;  // une minute de trop par changement après la 90e
const ETATS = ['confirme', 'a_verifier', 'introuvable'];

// --- Les briques ------------------------------------------------------------

const estObjet = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const estTexte = (v, max) =>
  typeof v === 'string' && v.trim() !== '' && v.length <= max && !/[\u0000-\u001f\u007f\u2028\u2029]/.test(v);

export const estUnIdentifiant = (v) =>
  typeof v === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(v);

export function estUneDate(v) {
  if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const d = new Date(v + 'T00:00:00Z');
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v;   // refuse le 31 février
}

const jourUTC = (ms) => new Date(ms).toISOString().slice(0, 10);

// `adresseInstagram` accepte aussi un simple « @nom », fait pour ce que Noé
// colle. Ici on exige une vraie adresse https.
function lienInstagram(v) {
  return typeof v === 'string' && /^https:\/\/(www\.)?instagram\.com\//i.test(v) ? adresseInstagram(v) : null;
}

// Exactement ces champs : ni un de moins, ni un de plus.
function champsExacts(objet, champs, ou, erreurs) {
  if (!estObjet(objet)) {
    erreurs.push(`${ou} : un objet est attendu`);
    return false;
  }
  const manquants = champs.filter((c) => !Object.hasOwn(objet, c));
  const enTrop = Object.keys(objet).filter((c) => !champs.includes(c)).length;
  if (manquants.length) erreurs.push(`${ou} : champ manquant (${manquants.join(', ')})`);
  if (enTrop) erreurs.push(`${ou} : ${enTrop} champ(s) en trop, attendus : ${champs.join(', ')}`);
  return !manquants.length && !enTrop;
}

// --- La demande du site -------------------------------------------------------

// Un nom de club part dans le texte lu par Claude : des lettres, des chiffres et
// la ponctuation d'un nom, rien qui puisse ressembler à une consigne ou à une ligne.
const estUnNom = (v, max) => estTexte(v, max) && /^[\p{L}\p{M}\p{N} .,'’&()/-]+$/u.test(v);

export function controlerDemande(corps, maintenant = Date.now()) {
  const erreurs = [];
  const champs = ['recherche_id', 'club_domicile', 'club_exterieur', 'date_match', 'comptes_connus'];
  if (!champsExacts(corps, champs, 'demande', erreurs)) return { erreurs };

  if (!estUnIdentifiant(corps.recherche_id)) erreurs.push('recherche_id : identifiant invalide');
  for (const champ of ['club_domicile', 'club_exterieur']) {
    if (!estUnNom(corps[champ], 60)) erreurs.push(`${champ} : nom de club invalide`);
  }
  if (!erreurs.length && cleDuNom(corps.club_domicile) === cleDuNom(corps.club_exterieur)) {
    erreurs.push('les deux clubs sont identiques');
  }

  // Un jour de marge : à minuit passé en France, il est encore la veille en UTC.
  const jour = 24 * 3600 * 1000;
  if (!estUneDate(corps.date_match)) erreurs.push('date_match : date invalide');
  else if (corps.date_match < jourUTC(maintenant - jour)) erreurs.push('date_match : ce match est passé');
  else if (corps.date_match > jourUTC(maintenant + 60 * jour)) erreurs.push('date_match : ce match est trop loin');

  const comptes = [];
  if (!Array.isArray(corps.comptes_connus) || corps.comptes_connus.length > COMPTES_MAX) {
    erreurs.push(`comptes_connus : une liste de ${COMPTES_MAX} comptes au plus est attendue`);
  } else {
    corps.comptes_connus.forEach((c, i) => {
      const ou = `comptes_connus[${i}]`;
      if (!champsExacts(c, ['nom', 'club', 'compte', 'etat'], ou, erreurs)) return;
      const compte = lienInstagram(c.compte);
      if (!estUnNom(c.nom, 80)) erreurs.push(`${ou} : nom invalide`);
      if (c.club !== corps.club_domicile && c.club !== corps.club_exterieur) erreurs.push(`${ou} : club inattendu`);
      if (!compte) erreurs.push(`${ou} : adresse Instagram invalide`);
      if (!['confirme', 'a_verifier'].includes(c.etat)) erreurs.push(`${ou} : état inconnu`);
      comptes.push({ nom: c.nom, club: c.club, compte, etat: c.etat });
    });
  }
  if (erreurs.length) return { erreurs };

  const demande = {
    recherche_id: corps.recherche_id,
    club_domicile: corps.club_domicile,
    club_exterieur: corps.club_exterieur,
    date_match: corps.date_match,
    comptes_connus: comptes,
  };
  if (texteDeLaRoutine(demande).length > TEXTE_FIRE_MAX) return { erreurs: ['comptes_connus : liste trop longue'] };
  return { erreurs, demande };
}

// Toujours les mêmes champs, dans le même ordre, un par ligne.
export function texteDeLaRoutine(d) {
  return [
    `recherche_id: ${d.recherche_id}`,
    `club_domicile: ${d.club_domicile}`,
    `club_exterieur: ${d.club_exterieur}`,
    `date_match: ${d.date_match}`,
    `comptes_connus: ${JSON.stringify(d.comptes_connus)}`,
  ].join('\n');
}

// Le même match, quel que soit l'identifiant de la recherche.
export const cleDuMatch = (d) =>
  `match:${d.date_match}:${cleDuNom(d.club_domicile)}:${cleDuNom(d.club_exterieur)}`;

// --- Le résultat de Claude ------------------------------------------------------

/**
 * Rend `{ erreurs, resultat }`. Une seule erreur et `resultat` est absent : on ne
 * garde jamais la moitié d'une recherche.
 */
export function controlerResultat(corps, demande, maintenant = Date.now()) {
  const erreurs = [];
  const alertes = [];
  const comptesRetires = [];

  if (!champsExacts(corps, ['version', 'recherche_id', 'clubs', 'problemes'], 'résultat', erreurs)) return { erreurs };
  if (corps.version !== VERSION_CONSIGNE) erreurs.push(`version : ${VERSION_CONSIGNE} est attendue`);
  if (corps.recherche_id !== demande.recherche_id) erreurs.push('recherche_id : ce n’est pas celui de l’adresse');
  if (!Array.isArray(corps.problemes) || corps.problemes.length > 200 || !corps.problemes.every((p) => estTexte(p, 2000))) {
    erreurs.push('problemes : une liste de phrases est attendue');
  }
  if (!Array.isArray(corps.clubs) || corps.clubs.length !== 2) {
    erreurs.push('clubs : deux clubs sont attendus');
    return { erreurs };
  }

  const attendus = [demande.club_domicile, demande.club_exterieur];
  const vus = new Map();        // les joueurs déjà rencontrés, les deux clubs ensemble
  const parClub = new Map();
  corps.clubs.forEach((club, i) => {
    const ou = `clubs[${i}]`;
    if (!champsExacts(club, ['nom', 'matchs', 'joueurs'], ou, erreurs)) return;
    const nom = attendus.find((a) => typeof club.nom === 'string' && cleDuNom(a) === cleDuNom(club.nom));
    if (!nom) { erreurs.push(`${ou}.nom : ce club n’est pas dans le match demandé`); return; }
    if (parClub.has(nom)) { erreurs.push(`${ou}.nom : club en double`); return; }

    const matchs = controlerMatchs(club.matchs, ou, demande, maintenant, erreurs);
    const joueurs = controlerJoueurs(club.joueurs, matchs, ou, demande, vus, erreurs, alertes, comptesRetires, nom);
    parClub.set(nom, { nom, matchs, joueurs });
  });
  if (erreurs.length) return { erreurs };

  const clubs = attendus.map((nom) => parClub.get(nom));
  for (const club of clubs) {
    if (club.matchs.length < MATCHS_ATTENDUS) alertes.push(`${club.nom} : ${club.matchs.length} match(s) sur ${MATCHS_ATTENDUS}`);
    if (club.joueurs.length < JOUEURS_ATTENDUS) alertes.push(`${club.nom} : ${club.joueurs.length} joueurs seulement`);
    recompter(club, alertes);
  }
  if (corps.problemes.length) alertes.push(`${corps.problemes.length} problème(s) signalé(s) par la recherche`);

  // LE COMPTE RETIRÉ NE DOIT PAS REVENIR PAR UNE PHRASE : une remarque ou un
  // problème peut le citer. Voir `sansCompte`.
  for (const club of clubs) {
    for (const j of club.joueurs) {
      if (j.remarque) j.remarque = sansCompte(j.remarque, comptesRetires, j.statut_age !== 'majeur');
    }
  }
  return {
    erreurs,
    resultat: {
      version: corps.version,
      recherche_id: corps.recherche_id,
      date_match: demande.date_match,
      clubs,
      problemes: corps.problemes.map((p) => sansCompte(p, comptesRetires, true)),
      alertes,
      instagram_retires: comptesRetires.length,
    },
  };
}

function controlerMatchs(matchs, ouClub, demande, maintenant, erreurs) {
  if (!Array.isArray(matchs) || !matchs.length || matchs.length > MATCHS_ATTENDUS) {
    erreurs.push(`${ouClub}.matchs : de 1 à ${MATCHS_ATTENDUS} matchs sont attendus`);
    return [];
  }
  const dates = new Set();
  const propres = [];
  matchs.forEach((m, i) => {
    const ou = `${ouClub}.matchs[${i}]`;
    if (!champsExacts(m, ['date', 'adversaire', 'competition', 'total_minutes', 'controle', 'sources'], ou, erreurs)) return;
    if (!estUneDate(m.date)) erreurs.push(`${ou}.date : date invalide`);
    else if (m.date >= demande.date_match || m.date > jourUTC(maintenant)) erreurs.push(`${ou}.date : ce match n’a pas encore eu lieu`);
    else if (dates.has(m.date)) erreurs.push(`${ou}.date : deux matchs le même jour`);
    dates.add(m.date);
    if (!estTexte(m.adversaire, 80)) erreurs.push(`${ou}.adversaire : texte attendu`);
    if (!estTexte(m.competition, 80)) erreurs.push(`${ou}.competition : texte attendu`);
    if (m.total_minutes !== null && !Number.isInteger(m.total_minutes)) erreurs.push(`${ou}.total_minutes : nombre entier ou null attendu`);
    if (typeof m.controle !== 'boolean') erreurs.push(`${ou}.controle : true ou false attendu`);
    if (!Array.isArray(m.sources) || m.sources.length > 20 || !m.sources.every((s) => estTexte(s, 500) && /^https?:\/\/\S+$/.test(s))) {
      erreurs.push(`${ou}.sources : une liste d’adresses web est attendue`);
    }
    propres.push({ ...m });
  });
  return propres;
}

function controlerJoueurs(joueurs, matchs, ouClub, demande, vus, erreurs, alertes, comptesRetires, nomClub) {
  if (!Array.isArray(joueurs) || !joueurs.length || joueurs.length > JOUEURS_MAX) {
    erreurs.push(`${ouClub}.joueurs : de 1 à ${JOUEURS_MAX} joueurs sont attendus`);
    return [];
  }
  const champs = ['nom', 'poste', 'date_naissance', 'statut_age', 'minutes', 'instagram', 'instagram_etat', 'remarque'];
  const dates = matchs.map((m) => m.date);
  const comptes = new Map();
  const propres = [];

  joueurs.forEach((j, i) => {
    const ou = `${ouClub}.joueurs[${i}]`;
    if (!champsExacts(j, champs, ou, erreurs)) return;
    if (!estTexte(j.nom, 80) || !cleDuNom(j.nom)) { erreurs.push(`${ou}.nom : texte attendu`); return; }
    if (j.poste !== null && !estTexte(j.poste, 60)) erreurs.push(`${ou}.poste : texte ou null attendu`);
    if (j.remarque !== null && !estTexte(j.remarque, 2000)) erreurs.push(`${ou}.remarque : texte sur une ligne ou null attendu`);
    if (!['majeur', 'mineur', 'inconnu'].includes(j.statut_age)) erreurs.push(`${ou}.statut_age : valeur inconnue`);
    if (j.instagram_etat !== null && !ETATS.includes(j.instagram_etat)) erreurs.push(`${ou}.instagram_etat : valeur inconnue`);

    // Une date impossible n'est pas une date inconnue : on ne devine pas l'âge.
    const naissance = j.date_naissance;
    if (naissance !== null) {
      const an = estUneDate(naissance) ? Number(demande.date_match.slice(0, 4)) - Number(naissance.slice(0, 4)) : null;
      if (an === null || an < 13 || an > 55) { erreurs.push(`${ou}.date_naissance : date invalide`); return; }
    }

    // Même nom, et même date de naissance ou l'une des deux inconnue : c'est le
    // même joueur. Deux homonymes nés à des dates différentes sont deux joueurs.
    const cle = cleDuNom(j.nom);
    const memes = vus.get(cle) ?? [];
    if (memes.some((d) => d === null || naissance === null || d === naissance)) erreurs.push(`${ou} : joueur en double`);
    vus.set(cle, [...memes, naissance]);

    if (!estObjet(j.minutes)) {
      erreurs.push(`${ou}.minutes : une minute par date de match est attendue`);
    } else {
      const recues = Object.keys(j.minutes);
      if (recues.length !== dates.length || !dates.every((d) => Object.hasOwn(j.minutes, d))) {
        erreurs.push(`${ou}.minutes : les dates doivent être exactement celles des matchs du club`);
      }
      if (!Object.values(j.minutes).every((v) => v === null || (Number.isInteger(v) && v >= 0 && v <= 120))) {
        erreurs.push(`${ou}.minutes : nombre entier de 0 à 120, ou null`);
      }
    }

    // L'ÂGE SE RECALCULE ICI, au jour du match. Et si Claude dit « mineur » d'un
    // joueur que sa date rend majeur, l'un des deux se trompe : pas de lien.
    const age = statutAge(naissance, demande.date_match);
    let instagram = null;
    let etat = null;
    if (age !== 'majeur' || j.statut_age !== 'majeur') {
      if (j.instagram !== null) comptesRetires.push(compteCite(j.instagram));
      if (age !== j.statut_age) alertes.push(`${nomClub} : l’âge annoncé d’un joueur ne correspond pas à sa date de naissance`);
    } else {
      etat = j.instagram_etat;
      if (j.instagram !== null) {
        instagram = lienInstagram(j.instagram);
        if (!instagram) erreurs.push(`${ou}.instagram : adresse d’un profil instagram.com attendue`);
        else {
          const compte = compteInstagram(instagram).toLowerCase();
          if (comptes.has(compte)) alertes.push(`${nomClub} : deux joueurs ont le même Instagram`);
          comptes.set(compte, true);
        }
      }
      if ((j.instagram !== null) !== ['confirme', 'a_verifier'].includes(etat)) {
        erreurs.push(`${ou}.instagram_etat : ne correspond pas à la présence d’un compte`);
      }
    }

    propres.push({
      nom: j.nom.trim(), poste: j.poste, date_naissance: naissance, statut_age: age,
      minutes: estObjet(j.minutes) ? { ...j.minutes } : {}, instagram, instagram_etat: etat, remarque: j.remarque,
    });
  });
  return propres;
}

// Le total par match, recompté. Un carton rouge fait baisser le total, et le
// résultat ne dit pas s'il y en a eu un : on affiche donc « minutes à vérifier »
// plutôt que de croire la recherche sur parole.
function recompter(club, alertes) {
  for (const m of club.matchs) {
    const minutes = club.joueurs.map((j) => j.minutes[m.date]);
    const total = minutes.reduce((somme, v) => somme + (v ?? 0), 0);
    const attendu = minutes.some((v) => v > 90) ? 1320 : 990;
    const juste = !minutes.includes(null) && total >= attendu && total <= attendu + CHANGEMENTS_TARDIFS;
    if (!juste) alertes.push(`${club.nom}, ${m.date} : ${total} minutes pour ${attendu} attendues`);
    else if (m.total_minutes !== total) alertes.push(`${club.nom}, ${m.date} : le total annoncé était faux`);
    m.total_minutes = total;
    m.controle = m.controle && juste;
  }
}

const compteCite = (v) =>
  compteInstagram(typeof v === 'string' ? v : '') ?? String(v).split('/').filter(Boolean).pop() ?? '';

// Retire les comptes déjà ôtés d'un joueur, où qu'ils soient cités ; et, quand on
// ne sait pas de qui parle la phrase (`tout`), toute adresse et tout « @compte ».
function sansCompte(phrase, retires, tout) {
  let texte = phrase;
  if (tout) {
    texte = texte
      .replace(/(?:https?:\/\/)?(?:www\.|m\.)?instagram\.com\/[^\s,;)]*/gi, '[compte retiré]')
      .replace(/@[A-Za-z0-9._]+/g, '[compte retiré]');
  }
  for (const compte of retires) {
    if (compte.length < 3) continue;
    const motif = compte.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    texte = texte.replace(new RegExp(`(?<![A-Za-z0-9._])${motif}(?![A-Za-z0-9_])`, 'gi'), '[compte retiré]');
  }
  return texte;
}
