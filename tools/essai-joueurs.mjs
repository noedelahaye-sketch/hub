// Les règles des joueurs de la semaine, hors écran : node tools/essai-joueurs.mjs
import assert from 'node:assert/strict';
import {
  adresseInstagram, ageLe, cleDuNom, compteInstagram, derniersMatchs,
  minutesDuJoueur, semaineDesAffiches, statutAge, trierLesJoueurs,
} from '../js/joueurs-regles.js';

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
console.log(`${cas} cas vérifiés.`);
