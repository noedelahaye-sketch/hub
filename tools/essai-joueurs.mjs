// Les règles des joueurs de la semaine, hors écran : node tools/essai-joueurs.mjs
import assert from 'node:assert/strict';
import {
  adresseInstagram, ageLe, cleDuNom, compteInstagram, derniersMatchs,
  comptesConnus, dansLaListe, depuisCombien, jamaisPartie, messageDuResultat,
  minutesDuJoueur, planDEnregistrement, semaineDesAffiches, statutAge, trierLesJoueurs,
  MESSAGE_JOUEUR, clubDit, contactDuJoueur, ficheDuJoueur, jourDit, messagePour, modelePourJoueur,
} from '../js/joueurs-regles.js';
import { statutApresEnvoi } from '../js/envois.js';

let cas = 0;
const egal = (obtenu, attendu) => { assert.deepEqual(obtenu, attendu); cas += 1; };

egal(cleDuNom('Mohamed  Élyès-Ñandú'), 'mohamed elyes nandu');
egal(ageLe('2009-01-02', '2027-01-02'), 18);
egal(ageLe('2009-01-03', '2027-01-02'), 17);
egal(statutAge('2009-01-03', '2027-01-02'), 'mineur');
egal(statutAge('2009-01-02', '2027-01-02'), 'majeur');
egal(statutAge(null, '2027-01-02'), 'inconnu');

const PROFIL = 'https://www.instagram.com/un.compte_1/';
egal(adresseInstagram('https://www.instagram.com/un.compte_1/?igsh=abc'), PROFIL);
egal(adresseInstagram('instagram.com/un.compte_1'), PROFIL);
egal(adresseInstagram(' @un.compte_1 '), PROFIL);
egal(adresseInstagram('https://www.instagram.com/p/ABC123/'), null);
egal(adresseInstagram('https://exemple.com/instagram.com/un'), null);
egal(adresseInstagram('https://instagram.com.exemple.com/un'), null);
egal(adresseInstagram('javascript:alert(1)'), null);
egal(adresseInstagram('instagram.com'), null);
egal(adresseInstagram(''), null);
egal(compteInstagram(PROFIL), 'un.compte_1');
egal(compteInstagram('https://exemple.com/un'), null);

const temps = (date, minutes, controle = true) => ({ date, minutes, controle, adversaire: 'X' });
const a = { nom: 'A', temps: ['01', '02', '03', '04', '05', '06'].map((j) => temps(`2026-12-${j}`, 10)) };
const b = { nom: 'B', temps: [temps('2026-12-06', null, false), temps('2026-12-05', 90)] };
const matchs = derniersMatchs([a, b]);
egal(matchs.map((m) => m.date.slice(-2)), ['06', '05', '04', '03', '02']);
egal(matchs[0].controle, false);
egal(matchs[1].controle, true);
egal(minutesDuJoueur(a, matchs), { detail: [10, 10, 10, 10, 10], dernier: 10, total: 50, incomplet: false });
egal(minutesDuJoueur(b, matchs), { detail: [null, 90, null, null, null], dernier: null, total: 90, incomplet: true });
const lignes = [a, b].map((joueur) => ({ joueur, minutes: minutesDuJoueur(joueur, matchs) }));
egal(trierLesJoueurs(lignes).map((l) => l.joueur.nom), ['B', 'A']);
egal(trierLesJoueurs(lignes, 'dernier').map((l) => l.joueur.nom), ['A', 'B']);

egal(semaineDesAffiches(new Date(2026, 11, 28)), { debut: '2026-12-28', fin: '2027-01-03' });
egal(semaineDesAffiches(new Date(2027, 0, 3)), { debut: '2027-01-03', fin: '2027-01-03' });
egal(semaineDesAffiches(new Date(2026, 11, 28), 1), { debut: '2027-01-04', fin: '2027-01-10' });
// --- L'enregistrement d'une recherche : tout est inventé ------------------------
const J = '2027-01-02';
const D1 = '2026-12-20';
const D2 = '2026-12-13';
const lien = (n) => `https://www.instagram.com/faux.${n}/`;
const recu = (nom, plus = {}) => ({
  nom, poste: 'milieu', date_naissance: '2000-01-01', statut_age: 'majeur', minutes: { [D1]: 90, [D2]: 45 },
  instagram: null, instagram_etat: 'introuvable', remarque: null, ...plus,
});
const enBase = (id, nom, plus = {}) => ({
  id, nom, nom_cle: cleDuNom(nom), piste_id: 'p1', date_naissance: '2000-01-01', poste: null,
  instagram: null, instagram_etat: null, instagram_source: null, temps: [], ...plus,
});
const resultatDe = (...joueurs) => ({
  date_match: J, alertes: [], problemes: [],
  clubs: [{ nom: 'FC Alpha', joueurs, matchs: [D1, D2].map((date) => ({ date, adversaire: 'AS Gamma', competition: 'Ligue 1', controle: true, sources: ['https://exemple.com'] })) }],
});
const planifier = (joueurs, base = []) => {
  let n = 0;
  return planDEnregistrement(resultatDe(...joueurs), base, (nom) => ({ 'FC Alpha': 'p1' })[nom],
    { nouvelId: () => `neuf${++n}`, maintenant: 'maintenant' });
};

