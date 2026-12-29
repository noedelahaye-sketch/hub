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
