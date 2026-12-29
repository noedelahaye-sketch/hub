// Le client du Worker des joueurs (cloudflare/joueurs) : il lance la recherche de
// Claude et garde son résultat sept jours. On lui parle avec la session du hub.
// Rien ici ne touche à la base : l'enregistrement passe par js/api.js.

import { sessionCourante } from './api.js';

const ADRESSE = 'https://joueurs-yuno.yuno-rph1.workers.dev';

// Rend `{ statut, corps }` même pour un refus : un refus se raconte à l'écran.
// Une exception veut dire qu'on NE SAIT PAS ce qui s'est passé.
async function appeler(chemin, options = {}) {
  const session = await sessionCourante();
  if (!session) throw new Error('Session absente.');
  const reponse = await fetch(ADRESSE + chemin, {
    ...options,
    headers: { authorization: 'Bearer ' + session.access_token, 'content-type': 'application/json' },
  });
  return { statut: reponse.status, corps: await reponse.json() };
}

export const lancerRecherche = (demande) =>
  appeler('/recherches', { method: 'POST', body: JSON.stringify(demande) });

export const lireRecherche = (id) => appeler(`/recherches/${encodeURIComponent(id)}`);