let plan = planifier([recu('Zed', { instagram: lien('zed'), instagram_etat: 'confirme' })]);
egal([plan.nouveaux.length, plan.fiches.length, plan.temps.length], [1, 0, 2]);
egal([plan.nouveaux[0].instagram, plan.nouveaux[0].instagram_source, plan.nouveaux[0].piste_id], [lien('zed'), 'recherche', 'p1']);
egal(plan.temps.map((l) => [l.joueur_id, l.date, l.minutes]), [['neuf1', D1, 90], ['neuf1', D2, 45]]);

// Rejouer le même résultat ne crée rien.
const garde = { ...plan.nouveaux[0], temps: plan.temps };
plan = planifier([recu('ZED', { instagram: lien('zed'), instagram_etat: 'confirme' })], [garde]);
egal([plan.nouveaux.length, plan.fiches[0].id, plan.instagrams.length], [0, 'neuf1', 0]);

// Ce que Noé a posé et tout compte confirmé sont intouchables.
for (const [quoi, avant] of [
  ['collé par Noé', { instagram: lien('a'), instagram_etat: 'confirme', instagram_source: 'main' }],
  ['confirmé par une recherche', { instagram: lien('a'), instagram_etat: 'confirme', instagram_source: 'recherche' }],
]) {
  for (const apres of [{ instagram: lien('b'), instagram_etat: 'confirme' }, {}, { date_naissance: null, instagram_etat: null }]) {
    egal(planifier([recu('Zed', apres)], [enBase('z', 'Zed', avant)]).instagrams, [], quoi);
  }
}
const instaDe = (avant, apres) => planifier([recu('Zed', apres)], [enBase('z', 'Zed', avant)]).instagrams[0]?.champs.instagram;
const DOUTE = { instagram: lien('a'), instagram_etat: 'a_verifier', instagram_source: 'recherche' };
egal(instaDe(DOUTE, { instagram: lien('b'), instagram_etat: 'confirme' }), lien('b'));
egal(instaDe(DOUTE, {}), undefined);
egal(instaDe({}, { instagram: lien('b'), instagram_etat: 'a_verifier' }), lien('b'));

// Un mineur n'a jamais de lien, même si le Worker en laissait passer un.
const ado = { date_naissance: '2010-01-01', instagram: lien('b'), instagram_etat: 'confirme' };
egal(planifier([recu('Zed', ado)]).nouveaux[0].instagram, null);
egal(planifier([recu('Zed', { ...ado, date_naissance: null })]).nouveaux[0].instagram, null);
egal(instaDe({ ...DOUTE, date_naissance: '2010-01-01' }, ado), null);
// Deux dates contradictoires : la plus jeune l'emporte, sans second joueur.
plan = planifier([recu('Zed', { instagram: lien('b'), instagram_etat: 'confirme' })], [enBase('z', 'Zed', { date_naissance: '2010-01-01' })]);
egal([plan.nouveaux.length, plan.fiches[0].date_naissance, plan.instagrams.length], [0, '2010-01-01', 0]);

// Reconnaître un joueur.
const memes = (r, base) => { const p = planifier([r].flat(), base); return [p.nouveaux.length, p.fiches.map((f) => f.id)]; };
egal(memes(recu('Zed'), [enBase('z', 'Zed', { piste_id: 'p9' })]), [0, ['z']], 'transféré');
egal(memes(recu('Zed'), [enBase('z', 'Zed', { date_naissance: null })]), [0, ['z']], 'date enfin connue');
egal(memes(recu('Zed', { date_naissance: null }), [enBase('z', 'Zed')]), [0, ['z']], 'date perdue');
egal(planifier([recu('Zed', { date_naissance: null })], [enBase('z', 'Zed')]).fiches[0].date_naissance, '2000-01-01');
egal(memes(recu('Zed', { date_naissance: null }), [enBase('z', 'Zed', { piste_id: 'p9' })]), [1, []], 'homonyme d’un autre club');
egal(memes([recu('Zed'), recu('Zed', { date_naissance: '1995-01-01' })], [enBase('z', 'Zed')]), [1, ['z']], 'deux homonymes');

// Une minute inconnue n'efface pas une minute connue, et reste `null` sinon.
const trou = recu('Zed', { minutes: { [D1]: null, [D2]: null } });
egal(planifier([trou], [enBase('z', 'Zed', { temps: [{ date: D1, minutes: 90 }] })]).temps.map((l) => [l.date, l.minutes]), [[D2, null]]);
assert.throws(() => planDEnregistrement({ ...resultatDe(recu('Zed')), clubs: [{ nom: 'Inconnu', joueurs: [], matchs: [] }] }, [], () => undefined, {})); cas += 1;

