// La coquille en cache — le service worker des trois applications.
//
// Ouvrir le hub sur le téléphone ne doit rien attendre du réseau : HTML, CSS,
// JS, polices et icônes sont servis depuis l'appareil, puis remis à jour en
// arrière-plan. Les DONNÉES ne passent jamais par ici — tout ce qui va vers
// Supabase (tables comme photos signées) et vers l'API GitHub (le gist Bac-3)
// est laissé au réseau. Le cache de session (sessionStorage) joue déjà le rôle
// de « dernier état affiché », et un service worker qui garderait des données
// deviendrait une seconde source de vérité, exactement ce qu'on s'interdit.
//
// Le prix, assumé : après un déploiement, le téléphone peut montrer UNE FOIS la
// version précédente — la fraîche se télécharge pendant ce temps et sera là à
// l'ouverture suivante. C'est ce qui rend l'ouverture instantanée.
//
// En local, la stratégie S'INVERSE : le réseau d'abord, le cache en secours.
// Sans ça, chaque session de travail verrait une fois ses modifications
// ignorées — le piège classique du service worker en développement.

const CACHE = 'hub-coquille-v25';

const EN_LOCAL = ['localhost', '127.0.0.1'].includes(self.location.hostname);

// De quoi ouvrir les trois applications sans réseau. supabase-js en fait partie
// — sans lui, app.js ne démarre pas — et il vit maintenant dans le dépôt, donc
// il est garanti comme le reste : plus rien ici ne dépend d'un CDN.
const COQUILLE = [
  './',
  'index.html',
  'yuno.html',
  'creer.html',
  'hermitage.html',
  'manifest.json',
  'manifest-yuno.json',
  'manifest-creer.json',
  'manifest-fch.json',
  'css/styles.css',
  'css/yuno.css',
  'css/fch.css',
  'js/api.js',
  'js/app.js',
  'js/cache-session.js',
  'js/calendrier-commun.js',
  'js/club-fch.js',
  'js/organigramme-fch.js',
  'js/projet-fch.js',
  'js/projet-club.js',
  'js/projet-club-page.js',
  'js/evenements-club.js',
  'js/partenaires-fch.js',
  'js/partenaires-suivi.js',
  // Les logos des partenaires : ils sont dans le dépôt, jamais à un CDN.
  'img/partenaires/atol.png',
  'img/partenaires/carrosserie-savin.png',
  'img/partenaires/informatique-chez-vous.png',
  'img/partenaires/max-elec.png',
  'img/partenaires/mg-plus.png',
  'img/partenaires/proclear.png',
  'img/partenaires/sovanet.png',
  'js/organigramme-fch-data.js',
  'js/missions-fch.js',
  'js/calendrier.js',
  'js/dashboard.js',
  'js/ecriture.js',
  'js/gabarits.js',
  'js/habitude.js',
  'js/livre.js',
  'js/film.js',
  'js/fiche-oeuvre.js',
  'js/bibliotheque.js',
  'js/fch.js',
  'js/format.js',
  'js/formation.js',
  'js/hermitage.js',
  // La table des écussons, oui ; les 97 images, non. Elles se mettent en cache
  // toutes seules à la première visite du vivier (le `fetch` ci-dessous garde
  // tout ce qui vient de chez nous), là où les précharger allongerait
  // l'installation de 800 Ko — et un seul fichier manquant ferait échouer le
  // `addAll` en entier, donc l'installation.
  'js/logos-clubs.js',
  'js/chemin.js',
  'js/menu.js',
  'js/mouvements.js',
  'js/perso.js',
  'js/temps.js',
  'js/preparations-commun.js',
  'js/photo.js',
  'js/publications.js',
  'js/objectif.js',
  'js/objectifs.js',
  'js/projet.js',
  'js/objectifs-commun.js',
  'js/argent-yuno.js',
  'js/cap-adresses.js',
  'js/orientation.js',
  'js/rendez-vous.js',
  'js/semaine.js',
  'js/revisions.js',
  'js/taches.js',
  'js/yuno.js',
  'js/bulle.js',
  'js/carrousel.js',
  'js/phototheque.js',
  'js/joueurs.js',
  'js/joueurs-regles.js',
  'js/joueurs-cloud.js',
  'js/envois.js',
  'js/exif.js',
  'js/tri-photos.js',
  'js/zip.js',
  'js/photos-cloud.js',
  'js/vendor/supabase-js.js',
  'js/vendor/node-buffer.js',
  'js/vendor/node-process.js',
  'js/vendor/node-events.js',
  'js/vendor/node-tty.js',
  'js/vendor/node-async-hooks.js',
  'fonts/ClashDisplay-600.woff2',
  'fonts/ClashDisplay-700.woff2',
  'fonts/InstrumentSans-Variable.woff2',
  'fonts/GeistMono-Variable.woff2',
  'fonts/GoogleSans-roman.woff2',
  'fonts/InterVariable.woff2',
  'fonts/InterVariable-Italic.woff2',
  'fonts/Gloock-Regular.woff2',
  'fonts/CanelaDeck-Regular.otf',
  'fonts/CanelaDeck-Bold.otf',
  'fonts/CanelaDeck-RegularItalic.otf',
  'fonts/CanelaDeck-BoldItalic.otf',
  'fonts/Gilroy-Regular.woff2',
  'fonts/Gilroy-Medium.woff2',
  'fonts/Gilroy-SemiBold.woff2',
  'fonts/Gilroy-Bold.woff2',
  'fonts/Gilroy-Heavy.woff2',
  'img/apple-touch-icon.png',
  'img/icone-512.png',
  'img/icone-yuno-180.png',
  'img/icone-yuno-512.png',
  'img/icone-creer-180.png',
  'img/icone-creer-512.png',
  'img/icone-fch-180.png',
  'img/icone-fch-512.png',
  'img/yuno-signature.png',
  'img/yuno-logo.jpg',
  'img/yuno-logo-kit.png',
  'img/yuno-favicon-kit.png',
  'img/fch-logo.png',
  // Les portraits des organigrammes : un fichier par personne, 1,6 Mo en tout.
  'img/organigramme/portraits/alexandre.png',
  'img/organigramme/portraits/alyssa.png',
  'img/organigramme/portraits/anais.png',
  'img/organigramme/portraits/antoine.png',
  'img/organigramme/portraits/aurelien.png',
  'img/organigramme/portraits/axel.png',
  'img/organigramme/portraits/benoit.png',
  'img/organigramme/portraits/cedric.png',
  'img/organigramme/portraits/chadi.png',
  'img/organigramme/portraits/christophe.png',
  'img/organigramme/portraits/clement.png',
  'img/organigramme/portraits/cyril.png',
  'img/organigramme/portraits/djamel.png',
  'img/organigramme/portraits/elliot.png',
  'img/organigramme/portraits/emma-liconnet.png',
  'img/organigramme/portraits/florian.png',
  'img/organigramme/portraits/gregory-b.png',
  'img/organigramme/portraits/gregory-m.png',
  'img/organigramme/portraits/hicham.png',
  'img/organigramme/portraits/hubert.png',
  'img/organigramme/portraits/jean-christophe.png',
  'img/organigramme/portraits/jules.png',
  'img/organigramme/portraits/julien.png',
  'img/organigramme/portraits/leo.png',
  'img/organigramme/portraits/lilian.png',
  'img/organigramme/portraits/lina.png',
  'img/organigramme/portraits/lionel.png',
  'img/organigramme/portraits/loic.png',
  'img/organigramme/portraits/lorenzo.png',
  'img/organigramme/portraits/mahe.png',
  'img/organigramme/portraits/melvin.png',
  'img/organigramme/portraits/mounir.png',
  'img/organigramme/portraits/noe.png',
  'img/organigramme/portraits/nordine.png',
  'img/organigramme/portraits/philippe.png',
  'img/organigramme/portraits/quentin.png',
  'img/organigramme/portraits/remy.png',
  'img/organigramme/portraits/robin.png',
  'img/organigramme/portraits/sandrine.png',
  'img/organigramme/portraits/sandy.png',
  'img/organigramme/portraits/stephane-c.png',
  'img/organigramme/portraits/stephane-f.png',
  'img/organigramme/portraits/thibaut.png',
  'img/organigramme/portraits/tom.png',
  // UN PORTRAIT PAR ORGANIGRAMME (20 septembre 2026) : la pastille prend la
  // couleur de l'organigramme d'origine, et chaque onglet montre la sienne.
  // Ils sont dans la coquille comme les autres — un organigramme qui perdrait
  // ses visages hors ligne ne serait plus un organigramme.
  'img/organigramme/portraits/commissions/benoit.png',
  'img/organigramme/portraits/commissions/christophe.png',
  'img/organigramme/portraits/commissions/djamel.png',
  'img/organigramme/portraits/commissions/emma-liconnet.png',
  'img/organigramme/portraits/commissions/florian.png',
  'img/organigramme/portraits/commissions/hicham.png',
  'img/organigramme/portraits/commissions/lina.png',
  'img/organigramme/portraits/commissions/lionel.png',
  'img/organigramme/portraits/commissions/lorenzo.png',
  'img/organigramme/portraits/commissions/loic.png',
  'img/organigramme/portraits/commissions/noe.png',
  'img/organigramme/portraits/commissions/sandrine.png',
  'img/organigramme/portraits/commissions/sandy.png',
  'img/organigramme/portraits/commissions/thibaut.png',
  'img/organigramme/portraits/sportif/alexandre.png',
  'img/organigramme/portraits/sportif/alyssa.png',
  'img/organigramme/portraits/sportif/anais.png',
  'img/organigramme/portraits/sportif/antoine.png',
  'img/organigramme/portraits/sportif/aurelien.png',
  'img/organigramme/portraits/sportif/axel.png',
  'img/organigramme/portraits/sportif/benoit.png',
  'img/organigramme/portraits/sportif/cedric.png',
  'img/organigramme/portraits/sportif/chadi.png',
  'img/organigramme/portraits/sportif/christophe.png',
  'img/organigramme/portraits/sportif/clement.png',
  'img/organigramme/portraits/sportif/cyril.png',
  'img/organigramme/portraits/sportif/elliot.png',
  'img/organigramme/portraits/sportif/emma-liconnet.png',
  'img/organigramme/portraits/sportif/gregory-b.png',
  'img/organigramme/portraits/sportif/gregory-m.png',
  'img/organigramme/portraits/sportif/hubert.png',
  'img/organigramme/portraits/sportif/jean-christophe.png',
  'img/organigramme/portraits/sportif/jules.png',
  'img/organigramme/portraits/sportif/julien.png',
  'img/organigramme/portraits/sportif/leo.png',
  'img/organigramme/portraits/sportif/lilian.png',
  'img/organigramme/portraits/sportif/lionel.png',
  'img/organigramme/portraits/sportif/mahe.png',
  'img/organigramme/portraits/sportif/melvin.png',
  'img/organigramme/portraits/sportif/mounir.png',
  'img/organigramme/portraits/sportif/nordine.png',
  'img/organigramme/portraits/sportif/philippe.png',
  'img/organigramme/portraits/sportif/quentin.png',
  'img/organigramme/portraits/sportif/remy.png',
  'img/organigramme/portraits/sportif/robin.png',
  'img/organigramme/portraits/sportif/stephane-c.png',
  'img/organigramme/portraits/sportif/stephane-f.png',
  'img/organigramme/portraits/sportif/tom.png',
  // Le pochoir de l'écusson : depuis que la barre du hub porte des signes, il
  // n'est plus seulement au site du club (27 août 2026).
  'img/fch-logo-pochoir.png',
];

