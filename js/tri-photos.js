// CE QUE LE HUB PROPOSE POUR UNE PHOTO (25 novembre 2026, demande de Noé : « tri
// automatique… et fais les propositions dans la pile »).
//
// Ce module ne touche ni au réseau, ni au DOM (sauf la toile qui mesure une
// image) : les règles s'éprouvent seules, par tools/essai-tri-photos.mjs.
//
// IL PROPOSE, NOÉ ACCEPTE. Deux degrés :
//   — SÛRE (`arme`) : acceptée en glissant « Trié », sauf si on la touche ;
//   — PISTE : offerte, posée seulement si on la touche.

// --- Le flou de mouvement ------------------------------------------------------------------
//
// Un filé laisse des traits DANS UNE MÊME DIRECTION, sur toute l'image, et peu
// de netteté. Trois mesures par carreaux de 24 px :
//   — `coherence` : dans chaque carreau, les traits vont-ils dans un seul sens ?
//   — `accord`    : ce sens est-il le même d'un carreau à l'autre ?
//   — `nettete`   : les carreaux les plus nets le sont-ils vraiment ?
// Mesuré sur les 216 photos étiquetées : 4 des 5 flous reconnus, aucune fausse
// alerte. Le cinquième n'a pas de direction — un zoom, un tremblé —, et cette
// mesure ne sait pas le voir.
const CARREAU = 24;

export function mesurerLeFlou(source, largeur, hauteur) {
  const k = Math.min(1, 480 / Math.max(largeur, hauteur));
  const w = Math.max(1, Math.round(largeur * k));
  const h = Math.max(1, Math.round(hauteur * k));
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(source, 0, 0, w, h);
  const { data } = ctx.getImageData(0, 0, w, h);
  const gris = new Float32Array(w * h);
  for (let i = 0; i < gris.length; i++) gris[i] = 0.299 * data[4 * i] + 0.587 * data[4 * i + 1] + 0.114 * data[4 * i + 2];
  return mesurerLesGris(gris, w, h);
}

export function mesurerLesGris(g, w, h) {
  let moyenne = 0;
  for (const v of g) moyenne += v;
  moyenne /= g.length;
  let variance = 0;
  for (const v of g) variance += (v - moyenne) ** 2;
  const contraste = Math.sqrt(variance / g.length);

  const carreaux = [];
  for (let by = 1; by + CARREAU < h - 1; by += CARREAU) {
    for (let bx = 1; bx + CARREAU < w - 1; bx += CARREAU) {
      let a = 0, b = 0, q = 0;
      for (let y = by; y < by + CARREAU; y++) {
        for (let x = bx; x < bx + CARREAU; x++) {
          const i = y * w + x;
          const gx = (g[i + 1] - g[i - 1]) / 2;
          const gy = (g[i + w] - g[i - w]) / 2;
          a += gx * gx;
          b += gy * gy;
          q += gx * gy;
        }
      }
      carreaux.push({
        energie: Math.sqrt((a + b) / (CARREAU * CARREAU)),
        coherence: Math.hypot(a - b, 2 * q) / (a + b + 1e-6),
        angle: 0.5 * Math.atan2(2 * q, a - b),
      });
    }
  }
  if (!carreaux.length) return { coherence: 0, accord: 0, nettete: 1 };
  const utiles = carreaux.filter((x) => x.energie > 2);
  let cx = 0, cy = 0;
  for (const x of utiles) {
    cx += x.coherence * Math.cos(2 * x.angle);
    cy += x.coherence * Math.sin(2 * x.angle);
  }
  const coherences = utiles.map((x) => x.coherence).sort((p, q) => p - q);
  const energies = carreaux.map((x) => x.energie).sort((p, q) => p - q);
  return {
    coherence: coherences[coherences.length >> 1] ?? 0,
    accord: utiles.length ? Math.hypot(cx, cy) / utiles.length : 0,
    nettete: energies[Math.floor(energies.length * 0.95)] / (contraste + 1),
  };
}

export const estUnFile = ({ coherence, accord, nettete }) =>
  coherence >= 0.5 && accord >= 0.39 && nettete <= 0.55;