egal(comptesConnus([
  enBase('1', 'Un', DOUTE), enBase('2', 'Deux'), enBase('3', 'Trois', { ...DOUTE, date_naissance: '2010-01-01' }),
  enBase('4', 'Quatre', { ...DOUTE, piste_id: 'p9' }),
], [{ pisteId: 'p1', nom: 'FC Alpha' }], J), [{ nom: 'Un', club: 'FC Alpha', compte: lien('a'), etat: 'a_verifier' }]);
egal(messageDuResultat({ alertes: ['A', '2 problème(s) signalé(s) par la recherche'], problemes: ['B'] }), 'A\nB');
egal(messageDuResultat({ alertes: [], problemes: [] }), null);
const t0 = Date.parse('2027-01-01T10:00:00Z');
egal(depuisCombien('2027-01-01T10:00:00Z', t0 + 5000), 'lancée à l’instant');
egal(depuisCombien('2027-01-01T10:00:00Z', t0 + 7.5 * 60000), 'lancée il y a 7 min');
egal([1, 3].map((m) => jamaisPartie({ lancee_le: '2027-01-01T10:00:00Z' }, t0 + m * 60000)), [false, true]);

const surListe = (temps) => {
  const joueur = { temps };
  const m5 = [{ date: D1 }, { date: D2 }];
  return dansLaListe(joueur, minutesDuJoueur(joueur, m5), m5);
};
egal([surListe([{ date: D1, minutes: 5 }]), surListe([{ date: D1, minutes: null }]), surListe([{ date: '2026-09-01', minutes: 90 }]), surListe([{ date: D1, minutes: 0 }])],
  [true, true, false, false]);

// --- Écrire au joueur ----------------------------------------------------------
for (const [nom, dit] of [['OGC Nice', 'Nice'], ['AS Monaco', 'Monaco'], ['Olympique de Marseille', "l'OM"], ['Stade Brestois', 'Brest'],
  ['Le Havre AC', 'Le Havre'], ['Paris FC', 'le Paris FC'], ['LOSC Lille', 'Lille'], ['Angers SCO', 'Angers'], ['FC Fleury 91', 'Fleury'], ['Club Bruges', 'Club Bruges']]) {
  egal(clubDit(nom), dit);
}
egal(jourDit('2027-01-02', '2026-12-29'), 'samedi');
egal(jourDit('2027-01-02', '2027-01-01'), 'demain');
egal(jourDit('2027-01-02', '2027-01-02'), "aujourd'hui");
egal(jourDit('2027-01-09', '2027-01-02'), 'samedi 9 janvier');
egal(jourDit('2027-01-08', '2027-01-02'), 'vendredi');
egal(messagePour(MESSAGE_JOUEUR, { adversaire: 'OGC Nice', dateMatch: '2027-01-02', aujourdhui: '2026-12-29' }),
  "Salut boss, ça va ?\n\nÇa t'intéresse d'avoir un photographe pour ton match contre Nice samedi ?");
egal(messagePour('{adversaire} $& {adversaire}', { adversaire: 'A$&B', dateMatch: '2027-01-02' }), 'A$&B $& A$&B');
egal(modelePourJoueur([{ corps: 'Bonjour [Club]' }, { corps: 'Yo {adversaire}' }]), 'Yo {adversaire}');
egal(modelePourJoueur([{ corps: 'Bonjour' }]), MESSAGE_JOUEUR);

const carnet = [
  { id: 'c1', type: 'joueur', nom: 'Zed', instagram: '@faux.autre' },
  { id: 'c2', type: 'joueur', nom: 'Surnom', instagram: '@Faux.zed / @faux.bis' },
  { id: 'c3', type: 'agence', nom: 'Yan', instagram: null },
  { id: 'c4', type: 'joueur', nom: 'Élo', instagram: null },
];
const trouver = (nom, plus = {}) => contactDuJoueur({ nom_cle: cleDuNom(nom), instagram: null, contact_id: null, ...plus }, carnet)?.id ?? null;
egal(trouver('Zed', { contact_id: 'c4' }), 'c4', 'le lien passe devant');
egal(trouver('Zed', { instagram: lien('zed') }), 'c2', 'puis le compte');
egal(trouver('Zed', { instagram: lien('neuf') }), null, 'un homonyme n’est pas sa fiche');
egal(trouver('Elo', { instagram: lien('elo') }), 'c4', 'puis le nom');
egal(trouver('Yan'), null, 'une agence n’est pas un joueur');
egal(ficheDuJoueur({ nom: 'Zed', instagram: lien('zed') }, 'FC Alpha'),
  { nom: 'Zed', type: 'joueur', structure: 'FC Alpha', instagram: '@faux.zed', statut: 'pas_de_contact' });
egal(['pas_de_contact', 'message_envoye', 'a_relancer', 'bon_contact'].map(statutApresEnvoi),
  ['message_envoye', 'relance', 'relance', 'bon_contact']);

console.log(`${cas} cas vérifiés.`);