self.addEventListener('install', (evenement) => {
  evenement.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(COQUILLE))
      // Le nouveau service worker prend la main sans attendre que tous les
      // onglets ferment : c'est une application personnelle, pas un site où
      // deux versions cohabiteraient longtemps.
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (evenement) => {
  evenement.waitUntil(
    (async () => {
      // Un seul cache à la fois : changer son nom (v1 → v2) jette l'ancien.
      for (const nom of await caches.keys()) {
        if (nom !== CACHE) await caches.delete(nom);
      }
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('fetch', (evenement) => {
  const requete = evenement.request;
  if (requete.method !== 'GET') return;

  // Les données restent au réseau, toujours : Supabase (tables, auth, photos
  // signées) et l'API GitHub. En les laissant passer sans `respondWith`, le
  // navigateur fait exactement ce qu'il faisait avant ce fichier. Le hub
  // n'ayant plus aucune dépendance externe, la règle tient en une ligne : ce
  // qui n'est pas de chez nous ne nous regarde pas.
  if (new URL(requete.url).origin !== self.location.origin) return;

  evenement.respondWith(
    EN_LOCAL ? reseauPuisCache(requete) : cachePuisReseau(evenement, requete),
  );
});

// --- PRÉVENIR QUAND UNE VERSION FRAÎCHE EST ARRIVÉE (16 septembre 2026) -------
//
// LE DÉFAUT, rapporté par Noé : « c'est push là ? parce que je ne vois pas de
// différence ». Le déploiement était bon et le cache se mettait bien à jour en
// arrière-plan — mais la PAGE, elle, gardait en mémoire le JavaScript de
// l'ouverture précédente. Sur iPhone, une application ajoutée à l'écran d'accueil
// n'est jamais vraiment fermée : la rouvrir reprend la même instance, et
// « l'ouverture suivante » n'arrive jamais. Il fallait tuer l'application, deux
// fois de suite.
//
// LE SIGNAL VIENT D'ICI PARCE QUE C'EST ICI QU'ON LE VOIT. La revalidation
// compare déjà l'ancienne réponse et la nouvelle : il suffit de dire aux pages
// ouvertes quand elles diffèrent. Aucune version à monter à la main dans ce
// fichier — un numéro qu'il faut penser à incrémenter est un numéro qu'on
// oublie.
//
// SEULEMENT CE QUI FAIT LA PAGE : du HTML, du CSS, du JavaScript. Une image ou
// une police qui change ne justifie pas de recharger quoi que ce soit.
const RECHARGEABLE = /\.(?:html|css|js)$|\/$/;

// L'`ETag` d'abord — GitHub Pages en envoie un, et il change au octet près.
// `Last-Modified` en second pour les serveurs qui n'en posent pas ; la taille en
// dernier recours. Deux réponses sans aucun de ces trois repères sont tenues
// pour identiques : mieux vaut ne pas prévenir que prévenir à tort.
function memeVersion(ancienne, fraiche) {
  for (const entete of ['etag', 'last-modified', 'content-length']) {
    const a = ancienne.headers.get(entete);
    const b = fraiche.headers.get(entete);
    if (a || b) return a === b;
  }
  return true;
}

async function direQueCEstFrais() {
  const clients = await self.clients.matchAll({ type: 'window' });
  for (const client of clients) client.postMessage({ type: 'version-fraiche' });
}

// En production : ce qui est en cache part tout de suite, et la version
// fraîche se télécharge en arrière-plan pour l'ouverture suivante.
async function cachePuisReseau(evenement, requete) {
  const cache = await caches.open(CACHE);
  const gardee = await cache.match(requete);

  const revalidation = fetch(requete)
    .then((reponse) => {
      if (!reponse.ok) return reponse;
      // Comparer AVANT de remplacer : après le `put`, l'ancienne est perdue.
      const neuve =
        gardee && RECHARGEABLE.test(new URL(requete.url).pathname) && !memeVersion(gardee, reponse);
      cache.put(requete, reponse.clone());
      if (neuve) evenement.waitUntil(direQueCEstFrais());
      return reponse;
    })
    .catch(() => null);

  if (gardee) {
    // `waitUntil` : la revalidation a le droit de finir après la réponse.
    evenement.waitUntil(revalidation);
    return gardee;
  }

  const fraiche = await revalidation;
  if (fraiche) return fraiche;
  return secoursNavigation(cache, requete);
}

// En local : le réseau d'abord — le fichier qu'on vient de modifier — et le
// cache seulement quand le serveur est coupé (c'est le test hors ligne).
async function reseauPuisCache(requete) {
  const cache = await caches.open(CACHE);
  try {
    const reponse = await fetch(requete);
    if (reponse.ok) cache.put(requete, reponse.clone());
    return reponse;
  } catch {
    const gardee = await cache.match(requete);
    if (gardee) return gardee;
    return secoursNavigation(cache, requete);
  }
}

// Hors ligne, et jamais vue : pour une navigation, la page d'entrée vaut mieux
// que l'écran d'erreur du navigateur. Pour le reste, une erreur honnête.
async function secoursNavigation(cache, requete) {
  if (requete.mode === 'navigate') {
    const entree = await cache.match('index.html');
    if (entree) return entree;
  }
  return Response.error();
}