// --- La pelouse (26 novembre 2026) ------------------------------------------------------
//
// LA PART DE VERT DE GAZON, sur une vignette réduite à 48 × 64 : un point est
// « pelouse » quand son vert passe nettement le rouge et le bleu. Le seuil de
// « prédominant » est la moitié de l'image.
export function partDeVert(source, largeur, hauteur) {
  const [w, h] = largeur > hauteur ? [64, 48] : [48, 64];
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(source, 0, 0, w, h);
  return partDeVertDesPixels(ctx.getImageData(0, 0, w, h).data);
}
export function partDeVertDesPixels(d) {
  let vert = 0;
  for (let i = 0; i < d.length; i += 4) if (d[i + 1] > d[i] * 1.08 && d[i + 1] > d[i + 2] * 1.12 && d[i + 1] > 30) vert++;
  return Math.round((vert / (d.length / 4)) * 100) / 100;
}
export const VERT_PREDOMINANT = 0.5;
const verte = (q) => (q?.vert ?? 0) > VERT_PREDOMINANT;

// DEPUIS LES TRIBUNES (règle de Noé) : la pelouse domine l'image, ET au moins une
// des deux photos d'avant ou des deux d'après, dans le même match, la montre
// aussi. Une seule photo verte, c'est souvent un gros plan de pied ; quand on
// est en tribune, on y reste. L'étiquette se POSE d'office, une fois par photo
// (`tribunes_lues`) : retirée, elle ne revient pas. Mesuré le 26 novembre 2026 : les 24 photos déjà
// étiquetées sont retrouvées, 176 au total.
export function depuisLesTribunes(p, photos) {
  if (!verte(p)) return false;
  const t = (q) => q.prise_le ?? '';
  const match = photos.filter((q) => (q.evenement_id ?? null) === (p.evenement_id ?? null))
    .sort((a, b) => t(a).localeCompare(t(b)) || String(a.nom ?? '').localeCompare(String(b.nom ?? ''), undefined, { numeric: true }));
  const k = match.indexOf(p);
  return [match[k - 2], match[k - 1], match[k + 1], match[k + 2]].some(verte);
}

// --- Les propositions ------------------------------------------------------------------------
//
// LA RAFALE : deux secondes d'écart au plus, dans le même match. Mesuré sur les
// paires déjà triées : même personne 125 fois sur 129, récit commun 26 sur 29.
// À cinq secondes, le récit tombe à une fois sur quatre : on ne va pas plus loin.
const ECART_RAFALE_MS = 2000;
const PISTES_MONTREES = 3;

