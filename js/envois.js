// Un message envoyé, vu par la relation. Partagé entre le réseau (js/yuno.js) et
// les joueurs de la semaine (js/joueurs.js) : une seule règle, deux écrans.

// Où va la relation après un envoi de plus. Une relation vivante ne redescend
// jamais : écrire à quelqu'un qui a répondu ne le ramène pas à « relancé ».
export function statutApresEnvoi(statut) {
  if (!statut || statut === 'pas_de_contact') return 'message_envoye';
  // Écrire à quelqu'un qu'on devait relancer, c'est l'avoir relancé.
  if (statut === 'message_envoye' || statut === 'a_relancer' || statut === 'relance') {
    return 'relance';
  }
  return statut;
}