const normal = (t) => String(t ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/** Les photos de la même rafale, la plus proche d'abord. */
export function rafaleDe(p, photos) {
  const t = Date.parse(p.prise_le ?? '');
  if (Number.isNaN(t)) return [];
  return photos
    .filter((q) => q !== p && (q.evenement_id ?? null) === (p.evenement_id ?? null))
    .map((q) => ({ q, d: Math.abs(Date.parse(q.prise_le ?? '') - t) }))
    .filter(({ d }) => d <= ECART_RAFALE_MS)
    .sort((a, b) => a.d - b.d)
    .map(({ q }) => q);
}

/**
 * Les personnes qu'on peut attendre sur un lot : celles déjà reconnues dans ce
 * match, les plus vues d'abord, puis celle que nomme son titre.
 * UNE PISTE, jamais une certitude : dans un match consacré à un joueur, il n'est
 * que sur la moitié des photos.
 */
export function personnesDuMatch(evenementId, titre, photos, personnes) {
  const vues = new Map();
  if (evenementId) {
    for (const q of photos) {
      if (q.evenement_id !== evenementId) continue;
      for (const id of q.personnes ?? []) vues.set(id, (vues.get(id) ?? 0) + 1);
    }
  }
  const nommees = personnes.filter((c) => c.nom && normal(titre).includes(normal(c.nom))).map((c) => c.id);
  return [...new Set([...[...vues].sort((a, b) => b[1] - a[1]).map(([id]) => id), ...nommees])]
    .filter((id) => personnes.some((c) => c.id === id))
    .slice(0, PISTES_MONTREES);
}

/**
 * @returns {{ quoi: 'etiquettes'|'personnes', id: string, nom: string, arme: boolean, pourquoi: string }[]}
 */
export function propositionsPour(p, { photos, etiquettes, personnes }) {
  const sorties = [];
  const ajouter = (quoi, id, nom, arme, pourquoi) => {
    if (!nom || p[quoi].has(id) || sorties.some((s) => s.quoi === quoi && s.id === id)) return;
    sorties.push({ quoi, id, nom, arme, pourquoi });
  };
  const parId = new Map(etiquettes.map((e) => [e.id, e]));
  const nomDe = (id) => personnes.find((c) => c.id === id)?.nom;
  const deFamille = (q, famille) => [...q.etiquettes].filter((id) => parId.get(id)?.famille === famille);
  const flou = etiquettes.find((e) => e.famille === 'style' && normal(e.nom) === 'flou de mouvement');

  // CE QU'ON A DÉJÀ DIT NE SE REDIT PAS : une photo qui a son récit n'en reçoit
  // pas un second, et pareil pour qui est dessus.
  const rafale = rafaleDe(p, photos);
  if (!deFamille(p, 'recit').length) {
    const source = rafale.find((q) => deFamille(q, 'recit').length);
    for (const id of source ? deFamille(source, 'recit') : []) ajouter('etiquettes', id, parId.get(id).nom, true, 'rafale');
  }
  if (!p.personnes.size) {
    const source = rafale.find((q) => q.personnes.size);
    for (const id of source?.personnes ?? []) ajouter('personnes', id, nomDe(id), true, 'rafale');
  }
  if (p.flou_mouvement && flou) ajouter('etiquettes', flou.id, flou.nom, true, 'image');
  if (!p.personnes.size && !sorties.some((s) => s.quoi === 'personnes')) {
    for (const id of personnesDuMatch(p.evenement_id, p.evenement?.titre, photos, personnes)) {
      ajouter('personnes', id, nomDe(id), false, 'match');
    }
  }
  return sorties;
}

// --- Les piles de rafales (25 novembre 2026) ---------------------------------------------------
//
// Une rafale repliée en une photo. Elle se chaîne : chaque photo à deux secondes
// au plus de la précédente, dans le même match. Deux photos suffisent.
export function rafalesDe(photos) {
  const parMatch = new Map();
  for (const p of photos) {
    if (Number.isNaN(Date.parse(p.prise_le ?? ''))) continue;
    const cle = p.evenement_id ?? '';
    if (!parMatch.has(cle)) parMatch.set(cle, []);
    parMatch.get(cle).push(p);
  }
  const rafales = new Map();
  const fermer = (suite) => { if (suite.length > 1) for (const p of suite) rafales.set(p.id, suite); };
  for (const liste of parMatch.values()) {
    liste.sort((a, b) => Date.parse(a.prise_le) - Date.parse(b.prise_le));
    let suite = [];
    for (const p of liste) {
      if (suite.length && Date.parse(p.prise_le) - Date.parse(suite.at(-1).prise_le) > ECART_RAFALE_MS) {
        fermer(suite);
        suite = [];
      }
      suite.push(p);
    }
    fermer(suite);
  }
  return rafales;
}

// LA COUVERTURE D'UNE PILE : la mieux notée ; à égalité, la première prise.
export const couvertureDe = (rafale) => rafale.reduce((m, p) => ((p.note ?? 0) > (m.note ?? 0) ? p : m));

/** La liste à montrer : une pile repliée n'y laisse que sa couverture, à la place de la première qu'on rencontre. */
export function empiler(liste, ouvertes) {
  const rafales = rafalesDe(liste);
  const vues = new Set();
  const sortie = [];
  for (const p of liste) {
    const rafale = rafales.get(p.id);
    if (!rafale) { sortie.push({ p, rafale: null }); continue; }
    const cle = rafale[0].id;
    if (ouvertes.has(cle)) { sortie.push({ p, rafale, cle, ouverte: true }); continue; }
    if (vues.has(cle)) continue;
    vues.add(cle);
    sortie.push({ p: couvertureDe(rafale), rafale, cle, ouverte: false });
  }
  return sortie;
}

// --- Les infos de prise de vue, en clair ---------------------------------------------------------
export function priseEnClair(x) {
  if (!x) return [];
  const net = (n, d = 1) => String(Math.round(n * 10 ** d) / 10 ** d).replace('.', ',');
  const reglages = [
    x.vitesse ? (x.vitesse >= 0.3 ? `${net(x.vitesse)} s` : `1/${Math.round(1 / x.vitesse)} s`) : null,
    x.ouverture ? `f/${net(x.ouverture)}` : null,
    x.iso ? `ISO ${x.iso}` : null,
    x.focale ? `${Math.round(x.focale)} mm` : null,
  ].filter(Boolean).join(' · ');
  return [reglages, [x.appareil, x.objectif].filter(Boolean).join(' · ')].filter(Boolean);
}

// --- Les collections intelligentes (25 novembre 2026) --------------------------------------------
//
// Une collection est un FILTRE QUI A UN NOM : elle ne contient aucune photo, sa
// règle les retrouve. Les filtres vivent en `Set` à l'écran et en listes en base.
const FAMILLES_FILTRE = ['mois', 'competitions', 'matchs', 'formats', 'etiquettes', 'personnes'];

export function regleDe(f) {
  const r = {};
  for (const cle of FAMILLES_FILTRE) if (f[cle]?.size) r[cle] = [...f[cle]].sort();
  if (f.note) r.note = f.note;
  if (f.jamais) r.jamais = true;
  if (f.atrier) r.atrier = true;
  if (f.depuis) r.depuis = f.depuis;
  return r;
}

// `existe(famille, id)` écarte une étiquette ou une personne supprimée depuis :
// sans ça, la collection ne trouverait plus jamais rien, sans dire pourquoi.
export function filtresDe(regle, existe = () => true) {
  const f = {};
  for (const cle of FAMILLES_FILTRE) f[cle] = new Set((regle?.[cle] ?? []).filter((x) => existe(cle, x)));
  return { ...f, note: regle?.note ?? 0, jamais: Boolean(regle?.jamais), atrier: Boolean(regle?.atrier), depuis: regle?.depuis ?? null };
}

export const memeRegle = (a, b) => JSON.stringify(regleDe(filtresDe(a))) === JSON.stringify(regleDe(filtresDe(b)));

// DES DATES QUI AVANCENT TOUTES SEULES : « ce mois-ci » ne veut pas dire novembre.
export const PERIODES = { mois: 'Ce mois-ci', j30: '30 derniers jours', j90: '3 derniers mois', an: 'Cette année' };
export function dansLaPeriode(iso, depuis, maintenant = new Date()) {
  if (!depuis) return true;
  const t = Date.parse(iso ?? '');
  if (Number.isNaN(t)) return false;
  const debut = depuis === 'mois' ? new Date(maintenant.getFullYear(), maintenant.getMonth(), 1)
    : depuis === 'an' ? new Date(maintenant.getFullYear(), 0, 1)
      : new Date(maintenant.getTime() - (depuis === 'j30' ? 30 : 90) * 864e5);
  return t >= debut.getTime();
}

// --- Le carrousel automatique d'un match (11 décembre 2026) -------------------------------------
//
// Demande de Noé : « une option pour créer un carrousel de manière automatique
// pour un match, en reprenant les photos les mieux notées et en prenant au moins
// tel et tel catégorie de ce que ça raconte ; le carrousel se construit ensuite
// tout seul, les photos dans l'ordre où elles ont été prises ».
//   1. LES EXIGENCES D'ABORD : pour chaque étiquette demandée, ses meilleures
//      photos, autant qu'il en faut — sans quoi une étiquette rare serait
//      toujours chassée par les dix meilleures notes ;
//   2. puis LES MIEUX NOTÉES jusqu'au compte ;
//   3. UNE SEULE PHOTO PAR RAFALE : dix vues du même geste ne racontent rien ;
//   4. puis L'ORDRE DE LA PRISE, qui est l'ordre du match.
// LES EXCLUSIONS passent avant tout (même jour, seconde demande : « la
// possibilité d'exclure des étiquettes, notamment les photos où tel joueur
// apparaît ») : une photo qui porte une étiquette ou une personne exclue ne
// concourt pas, même pour une exigence.
// Pur : ni réseau ni écran, éprouvé par tools/essai-tri-photos.mjs.
const prise = (p) => { const t = Date.parse(p.prise_le ?? ''); return Number.isNaN(t) ? Infinity : t; };

export function carrouselAutomatique(photos, { taille = 10, exigences = [], exclusions = [] } = {}) {
  const exclues = new Set(exclusions);
  const gardees = exclues.size
    ? photos.filter((p) => ![...(p.etiquettes ?? []), ...(p.personnes ?? [])].some((id) => exclues.has(id)))
    : photos;
  const rafales = rafalesDe(gardees);
  const meilleures = [...gardees].sort((a, b) => (b.note ?? 0) - (a.note ?? 0)
    || prise(a) - prise(b) || String(a.nom ?? '').localeCompare(String(b.nom ?? '')));
  const prises = new Set();
  const rafalesPrises = new Set();
  const choisies = [];
  const libre = (p) => !prises.has(p.id) && !rafalesPrises.has(rafales.get(p.id)?.[0]?.id ?? p.id);
  const prendre = (p) => {
    prises.add(p.id);
    rafalesPrises.add(rafales.get(p.id)?.[0]?.id ?? p.id);
    choisies.push(p);
  };
  const manques = [];
  for (const { id, nombre } of exigences) {
    let eu = choisies.filter((p) => p.etiquettes?.has?.(id)).length;
    for (const p of meilleures) {
      if (eu >= nombre || choisies.length >= taille) break;
      if (p.etiquettes?.has?.(id) && libre(p)) { prendre(p); eu += 1; }
    }
    if (eu < nombre) manques.push({ id, voulu: nombre, eu });
  }
  for (const p of meilleures) {
    if (choisies.length >= taille) break;
    if (libre(p)) prendre(p);
  }
  choisies.sort((a, b) => prise(a) - prise(b) || String(a.nom ?? '').localeCompare(String(b.nom ?? '')));
  return { photos: choisies, manques };
}

// --- Le post qu'on prépare (21 décembre 2026) ----------------------------------------------------
//
// Demande de Noé : choisir des photos d'un match à l'autre, et « voir ce qui a
// été sélectionné, ce qui peut manquer ». Le bilan dit ce que le choix raconte
// déjà, et ce que la photothèque a en réserve et qu'il ne raconte pas. Il
// SIGNALE, il ne juge pas : un post de portraits n'a pas besoin d'un but.
export function bilanDuPost(photos, { toutes = [], etiquettes = [] } = {}) {
  const compter = (liste, ids) => {
    const m = new Map();
    for (const p of liste) for (const id of ids(p)) m.set(id, (m.get(id) ?? 0) + 1);
    return m;
  };
  const dedans = compter(photos, (p) => p.etiquettes ?? []);
  const reserve = compter(toutes, (p) => p.etiquettes ?? []);
  const recit = etiquettes.filter((e) => e.famille === 'recit').sort((a, b) => (a.ordre ?? 0) - (b.ordre ?? 0));
  // Les doublons : ce qu'une rafale compte au-delà d'une photo.
  const vues = new Set();
  let doublons = 0;
  for (const suite of rafalesDe(photos).values()) {
    if (vues.has(suite[0].id)) continue;
    vues.add(suite[0].id);
    doublons += suite.length - 1;
  }
  return {
    presentes: recit.filter((e) => dedans.get(e.id)).map((e) => ({ id: e.id, nom: e.nom, n: dedans.get(e.id) })),
    absentes: recit.filter((e) => !dedans.get(e.id) && reserve.get(e.id)).map((e) => ({ id: e.id, nom: e.nom, n: reserve.get(e.id) })),
    matchs: [...compter(photos, (p) => [p.evenement_id ?? null])].map(([id, n]) => ({ id, n })).sort((a, b) => b.n - a.n),
    personnes: [...compter(photos, (p) => p.personnes ?? [])].map(([id, n]) => ({ id, n })).sort((a, b) => b.n - a.n),
    formats: compter(photos, (p) => (p.format ? [p.format] : [])),
    doublons,
  };
}
