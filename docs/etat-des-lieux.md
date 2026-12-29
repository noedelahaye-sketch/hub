# État des lieux — 29 décembre 2026, nuit

> **REPRISE IMMÉDIATE : « § 0 — Les joueurs de la semaine, étapes 2 à 4 »
> ci-dessous**, et d'abord son § 0.6 : **le premier point se périme samedi
> 2 janvier 2027.** Ce relais prime sur tous les suivants.
>
> **LE TROU DU 20 SEPTEMBRE AU 22 DÉCEMBRE** : une quarantaine de commits sont
> partis sans que ce document bouge (la photothèque, le carrousel, l'atelier). Le
> § 1.7 dit où lire chacun. *Tout ce qui suit le § 1 décrit donc le hub d'avant
> octobre.*

## § 0 — Relais du 29 décembre, nuit (Yuno : les joueurs de la semaine, étapes 2 à 4)

**TOUT EST COMMITÉ, POUSSÉ ET EN LIGNE**, une étape par commit : `c428701` (le
Worker), `a46b042` (chercher et enregistrer), `1248ecf` (écrire aux joueurs).
*Vérifié pour les deux derniers : les fichiers servis par GitHub Pages sont
identiques au dépôt.* Seul ce relais, avec les retouches des cahiers des charges,
n'est pas commité au moment où il s'écrit.

**Les étapes 0 à 4 de la spec sont construites.** [joueurs-spec.md](joueurs-spec.md)
fait autorité, « Où on en est » compris ; le
[README du Worker](../cloudflare/joueurs/README.md) dit ses adresses et ses secrets.
Ce relais ne les recopie pas.

**DEPUIS, L'ÉCRAN A ÉTÉ REFAIT EN DEUX ÉTAPES** (Matchs, Joueurs), pour le téléphone
d'abord : voir la fin de [joueurs-spec.md](joueurs-spec.md). Le bloc « À contacter »
cité plus bas n'existe plus, on écrit depuis la liste. Vérifié à 375 et 1 280 px sur
les vraies données, écritures simulées ; **pas sur un vrai iPhone**. Les messages de
Monaco-Nice sont partis : le point 1 du § 0.6 est clos. **Ouvert** : les joueurs
masqués ne le sont que sur l'appareil, les partager demande une colonne en base.

### § 0.1 — Ce qui a été construit

| | | Où |
|---|---|---|
| **Étape 2** | le Worker `joueurs-yuno` : il lance la routine, contrôle son résultat, le garde 7 jours | `cloudflare/joueurs/`, `node tools/essai-worker-joueurs.mjs` (155 vérifications) |
| | la consigne **version 4** : adresse d'envoi et règles de forme | `consigne-routine-joueurs.md`, recopiée dans la routine |
| **Étape 3** | un bouton par affiche, le suivi, l'enregistrement automatique | `js/joueurs.js`, `js/joueurs-cloud.js`, `js/joueurs-regles.js` |
| **Étape 4** | le bloc « À contacter » : copier, ouvrir Instagram, « Message envoyé » | les mêmes, plus `js/envois.js` ; `node tools/essai-joueurs.mjs` (85 cas) |

**AUCUNE MIGRATION.** En base, du contenu seulement : les 43 joueurs de
Brest-Marseille et leurs 215 minutes, une ligne de recherche, et le modèle
« Joueur de la semaine » dans `modeles_messages`.

**Chez Cloudflare** : le Worker et la réserve KV `joueurs-yuno`, sur le compte des
photos, avec trois secrets rangés par Noé ou à sa demande (`ROUTINE_JETON`,
`DEPOT_JETON`, `UTILISATEUR_ID`).

### § 0.2 — LES DÉCISIONS

**Celles de Noé, posées au départ et tenues :**

1. **CHAQUE PAS QUI SORT DE SA MACHINE LUI EST DEMANDÉ** : déployer, lancer une
   recherche, écrire dans la vraie base, commiter, pousser. Il a dit oui à chacun,
   un par un. *Un oui à une étape ne vaut pas pour la suivante.*
2. **UN JETON NE PASSE JAMAIS PAR LA CONVERSATION.** Il va du presse-papiers aux
   secrets, par `pbpaste | … wrangler secret put`, sans s'afficher.
3. **LA CONSIGNE SE MODIFIE DANS LE FICHIER D'ABORD**, puis dans la routine, puis
   les deux se comparent par script.
4. **CLAUDE N'ACCÈDE PAS À SUPABASE**, et la routine n'a ni connecteur ni dépôt. Le
   Worker n'écrit pas en base non plus : c'est le site qui enregistre, avec la
   session de Noé.
5. **« EFFECTUEZ L'ÉTAPE 4, PUIS ARRÊTEZ-VOUS »** : rien n'a été entamé au-delà.

*Aucune de ces décisions n'a fait d'aller-retour pendant la session.*

**Prises sans lui, dites, pas contredites :**

- **un bouton par affiche cochée**, là où la spec disait un seul bouton : chaque
  lancement ouvre une session Claude, un bouton global en ouvrirait plusieurs d'un
  geste ;
- **pas de bouton si un des deux clubs manque au vivier** (222 des 913 matchs à
  venir) : ses joueurs n'auraient nulle part où se ranger ;
- **deux dates de naissance contradictoires : la plus récente reste.** L'erreur peut
  cacher un lien, jamais montrer celui d'un mineur. *Ne pas « corriger » vers la
  date la mieux sourcée* ;
- **un match avec carton rouge affiche « minutes à vérifier »** : le résultat ne dit
  pas s'il y a eu une exclusion. Ajouter un champ ferait une version 5 de la
  consigne, donc un nouveau risque de variation ;
- **les clubs s'écrivent comme on les dit** dans le message (« Nice », « l'OM ») ;
- **pas d'annulation de « Message envoyé »** : une erreur se corrige dans la fiche.

### § 0.3 — Ce qui a été VÉRIFIÉ, et comment

- **Une vraie recherche, de bout en bout** : Brest-Marseille lancée par le Worker,
  déposée, relue avec la session de Noé, puis enregistrée par la page. Comparaison
  par script avec le résultat du Worker : 215 minutes, noms et Instagram, aucun
  écart. Aucun doublon, aucun lien pour un mineur ou un âge inconnu.
- **Rien d'autre n'a bougé** : empreintes prises avant et après sur les 45 joueurs de
  Monaco-Nice, leurs 225 minutes et les 18 choix de Noé, identiques.
- **Les refus du Worker en ligne** : sans session, fausse session, faux secret, 401
  partout. Le mal formé et le double, avec le moteur de Cloudflare sur la machine.
- **La routine et le fichier de consigne** : même empreinte.
- **L'écran, sur un banc à fausses données**, à 375 et 1 280 px : triple clic,
  coupure réseau, panne d'écriture, second onglet, site fermé pendant la recherche,
  saisie en cours quand le résultat arrive, texte piégé.
- **Le bloc « À contacter » sur la vraie page**, en lecture seule : 18 joueurs, 17
  avec Instagram. *Cela clôt aussi la question du relais précédent : un choix coché
  tient bien après rechargement.*

**CE QUI NE L'A PAS ÉTÉ :**

- **le bouton « Chercher les joueurs » en vrai** : la recherche de Brest-Marseille est
  partie d'une page d'essai locale, supprimée depuis ;
- **la mise à jour de joueurs déjà en base** : hors ligne seulement. La condition qui
  protège les Instagram de Noé a été acceptée par la base, sur une ligne qui
  n'existe pas ;
- **« Message envoyé » en vrai** (il aurait noté un faux envoi) et **la copie sur
  iPhone** ;
- **le service worker** : il ne s'enregistre pas dans le navigateur intégré (« unknown
  error when fetching the script »), alors que le fichier répond et que tout ce
  qu'il liste existe. Cause inconnue, non vérifié sur un vrai navigateur.

### § 0.4 — Les pièges payés

1. **UNE LETTRE POUR UN CHIFFRE.** L'adresse du secret réseau portait `rphl` au lieu
   de `rph1` : la recherche entière a tourné, et son dépôt a été refusé (401). Réparé
   sans relancer : nouveau secret des deux côtés, puis un message dans la même
   session pour renvoyer le fichier. *Une session déjà ouverte prend donc bien en
   compte un secret réseau changé.* **Donner ces adresses à copier, jamais à taper.**
2. **UN DÉPÔT REFUSÉ PAR 401 NE LAISSE AUCUNE TRACE** dans la réserve : la recherche
   paraît « en cours » jusqu'aux 30 minutes. Claude surveillait la réserve seule, et
   c'est Noé qui a vu que la session était finie. **Surveiller aussi la session**
   (`get_run_log`).
3. **LE CACHE DU HUB EN LOCAL** sert l'ancien JavaScript, et dans le navigateur
   intégré il ne se rafraîchissait pas. Pour un banc d'essai : un autre port
   (`PORT=4190 node tools/static-server.js`), qui n'a ni cache ni session, donc aucun
   accès aux vraies données.
4. **DEUX LECTURES ONT ÉCHOUÉ UNE FOIS** dans le navigateur intégré, puis réussi.
   Cause inconnue ; le site réessaie de lui-même toutes les vingt secondes.

### § 0.5 — Ce qui est TRANCHÉ et sort des questions ouvertes

- ~~**L'étape 2, le Worker**~~ et tout ce qui l'attendait (déclencheur API, date
  factice du 31 décembre 2027, adresse manquante dans la consigne) : fait.
- ~~**L'étape 3 ne doit rien écraser**~~ : tenu par les règles ET par la base.
- ~~**Récupérer le résultat demande Noé**~~ : le site le lit et l'enregistre seul.
- ~~**Brest-Marseille, faut-il lancer la recherche ?**~~ : Noé a dit oui, c'est en base.
- ~~**Une case cochée tient-elle après rechargement ?**~~ : oui, voir § 0.3.
- **Aucune question ouverte des sessions antérieures n'a été touchée** : celle-ci n'a
  travaillé ni sur le hub ni sur le site du club.

### § 0.6 — PAR OÙ REPRENDRE (du plus périssable au moins pressé)

1. **AVANT SAMEDI 2 JANVIER — LES MESSAGES.** 18 joueurs de Monaco-Nice sont cochés,
   aucun message n'est noté au moment d'écrire. **Demander à Noé si son premier
   envoi a marché** : le message se colle dans Instagram, la fiche apparaît dans le
   réseau avec la date du jour. Aucun joueur de Brest-Marseille n'est coché.
2. **LA PREMIÈRE RECHERCHE DEPUIS LE BOUTON** sera son premier essai réel. Si elle est
   faite sur un match déjà en base, elle éprouve aussi la mise à jour : vérifier
   ensuite qu'aucun Instagram confirmé n'a changé et qu'aucun doublon n'est né.
3. **MARDI 5 JANVIER**, le résultat brut de Brest-Marseille s'efface de la
   réserve. *Rien à faire : il est en base.*
4. **DES DONNÉES PERSONNELLES DANS SES TÉLÉCHARGEMENTS** : la liste est au § 1.6,
   point 3. **À lui de les supprimer**, il n'a pas dit l'avoir fait.
5. **BREST DU 19 DÉCEMBRE** fait 975 minutes : un joueur sort à la 75e sans
   remplaçant, sans doute une exclusion. Pas confirmé par une source.
6. **`/fire` EST EN APERÇU** : si une recherche échoue sans raison claire, relire sa
   documentation avant de chercher dans le code.
7. **LES POINTS OUVERTS DU CLUB** restent ceux du § 2.5 et du § 3.12.

---

## § 1 — Relais du 29 décembre (Yuno : les joueurs de la semaine, étapes 0 et 1)

> **PARTIELLEMENT DÉPASSÉ — lire le § 0 d'abord.** Le Worker, le bouton et les
> gestes d'envoi existent. La routine n'est plus en pause et porte la version 4 ;
> on la lance par le bouton du site, plus par `RemoteTrigger`. Les décisions du
> § 1.2 tiennent toutes.

**L'étape 1 est commitée, poussée et EN LIGNE** : un seul commit, `0360f20`.
*Vérifié : les fichiers servis par GitHub Pages sont identiques au dépôt.* Ce
relais et les retouches de `yuno-spec.md` sont partis juste après, dans un commit
de documentation à part.

**LE BESOIN** : chaque lundi, Noé choisit ses affiches du week-end, voit les
joueurs des deux équipes avec leurs minutes et leur Instagram, et choisit qui
contacter. **[joueurs-spec.md](joueurs-spec.md) fait autorité** sur le quoi,
[consigne-routine-joueurs.md](consigne-routine-joueurs.md) sur ce que Claude
reçoit. Ce relais ne les recopie pas.

### § 1.1 — Ce qui a été construit

| | | Où |
|---|---|---|
| **Étape 0** | une routine Claude qui cherche les joueurs, éprouvée par quatre essais | [sur claude.ai](https://claude.ai/code/routines/trig_011XMniYaPcdDCCD38CNPtW7) |
| **Étape 1** | quatre tables : `joueurs`, `temps_de_jeu`, `joueurs_choisis`, `recherches_joueurs` | migration `20261229100000`, appliquée ET versionnée |
| | la page `#yuno/joueurs` | `js/joueurs.js` |
| | les règles, sans réseau ni DOM | `js/joueurs-regles.js`, `node tools/essai-joueurs.mjs` (27 cas) |
| | les 45 joueurs de Monaco-Nice, 225 minutes | en base seulement, jamais dans le dépôt |

**Ce qui n'existe PAS encore** : le Worker (étape 2), le bouton « Chercher les
joueurs » (étape 3), « Copier le message » et « Message envoyé » (étape 4).
L'écran n'en montre aucun : un bouton qui ne fait rien est un bouton qui ment.

### § 1.2 — LES DÉCISIONS, ET CELLES QUI ONT FAIT UN ALLER-RETOUR

1. **UN INSTAGRAM EST `confirme` PLUS LARGEMENT QU'AU DÉPART.** La version 1
   exigeait que la bio cite le club actuel ou la sélection. Noé, devant 7 à 9
   confirmés pour 26 à 27 à vérifier : *« c'est pas possible »*. **La cause était la
   règle, pas la recherche** : le moteur montre rarement la bio. Un ancien club en
   bio, ou une publication qui cite le club actuel, suffit maintenant si le nom
   correspond. *Ne pas resserrer « par prudence » : on retomberait à 7.* Une page de
   fans, elle, n'est jamais `confirme`.
2. **ESPN FAIT FOI POUR LES MINUTES.** Les deux premiers essais divergeaient d'une
   minute sur six joueurs (Brighton-Monaco : 64e ou 65e selon la source). Le
   contrôle à 990 minutes ne peut pas le voir, le total reste juste. Une seule
   source de référence a rendu les essais identiques.
3. **LES NOMS VIENNENT DE TRANSFERMARKT**, sinon le même joueur arrive sous deux
   noms et la base crée un doublon.
4. **UN SEUL FICHIER, UNE SEULE PHRASE DE FIN** (Noé : *« ce n'est pas du tout la
   même forme de réponse »*). Le site ne lira que le JSON, mais deux formes pour une
   même demande empêchaient de comparer.
5. **LA ROUTINE N'A NI CONNECTEUR NI DÉPÔT.** Sans connecteur, c'est la demande de
   Noé et la règle de la spec : Claude n'accède pas à Supabase. *J'avais d'abord dit
   qu'un dépôt GitHub vide était obligatoire : c'est faux, l'API l'accepte sans.* Ne
   pas lui donner `hub` : elle y lirait `CLAUDE.md` et les repères du test.
6. **AUCUN NOM DE MINEUR, AUCUNE DATE DE NAISSANCE, AUCUN COMPTE DANS LE DÉPÔT**, il
   est public. La spec nommait un joueur mineur, l'exemple de la consigne portait la
   vraie date d'un joueur : les deux sont partis avant le commit. *Ne pas remettre
   le nom dans les repères de l'étape 0 pour « compléter ».*

**Pris sans le lui demander, dit, pas confirmé :**

- **une page à part et non un bloc dans la Passerelle**, comme le disait la spec :
  quarante-cinq lignes par affiche l'auraient poussée hors de l'écran. La Passerelle
  en porte la porte, en tête ;
- **deux colonnes en plus** : `joueurs.remarque` et `temps_de_jeu.controle` ;
- **Sonnet 5.6** pour la routine, le même à chaque essai ;
- les remarques en base ont perdu leur « 27 ans au 2027-01-02 » : l'écran calcule
  l'âge au jour du match, un âge écrit vieillit.

### § 1.3 — Ce qui a été VÉRIFIÉ, et comment

- **Les minutes** : avec la version 2, deux essais identiques sur 45 joueurs et 10
  matchs, à une minute au plus des repères de la spec, et les mêmes 22 comptes
  confirmés. Comparaison par script, joueur par joueur.
- **La base** : relue après l'enregistrement et comparée au fichier de l'essai 3 par
  empreinte. Totaux de 990 par équipe et par match, 991 pour Marseille-Nice
  (changement à 90+2). Aucun mineur n'a de lien.
- **La sécurité** : les quatre tables répondent 401 sans connexion ; RLS et quatre
  politiques chacune.
- **L'écran** : sur un banc avec un FAUX accès aux données, à 375, 980 et 1 280 px.
  Aucun débordement, un double clic n'enregistre qu'un choix, une panne d'écriture
  s'annule et se dit, un lien qui n'est pas un profil Instagram est refusé, un texte
  piégé dans une remarque reste du texte.

**CE QUI NE L'A PAS ÉTÉ** :

- **l'écran dans le hub connecté**, donc l'enregistrement d'un choix ou d'un
  Instagram en vraie base. Le navigateur intégré n'a pas de session, et Claude ne
  saisit pas le mot de passe de Noé ;
- **la version 3 de la consigne**, en place dans la routine mais jamais lancée ;
- **les profils Instagram eux-mêmes** : les preuves viennent des extraits du moteur
  de recherche.

### § 1.4 — La routine : ce qu'il faut savoir pour s'en servir

- **La lancer** : l'outil `RemoteTrigger`, action `run`, avec un corps
  `{"text": "…"}` portant cinq lignes — `recherche_id`, `club_domicile`,
  `club_exterieur`, `date_match`, `comptes_connus`. Elle est en pause et se lance
  quand même. Compter 5 à 13 minutes.
- **Récupérer le résultat demande Noé** : `get_run_log` coupe chaque message vers
  mille caractères et ne rend pas les fichiers. Il télécharge `joueurs.json` depuis
  la session. C'est le trou que l'étape 2 comble.
- **La modifier** : `update` REMPLACE toute la configuration ; envoyer l'environnement
  seul est refusé, le prompt entier doit repartir. **Le fichier d'abord, la routine
  ensuite**, puis comparer les deux par script : c'est ce qui a été fait à chaque
  version.
- **claude.ai ne se pilote pas** depuis le navigateur intégré (lecture seule) : un
  environnement, un déclencheur API ou un jeton se créent par Noé.
- Son environnement « Joueurs » a le **réseau complet**. Avec « Default », la plupart
  des sites de football sont bloqués. FBref et WorldFootball refusent de toute façon
  (403), Foot Mercato ralentit au-delà de quelques pages (429).

### § 1.5 — Ce qui est TRANCHÉ et sort des questions ouvertes

- ~~**« Les tables sont en base, l'écran reste à mettre en ligne »**~~ : c'est en
  ligne. La note de tête écrite dans la journée est remplacée par ce relais.
- ~~**La fiabilité des minutes trouvées par Claude**~~, la condition posée par la spec
  avant de coder : tenue par la version 2.
- **Aucune question ouverte des sessions précédentes n'a été tranchée** : celle-ci
  n'a touché ni au hub ni au site du club.

### § 1.6 — PAR OÙ REPRENDRE (du plus périssable au moins pressé)

1. **SAMEDI 2 JANVIER — BREST-MARSEILLE.** Noé a été consulté sur le lancement de la
   recherche, **il n'a pas répondu** : ne pas la lancer sans son accord. Ce serait le
   premier passage de la version 3. Le résultat s'enregistre à la main, comme
   Monaco-Nice.
2. **SAMEDI 2 JANVIER — MONACO-NICE.** Les 45 joueurs sont là, mais les messages
   passent par Instagram à la main : l'étape 4 n'existe pas. *Au moment d'écrire ce
   relais, aucun joueur n'est choisi en base.* **Demander à Noé si une case cochée
   tient après rechargement** : c'est la vérification qui manque.
3. **DES DONNÉES PERSONNELLES DANS SES TÉLÉCHARGEMENTS** : `joueurs.json`,
   `joueursessai3.json`, `joueurs_monaco_nice.json`, `joueurs_monaco_nice.md` et
   `joueurs_monaco_nice_2027-01-02.json`. Tout ce qui sert est en base ; il a été
   prévenu qu'il pouvait les supprimer. **À lui de le faire.**
4. **L'ÉTAPE 2, LE WORKER** (`cloudflare/joueurs/`). Avant d'écrire :
   - Noé pose le déclencheur API sur la page de la routine et range le jeton dans les
     secrets du Worker. *Ne jamais lui demander de le coller dans la conversation* ;
   - retirer la date factice du 31 décembre 2027, que l'API exigeait à la création ;
   - l'adresse d'envoi manque dans la consigne (« À COMPLÉTER ») : la remplir est une
     **version 4**, et le Worker refuse toute autre version que celle qu'il attend ;
   - relire la documentation de `/fire`, la fonction est en aperçu.
5. **L'ÉTAPE 3 NE DOIT RIEN ÉCRASER** : `instagram_source = 'main'` et tout compte
   `confirme` sont intouchables par une recherche.
6. **LES POINTS OUVERTS DU CLUB** restent ceux du § 2.5 et du § 3.12. *Vérifié dans
   le code le 29 décembre : `fiches_reunion_points.statut` ne se change toujours nulle
   part*, la carte de l'accueil du club montre donc les trois premiers points.

### § 1.7 — Le trou du 20 septembre au 22 décembre

**Reconstitué depuis `git log`, pas vécu par cette session** : les raisons sont dans
les cahiers des charges et les messages de commit, qui font foi.

| Quand | Quoi | Où le lire |
|---|---|---|
| 22–23 sept. | la page Club devient un tableau de bord ; une entreprise s'ajoute depuis un chantier | `fch-spec.md`, sections datées |
| 2 oct. | un point d'ordre du jour s'ouvre en détail (`fiches_reunion_points.details`) | `fch-spec.md` § 5 |
| 10 oct. | une préparation de Yuno porte l'objectif du jour | `yuno-spec.md`, « les Préparations » |
| 19–20 nov. | l'identité du kit Yuno, le carrousel d'après-match, la photothèque | `yuno-spec.md` § 3, `#yuno/carrousel`, `#yuno/phototheque` |
| 20–21 nov. | l'atelier, `creer.html` : une **quatrième** application | `yuno-spec.md`, « L'atelier » |
| 25–26 nov. | la photothèque d'ordinateur, l'accessibilité, l'original gardé 14 jours | `yuno-spec.md`, fin de fichier |
| 3–22 déc. | la fiche d'un match mène à ses photos ; carrousel automatique ; les Posts | `yuno-spec.md`, fin de fichier |

---

## § 2 — Relais du 20 septembre (le site du club : visages, missions, pôles, projets)

**TOUT EST COMMITÉ ET POUSSÉ sur `main`** — un seul commit, `4f41788`, « Le site
du club : ses visages, ses missions, ses pôles et ses projets ».

*Pourquoi un seul pour huit demandes : elles se touchent toutes dans
`css/fch.css` et `js/hermitage.js`, et un découpage par thème aurait demandé un
tri ligne à ligne. C'est un compromis assumé, pas une habitude à prendre.*

**UNE MIGRATION** : `20260920160000_projets_du_club.sql`, **appliquée en base ET
versionnée**. Elle crée `projets_club` et `projets_club_etapes`, **toutes deux
vides** — rien n'est créé d'avance, c'est la décision de Noé.

**UN OUTIL NEUF** : `tools/importer-portraits-fch.py`. **Un module neuf** :
`js/missions-fch.js` (les 135 missions) et `js/projet-club-page.js` (la page d'un
projet du club). Le contrôle `tools/verifier-organigramme-fch.js` s'est étoffé et
dit maintenant « 44 fiches, 23 groupes et 135 missions vérifiés ».

**LE DÉTAIL VIT DANS `docs/fch-spec.md`**, qui fait autorité sur le site du club
et porte une section neuve datée du 20 septembre. Ce relais ne la recopie pas :
il dit ce qui a été DÉCIDÉ, ce qui a été VÉRIFIÉ, et ce qui reste ouvert.

### § 2.1 — Les huit demandes, dans l'ordre où elles sont venues

| | Ce que Noé a demandé | Ce que ça a donné |
|---|---|---|
| 1 | « que ça ne dépasse pas sur téléphone » | l'en-tête d'une tuile se replie ; la double tuile des réunions tombe |
| 2 | « pour les gros chiffres des dashboards, Clash Display » | `--police-affichage`, la famille du hub, distincte du rôle `--police-titre` |
| 3 | « bilan des polices du site FCH » | relevé à l'écran sur sept pages, puis : « change ce qui est en Inter et Geist Mono en Gilroy » |
| 4 | « le jaune en différentes teintes de bleu » puis « change aussi pour les évènements » | la couleur dit la NATURE sur ce site ; plus de jaune au calendrier |
| 5 | « agrandir un jour depuis la vue semaine » | `titresOuvrants` + `jourSeul`, comme l'accueil du hub |
| 6 | « mets à jour le menu… pas 15 pages sous club et rien sous partenaires » | 5/4/6/3, et `PAGES_DU_SITE` pour ce qui n'est pas au menu |
| 7 | « les photos des commissions… le rouge pour le bureau » puis « pareil pour les équipes sportives » | un portrait par organigramme, 48 cadres mesurés |
| 8 | « un récap des responsabilités et missions… si l'un change ça change sur l'autre page » | une liste plate, deux lectures, un contrôle qui les tient |
| 9 | « les pages des projets des commissions comme celles de mes projets » | deux tables à part, la page qui s'ouvre à la demande |

### § 2.2 — LES DÉCISIONS DE NOÉ, ET CELLES QUI ONT FAIT UN ALLER-RETOUR

**À lire avant de « corriger » quoi que ce soit sur ce site.** Chacune de ces
règles a l'air discutable prise seule ; elles ont toutes une raison écrite.

1. **LE CALENDRIER DU CLUB N'A PLUS DE JAUNE DU TOUT.** Noé a d'abord dit
   « garde le jaune pour les évènements », puis, une heure après, « change aussi
   pour les évènements finalement ». **Le second l'emporte, et il a raison** : ce
   qui distingue l'évènement n'est pas sa couleur mais son APLAT PLEIN — la
   tâche n'a qu'un trait, la parution un voile. *Ne pas remettre du jaune en
   croyant restaurer la première demande.*
2. **LE RÉCAPITULATIF DES MISSIONS N'EST PAS DANS L'ONGLET DE L'ORGANIGRAMME.**
   Je l'y avais mis ; Noé a redirigé : *« c'est dans ces pages là que je veux que
   ça apparaisse »* — les pages de pôle. L'onglet répond à « qui est où », et le
   titre d'une commission y est désormais le CHEMIN vers sa page. *Ne pas l'y
   remettre.*
3. **LES PROJETS DU CLUB ONT DEUX TABLES À EUX**, et surtout pas `projets` :
   *« ça ne s'affichera pas dans mon calendrier, seulement dans le calendrier de
   la page du projet »*. Ses 28 projets auraient noyé son cap personnel. **La
   conséquence est voulue** : une tâche du hub ne peut pas s'y rattacher, et il
   l'a confirmé le soir même — « pas les tâches pour le moment ».
4. **RIEN N'EST CRÉÉ D'AVANCE** : « un par un, à la demande ». Les deux tables
   sont vides ; une ligne naît quand Noé ouvre vraiment ce projet-là. *Ne pas
   « peupler » les 28 pour rendre service.*
5. **LES PROJETS, PAS LES OBJECTIFS, À CÔTÉ DE « QUI LE PORTE ».** Premier essai
   avec les objectifs, corrigé : *« mets plutôt les projets »*. Les gens à
   gauche, ce qu'ils FONT à droite ; le cap ferme la page.
6. **LES DEUX IDENTITÉS TRANCHÉES.** « Christophe à mettre dans les U13 » — les
   deux portraits sont bien lui, un par organigramme. Et le vrai **Lorenzo** est
   l'homme blond du dossier des commissions : *son portrait par défaut montre
   encore le visage de Loïc* (voir § 2.5).
7. **« MES » ET NON « SES »** dans le menu du site : ici on est DEDANS, le club a
   ses objectifs à lui. La règle du hub — la première personne s'arrête aux
   espaces — vaut pour le menu du hub, qui les regarde de l'extérieur.

### § 2.3 — Ce qui a été VÉRIFIÉ, et comment

- **Les 48 cadres de portrait, un par un** : marge gauche et droite du disque à
  un pixel près (7/7 aux commissions, 9/8 au sportif), sommet du crâne dans le
  champ, cadre carré et jamais sous la bande du nom. Aucun à revoir.
- **Les 135 missions** : chacune présente sur le récapitulatif de sa commission
  ET sur la fiche de chacun de ceux qui la portent — 93 aux six pôles de
  commission, 42 à « Organisation du club ». Le contrôle refuse aussi une
  mission donnée à un non-membre.
- **Le calendrier** : plus aucun jaune hors des « + » et du dock, sur les trois
  vues, mesuré par balayage des couleurs calculées.
- **L'ouverture d'un jour** : ouverture, fermeture par le même en-tête, les deux
  flèches, les deux extrémités, le changement de semaine, l'aller-retour
  mois/semaine, et un filtre décoché pendant qu'un jour est ouvert.
- **La page d'un projet du club, de bout en bout** : ouvrir, poser une étape par
  le formulaire, la glisser au 12 septembre — la frise dit « le 12 septembre »,
  la barre apparaît, la base porte la date. **Les données d'essai ont été
  supprimées** : `select count(*)` rend 0 sur les deux tables.
- **Téléphone** : aucun débordement horizontal sur l'accueil, les trois vues des
  réunions, la fiche, les partenaires, le calendrier et la page d'un pôle.
- **Les bancs du dépôt passent tous** : organigramme, gabarits, message du jour
  (31 cas), accueil FCH, adresses du cap, fiche d'évènement. Le contrôle de
  coquille ne signale que son faux positif préexistant sur un SVG data URI —
  *vérifié en remisant les changements : il était déjà là.*

### § 2.4 — Trois défauts trouvés à l'écran, dont deux muets

Ils méritent d'être lus : les deux derniers ne levaient aucune erreur.

1. **Un `prompt()` du navigateur** pour saisir une étape. Il n'existe nulle part
   ailleurs dans le dépôt, ne sait pas demander une date, et a l'allure du
   système. Remplacé par `FORMULAIRES.etape`, celui du hub.
2. **Une collision d'attributs avec le site.** `data-choisir`, `data-vue-cal` et
   `data-periode` sont déjà écoutés par `hermitage.js`. Choisir une étape faisait
   remonter le clic, le site redessinait, le module se remontait — et l'étape
   était reposée avant qu'on ait touché un jour.
3. **Le même problème un étage plus bas, sur les évènements de pointeur.** Le
   site appelle `brancherSelection` sur SA section ; les cases de mon calendrier
   sont dedans. **L'écriture partait — la base recevait l'échéance — mais l'objet
   modifié n'était plus celui de la liste : rien ne bougeait à l'écran, et un
   rechargement montrait le bon résultat.** *C'est la pire façon de s'apercevoir
   d'un défaut ; la garde est posée en dernier dans `brancher`, donc exécutée en
   dernier.*

*Et deux pièges de méthode déjà connus, payés à nouveau : `.bloc ul` qui passe
toute liste en grille de 21 rem (les phrases se coupaient en plein mot), et une
piste de grille implicite qui vaut `auto` (187 px de défilement horizontal sur
téléphone). Les conventions les décrivent tous les deux.*

### § 2.5 — PAR OÙ REPRENDRE (du plus périssable au moins pressé)

1. **LE PORTRAIT DE LORENZO MONTRE LE VISAGE DE LOÏC** dans l'onglet « Bureau et
   référents » et sur sa fiche. Ce n'est pas une régression de la session :
   `Bureau/Loïc.png` et `Bureau/Lorenzo.png` sont **deux recadrages du même
   cliché**, et ça date de l'import du 16 septembre. Aux commissions il est
   désormais juste. **Corriger demande une décision de Noé** — sa photo des
   commissions devient-elle son portrait principal, ou le club refait-il son
   export ?
2. **LES 28 PROJETS DU CLUB N'ONT PAS D'ÉTAPES**, par construction : les tables
   sont vides et se remplissent à la demande. Si une session future les trouve
   vides, **c'est l'état voulu**, pas un chargement raté.
3. **LA COQUILLE A PRIS 1,6 Mo** (portraits : 1,6 → 3,2 Mo). Noé en a été
   informé, il n'a pas tranché. *Si le téléchargement gêne sur son téléphone,
   c'est là qu'il faut regarder — les deux nouveaux jeux peuvent sortir du cache
   sans rien casser d'autre que l'organigramme hors ligne.*
4. **UNE TÂCHE NE PEUT PAS SE RATTACHER À UN PROJET DU CLUB.** Voulu, confirmé.
   Si l'usage le redemande, il faudra une troisième table — pas un changement de
   `taches.projet_id`, qui ramènerait les projets du club dans le cap de Noé.
5. **LES TROIS ÉCRANS QUI GLISSENT TOURNENT ENCORE SUR LEUR COPIE** (voir
   § 4.15, point 4) : « Ma semaine », la page d'un projet et celle d'un objectif.
   `brancherPriseEnMain` existe depuis le 16 septembre et la page d'un projet du
   club s'en sert ; les trois anciennes non.
6. **Onze règles de `css/fch.css` demandent une graisse 800 qui n'existe pas** et
   rendent du 900. *Mesuré : « Nos engagements » fait 331,96 px en 800 comme en
   900.* Rien n'est cassé, mais un réglage qui n'a jamais eu d'effet finit par
   être « corrigé » par quelqu'un.
7. **Google Sans tient toujours les barres du calendrier**, sur les quatre
   calendriers du hub. Noé a demandé Gilroy pour Inter et Geist Mono, pas pour
   elle. La changer ici seulement ferait parler au club une autre langue que le
   reste.
8. **Les points ouverts du FCH n'ont pas bougé** : voir `docs/fch-spec.md` § 7 —
   les 13 logos manquants sur 20, la modification et la suppression d'un
   partenaire.
9. **Les écarts de données du § 4 n'ont pas bougé** : le goûter de Noël (18 ou
   19 décembre), et « Tournoi » contre « Concours » de pétanque.
10. **DEUX RENVOIS INTERNES POINTENT DANS LE VIDE** — « § 6.6 » et « § 6.7 »,
    cités dans les § 4 et § 7. *Ils étaient DÉJÀ cassés avant cette session
    (« § 3.6 » et « § 3.7 » hier) : chaque relais décale les sections d'un rang,
    et un renvoi écrit en toutes lettres vieillit à chaque fois.* Je ne les ai
    pas « corrigés » au jugé — pointer vers la mauvaise section serait pire que
    de ne pointer nulle part. **Le jour où quelqu'un les relit, c'est leur TEXTE
    qui dira ce qu'ils visaient.**

### § 2.6 — Ce qui est TRANCHÉ et sort des questions ouvertes

- ~~**Deux portraits différents portent le nom « Christophe Lucchetta »**~~ —
  ouvert depuis le 16 septembre, **tranché par Noé** : ce sont deux photos de
  lui, une par organigramme, et la question n'avait de sens que tant qu'une
  personne n'avait qu'un portrait. Le point 6 des questions ouvertes de
  `docs/fch-spec.md` est à jour.
- ~~**Le statut d'un point d'ordre du jour ne se change plus**~~ — la régression
  signalée au relais précédent (§ 3.10, point 1) **n'a pas été reprise cette
  session** et reste ouverte. *Elle sort de « par où reprendre » parce qu'elle y
  était déjà ; elle n'en est pas réglée pour autant.*
- ~~**Les pages des commissions n'existent pas**~~ — elles existent : ce sont les
  pages de pôle, et elles portent le récapitulatif des missions, l'équipe, les
  projets et les objectifs.

---

## § 3 — Relais des 19–20 septembre (les réunions du club, et son projet)

**TOUT EST COMMITÉ ET POUSSÉ sur `main`** — trois commits, dans cet ordre :

| | | |
|---|---|---|
| `a297091` | Les deux bandeaux de l'accueil : l'avant naît, l'après se tait | hub |
| `5f81f3c` | Le « + » arrive sur les deux étagères, et il passe enfin devant | hub |
| `bffaa19` | Les réunions s'enchaînent, le projet du club s'ouvre par ses axes | site FCH |

**`git status` est propre** : ce relais et `docs/yuno-spec.md` partent avec lui.
*Le second portait depuis le 17 septembre un ajout jamais commité — la frise de
la semaine, qui a déménagé dans `js/gabarits.js`. Le CODE était poussé, sa spec
non : elle décrivait un module au mauvais endroit depuis trois jours.*

**UN NOUVEAU BANC** : `tools/essai-message-du-jour.mjs` (31 cas), et
`tools/essai-accueil-fch.mjs` s'est étoffé. **Une migration** :
`20260920100000_reunion_suite.sql`, appliquée en base ET versionnée.

**Le détail vit dans `docs/fch-spec.md`**, qui fait autorité sur le site du club
et porte sept sections neuves datées du 20 septembre. Ce relais ne le recopie
pas : il dit ce qui a été DÉCIDÉ, ce qui a été VÉRIFIÉ, et ce qui reste ouvert.

**SEIZE DEMANDES**, toutes de Noé, presque toutes parties d'un défaut qu'il a vu
à l'écran :

| | Ce qui a été fait | Où |
|---|---|---|
| 1 | le bandeau de l'APRÈS se tait quand le compte-rendu est écrit | § 3.1 |
| 2 | le bandeau de l'AVANT naît — la porte de la préparation | § 3.2 |
| 3 | le « + » sur les deux étagères de la bibliothèque | § 3.3 |
| 4 | le « + » passe devant le contenu, partout | § 3.4 |
| 5 | la carte du site du club se tait aussi | § 3.5 |
| 6 | la chaîne des réunions : `cr_suivi` pose la suivante | § 3.6 |
| 7 | le suivi des actions : d'où elle vient, si elle est faite | § 3.7 |
| 8–12 | la fiche de réunion, refondue en cinq passes | § 3.8 |
| 13–16 | le projet du club : ses axes, ses pôles, leurs visages | § 3.9 |

### § 3.1 — Le message qui ne partait pas (le défaut fondateur)

Noé : *« j'ai rempli le compte-rendu de réunion depuis le message qui m'était
proposé dans le hub, mais le message n'est pas parti une fois le compte-rendu
enregistré. »*

**LA RÈGLE N'AVAIT JAMAIS BOUGÉ** — le bandeau dit « une réunion FCH **sans
bilan** » depuis le 29 août. **C'est le CODE qui ne savait pas la tenir** :
`suiteDuJour` ne lisait que la table `evenements`, et le compte-rendu vit dans
`fiches_reunion.cr_date`. *Aucun chemin entre les deux, donc le message revenait
tous les matins jusqu'à ce qu'on le chasse à la croix — et c'est exactement ce
que Noé avait fini par faire : sa « Réunion Lina » portait `cr_date` ET
`sans_suite`.*

- **Le pendant Yuno marchait déjà** : le carnet écrit pose `vecu` sur
  l'événement lui-même, que le bandeau lisait.
- **DEUX ÉTATS POUR DEUX NATURES, CHACUN LÀ OÙ IL VIT.** Recopier le
  compte-rendu sur l'événement aurait fait deux endroits à tenir d'accord, et
  *c'est toujours celui qu'on regarde le moins qui finit par mentir.*
- **JAMAIS EN ÉCRIVANT `sans_suite` À LA PLACE DE NOÉ** : la croix dit « je n'en
  veux pas », pas « c'est fait ». Un troisième sens dans cette colonne rendrait
  les deux refus illisibles.
- **`sans_suite` a été remis à `false`** sur sa Réunion Lina : il l'avait posé
  pour faire taire un message qui ne partait pas, le message se tait maintenant
  tout seul.

### § 3.2 — Le bandeau de l'AVANT

Noé : *« pour la préparation des évènements (réunion FCH, match Yuno),
j'aimerais aussi un message sur le hub qui m'emmène vers la fiche de
préparation. »*

**IL S'AJOUTE À LA TÂCHE « PRÉPARER… », QUI EXISTAIT DÉJÀ À J−2**, et les deux ne
disent pas la même chose : **un cercle se coche, une porte emmène.** La tâche est
le TRAVAIL, le message est le CHEMIN vers une fiche qui vit dans un site.

- **MÊME SEUIL QUE LA TÂCHE** — `PREPARATION_MONTE_A` a déménagé de `js/api.js`
  vers `js/orientation.js`, que l'API importe désormais. *Deux nombres pour la
  même question finiraient par se contredire.* La règle des natures
  (`seDeclarePreparable`) a suivi le même chemin : elle était écrite deux fois,
  avec un commentaire qui avouait le doublon.
- **IL TIENT JUSQU'AU SOIR DU JOUR J** — la fiche sert PENDANT. L'après prend le
  relais à J+1 : *vérifié de J−3 à J+3, aucun trou, aucun recouvrement.*
- **LA FICHE NE LE FAIT PAS TAIRE, ELLE CHANGE SON MOT.** Le hub ne crée jamais
  la fiche à la place de Noé : choisir son modèle est un geste du site.
- **PAS DE CROIX SUR L'AVANT** : elle écrit `sans_suite`, qui vaut pour
  l'événement ENTIER — refuser la préparation tuerait le bilan deux jours plus
  tard.
- **UN SEUL BANDEAU À LA FOIS** (`messageDuJour`) : **ce qui arrive passe devant
  ce qui est passé.**

### § 3.3 — Le « + » sur les deux étagères

Noé : *« rajoute le même plus […] pour rajouter un livre ou un film/série (en
fonction de la page dans laquelle je suis) uniquement. »*

Il porte `data-ajout` comme le bouton de pied — **le même geste, déjà écrit** —
et le « uniquement » ne coûte pas une ligne : le rond vit DANS le bloc de son
rayon, que `appliquerLaVue` masque pour les autres vues.

> **LE BOUTON DE PIED « Ajouter un livre » EST RESTÉ**, et fait donc doublon.
> *Décision prise sans la lui demander : il a dit « rajoute », pas
> « remplace ».* Voir § 3.10.

### § 3.4 — Le « + » ne recevait plus le clic (défaut trouvé en mesurant)

Noé : *« sur toutes les pages il doit passer au-dessus de tout. »*

**CE N'ÉTAIT PAS UN DÉFAUT D'ALLURE** : sans `z-index`, le rond était recouvert
par tout élément positionné, et **il ne recevait plus le clic du tout**. *Mesuré
sur les cinq pages qui le portent ; un vrai clic au centre exact du « + » des
Tâches n'ouvrait pas la tuile.*

**L'ABSENCE DE `z-index` N'ÉTAIT PAS UN OUBLI** — le CSS en donnait la raison
(« le voile de la tuile passe devant lui »). **Cette raison est tombée le
15 septembre**, quand le rond s'est mis à s'ÉTEINDRE pendant que la tuile est
ouverte. *Une règle qui survit à sa raison finit par en casser une autre.*

**15, ET NON « AU-DESSUS DE TOUT » AU SENS LITTÉRAL** : devant le contenu (qui
plafonne à 10), derrière la navigation (dock 18, barre 20) et les voiles (40).
*Mesuré à 375 comme à 788 px : le rond finit 16 à 18 px AU-DESSUS du dock, les
deux ne se rencontrent jamais.*

### § 3.5 — La carte du site du club se tait, elle aussi

Même règle que le § 3.1, et **désormais la même colonne** : `cr_date`. *Deux
écrans qui poseraient la même question et cesseraient de la poser à des moments
différents, ce sont deux écrans dont un ment.* La réunion sort de « en cours » ;
la cascade retombe sur la suivante — **l'accueil du club n'est jamais muet**.

### § 3.6 — La chaîne des réunions (migration `suite_de_id`)

Noé : *« lorsque je mets une date de prochaine réunion, il faut que ça crée
l'évènement à cette date avec le même nom que la dernière réunion + le numéro
[…] et donc être lié à la réunion du 18 pour que ma préparation soit aidée par
le compte-rendu de la dernière. »*

**LE NUMÉRO VIENT DE LA CHAÎNE, JAMAIS DU TITRE.** Lire le nombre écrit à la fin
d'un nom marche sur « Réunion Lina 2 » et se trompe sur « Réunion CA 2026 », qui
deviendrait « Réunion CA 2027 ». On remonte les maillons : la RACINE porte le
nom, la LONGUEUR porte le rang.

- **`evenements.suite_de_id`, PAS UN CHAMP SUR LA FICHE** : au moment où la
  suite naît, elle n'a pas encore de fiche.
- **REJOUABLE** : réenregistrer ne duplique pas, changer la date **déplace**.
  *Testé 25 → 29 → 25 : une seule ligne.* **Le titre ne se réécrit pas** en
  déplaçant.
- **ON NE SUPPRIME JAMAIS** : effacer la date laisse la réunion au calendrier.
- **« Réunion Lina 2 » du 25 septembre EST une vraie donnée de Noé**, née de son
  compte-rendu. *Elle reste en base. Les fiches vides que mes tests ont créées,
  elles, ont été supprimées.*

### § 3.7 — Le suivi des actions

Noé : *« je dois savoir de quelle réunion elles proviennent et pouvoir noter si
elle a été faite. »*

**LES DEUX EXISTAIENT EN BASE** (`fiche_id`, `statut`) **et manquaient à
l'écran.** Noter qu'une action est faite se faisait déjà — en pressant
l'étiquette de statut — mais **une étiquette ne se présente pas comme un geste**,
et Noé ne l'avait pas trouvée. Le rond d'une tâche l'a remplacée ; l'étiquette
garde son cycle à trois crans, seul chemin vers « en cours ».

### § 3.8 — La fiche de réunion, refondue en cinq passes

Tout le détail est dans `fch-spec.md`. Ce qui compte pour la suite :

1. **« Ce qui vient d'avant » est UNE grande tuile, avec UN SEUL pli** — voir
   § 3.10, c'est un aller-retour.
2. **Le contrat et l'ordre du jour côte à côte, en tuiles** : ils étaient **les
   deux seuls blocs de la fiche à ne pas l'être**.
3. **Les lignes du suivi resserrées**, et le nom de la tâche redevenu dominant.
4. **Quatre phrases d'aide retirées** — contrat, ordre du jour (deux), Conclure.
5. **La tuile d'un point refaite**, et on la modifie en la touchant : **la tuile
   VOLANTE de la création se rouvre, remplie**.

### § 3.9 — Le projet du club : ses axes, ses pôles, leurs visages

**LES PÔLES ET LES COMMISSIONS SONT LA MÊME CHOSE** — décision de Noé, prise sur
question posée : *« il faut fusionner les 2, certaines n'ont pas de responsable
ni de membre mais ce n'est pas grave, ça arrivera plus tard. »* **Cette décision
renverse une note de `js/projet-fch.js`**, corrigée à la source.

**QUATRE ÉCRANS NEUFS** : `…/axes`, `…/axe-<id>`, `…/poles`, `…/pole-<id>`. Dix
domaines — les neuf pôles plus la **Buvette**, commission sans pôle.

- **LES DEUX TABLES RESTENT SÉPARÉES** : l'une porte ce qu'on VISE, l'autre QUI
  le porte ; elles se marient à l'écran par leur identifiant. *Les fondre
  demanderait de décider aujourd'hui ce que Noé a dit qui viendrait plus tard.*
- **L'AXE D'UN DOMAINE SE DÉCLARE, IL NE SE DÉDUIT PAS** (`AXE_DU_DOMAINE`). Je
  le déduisais en CROISANT les axes et les pôles d'un même objectif : *mesuré,
  onze paires produites, deux fausses.* **Un produit cartésien n'est pas une
  vérité.**
- **LES « FILTRES » DE LA PAGE DES OBJECTIFS SONT DEVENUS DES PORTES** :
  `pole-<id>` ouvre la page du pôle. Le filtrage a disparu du code.
- **Les tuiles montrent les visages de l'équipe**, responsable en tête et plus
  gros, et la page se range en **quatre blocs, un par axe**.

### § 3.10 — ⚠️ LES ALLERS-RETOURS DE NOÉ (à ne pas « corriger »)

**Six décisions ont été prises, puis reprises par lui.** Chacune ressemble à une
erreur quand on arrive après.

| Ce qui a été fait d'abord | Ce qu'il a demandé ensuite | Pourquoi ça tient |
|---|---|---|
| un pli pour le récap, un pli pour le suivi | *« une grande tuile, masquer les 2 en même temps »* | ce ne sont pas deux blocs qu'on range l'un après l'autre : c'est UNE chose, ce qui vient d'avant |
| les deux colonnes avec leur sous-titre | *« enlève les titres »* | chaque colonne se dit seule — le nom de la réunion à gauche, la question à droite |
| le titre d'un point resserré à 13 px | *« le nom doit être ce qu'on voit le plus »*, puis *« un peu plus gros »* | on ne monte pas le titre en écrasant ses voisins : **on descend le service**. Arrivé à 17,8 px / 600 |
| le temps du point dans l'en-tête | *« sur la même ligne que le titre, en jaune et italique »*, puis *« aligné à droite »* | il ne dit pas ce que le point EST — ça, c'est la pastille —, il dit ce qu'il COÛTE |
| la ligne du titre au milieu de la tuile | puis *« moins d'espace entre la sortie et le titre qu'entre la pastille et le titre »* | **les deux tirent en sens contraire** : le rembourrage se déséquilibre (8 en haut, 12 en bas) pour rendre en dessous ce qu'on ajoute au-dessus |
| la buvette rattachée par déclaration | puis *« éducatif uniquement le terrain, cohésion l'inverse »* | la déclaration a été ÉTENDUE aux dix domaines : c'est le croisement qui était faux, pas le cas particulier |

**Et trois décisions prises sans les lui demander, dites mais non confirmées :**

1. **Les boutons « Traité » et « Reporté » ont quitté la tuile d'un point**, avec
   leur gestionnaire. **Conséquence, dite et non tranchée** :
   `fiches_reunion_points.statut` ne se change plus nulle part, et la carte de
   l'accueil du club — qui montre « les trois points qui restent » — montrera
   désormais les trois PREMIERS, pour toujours. *Le guide du club demandait ce
   geste ; sa place serait le menu discret de la ligne.*
2. **L'écran vide de l'ordre du jour est parti** avec la phrase d'aide. Noé avait
   écrit « cette phrase » au singulier et sa capture en cadrait deux.
3. **Le bouton de pied de la bibliothèque est resté** malgré le doublon avec le
   « + ».

### § 3.11 — Ce qui est TRANCHÉ et sort des questions ouvertes

- **Les pôles et les commissions ne sont plus deux choses.** La note de
  `projet-fch.js` qui affirmait le contraire est corrigée à la source.
- **Le message du hub et la carte du club se taisent par la même colonne.**
  C'était deux écrans qui posaient la même question sans s'accorder.
- **Le seuil de la préparation et la règle des natures ne sont plus écrits deux
  fois** : ils vivent dans `js/orientation.js`, que `js/api.js` importe.
- **L'icône de copie ne se dessine plus qu'une fois** (js/gabarits.js), comme le
  « + » flottant. *Pour une icône dont le sujet EST la copie, en faire une
  seconde aurait été presque drôle.*

### § 3.12 — PAR OÙ REPRENDRE (du plus périssable au moins pressé)

1. **UNE DONNÉE DE NOÉ A DISPARU PENDANT LA SESSION, ET CE N'EST PAS MOI.** Son
   point d'ordre du jour d'essai (« vkejfnv », sortie « eongg », 14 min) était en
   base à 22 h 38, il n'y est plus. *Mes tests n'ont touché que ses minutes
   (14 → 20 → 14).* **À lui confirmer** — s'il ne l'a pas retiré, il faut
   chercher.
2. **LE STATUT D'UN POINT NE SE CHANGE PLUS** (§ 3.10, point 1). C'est la seule
   régression fonctionnelle assumée de la session, et elle est silencieuse :
   la carte de l'accueil du club se figera sur les trois premiers points.
3. **LA CROIX D'UN POINT N'APPARAÎT QU'AU SURVOL** — comportement général du hub
   pour tous les boutons de retrait (`.bloc li:hover`). **Sur téléphone il n'y a
   pas de survol** : elle est invisible et pourtant cliquable. *Préexistant, non
   corrigé, non demandé — mais la demande de Noé portait précisément sur sa
   place.*
4. **L'ORDRE DES PÔLES DE L'AXE « IMAGE »** s'affiche Communication · Partenaires
   · Identité, là où l'arborescence de Noé dit Communication · Identité ·
   Partenaires. Il vient de l'ordre de `POLES_FCH`. *Signalé, non changé.*
5. **Les écarts de données du § 4 n'ont pas bougé** : le goûter de Noël (18 ou
   19 décembre), et « Tournoi » contre « Concours » de pétanque.
6. **LES TROIS ÉCRANS QUI GLISSENT TOURNENT ENCORE SUR LEUR COPIE** (§ 4.15,
   point 4) : « Ma semaine », la page d'un projet et celle d'un objectif.
7. **Les points ouverts du FCH n'ont pas bougé** : voir § 7.6 — les 13 logos
   manquants sur 20, la modification et la suppression d'un partenaire, les
   portraits homonymes.

---

## § 4 — Relais du 17 septembre (le site du FC Hermitage, de bout en bout)

**COMMITÉ ET POUSSÉ sur `main`** (`9eb8f39`, « Le site du club : l'accueil se
classe, le cap et les évènements arrivent »), donc **en ligne** : GitHub Pages
sert la nouvelle version. **Rien n'attend sur `main`** — `git status` est propre.

Vingt fichiers, +2 984 / −316, dont **trois nouveaux bancs d'essai** :
`tools/essai-accueil-fch.mjs`, `tools/essai-cap-adresses.mjs`,
`tools/essai-fiche-evenement.mjs`.

**LA SESSION A SEPT TOURS**, tous sur le site du club, tous partis d'une demande
de Noé :

| | Ce qui a été fait | Où |
|---|---|---|
| 1 | l'accueil devient un CLASSEMENT — 2 018 px → 927 | § 4.1 à 0.6 |
| 2 | la forme, et les quatre pages empruntées au hub | § 4.7 |
| 3 | le calendrier d'un évènement | § 4.8 |
| 4 | la page Communication devient un hall | § 4.9 |
| 5 | « Préparer sa com » mène à la fiche | § 4.10 |
| 6 | les tuiles du site flottent | § 4.11 |
| 7 | la phrase de la Présidence | § 4.12 |

**Le détail vit dans `docs/fch-spec.md`**, qui fait autorité sur ce site et a été
tenu à jour à CHAQUE étape — l'accueil, les écrans du cap, la fiche d'un
évènement, le hall de la Communication, les tuiles. Ce relais ne le recopie pas :
il dit ce qui a été DÉCIDÉ, ce qui a été VÉRIFIÉ, et ce qui reste ouvert.

### § 4.1 — La demande, et le défaut mesuré

Noé : *« pour l'accueil du FCH, il faut réorganiser les infos qui doivent y être
et la forme. Pour cela il faut s'appuyer sur ce qu'on a fait sur le hub et
yuno. »*

**C'EST LE DÉFAUT DE L'ACCUEIL YUNO DU 15 SEPTEMBRE, à l'identique.** Mesuré
avant d'y toucher : **2 018 px**, cinq blocs fixes, dont « À faire » à 644 px et
un cap qui s'ouvrait sur **trois rangées de points vides** (huit jalons, aucun
atteint). Pendant ce temps l'accueil ne disait **rien** de ce que le site charge
déjà : **65 engagements partenaires sur 69**, **7 partenaires sur 20** sans
virement, et **54 parutions toutes en « à préparer », zéro en « à programmer »**.

**Réponse : la règle de Yuno.** Un bloc fixe (le travail), le reste est un
classement. *Mesuré après : **927 px** sur ordinateur, 1 566 sur téléphone, et
**aucune requête de plus** — tout était déjà chargé.*

### § 4.2 — Les trois décisions du PREMIER TOUR (elles ne se re-devinent pas)

> *Les décisions des six tours suivants vivent dans leur section ; **celles qui
> ont fait un ALLER-RETOUR sont récapitulées au § 4.13**, parce que ce sont
> exactement celles qu'une session future « corrigerait » en croyant bien faire.*

1. **L'ORDRE DE LA CASCADE : le moment d'abord** — réunion, temps fort, parution
   à 48 h, virements, puis le repli. *« La com' d'abord » lui a été proposée et
   écartée.*
2. **« À faire » RESTE un bloc fixe et cochable**, à **trois** lignes au lieu de
   sept, là où Yuno en a fait une porte. Le site est l'atelier : on y coche.
3. **Les quatre portes de la réserve** : engagements · com' (frise) · réunions ·
   évènements.

### § 4.3 — Ce qui a été décidé SANS lui demander (à lui dire)

- **LES VICTOIRES ONT QUITTÉ L'ACCUEIL.** Elles étaient du bilan sur l'atelier, et
  `#fch` comme « Le chemin » les portent déjà. C'est la division que la spec pose
  elle-même, et Yuno n'en montre pas davantage. **C'est la seule décision de la
  session qui ne soit pas la sienne.**
- **Le rang 4 ne parle que des VIREMENTS**, pas des 65 engagements. Ceux-ci sont
  une vérité permanente : une carte qui les afficherait six mois durant
  deviendrait un meuble et mangerait à jamais le rang 5 — l'écueil que Yuno a
  documenté avec sa fournée du lundi. **Ils gardent leur porte.** *Si « un
  chantier partenaires qui arrive » voulait dire autre chose pour lui, c'est ce
  rang-là qu'il faut rouvrir.*

### § 4.4 — Ce qui a été mis en commun plutôt que recopié

- **`friseDeLaSemaine` a déménagé dans `js/gabarits.js`** ; `js/yuno.js`
  l'importe de là. Elle se peint à `--accent` sans rien savoir de son site — doré
  chez Yuno, jaune du club au FCH. *Vérifié : l'accueil Yuno rend toujours ses
  2 frises, 14 cases, 2 gravures, sans une erreur.*
- **`construireCapGrave` a gagné `marquerSuivant` et `adresse`**
  (js/objectifs-commun.js), par symétrie exacte avec `construireProgression`.
  *Vérifié : `#dashboard` et `#fch` sont inchangés — aucune marche allumée,
  le lien pointe toujours `#objectifs`.*
- **`dateDeLEvenement` / `prochainEvenementClub`** (js/evenements-club.js) lisent
  la date écrite en toutes lettres plutôt que d'ajouter une colonne ISO : deux
  écritures d'une même date finissent par se contredire. *Les neuf dates
  vérifiées hors écran.*
- **Les portes réutilisent `porte()` des halls du site.** Aucun dessin nouveau.

### § 4.5 — Ce qui a été vérifié, et comment (toute la session)

**HORS ÉCRAN — trois bancs d'essai, rejoués à chaque passe :**

- **`tools/essai-accueil-fch.mjs`, 14 cas** : les cinq rangs de la cascade — *y
  compris ceux qui doivent SE TAIRE* —, le plafond de trois portes, « jamais deux
  de la même rubrique », le repli jamais muet.
- **`tools/essai-cap-adresses.mjs`, 23 cas** : où mènent les liens depuis le hub,
  depuis Yuno et depuis le club, **`#hermitagexyz` compris** (le test porte sur le
  premier segment, pas sur un préfixe).
- **`tools/essai-fiche-evenement.mjs`, 11 cas** : le rapprochement temps fort →
  fiche, dont **les deux ambigus qui doivent refuser**.
- `node --input-type=module --check` sur les 46 modules,
  `node tools/verifier-gabarits.js`, `node tools/verifier-organigramme-fch.js`
  (44 fiches, 23 groupes).

**À L'ÉCRAN, sur les vraies données :**

- **21 pages du site**, de 375 à 1 240 px : aucun écran vide, aucun débordement,
  aucune erreur console.
- **98 tuiles** portent leur translucidité, et **aucun conteneur de photos n'a de
  fond** (§ 4.11).
- **Les gestes, de bout en bout** : cocher une tâche ouvre la fenêtre de durée
  *sans* naviguer ; la tuile mène aux tâches ; une idée se choisit et se pose sur
  un jour ; « Préparer sa com » ouvre la fiche sur son mois.
- **Yuno et le hub sont intacts** — accent doré, frises et gravures d'un côté ;
  « tous espaces » et ses filtres de l'autre. *C'est ce qu'il faut revérifier en
  priorité si l'un des modules partagés bouge.*

**EN BASE — deux écritures d'essai, faites puis EFFACÉES** : une idée posée au
15 octobre, une publication créée depuis un jour vide. *76 publications avant,
76 après.*

**EN LIGNE**, après le push : les onze morceaux du nouveau code répondent sur
`noedelahaye-sketch.github.io/hub` — `hallDeLaCom`, `carteDuMoment`,
`data-tuile-vers`, `dansUnSite`, `dansLeSiteFch`, `ficheDeLEvenement`,
`calendrierDeLEvenement`, `brancherPriseEnMain`, `friseDeLaSemaine`,
`fch-carte-porte`, `evenement-calendrier` — et la phrase retirée n'y est plus.
*La vérification s'arrête aux fichiers : le site public demande la connexion de
Noé, et on ne saisit pas ses identifiants.*

> **UNE LEÇON DE MESURE, à ne pas réapprendre.** Lire l'alpha d'un fond avec
> `includes('0.82')` **ment** : le navigateur rend `oklab(…)` pendant une
> transition et `color(srgb …)` au repos. **On peint la couleur dans un canevas et
> on lit son alpha.** *Six « fautives » fantômes trouvées ainsi.*

### § 4.6 — Les pièges payés (ils ne se devinent pas)

- **`node --check` NE VÉRIFIE PAS UN MODULE ES.** Une virgule en trop dans une
  liste d'import (`{ CHEVRON,, friseDeLaSemaine }`) **est passée sans un mot** —
  le module ne se serait pas chargé, emportant tout l'écran. La vérification
  juste est `node --input-type=module --check < fichier`. *Consigné dans
  CLAUDE.md.*
- **LA SPÉCIFICITÉ, UNE DIXIÈME FOIS.** `.bloc ul:not(.liste-jalons)` (0-2-1) bat
  `.fch-hall-lots` (0-1-0) : la piste valait la largeur de son contenu et
  l'ellipse ne s'appliquait jamais. *Mesuré : 315 px dans une colonne de 250.*
  Les deux autres halls y échappaient en vivant **hors** des blocs ; celui-ci
  porte un titre, donc il y vit. Écrit `.bloc ul.fch-hall-lots` — **les trois
  halls du site en profitent.**
- **DEUX NOMS VOISINS POUR DEUX TABLES** : `etat.partenaires` sont les CONTACTS,
  `etat.partenairesSuivi` les partenaires DE LA SAISON avec leurs engagements.
  J'ai pris le premier — la porte des engagements est restée muette, et **le banc
  d'essai est passé au vert en ne testant rien**. Corrigé des deux côtés, et le
  banc le dit maintenant en commentaire.
- **LE CACHE A MENTI UNE FOIS DE PLUS** : le CSS était à jour sur le serveur et la
  page appliquait l'ancien. `caches.delete` + désinscription du service worker.
  *Mais attention : la deuxième fois, ce n'était PAS le cache — c'était la
  spécificité. Vider le cache avant d'avoir mesuré la règle gagnante fait perdre
  du temps et accuser le mauvais coupable.*

### § 4.7 — SECOND TOUR : la forme, et les quatre pages empruntées

**Quatre demandes de Noé après avoir vu l'accueil**, dont une qui en corrige une
autre en cours de route :

1. *« les liens vers page ne doivent pas être aussi gros »* ;
2. *« un bouton de couleur pour la tuile dynamique du haut »*, **puis** ⚠️ *« non,
   un bouton sous forme de tuile dans le même style que ce qu'on fait chez
   Yuno »* — *l'aplat d'accent a donc vécu dix minutes : une pastille jaune
   pleine criait plus fort que la carte qui la porte. **Ne pas y revenir.*** La
   porte est maintenant le dessin des portes du site (`.fch-hall-porte`), en
   compact ;
3. *« simplement appuyer sur la tuile des tâches pour aller à toutes les
   tâches »* — la tuile entière mène, le gros lien qui la fermait est parti, et
   `data-tuile-vers` généralise au site la mécanique de la tuile d'un partenaire ;
4. *« créer une page tâches dans le site FCH comme c'est fait sur Yuno, et une
   page objectif, et projet »*.

**LES QUATRE PAGES SONT LES MODULES DU HUB**, montés dans le site comme chez
Yuno — `#hermitage/cap`, `/cap/caps`, `/cap/projets`, `/objectif/<id>`,
`/projet/<id>`, `/taches`. Rien n'a été recopié. Le détail vit dans
`docs/fch-spec.md`, § « Le site monte les écrans du cap ».

**LE PIÈGE QUI SE SERAIT VU TOUT DE SUITE, et qui a été mesuré** : la page d'un
objectif et celle d'un projet posent `body.dataset.espace` pour prendre la
couleur de leur espace. Depuis un site, ça remplace `hermitage` par `fch` — *le
site perdait son bleu, sa police et son dock d'un coup*, `--fond-carte` retombant
à `#212426`. La garde existait pour Yuno seul (`dansLeSiteYuno`) ; elle est
devenue **`dansUnSite`**, une seule fonction pour les deux sites et le prochain.

**DEUX AUTRES GARDES ONT SUIVI**, et elles disaient Yuno en dur : la page des
tâches (« Tout ce qu'il y a à faire pour Yuno ») et le titre de la galerie
(« Mon cap — Yuno »). Le nom vient désormais de l'espace filtré. *Sans ça, le
site du club aurait nommé Yuno — le genre de faute qu'on ne voit que sur l'écran
qu'on regarde le moins.*

**`tools/essai-cap-adresses.mjs` est né** : il éprouve hors écran où mènent les
liens depuis le hub, depuis Yuno et depuis le club, **`#hermitagexyz` compris** —
le test porte sur le premier segment, pas sur un préfixe.

**LE CACHE M'A FAIT ACCUSER MON PROPRE CODE.** Le fichier servi était à jour
(vérifié par `fetch`), le comportement ancien : ce n'était ni le service worker
(désinscrit) ni la spécificité, mais **le cache HTTP du navigateur sur les
modules ES**. Un paramètre dans l'URL (`?v=2`) tranche en trois secondes.
*Vérifier le style calculé OU recharger avec un paramètre avant de soupçonner le
code — c'est la troisième cause possible, et elle ne se devine pas.*

**Vérifié à l'écran** : les neuf adresses du site répondent, toutes en bleu du
club, aucun débordement de 375 à 935 px, aucune erreur console. Les liens de la
galerie montée dans le club pointent tous `#hermitage/…`. **Yuno et le hub sont
intacts** — accent doré et frises d'un côté, « tous espaces » et ses filtres de
l'autre. La tuile des tâches mène aux tâches ; le rond d'une tâche ouvre la
fenêtre de durée **sans** naviguer.

### § 4.8 — TROISIÈME TOUR : le calendrier d'un évènement

**Demande de Noé** : *« pour les évènements, dans leur page, je dois avoir un
calendrier sur lequel je peux prévoir la communication. »*

**C'EST LA PAGE D'UN PROJET, appliquée à un évènement du club** : une colonne de
ce qui attend un jour, un calendrier à côté, et l'on glisse de l'une à l'autre.
Le détail vit dans `docs/fch-spec.md`, § « La fiche d'un évènement porte son
calendrier ».

**Ce qui a été décidé, et qu'on ne re-devine pas :**

- **Le calendrier s'ouvre sur le mois de l'ÉVÈNEMENT**, pas sur aujourd'hui — et
  son ancre est à lui, jamais celle de la page Calendrier.
- **Le jour de l'évènement est le pivot**, en tuile pleine à l'accent : c'est
  autour de lui qu'on place tout le reste. Il ne se coche ni ne se glisse — c'est
  une date du planning officiel, pas une ligne de base.
- **Les idées ont quitté la liste du bas** : elles sont dans la colonne, où elles
  se posent. Deux listes pour une même chose finissent par se contredire.
- **Un jour touché POSE ce qu'on a en main, sinon il OUVRE la tuile** — en nature
  publication, déjà rattachée à l'évènement.

**`brancherPriseEnMain` EST NÉE dans `js/calendrier-commun.js`** : le glissement
« d'une colonne vers un jour » était écrit **trois fois**, mot pour mot, et cette
page en aurait fait un quatrième. ⚠️ **Les trois écrans d'origine — « Ma
semaine », la page d'un projet, celle d'un objectif — tournent encore sur leur
copie.** Les faire basculer est un chantier à part, et c'est le genre de dette
qui se paie quand l'une des quatre cesse d'avaler le clic qui suit un glissement.

**LE PIÈGE DE NOMMAGE, PAYÉ UNE ONZIÈME FOIS.** `.evenement-grille` EST la fiche
d'un moment du site Yuno (`css/yuno.css`, chargée sur les trois pages). *Mesuré :
barre de période écrasée à 145 px dans une section de 743, contenu débordant de
107 px.* Renommée `.evenement-calendrier`.

**ET `poserAuCalendrier` NE RECOPIE QUE CE QU'ON LUI NOMME** : sans la ligne
`rubrique`, la publication créée depuis un jour serait née **rattachée à rien**,
sans erreur ni signe. C'est le piège payé chez Yuno la veille, évité ici parce
qu'on l'a cherché.

**Vérifié à l'écran, de bout en bout** : une idée d'essai créée, choisie, posée
au 15 octobre — la date est en base, elle quitte la colonne et apparaît sur la
grille. Puis une seconde créée depuis un jour vide : elle arrive avec sa
rubrique. **Les deux ont été supprimées** (76 publications avant, 76 après).
Aucun débordement à 375, 791 et 1240 px ; « La saison », le calendrier du site et
la fiche d'un moment de Yuno sont intacts.

### § 4.9 — QUATRIÈME TOUR : la page Communication devient un hall

**Demande de Noé** : *« fais une refonte de la page communication du FCH, en
ajoutant un lien ou une page pour gérer la communication des évènements. »*

**LE DÉFAUT ÉTAIT LE MÊME QUE CELUI DES DEUX AUTRES HALLS** : quatre rectangles
avec un nom et une flèche — quatre lignes de menu redessinées, et le menu est à
un geste. Le détail vit dans `docs/fch-spec.md`, § « `#hermitage/creer` — un
HALL ».

**LES CHIFFRES QUI ONT DÉCIDÉ DE LA FORME**, sur 79 publications : **zéro idée
sans date** (la banque est structurellement vide), **56 programmées toutes en « à
préparer » et zéro « à programmer »**, **3 séries qui portent 48 des 79**, **27
sans rubrique**, et **un seul évènement sur neuf a de la com écrite** — le manque
que Noé a nommé.

**Le bilan reste en tête, puis cinq portes** : le calendrier éditorial (la frise
de l'accueil + les deux prochains titres), **les évènements** (le prochain et sa
com, « 1/9 »), la saison, la banque, les parues.

**Décisions, avec leur raison :**

- **La porte des évènements est une PORTE, pas une entrée de menu.** Le menu
  garde « Les évènements » sous « Le club », son rangement du 16 septembre : deux
  entrées de menu pour une page seraient deux endroits à tenir d'accord.
- **Elle porte le nom de sa page** (« Les évènements »), pas « La com des
  évènements » : deux noms pour une page est le défaut corrigé le 28 août. C'est
  le contexte — le hall de la Communication — qui dit de quoi on parle.
  ⚠️ **Conséquence assumée** : on arrive sur une page dont l'onglet du dock est
  « Club » et dont le retour dit « ← Le club ». *Si ça gêne à l'usage, c'est le
  RANGEMENT des évènements qu'il faut rouvrir, pas la porte.*
- **La saison ne compte que les rubriques ÉDITORIALES** : `estRubriqueEvenement`
  écarte les marqueurs d'évènement. *Mesuré : « Évènement · Concours de pétanque ·
  26 septembre 2026 » s'affichait en toutes lettres sur trois lignes et faisait
  compter 4 rubriques au lieu de 3.*
- **L'aperçu des trois publications est parti** avec la rangée de liens : il
  disait ce que la porte du calendrier éditorial montre désormais.
  `portesDuMenu` part avec, faute d'appelant ; `portes()` reste pour les réunions.

**Vérifié** : les 14 écrans du site répondent, aucun vide, aucun débordement de
375 à 1240 px, aucune erreur console. Les cinq portes mènent où elles disent, et
le retour « ← Communication » tient sur les quatre sous-pages.

### § 4.10 — CINQUIÈME TOUR : « Préparer sa com » mène à la fiche

**Demande de Noé** : *« le lien de préparer sa com doit mener à la page de
l'évènement. »*

**IL A FALLU UN RAPPROCHEMENT, parce que ce sont deux choses** : le temps fort est
une ligne de `evenements`, la fiche est une entrée du planning officiel écrite
dans le dépôt. **Le titre est exclu comme clé, et c'est mesuré** — « Tournoi de
pétanque » en base contre « Concours de pétanque » au planning, « Tournoi Rose »
contre « Tournoi rose ».

`ficheDeLEvenement` (js/evenements-club.js) : **la date exacte d'abord** (aucune
des neuf fiches ne partage son jour), **puis une fenêtre de trois jours à
condition qu'elle ne trouve qu'UNE candidate**. *La garde d'unicité est ce qui
empêche de deviner : les deux futsal sont les 9 et 10 janvier.* Repli sur
l'éditorial quand rien ne se rapproche.

**Onze cas éprouvés** — `tools/essai-fiche-evenement.mjs`, dont les deux ambigus
qui doivent refuser. *Vérifié à l'écran : le bouton mène à
`#hermitage/evenements/petanque-septembre-2026`, qui s'ouvre sur septembre avec
son calendrier.*

### ⚠️ DEUX ÉCARTS DE DONNÉES RÉVÉLÉS, à faire trancher par Noé

Ils ne sont **pas** corrigés — ce sont ses données, et le planning officiel fait
foi :

1. **Le goûter de Noël est au 18 décembre en base et au 19 au planning.** Le
   rapprochement le rattrape (fenêtre de trois jours), mais l'un des deux est
   faux. *`EVENEMENTS_CLUB` dit « 19 décembre 2026 », transcrit du planning du
   club.*
2. **Le temps fort du 26 septembre s'appelle « Tournoi de pétanque » en base**,
   alors que le planning dit « **Concours** de pétanque ». Sans conséquence pour
   le lien, mais l'accueil et la fiche affichent donc deux noms pour la même
   soirée.

### § 4.11 — SIXIÈME TOUR : les tuiles de l'accueil flottent

**Demande de Noé** : *« diminue un peu l'opacité des fonds de tuiles dans la page
d'accueil, et rajoute une légère ombre portée vers le bas à droite. »*

Fonds à **82 %** (le fond du site est un dégradé : les tuiles en prennent la
pente) et **ombre `4px 6px 16px` à 22 %**, vers le bas à droite — *la lumière du
site vient du coin haut droit, et une ombre qui contredit sa source se voit comme
une erreur*. Détail dans `docs/fch-spec.md`, § « Les tuiles de l'accueil
flottent ».

- **LE CONTRASTE S'AMÉLIORE**, mesuré : le dégradé qui traverse est plus sombre
  que la tuile. Texte blanc 8,18 → 8,69–9,74 ; encre discrète **4,72 → 5,01–5,62**.
- ⚠️ **LE SURVOL EST UNE VITRE, ET IL ASSOMBRIT** — `rgb(255 255 255 / 7%)`, le
  voile qui EFFACE le fond de la tuile. C'est l'effet que Noé a reconnu (*« j'aime
  que ça fasse cet effet lorsque l'on passe le doigt dessus »*), et celui que les
  portes du site ont toujours porté. **En passant la translucidité, je l'avais
  réécrit en voile blanc POSÉ SUR la tuile à 82 %** : elle s'éclaircissait au lieu
  de s'assombrir, et **l'encre discrète tombait à 4,20:1**, sous le seuil AA.
  Rétabli — le survol d'origine la porte à **5,55:1**. *Ne pas le « corriger » en
  croyant bien faire : c'est le fond qui s'efface, pas un voile qui s'ajoute.*
- **L'ombre reste au survol** : la tuile devient une vitre, l'ombre dit qu'elle
  est toujours devant la page.
- **PORTÉE : TOUT LE SITE** depuis le 17 septembre (*« applique ce style aux
  autres tuiles du site »*). Le critère qui décide est celui du 30 août : **une
  tuile sur la PAGE** a le dégradé derrière elle (elle le laisse passer, l'ombre
  la décolle) ; **une tuile DANS une autre** n'a que sa parente (la transparence
  ne montrerait rien, et l'ombre ferait une tache). Écartées : la tuile de
  capture — *elle vole au-dessus d'un fond assombri* —, les contrôles, la
  navigation de pied.
- ⚠️ **`#orga-resultats.orga-personnes` ET NON `.orga-personnes`** : la classe est
  portée par tous les conteneurs de portraits, qui sont des flex NUS. L'écrire
  seule leur donnait un fond — *le rectangle que Noé a vu entre la tuile d'un
  groupe et ses photos*. Corrigé.
- ⚠️ **Deux spécificités à égaler**, trouvées à l'écran (la tuile portait l'ombre
  SANS la transparence) : `.bloc li.suivi-partenaire` (0-2-1) et `#orga-resultats`
  (1-0-0).
- **Vérifié : 98 tuiles sur 21 pages**, aucune fautive, aucun débordement, aucune
  erreur console.
- *Leçon de mesure : lire l'alpha d'un fond avec `includes('0.82')` MENT — le
  navigateur rend `oklab(…)` pendant une transition et `color(srgb …)` au repos.
  On peint la couleur dans un canevas et on lit son alpha. Six « fautives »
  fantômes trouvées ainsi.*

### § 4.12 — La phrase de la Présidence

**Demande de Noé** : *« enlève cette petite phrase »* — « Projet du club,
décisions et coordination », sous le titre du groupe Présidence.

**CE QU'ELLE ÉTAIT** : `aide`, le sous-titre d'un groupe d'organigramme. **Il est
INÉGAL, et c'est mesuré** — une tuile sur trois au Bureau, trois sur quatorze aux
Équipes, mais **six sur six aux Commissions**, où il dit ce que fait la
commission (« Photos, réseaux sociaux et informations du club »).

**SEULE CELLE DE LA PRÉSIDENCE A ÉTÉ VIDÉE**, pas le mécanisme : les six phrases
des commissions et les trois des pôles apprennent quelque chose ; celle-ci ne
disait rien que le mot « Présidence » ne dise déjà, **et elle était la seule de sa
rangée** — *mesuré, les deux tuiles du haut font maintenant la même hauteur,
196 px.* Elle rejoint les onze groupes dont l'`aide` est déjà vide.

*Vérifié : la recherche fonctionne toujours (elle indexe `aide` parmi d'autres
champs — « Lionel » sort avec ses trois rôles), et
`node tools/verifier-organigramme-fch.js` passe : 44 fiches, 23 groupes.*

### § 4.13 — ⚠️ LES ALLERS-RETOURS DE NOÉ (à ne pas « corriger »)

**Cinq décisions ont été prises, puis REPRISES par lui en cours de session.** Ce
sont les plus fragiles du lot : chacune ressemble à une erreur quand on arrive
après, et chacune a sa raison.

| Ce qui a été fait d'abord | Ce que Noé a demandé ensuite | Pourquoi ça tient |
|---|---|---|
| un **bouton de couleur** sur la carte chaude (aplat d'accent) | *« non, un bouton sous forme de tuile dans le même style que chez Yuno »* | une pastille jaune pleine criait plus fort que la carte qui la porte, et n'avait la grammaire de rien sur cette page |
| l'effet de tuile **à l'accueil seul** | *« applique ce style aux autres tuiles du site »* | deux apparences pour `.fch-hall-porte` étaient une divergence en germe |
| l'ombre à **22 %** | *« réduis légèrement »* → **15 %** | sur un fond bleu nuit, une ombre dense se lit comme un contour ; on veut un décollement |
| le survol réécrit en **voile ajouté** sur la tuile | *« j'aime que ça fasse cet effet »* → le voile qui **EFFACE** le fond | **mesuré : le voile ajouté fait tomber l'encre discrète à 4,20:1**, sous le seuil AA ; celui d'origine la porte à 5,55:1 |
| `.orga-personnes` inclus dans le style des tuiles | *« enlève le rectangle entre la tuile et les photos »* | la classe est portée par TOUS les conteneurs de portraits, qui sont des flex **nus** ; seul `#orga-resultats` est une tuile |

**Et une correction de ma part, à connaître** : la porte des évènements s'est
d'abord appelée « La com des évènements ». Elle porte le nom de sa page — *un nom
sur la porte et un autre en tête de page, ce sont deux noms pour une page*, le
défaut corrigé dans le hub le 28 août. C'est le CONTEXTE (le hall de la
Communication) qui dit de quoi on parle.

### § 4.14 — Ce qui est TRANCHÉ et sort des questions ouvertes

- **L'accueil du site du club n'est plus à repenser.** Sa forme est écrite dans
  `fch-spec.md` et son classement est éprouvé hors écran. *Ce qui reste ouvert est
  le CONTENU des rangs, pas leur mécanique.*
- **Le site du club a ses écrans du cap**, et la règle qui les fait tenir
  (`cap-adresses.js`, `dansUnSite`) vaut pour les DEUX sites et le prochain :
  le § 10 disait « le FCH n'a rien reçu », c'est faux depuis cette session — *mais
  seulement pour le cap ; les formats reproductibles du § 5.6, point 3, restent
  chez Yuno seul.*
- **La question « où gérer la com des évènements » est réglée** : leur fiche porte
  son calendrier, et la page Communication y mène. *Le rangement au menu, lui,
  reste sous « Le club » — voir § 4.9 pour la conséquence assumée sur le dock.*
- **La forme des tuiles du site est fixée** : translucides à 82 % avec une ombre
  de 15 % vers le bas à droite, pour toutes celles qui sont posées SUR la page.
  Le critère qui décide est celui du 30 août, et il est écrit.
- **Le piège de `node --check`** (il ne valide pas un module ES) et **celui de la
  spécificité, payé aux 10e et 11e fois**, sont consignés dans `CLAUDE.md`. *Ils
  n'ont plus à se redécouvrir.*

### § 4.15 — PAR OÙ REPRENDRE (du plus périssable au moins pressé)

**Rien n'attend sur `main`**, et le déploiement est vérifié en ligne (§ 4.5). Ce
qui suit est classé par ce qui se périme le plus vite.

1. **DEUX ÉCARTS DE DONNÉES À FAIRE TRANCHER PAR NOÉ**, révélés par le
   rapprochement du § 4.10 et **non corrigés** — ce sont ses données, et le
   planning officiel du club fait foi :
   - **le goûter de Noël est au 18 décembre en base et au 19 au planning**
     (`EVENEMENTS_CLUB`, transcrit du planning). Le rapprochement le rattrape par
     sa fenêtre de trois jours, mais **l'un des deux est faux** ;
   - **le temps fort du 26 septembre s'appelle « Tournoi de pétanque » en base**,
     alors que le planning dit « **Concours** de pétanque ». Sans conséquence
     pour le lien, mais l'accueil annonce un nom et la fiche un autre.
2. **DEUX DÉCISIONS PRISES SANS LUI DEMANDER, dites mais non confirmées**
   (§ 4.3) : les victoires ont quitté l'accueil du site, et le rang 4 de la
   cascade ne parle que des virements — pas des 65 engagements.
3. **LE SURVOL D'UNE PORTE NE SE « CORRIGE » PAS** (§ 4.11) : c'est un voile qui
   EFFACE le fond de la tuile, pas un voile qui s'ajoute. *Le réécrire en
   `color-mix` fait tomber l'encre discrète à 4,20:1, sous le seuil AA.* C'est
   écrit dans `fch.css` à côté de la règle, et dans `fch-spec.md`.
4. **LES TROIS ÉCRANS QUI GLISSENT TOURNENT ENCORE SUR LEUR COPIE.**
   `brancherPriseEnMain` vit dans `js/calendrier-commun.js` depuis cette session,
   et seule la fiche d'un évènement s'en sert ; « Ma semaine », la page d'un
   projet et celle d'un objectif gardent chacune la leur, mot pour mot. **Les
   faire basculer est un chantier à part** — et c'est la dette qui se paie quand
   l'une des quatre cesse d'avaler le clic qui suit un glissement.
5. **Les points ouverts du FCH n'ont pas bougé** : voir § 7.6 — les 13 logos
   manquants sur 20, la modification et la suppression d'un partenaire, la porte
   partenaires du hall du club, les portraits homonymes.

---

> **LES RELAIS CI-DESSOUS SONT ANTÉRIEURS.** Le § 5 était la reprise immédiate
> jusqu'à celui-ci.
>
> **COMMENT LIRE LEUR NUMÉROTATION.** Chaque session prend le rang 0 et pousse
> les autres d'un cran ; les renvois qui pointent vers un relais suivent ce
> décalage. **Deux choses ne le suivent JAMAIS**, et il faut le savoir avant de
> les « corriger » :
> - **les titres `### 0.x` sans `§`** — ce sont les sous-sections LOCALES d'un
>   relais d'archive, numérotées chez elles et jamais renumérotées. Un renvoi
>   « § 2.8 » écrit dans l'un d'eux désigne SA section 0.8, pas celle du relais du
>   jour ;
> - **les noms `§ 1 ante`, `§ 1 ante bis`, `§ 1 ante ter`…** — ce sont des
>   étiquettes, pas des numéros.
>
> *Les deux ont été décalés par erreur le 17 septembre, puis remis. Un décalage
> automatique doit s'arrêter à la fin du § 8 : au-delà, la numérotation est
> locale.* **Conséquence héritée, non résolue** : quelques renvois d'archives vers
> `§ N.x` pointent vers une section qui EXISTE mais qui n'est plus celle qu'ils
> désignaient. Ils sont profonds dans le document et sans usage courant.

## § 5 — Relais du 16 septembre, NUIT (Yuno : une idée est un FORMAT)

**Commité ET POUSSÉ sur `main`** (`b8be00a`), donc **en ligne** : GitHub Pages
sert la nouvelle version — *vérifié, `construireBarreIdees` et la nouvelle rampe
`[248, 200, 145]` répondent sur le site public.*

**UNE SESSION PARALLÈLE A TRAVAILLÉ SUR LE FCH pendant celle-ci** (`008ca2b`,
« Structure le projet du club et les évènements de saison ») : son relais est le
§ 6 ci-dessous, et elle a réécrit la tête de ce document. Les deux travaux ne se
touchent pas — l'un est dans `js/yuno.js` et `js/publications.js`, l'autre dans
`js/projet-club.js` et `js/evenements-club.js` — mais **`js/hermitage.js` et
`css/fch.css` ont été modifiés des deux côtés à des heures différentes.** Rien
n'a été perdu (git l'aurait dit), mais c'est à savoir.

### § 5.1 — LA RÈGLE, ET ELLE COMMANDE TOUT LE RESTE

Noé, en une phrase : *« une idée doit être reproductible, ce n'est pas seulement
un contenu à faire une fois — par exemple le avant/après est reproductible
plusieurs fois, donc une fois qu'il a été fait il ne doit pas disparaître.
Cependant il peut y avoir des publications qui sont moins répétables, par exemple
mon histoire, mon matériel. »*

**C'ÉTAIT UNE CONFUSION DE MODÈLE, pas un défaut d'affichage.** Programmer une
idée posait sa date **sur sa propre ligne** : l'idée DEVENAIT la parution, donc
elle quittait la banque, et une fois publiée elle n'y revenait jamais.

**LA RÉPONSE EST CELLE DES SÉRIES DU HUB** (27 août) : *« les occurrences sont de
VRAIES lignes »*. Programmer un format fabrique une **parution** — une
publication datée, ordinaire, reliée par `idee_mere_id` — et le format reste en
banque, intact. *Pas de table à part : le calendrier éditorial, le bilan du
dimanche et « Mon temps » lisent tous `date_prevue`, et **une parution EST une
publication**.*

**Migration appliquée** : `supabase/migrations/20260916210000_idee_reproductible.sql`
(`publications.reproductible` à `true` par défaut, `publications.idee_mere_id`).

**Le détail vit dans `docs/yuno-spec.md`**, qui fait autorité et a été tenu à
jour à chaque étape. Ce relais dit ce qui a été DÉCIDÉ et ce qui reste ouvert.

### § 5.2 — LES QUATORZE DEMANDES, DANS L'ORDRE

La forme s'est cherchée en une longue série de corrections. **Celles marquées ⚠️
renversent la précédente** — c'est exactement ce qu'une session future
« corrigerait » en croyant bien faire.

1. la règle du format reproductible (ci-dessus) ;
2. la rangée de gestes d'une fiche ne suivait pas les critères des pastilles ;
3. la tuile de capture porte tous les paramètres, et ne défile plus ;
4. ⚠️ *« il faut que ce soit aligné, supprimer doit être une icône, et il doit y
   avoir une icône pour modifier »* ;
5. ⚠️ *« le "une seule fois" n'est pas nécessaire ici, le type non plus »* ;
6. ⚠️ *« la date doit être en dernier »* ;
7. ⚠️ *« reproductible ou non, je dois simplement appuyer sur le bouton »* —
   **renverse la convention du 29 août** sur les pastilles booléennes ;
8. ⚠️ *« fais qu'un champ notes ici finalement »* — **annule le point 3 pour la
   preuve et le pourquoi** ;
9. *« mets que l'icône, pas de texte »* ;
10. les tuiles de la banque font toutes la même taille, l'état s'y règle ;
11. *« plus de place dans la pastille, et texte en minuscule »*, puis « moins
    d'espace entre les états » (une régression, voir § 5.4) ;
12. ⚠️ l'ordre de la tuile, en **trois corrections successives** : détails sous
    le titre → état et programmer en haut → **finalement en bas** ;
13. ⚠️ *« j'aime pas la forme de ces pastilles, ça ne donne pas vie à l'idée »* —
    **renverse l'homogénéisation du 15 septembre** ;
14. *« rajoute un mode de tri et de filtre comme on a fait ailleurs »*.

### § 5.3 — LES DÉCISIONS, AVEC LEUR RAISON

- **REPRODUCTIBLE PAR DÉFAUT**, l'exception se déclare. C'est l'ordre des mots de
  Noé : une idée EST un format. **Seule l'exception porte un mot** — écrire
  « reproductible » sur dix-huit lignes ne distinguerait rien (leçon d'« en
  sommeil » sur les habitudes).
- **UN INTERRUPTEUR, PAS UN MENU** (point 7). **Ça renverse la convention du
  29 août** — *« une pastille booléenne se fait avec un champ de choix à deux
  options »* —, qui avait sa raison : une pastille affiche la VALEUR, et une case
  à cocher vaut « oui » qu'elle soit cochée ou non. **Ce défaut se règle
  autrement** : le libellé nomme, l'apparence dit. *La convention reste juste là
  où les deux valeurs ont chacune un nom qu'on doit lire.*
- **LA TUILE EST LE SEUL ENDROIT OÙ UNE IDÉE S'ÉCRIT**, donc le crayon de la
  fiche la rouvre plutôt que d'ouvrir un second formulaire. `modifie` distingue
  la correction de la création — *c'était prévu depuis le premier jour.*
- **LA DATE EN DERNIER QUAND LA TUILE S'OUVRE SANS ELLE**, et c'est `sansDate`
  qui le décide, pas l'écran : là où une date est rare et facultative, la mettre
  en tête donnait le premier rang au réglage qu'on pose le moins.
- **L'ORDRE FINAL DE LA TUILE** : titre → classement → réglages. Les deux
  pastilles en tête étaient **la première chose lue de chaque tuile alors
  qu'elles disent la même chose sur dix-huit d'entre elles**. *Ce qu'on lit
  d'abord doit être ce qui distingue.*
- **CE QUI SE RÉPÈTE PASSE EN SERVICE, CE QUI STRUCTURE PREND LA COULEUR**
  (point 13) : « Instagram · Carrousel » en gris sans cadre, le pilier en
  pastille de rang colorée. **Un chiffre coloré se reconnaît avant d'être lu ;
  un contour gris, jamais.** *Ça renverse l'homogénéisation du 15 septembre,
  juste contre le bruit et fatale à la vie de la rangée.*
- **PLUS DE ROUGE SUR « IDÉE »** : la rampe passe de rouge → ambre → vert à
  **indigo → cyan → vert**. *L'argument d'alors tenait pour le MÉCANISME, pas
  pour le premier cran : une banque est une réserve, pas un retard.* **Le hub
  avait déjà tranché ce point sur l'état d'un PROJET le 28 août.** Le vert
  d'arrivée ne bouge pas.
- **LA BARRE DE TRI ET DE FILTRE EST CELLE DE LA BIBLIOTHÈQUE**, classes
  `.livres-*` comprises : *écrire un troisième dessin pour un geste qui en a déjà
  un, c'est fabriquer la divergence.*

### § 5.4 — LES PIÈGES PAYÉS (ils ne se devinent pas)

- **UN CHAMP OUBLIÉ PART À LA POUBELLE SANS ERREUR.** `creerPublication` ne
  recopie que les colonnes qu'elle nomme : la première parution est née avec
  `idee_mere_id` à `NULL`, rattachée à rien. **Trouvé en relisant la base, pas
  l'écran.**
- **UN EFFACEMENT SILENCIEUX, évité de justesse.** Quand la preuve et le
  « pourquoi chez moi » ont quitté la tuile (point 8), la fonction de correction
  continuait de les écrire — depuis un formulaire qui ne les porte plus, donc à
  `null`. **Rouvrir une idée pour corriger son titre lui aurait effacé sa
  preuve.**
- **PARUE ET PROGRAMMÉE NE SE COMPTENT PAS ENSEMBLE** : une parution posée au
  24 septembre se disait « 1 fois parue · la dernière le 24 sept. », **au
  futur**.
- **LE MENU D'UNE PASTILLE EST UNE LISTE DANS LA BANQUE**, donc il a reçu la
  grille de 16 rem et le `grid-auto-rows: 1fr` posés une heure plus tôt : *139 px
  entre deux options*. `:not(.choix-capture)` l'exclut. **Une règle qui vise
  « les listes de ce bloc » finit toujours par attraper une liste imprévue.**
- **UN TRI QUI NE SE VOIT PAS** : `construireBanque` reclassait par date juste
  après le tri choisi — le tri par titre paraissait sans effet. D'où
  `ordreDonne`.
- **LE PIÈGE DE SPÉCIFICITÉ, QUATRE FOIS** : `body[data-espace="yuno"]
  .etiquette` vaut (0,2,1) et écrase tout ce qu'on écrit en (0,2,0) depuis
  `styles.css`. **À poids égal, c'est le dernier fichier chargé qui gagne, et
  `yuno.css` vient après.**
- **LA MARGE DE `.choix-champ`, TROISIÈME FOIS** : 12 px de respiration de
  formulaire, qui décalent une pastille de six pixels dans une rangée centrée.

### § 5.5 — CE QUI A ÉTÉ VÉRIFIÉ, ET COMMENT

- **Le chemin complet du format, en base** : « How I edited this pic » programmé
  au 25 septembre → la parution naît datée, en « idée », `reproductible = false`,
  rattachée ; le format reste en banque et dit « programmée le 25 sept. ». Passée
  en `publie`, il y est toujours et dit « 1 fois parue ». **Tout a été remis à
  zéro après.**
- **La correction d'une idée ne perd pas sa preuve** (essai sur une idée qui en
  porte une, titre modifié, deux textes intacts).
- **Le tri, le filtre et la recherche** : « Réel » donne 5 sur 18, « presets »
  donne 1 sur 18, le tri par titre s'inverse au second appui, le compte reste sur
  l'icône quand la rangée se referme.
- **Huit écrans parcourus** après le dernier changement — Créer, la banque,
  l'éditorial, les tâches, le calendrier, les deux écrans du FCH, les livres.
- **Le déploiement**, en ligne : `construireBarreIdees` et `TEINTES_ETAPE =
  [248, 200, 145]` répondent sur `noedelahaye-sketch.github.io/hub/`.

### § 5.6 — PAR OÙ REPRENDRE (du plus pressé au moins)

1. **LES TROIS IDÉES UNIQUES DE NOÉ SONT ENCORE MARQUÉES REPRODUCTIBLES**, et
   c'est à LUI de les basculer : « Mes finances de photographe », « Ce que je
   pensais quand je débutais vs maintenant », « Récap 1 mois as a Sports
   Photographer ». *Deviner à sa place est exactement ce que la colonne existe
   pour ne plus faire.*
2. **LA PREUVE ET LE « POURQUOI CHEZ MOI » NE SE SAISISSENT PLUS NULLE PART.**
   Les colonnes restent, la fiche les affiche, mais la tuile ne les demande plus
   (décision de Noé, point 8). **Leur place serait la fiche, pas la tuile** — à
   ouvrir s'il les réclame.
3. **LE FCH N'A RIEN REÇU DE TOUT ÇA.** Il partage les gabarits mais pas le
   geste : `formats` et `pastille` sont des OPTIONS, activées chez Yuno seul.
   C'est l'échantillon — à généraliser quand Noé le demandera.
4. **LES 14 px DU CHAMP DE NOTES FONT ZOOMER SAFARI iOS au focus.** C'est le
   piège qui fait écrire le titre en 17 px durs. Champ facultatif, donc tenable ;
   **si le zoom gêne à l'usage, c'est cette ligne qu'il faut rouvrir.**
5. **L'ICÔNE SEULE DU RÉGLAGE « REPRODUCTIBLE » S'APPREND** : une pile de
   feuilles ne se devine pas, et il n'y a plus que l'état allumé/éteint pour dire
   si le réglage est posé. *Ne pas y remettre le mot sans rouvrir la question.*
6. Les points ouverts du FCH restent ceux du § 7.6 et du § 4.

### § 5.7 — À SAVOIR POUR LA SUITE

**Le hash de la page a changé plusieurs fois entre deux appels d'outil**, comme à
la session précédente, et **une idée a été retrouvée deux fois en « contenu
unique » alors que je l'avais restaurée**. Si Noé pilotait l'aperçu en même
temps, tout est normal ; sinon, ça vaut un coup d'œil. Ça m'a fait mesurer des
états sur des pages déjà quittées et conclure à tort, un instant, qu'un écran
mentait.

---

## § 6 — Relais du 16 septembre (projet du club et évènements)

Ce relais prime sur les descriptions antérieures de ces pages. *Il a été écrit
par une session PARALLÈLE à celle du § 5, et son commit (`008ca2b`) est poussé
depuis — le déploiement est vérifié en ligne.*

- Le projet du club présente la mission, les six valeurs et trois priorités de
  saison cliquables. Les accès reprennent le composant des tuiles partenaires.
- Les 18 objectifs et 28 projets documentaires ont une fiche dédiée, des liens
  entre eux et des retours. Aucun responsable, jalon ou avancement n'est inventé.
- Club et le menu donnent accès aux neuf évènements de l'affiche 2026/2027.
  Loto : 13 ou 20 février ; matinée saucisses : 11 ou 18 avril, à confirmer.
- Chaque fiche permet d'ajouter et modifier une communication via les publications
  Supabase existantes. Une date la fait apparaître au calendrier éditorial.
  Le rattachement utilise une rubrique réservée (titre et date de l'évènement),
  conservée dans le formulaire d'édition. Modifier les dates du catalogue imposera
  de conserver ou migrer cette rubrique pour ne pas perdre le rattachement.
- Le rétroplanning fourni est lié depuis chaque fiche. Son contenu et ses onglets
  n'ont pas été consultés : il s'agit du lien général, pas d'une synchronisation.
- Habillage : repère de date, tuiles communication/rétroplanning, publications
  regroupées en idées, prévues et publiées. Les listes vides inutiles sont masquées.
- Le module évènements est ajouté à la coquille hors ligne (cache v25).

Vérifications : syntaxe et diff, parcours navigateur accueil → objectif → projet,
galerie évènements et formulaire de communication. Aucune publication de test
n'a été enregistrée ; le cycle d'écriture en base n'a pas été testé de bout en bout.
Les évènements du catalogue ne sont pas automatiquement créés dans la table des
évènements du calendrier. Les fiches objectifs/projets restent documentaires,
sans les outils d'édition et de suivi complet des objectifs du hub.

Les modifications documentaires déjà présentes ont été conservées dans cette livraison.

> Historique précédent : « § 7 — Relais du 16 septembre, TARD » ci-dessous.

## § 7 — Relais du 16 septembre, TARD (le site du club se range en halls)

**Commité ET POUSSÉ sur `main`** (demande de Noé), donc **en ligne** — le dépôt
est servi par GitHub Pages. Le § 6 ci-dessous disait « rien n'est poussé » :
c'était vrai à l'heure où il a été écrit, ça ne l'est plus, et ses huit commits
sont partis avec les deux de cette session.

    77e80a6  Le site du club se range en halls
    a11904a  Le logo d'un partenaire passe à gauche de son texte

**Le détail de chaque écran vit dans `docs/fch-spec.md`**, qui fait autorité et
a été mis à jour à chaque étape. Ce relais ne le recopie pas : il dit ce qui a
été DÉCIDÉ, ce qui a été VÉRIFIÉ, et ce qui reste ouvert.

### § 7.1 — Ce que Noé a demandé, dans l'ordre

Sept demandes, dont **trois se sont corrigées en cours de route** — elles sont
signalées, parce que c'est exactement ce qu'une session future « corrigerait »
en croyant bien faire.

1. **« enlève la tuile de fond, chaque tuile d'entreprise doit être
   indépendante »**, puis *« pareil pour la page des offres »*, puis *« pareil
   pour nos engagements »*.
2. **« ajoute la possibilité de modifier l'état »** (partenaire du club /
   virement en attente).
3. **« modifie la forme des tuiles de la page club pour que ça ressemble
   davantage à ce style — comme ma bibliothèque dans perso, ou le vivier dans
   Yuno »**.
4. **« inverse l'illustration/les logos et le texte/titre de la tuile »**, PUIS,
   aussitôt après : **« non par contre le titre de la tuile est au-dessus des
   autres textes »**. ⚠️ *Le second corrige le premier : ce n'est pas une simple
   inversion, c'est un ordre à trois étages.*
5. **« pour les organigrammes mets des photos l'une sur l'autre plutôt que les
   pastilles présidence… »**.
6. **« intègre réunions à club »**, puis **« change créer en communication, et
   ajoute un onglet pour les partenaires (qui remplace donc réunions) »**, puis
   **« Com' au lieu de communication »**. ⚠️ *Trois demandes qui se suivent et se
   complètent ; la troisième arbitre un problème de place, voir § 5.3.*
7. **« le texte doit être à la droite du logo partenaire »** (la fiche).

### § 7.2 — Ce qui a été construit

**UNE SECTION QUI NE PORTE QUE DES CARTES N'A RIEN À POSER DESSOUS.**
`habillerLesSections` (js/hermitage.js) enveloppe chaque `section.bloc` du site
dans une `.fch-tuile` — juste pour une section qui porte du TEXTE, faux pour une
qui ne porte que des cartes : **les deux surfaces sont le même `--fond-carte`**,
et vingt entreprises se lisaient comme un seul bloc. Seul le survol trahissait
qu'il y avait des tuiles dessous. D'où **`fch-sans-tuile`**, une sortie déclarée
par la section, posée sur les **trois pages qui comparent** — la galerie des
partenaires, le catalogue des offres, les chantiers.
- **Le critère est le CONTENU, pas la page.** Une section qui porte du texte
  garde sa surface : un paragraphe a besoin d'être posé sur quelque chose. Le
  hall des partenaires la garde aussi — ses portes ne sont pas des cartes.
- **Le titre s'habille quand même** (`titre-section`) : il reste le nom de la
  section, tuile ou pas.

**L'ÉTAT D'UN PARTENAIRE SE CHANGE SUR PLACE**, sur la tuile de la galerie comme
sur la fiche : c'est le menu dessiné du hub, celui de l'état d'un PROJET, ouvert
par `data-ouvrir-choix` — que `brancherCapture` écoute déjà sur ce site (ce
site-ci n'appelle pas `brancherChoix`, les deux ensemble traiteraient chaque clic
deux fois).
- **La pastille GARDE son aplat coloré** et ne devient pas le mot gris d'un
  projet : il n'y a que DEUX états, et c'est la couleur qui les sépare d'un coup
  d'œil dans une galerie de vingt. Elle change de nature, pas d'allure.
- **La tuile a donc cessé d'être un lien qui enveloppe** — un bouton dans un lien
  n'est ni valide ni cliquable. C'est un écouteur qui se retire dès que le clic a
  touché un contrôle (`GESTES_TUILE`, liste EXPLICITE), **et le nom porte le
  lien** : un écouteur ne se tabule pas.
- **L'écriture est optimiste** : la pastille change de mot et les comptes des
  filtres suivent avant que le réseau ait répondu.

**LA PAGE DU CLUB EST UN HALL DE CINQ PORTES.** Elle portait cinq rectangles
avec un nom et une flèche : cinq lignes de menu redessinées, et le menu est déjà
à un geste. La règle du hall de `#perso` vaut ici mot pour mot — **chaque porte
doit dire quelque chose qu'on IGNORE avant de l'ouvrir**, et c'est le test à
repasser le jour où une sixième arrive. Le tableau des cinq est dans
`docs/fch-spec.md`.

**UNE PORTE A TROIS ÉTAGES : l'illustration, le nom, le reste.** C'est l'ordre
d'une tuile de livre. L'illustration est un **emplacement déclaré**
(`porte(adresse, titre, compte, apercu, illustration)`) et non le premier élément
de l'aperçu : sans lui, le nom ne pourrait pas se poser ENTRE les deux.

**LE DOCK DEVIENT `Accueil · Com' · Partenaires · Club · Calendrier`.** Voir
§ 5.3 pour les trois décisions qui l'ont fait.

**LA TÊTE D'UNE FICHE MET LE LOGO À GAUCHE ET LE TEXTE À SA DROITE.** Empilés,
la plaque, le nom, l'offre et l'état occupaient trois cents pixels **avant le
premier engagement** — or c'est la liste qu'on vient lire.

### § 7.3 — Les décisions de Noé, avec leur raison

**À NE PAS « CORRIGER » EN CROYANT BIEN FAIRE** — chacune renverse quelque chose
qui était écrit ailleurs, ou arbitre entre deux options.

- **L'ORDRE D'UNE PORTE EST : illustration, nom, reste.** Noé a d'abord demandé
  d'inverser l'illustration et le titre ; la première version a donc mis TOUT
  l'aperçu au-dessus du nom (`column-reverse`). **Il a corrigé aussitôt** : le
  titre passe entre les deux. *Ne pas revenir à `column-reverse` au motif que
  « l'illustration doit être en haut » — elle l'est, et le nom aussi est monté.*
- **L'ILLUSTRATION REMONTE PAR `order`, JAMAIS DANS LE DOM.** Le nom accessible
  d'un lien est la suite de son contenu dans l'ordre du DOM : déplacée là, la
  porte des partenaires s'annoncerait par ses cinq logos avant de dire ce qu'elle
  ouvre. Rien ne se tabule à l'intérieur d'un lien, donc l'écart entre l'ordre lu
  et l'ordre vu ne coûte rien. *Vérifié : « Tous les partenaires 20 ATOL
  Valence… ».*
- **LES ORGANIGRAMMES MONTRENT DES VISAGES, PAS LES NOMS DES GROUPES.**
  « Présidence, Secrétariat, Trésorerie » sont les mots du MENU de cette page,
  pas ce qu'on ignore avant de l'ouvrir — **on y vient chercher des gens.** Six
  portraits qui se chevauchent, le bureau devant, puis « +38 ».
  - `portrait()` est désormais **exportée** de `js/organigramme-fch.js` : une
    seconde fenêtre SVG écrite à côté finirait par ne plus cadrer les visages
    pareil.
  - **L'anneau est une OMBRE PORTÉE et non une bordure** : elle ne prend pas de
    place dans la boîte, donc le chevauchement se règle au seul `margin-left`.
    Il suit la couleur de la porte au survol.
- **LES RÉUNIONS SONT DU CLUB, PAS UNE DESTINATION.** Ce que leurs pages disent
  — qui décide quoi, ce qui a été décidé, ce qui reste à tenir — est de la même
  nature que l'organigramme et le projet : c'est la VIE du club. Elles deviennent
  une porte du hall ; **leurs deux sous-pages restent derrière elles** (le hall à
  deux gestes, les réunions à trois, les archives à quatre).
- **LES PARTENAIRES SONT UNE DESTINATION**, et prennent l'onglet libéré. **Le
  Club est ce que le club EST** — ses gens, son projet, ses créneaux, ses
  décisions ; **les partenaires sont un CHANTIER de Noé**, avec ses engagements à
  tenir et son argent.
  - ⚠️ **CONSÉQUENCE DÉCIDÉE SANS LUI DEMANDER : le hall du club n'a plus de
    porte partenaires.** Une porte vers un voisin du dock ferait deux chemins
    pour un geste, et c'est le dock qui le porte. **Dit à Noé, qui ne s'y est pas
    opposé — mais ne l'a pas confirmé non plus.** C'est la seule décision de la
    session qui ne soit pas la sienne.
- **« Com' » EST UNE ABRÉVIATION, PAS UN SECOND NOM** : la page et le menu disent
  « Communication », comme l'onglet « Club » ouvre la rubrique « Le club ».
  `liens` porte donc un quatrième champ facultatif, le titre de la page.
  - **ET C'EST CE QUI SAUVE LA RÈGLE DES LARGEURS ÉGALES.** *Mesuré à 375 px :
    cinq onglets reçoivent 67 px chacun et « Communication » en demandait 72 — le
    mot débordait de son onglet et chevauchait « Partenaires ».* Les deux autres
    sorties étaient de descendre le corps sous 9 px, où un mot n'est plus qu'une
    trace, ou de laisser chaque onglet prendre la largeur de son mot — ce qui
    aurait sorti ce dock de la grammaire des deux autres. *Une version avec
    `flex: 0 1 auto` a existé dix minutes, retirée quand « Com' » est arrivé :
    ne pas la remettre sans rouvrir cette question.*
- **PLUS DE PHRASE D'INTRODUCTION sur la page du club.** « Les personnes, le
  projet et les repères du FC Hermitage » nommait les portes juste en dessous, et
  une porte qui montre ce qu'il y a derrière n'a plus besoin qu'on l'annonce.
  *Décidé sans qu'il le demande, dit, non contesté.*
- **`suivi-porte-*` EST DEVENU `fch-hall-*`** : le dessin sert deux halls, et un
  second l'aurait recopié — c'est toujours la copie qu'on regarde le moins qui
  finit par diverger. La porte des partenaires elle-même se dessine dans **une
  seule fonction** (`porteDesPartenaires`), dont l'adresse et le nom sont les
  seuls paramètres. *À ne pas confondre avec `.fch-portes`, la rangée de liens
  qui ferme Communication et Les réunions : c'est une navigation de pied de page,
  pas un hall.*
- **LA PORTE DES RÉUNIONS MONTRE LA DERNIÈRE TENUE à défaut d'une prochaine.**
  Elle a dit « Aucune réunion au calendrier » avec « 2 » juste à côté : vrai, et
  deux lignes qui se contredisent dans la même tuile.

### § 7.4 — Ce qui a été vérifié, et comment

- **À l'écran, de 375 px à 935** : les trois pages partenaires, la fiche d'un
  partenaire, le hall du club, ses cinq écrans, les quatre pages des réunions, le
  menu du site, le dock. **Aucun onglet tronqué, aucun débordement, aucune erreur
  console.**
- **L'état d'un partenaire, en base** : MG+ passé en « virement en attente » (les
  filtres sont passés de 7/13 à 8/12), rechargé, puis remis. Persisté des deux
  côtés.
- **Le nom accessible d'une porte**, après le passage par `order` : « Tous les
  partenaires 20 ATOL Valence… » — le nom avant l'aperçu.
- **`prochainEntrainement`, hors écran, sur les sept jours** : dimanche renvoie
  au lundi, les six autres tombent sur « Aujourd'hui ».
- **LE DÉPLOIEMENT GITHUB PAGES, en ligne** (ce qui clôt le point 7 du § 8.7) :
  `https://noedelahaye-sketch.github.io/hub/` répond 200, `fch-hall` apparaît
  17 fois dans `js/hermitage.js` servi, `suivi-fiche-texte` dans
  `js/partenaires-suivi.js`, `flex-wrap: nowrap` deux fois dans `css/fch.css`.
  **Les deux commits de la session sont publiés.**

### § 7.5 — Les pièges payés (ils ne se devinent pas)

- **LA SPÉCIFICITÉ, UNE NEUVIÈME FOIS.** Le hall du club, posé d'abord dans une
  `section.bloc` : au-delà de 60 rem, `.bloc ul` passe toute liste en grille de
  21 rem et `.bloc li` dessine chaque ligne comme une carte — **les créneaux et
  les repères s'écartaient et s'indentaient dans leur porte.** Le hall EST la
  section (`<section class="fch-hall">`), et c'est déjà pour ça que celui des
  partenaires vit hors des blocs.
- **`flex-wrap` SE REDIT AUSSI.** La ligne d'un engagement déclarait
  `flex-direction: row` mais pas `nowrap` : une règle plus générale passe les
  lignes du hub en `wrap`, et le texte, qui prend toute la place restante, se
  jetait sur sa propre ligne — le rond seul en haut, la croix seule en bas.
  *Mesuré à 375 px : un texte de 287 px dans une ligne de 287.* **Le défaut
  existait avant la session et ne se voyait que sur téléphone.**
- **`overflow: hidden` SUR UNE TUILE DE PARTENAIRE** coupait son menu d'état en
  deux — une option visible sur les deux. La plaque du logo se découpe déjà
  toute seule ; le rayon est passé sur la surface, pour que le survol garde les
  angles.
- **LE MENU D'ÉTAT CALÉ À DROITE sortait de l'écran sur la fiche**, où la
  pastille est au ras de la marge. *Mesuré : `left: −83 px`.* `placerLePanneau`
  sait déjà retourner un panneau qui déborde : on lui rend la main plutôt que de
  forcer un alignement.
- **UN NOM QUI SE RÉPÈTE N'IDENTIFIE PAS UNE LIGNE** — erreur de MÉTHODE, pas de
  code. En vérifiant la coche d'un engagement, mon script de nettoyage cherchait
  la ligne par le nom de l'entreprise, et « CARROSSERIE SAVIN » apparaît dans
  douze chantiers : il a décoché une AUTRE ligne que celle qu'il venait de
  cocher, laissant **deux engagements cochés en base**. Remis à zéro et
  revérifié (`0/70`).

### § 7.6 — PAR OÙ REPRENDRE (du plus périssable au moins pressé)

> **PARTIELLEMENT DÉPASSÉ — lire le § 5.6 d'abord.** Tout ce qui est écrit ici a
> été POUSSÉ depuis (`b8be00a`), donc plus rien n'attend sur `main`. Les points
> ouverts du FCH, eux, tiennent toujours.

**Ce qui était périssable l'est moins : tout est poussé et vérifié en ligne.**
Les points 1 et 7 du § 8.7 sont clos. Restent, du plus pressé au moins :

1. **CONFIRMER AVEC NOÉ : le hall du club n'a plus de porte partenaires.**
   C'est la seule décision de la session qui ne soit pas la sienne (§ 5.3). La
   remettre coûte une ligne — `porteDesPartenaires(etat.partenairesSuivi, …)`
   dans `hallDuClub`.
2. **QUATRE ENGAGEMENTS SONT COCHÉS EN BASE, datés du 16 septembre** — « Publier
   le post dédié sur les réseaux », « Faire poser le panneau autour du stade »
   (deux fois), « Donner le naming principal du Tournoi Rose ». **Ce ne sont PAS
   les miens** : j'avais revérifié `0/70` après mon nettoyage, et les libellés
   diffèrent. Ils viennent vraisemblablement de Noé, qui cochait pendant la
   session. **Ne pas les décocher sans lui demander.**
3. **LES LOGOS MANQUANTS — 13 SUR 20**, *recompté en base le 16 septembre au
   soir.* Sept en ont un : ATOL Valence, CARROSSERIE SAVIN, INFORMATIQUE CHEZ
   VOUS, MAX ELEC, MG+, PROCLEAR, Sovanet. Manquent : BIA, Domaine Du Murinais,
   Emma Liconnet EI, GESTAL, L'Échappée Fleurie, La Milanaise, Le BM, Le Domaine
   les Alexandrins, Netto Tain-l'Hermitage, NEVIM, SOLUWASTE, STURM, VERDEIS. **Deux rapprochements ont
   été ÉCARTÉS plutôt que devinés** et attendent sa réponse : « MENELEC » n'est
   pas MAX ELEC, « SOLUVIA » n'est pas SOLUWASTE. `STURM.pdf` est un flyer, pas
   un logo.
4. **LE SUIVI DES PARTENAIRES N'A TOUJOURS NI MODIFICATION NI SUPPRESSION.** Le
   point 6 du § 8.7 est **à moitié clos** : l'état se change désormais d'un
   geste. **Le montant, l'offre, la commune, le CERFA et les notes ne se
   corrigent toujours pas**, et un partenaire ne se supprime pas depuis l'écran.
   `modifierPartenaire` et `supprimerPartenaire` existent dans `js/api.js` et ne
   sont appelées nulle part pour ça ; `FORMULAIRES` du site porte déjà les champs
   de création.
5. **La valeur « Transmission » n'a pas de carrousel exporté.** Sa définition
   vient de la réunion n° 2 ; les cinq autres viennent du carrousel public.
   *`Slide 2 _ Transmission.png` est un doublon de celui du Respect, au octet
   près.*
6. **Deux portraits différents portent le nom « Christophe Lucchetta »** (bureau
   et sportif). Le hub garde celui du bureau. **À faire trancher par le club.**
7. **Les trois portraits « Thibault CARTERON » ne se ressemblent pas** non plus.
   Noé a confirmé que Kepo EST Thibault ; le hub garde celui des commissions.

### § 7.7 — Ce qui est TRANCHÉ et sort des questions ouvertes

- **Le point 1 du § 8.7 (« pousser ») est clos** : poussé le 16 septembre au
  soir, et le déploiement est vérifié en ligne (§ 5.4).
- **Le point 7 du § 8.7 (« vérifier GitHub Pages ») est clos**, pour la même
  raison.
- **Le point 6 du § 8.7 est à moitié clos** : l'état se change, le reste non
  (voir § 7.6, point 4). *Il reste donc dans les questions ouvertes, reformulé.*
- **La forme des halls du site n'est plus à inventer** : `fch-hall-*` est le
  dessin, et il sert les deux. Une troisième porte ailleurs le reprend.
- **La question du nombre d'onglets du dock FCH est tranchée** : cinq, et
  lesquels. *`docs/fch-spec.md` § « LE DOCK, REFONDU LE 16 SEPTEMBRE 2026 » porte
  les trois décisions et leur raison.*

## § 8 — Relais du 16 septembre au SOIR (organigrammes, projet du club, partenaires)

**Tout est commité sur `main`.** Huit commits, de `b79e124` à `0994277`.
*(Ils ont été poussés depuis, avec la session du § 5 — la phrase d'origine,
« rien n'est poussé », ne vaut plus.)*

    b79e124  Un portrait individuel par personne dans « Qui fait quoi »
    137f92c  « Qui fait quoi » se resserre d'un cran
    d91284d  La largeur d'une tuile suit ce qu'elle porte
    5fbe985  La page s'appelle « Les organigrammes »
    82cd7f0  Les rôles d'une fiche deviennent des pastilles
    cb2072a  Le projet du club : mission, valeurs et objectifs
    24430aa  Le suivi des engagements partenaires
    0994277  Les partenaires deviennent un hall à trois portes

Le détail de chaque écran vit dans **`docs/fch-spec.md`**, qui fait autorité et
a été mis à jour à chaque commit. Ce relais ne le recopie pas : il dit ce qui a
été DÉCIDÉ, ce qui a été VÉRIFIÉ, et ce qui reste ouvert.

### § 8.1 — Les organigrammes (ex-« Qui fait quoi »)

- **Un portrait individuel par personne**, pris dans les exports découpés du
  club, à la place des fenêtres SVG taillées dans les photos de groupe.
  - **LE NOM DU FICHIER NE DIT PAS QUI EST DESSUS.** Chaque portrait porte son
    nom écrit en dur sous la pastille, et c'est LUI qui fait foi : se fier au
    prénom du fichier donnait **huit portraits faux sur quarante-quatre**
    (« Franck » est Stéphane Coissard, « Jon » Stéphane Fetter, « Olivier »
    Grégory Mellarin, « Sandrine » Emma Liconnet…). *À relire avant tout ajout.*
  - Le cadre est **carré** et le portrait **rond** : l'export du club est une
    pastille ronde, qu'un cadre ovale aurait étirée. Élargi de 7 % sur les
    quatre bords — tangent au crâne, le cercle rognait les cheveux.
- **Kepo = Thibault Carteron** (Noé) : une seule fiche, celle de Thibault, qui
  reprend les missions de Kepo. Le prénom s'écrit **Thibault**. On est passé de
  45 à 44 personnes.
- **La page s'appelle « Les organigrammes »** (Noé), aux quatre endroits qui la
  nomment : grand titre, porte de « Club », menu, retour d'une fiche.
- **La largeur d'une tuile suit son effectif** : `120 × n + 18`, la place qu'il
  faut pour tenir le groupe sur UN rang. Les trois référents de pôle forment un
  **rang à eux**, dans un conteneur — pas un saut de ligne, qui fabrique deux
  écarts au lieu d'un.
- **Les rôles d'une fiche sont des pastilles** : pleine avec une étoile pour un
  responsable, cerclée pour un membre, **responsabilités d'abord**. L'étiquette
  est le nom du groupe, sans le mot qui disait le rang — sauf pour une fonction
  du bureau (Coprésident, Trésorier), qui est un TITRE et que rien d'autre ne
  dirait.

### § 8.2 — Le projet du club

Trois étages, dans l'ordre où le club les a écrits en quatre réunions : la
mission dit POURQUOI, les valeurs COMMENT on se tient, les objectifs VERS QUOI
on va. Données dans `js/projet-fch.js`, écran dans `js/projet-club.js`.

- **Chaque valeur a sa page** (`#hermitage/projet-club/<id>`) : définition
  publique, trois idées, comportement, mots associés, famille d'origine.
- **Les objectifs sont groupés par HORIZON** (N+1, N+3, N+5) et filtrables par
  pôle (`/pole-<id>`) — c'est la demande de Noé, « un espace par rapport aux
  objectifs par commissions, en fonction de la deadline visée ».
- **Le filet de gauche dit l'AXE, la pastille dit le PÔLE** : deux canaux,
  parce que les mêler aurait demandé treize couleurs.
- **Rien n'a été inventé.** L'indicateur n'existe que sur les objectifs de N+1,
  les seuls que le club ait outillés. Les projets sans objectif sont gardés tels
  quels. Les trois objectifs de l'AG restent à part, leurs mots n'étant pas ceux
  du tableau.

### § 8.3 — Les partenaires : un hall à trois portes

**La page n'est plus un annuaire, c'est un suivi d'engagements.** Le carnet n'a
pas disparu : ces contacts vivent toujours dans le réseau de Yuno, qui est la
même table.

| Porte | Sa question | Son aperçu sur le hall |
|---|---|---|
| `/liste` → `/<id>` | qui sont-ils, que doit-on à celui-ci | les logos, et qui n'a pas viré |
| `/engagements` | qu'est-ce qu'il me reste à faire | les trois chantiers les plus lourds |
| `/offres` | qu'est-ce qu'on promet | les offres que personne n'a prises |

- **20 partenaires, 70 engagements, 17 330 €**, repris du tableau de prospection
  de Noé (Google Sheets « Listing entreprise 2026-2027 »), états « partenaire du
  club » et « virement en attente ». **Le total a servi de contrôle** : il tombe
  au centime sur celui du tableau. Le tableau reste l'outil de PROSPECTION ; le
  hub reprend la suite.
- **Tables `partenaires` et `partenaires_engagements`** ; catalogue des offres
  dans `js/partenaires-fch.js`.
- **LA LIGNE ENTRE LE DÉPÔT ET LA BASE, et deux raisons la tracent au même
  endroit** : le catalogue ne se coche pas et il est déjà public (c'est le
  dossier qu'on envoie) ; les montants convenus, les CERFA et les notes de
  négociation se cochent et n'ont rien à faire sur GitHub Pages. *Deux
  commentaires citaient un montant en exemple ; ils ont été rendus vagues avant
  le commit — à surveiller si on écrit d'autres exemples.*
- **7 logos sur 20**, dans `img/partenaires/`, ramenés à 320 px et posés sur une
  plaque BLANCHE (ceux du club sont dessinés pour du papier). Sans logo, la
  tuile porte le nom sur une plaque pointillée.

### § 8.4 — Les décisions de Noé, avec leur raison

**Celles qui ont fait un aller-retour sont marquées ⟲ : une session future ne
doit pas les « corriger » en croyant bien faire.**

- **Les portraits viennent des exports individuels**, pas des photos de groupe :
  cadrage inégal, et la découpe de Christophe laissait passer un bout du nom
  imprimé sur l'affiche.
- ⟲ **La page s'appelle « Les organigrammes »**, plus « Qui fait quoi ». Le
  second nom datait du 16 septembre au matin ; Noé l'a changé le soir.
- ⟲ **La galerie des partenaires est une GALERIE DE TUILES**, plus une liste de
  lignes. Elle a été une liste pendant une heure — Noé a demandé la galerie
  ensuite. *Une liste se parcourt mot à mot, une galerie de logos se balaie.*
- ⟲ **La fiche d'un partenaire est une PAGE**, plus un dépliage dans la liste.
  Même mouvement : la galerie ne dit que ce qui se COMPARE.
- ⟲ **Tout n'est plus sur une seule page.** Le suivi a vécu une heure en page
  unique (bilan + chantiers + liste + catalogue) ; Noé a demandé le hall. **Le
  tableau de bord reste en tête, il l'a dit explicitement** : « on garde le
  dashboard de haut de page, c'est très bien ».
- **Une porte doit dire ce qu'on IGNORE avant de l'ouvrir** — c'est la règle du
  hall de `#perso`, reprise ici. Trois rectangles nommés seraient un menu
  dessiné, et le menu est déjà à un geste.
- **Les couleurs des six valeurs vont par paires** (deux bleus, deux rouges,
  deux ors) : c'est la palette du club, relevée dans ses carrousels. La couleur
  ne porte donc PAS l'identité dans la galerie — le rang et le nom la portent.
  Sur la page d'une valeur, une seule à la fois, elle peut être franche.
- **Un pôle n'est pas une commission** : l'éducatif, la cohésion et l'identité
  n'ont pas de commission ; le secrétariat, la trésorerie, la buvette et la
  présidence n'ont pas de pôle.

### § 8.5 — Ce qui a été vérifié, et comment

- `node tools/verifier-organigramme-fch.js` — **44 fiches, 23 groupes** :
  photos, cadrages carrés, rôles, cache, un portrait par personne, absence de
  Kepo. Le contrôle a été ÉTENDU cette session (carré, unicité, fusion).
- `node tools/verifier-gabarits.js` — **45 fichiers** sains.
- **Les cadres de portrait, mesurés au pixel** : aucun n'atteint la bande du
  nom ; le plus juste s'arrête à **4 px**.
- **Le contraste des pastilles de rôle, mesuré sur 28 cas** : le pire est à
  **5,12** après avoir foncé le mélange à 48 % (il tombait à 4,34 à 55 %).
- **Le cycle complet du suivi, à l'écran** : cocher, décocher, ajouter un
  engagement, le retirer avec sa confirmation. **La base est repartie à zéro
  coche** — les essais n'ont rien laissé.
- **375 px et 900 px**, sur tous les écrans touchés : aucun débordement
  horizontal, aucun nom ni aucune pastille tronqués.
- **Aucun logo ni montant privé dans le code public** : contrôlé par `grep`
  avant chaque commit.

### § 8.6 — Les pièges payés (ils ne se devinent pas)

1. **`var()` sur un jeton INEXISTANT annule toute la déclaration, en silence.**
   `--espace-20` n'existe pas (l'échelle est 4, 8, 12, 16, 24, 32, 48) :
   `padding: var(--espace-16) var(--espace-20)` vaut ZÉRO. Ni la console ni
   `node --check` ne le disent. **Noté dans les conventions de `CLAUDE.md`.**
2. **`.bloc li` met toutes les listes du hub en flex-rangée**, et `styles.css`
   est chargée sur les trois pages : le pôle, l'axe et l'indicateur se rangeaient
   à la suite du titre. Il faut égaler la spécificité (`li.ma-classe`).
3. **Une règle qui suppose un parent qu'elle n'a pas est une règle qu'on
   n'écrit pas** : `.bloc ul.suivi-bilan` était sans effet, le bilan n'étant pas
   dans une `.bloc`.
4. **RLS ne suffit pas, il faut le `grant`.** RLS filtre des LIGNES, le GRANT
   ouvre la TABLE : sans lui, Postgres refuse avant de regarder la politique
   (« permission denied for table partenaires ») et l'écran entier ne se charge
   plus. Les autres tables du hub l'ont depuis leur création.
5. **`height: 100%` ne résout rien dans une grille centrée** : l'élément n'est
   pas étiré, sa zone est dimensionnée par son contenu. Les logos gardaient leur
   hauteur naturelle, 120 px dans une plaque de 66. `max-height` non plus. La
   plaque doit être un BLOC de hauteur définie.
6. **Collision de noms DANS un fichier qu'on vient d'écrire** : `.suivi-offre`
   désignait à la fois l'offre d'un partenaire et une carte du catalogue. Le
   grep de trois secondes vaut aussi à l'intérieur d'un fichier neuf.

### § 8.7 — PAR OÙ REPRENDRE (du plus périssable au moins pressé)

> **DÉPASSÉ — lire le § 7.6.** Les points 1 et 7 sont clos (poussé, déploiement
> vérifié), le point 6 est à moitié clos (l'état d'un partenaire se change
> désormais). Les autres restent ouverts et sont repris là-haut.

1. **POUSSER, si Noé le demande.** Huit commits attendent sur `main`. Le dépôt
   est servi par GitHub Pages : pousser publie. *Rien n'a été poussé de la
   session.*
2. **Les logos manquants — 13 sur 20.** Noé a donné deux dossiers ; sept
   correspondances sûres en sont sorties. **Deux rapprochements ont été écartés
   plutôt que devinés** et attendent sa réponse :
   - « **MENELEC** » n'est pas **MAX ELEC** (MAX ELEC a finalement été trouvé
     sur le Drive, donc le point ne concerne plus que MENELEC) ;
   - « **SOLUVIA** » n'est pas **SOLUWASTE**.
   - `STURM.pdf` est un **flyer**, pas un logo : écarté.
   Manquent : BIA, Domaine Du Murinais, Emma Liconnet EI, GESTAL, L'Échappée
   Fleurie, La Milanaise, Le BM, Le Domaine les Alexandrins, Netto
   Tain-l'Hermitage, NEVIM, SOLUWASTE, STURM, VERDEIS.
3. **La valeur « Transmission » n'a pas de carrousel exporté.** Sa définition
   vient de la réunion n° 2, un cran plus tôt dans le travail — les cinq autres
   viennent du carrousel public. *`Slide 2 _ Transmission.png` est un doublon
   de celui du Respect, au octet près.* Si le carrousel existe, sa définition
   doit remplacer celle-là.
4. **Deux portraits différents portent le nom « Christophe Lucchetta »** — celui
   du bureau et celui du sportif. Le hub garde celui du bureau. **À faire
   trancher par le club.**
5. **Les trois portraits « Thibault CARTERON » ne se ressemblent pas non plus**
   (celui de `kepo.png`, barbu, et celui des commissions, à lunettes). Noé a
   confirmé que Kepo EST Thibault ; le hub garde celui des commissions, qui est
   aussi celui de la découpe précédente.
6. **Le suivi des partenaires n'a pas de geste de modification** : on crée un
   partenaire, on coche, on ajoute et on retire un engagement. **On ne peut ni
   changer son montant, ni son état, ni le supprimer** depuis l'écran. À faire
   si l'usage le demande — un virement qui arrive doit pouvoir passer la ligne
   de « virement en attente » à « partenaire du club ».
7. **Le déploiement GitHub Pages reste à vérifier** après le push.

### § 8.8 — Ce qui est TRANCHÉ et sort des questions ouvertes

- **« Qui fait quoi » n'est plus une question ouverte de nommage** : la page
  s'appelle « Les organigrammes », partout.
- **Le contenu de `#hermitage/projet-club` n'est plus à trouver** : Noé a fourni
  le dossier complet (deux PDF, quatre présentations, les carrousels des
  valeurs). Tout est cité bloc par bloc dans `js/projet-fch.js`.
- **Le statut des partenaires n'est plus à inventer** : le cycle du hub s'arrête
  à `virement_attendu` et `partenaire`. « À relancer », « en discussion » et
  « refus » restent dans le tableau de Noé, qui est l'outil de prospection.
- **La question du 29 août « quels statuts de relation te seraient utiles »
  (docs/fch-spec.md) est donc close.**
- **Les portraits de l'organigramme ne sont plus des découpes** : les cinq
  photos de groupe et `kepo.png` ont été supprimées du dépôt.

## § 9 — Relais du 16 septembre, APRÈS-MIDI (FCH, tuiles et organigrammes)

### État final — 16 septembre 2026

Le précédent lot FCH (navigation, découpage, entraînements, titres et accueil)
a été commité et poussé sur `main` dans **`0029e86`**. Le présent lot étend
les tuiles aux autres pages et refond « Les organigrammes ». Noé a demandé sa
mise en documentation, son commit et son push ; ce relais accompagne ce lot.

### Pages et présentation

- Les sections de Créer, Réunions, Club et leurs sous-pages reprennent les
  surfaces sans contour extérieur de l’accueil, avec les titres au-dessus.
- Les portes sont des tuiles sobres, sans bande latérale colorée.
- Calendrier et entraînements gardent leurs grilles dédiées.
- `habillerLesSections` déplace les nœuds existants dans `.fch-tuile` après le
  rendu : champs, identifiants et délégation des événements sont conservés.

### Les organigrammes

- Trois vues : **Bureau et référents**, **Commissions**, **Équipes sportives**.
- **44 personnes, 23 groupes**, avec un **portrait individuel par personne**
  (`img/organigramme/portraits/<id>.png`, 16 septembre 2026) : les exports
  découpés du club remplacent les fenêtres taillées dans les photos de groupe.
  Le portrait est **rond** — la pastille du club, la bande du nom hors champ,
  la carte écrivant déjà le nom dessous.
- **La largeur d'une tuile suit son effectif** (16 septembre 2026) : les trois
  référents de pôle sont côte à côte dans un rang à eux, et chaque groupe tient
  sur un seul rang de portraits. Voir `docs/fch-organigramme-sources.md`.
- **Les rôles d'une fiche sont des pastilles** (16 septembre 2026) : pleine avec
  une étoile pour un responsable, cerclée pour un membre, les responsabilités
  d'abord. La pastille « Au FC Hermitage » est partie — elle ne disait rien
  qu'on ne sût déjà.
- Une fiche par personne : `#hermitage/commissions/<id>`, réunissant ses
  missions individuelles et ses rôles sportifs ; liens vers ses collègues.
- Recherche transversale par nom, catégorie ou mission, sans doublons.
- Les responsables sont explicitement nommés sous les portraits.
- **Emma = Emma Liconnet**, confirmé par Noé : Partenaires, Manifestations et
  U15 réunis dans une seule fiche. **Lina Amine** : photo retrouvée dans
  l’export des commissions 2026–2027.
- **Kepo = Thibault Carteron**, confirmé par Noé le 16 septembre 2026 : une
  seule fiche, celle de Thibault, qui reprend les missions de Kepo aux
  manifestations. Le prénom s’écrit **Thibault**, comme sur les portraits.
- **À faire trancher par le club** : deux portraits différents portent le nom
  « Christophe Lucchetta » — celui du bureau et celui du sportif. Le hub garde
  celui du bureau, qui est aussi celui qu’affichait la découpe précédente.

### Sources et limites

- Missions : `Responsabilités FCH.pdf`, répartition individuelle pages 1–3.
- Identités, portraits et rôles sportifs : exports des organigrammes
  **2026–2027**. Les premières versions 2025–2026 consultées ont été écartées.
- Les contributions du PDF et des organigrammes récents sont réunies. Leurs
  différences et les noms exacts des fichiers sont documentés dans
  `docs/fch-organigramme-sources.md`.
- Aucune mission individuelle inventée lorsque les documents donnent seulement
  une fonction : la fiche précise cette limite.
- Les images originales sont copiées dans `img/organigramme` et cadrées en SVG.
  Aucun visage généré ni retouché. Modules et images ajoutés au service worker.
- Aucune écriture en base pendant les essais.

### Fichiers et vérifications

- `js/organigramme-fch-data.js` : personnes, groupes, missions, cadrages.
- `js/organigramme-fch.js` : vues, fiches et recherche.
- `js/hermitage.js`, `css/fch.css` : intégration et présentation.
- `node tools/verifier-organigramme-fch.js` : **44 fiches / 23 groupes** au
  16 septembre au soir (45 avant la fusion de Kepo dans Thibault) ;
  appartenances, responsables, portraits, cadrages, cache et fiches valides.
- `node tools/verifier-gabarits.js` : **45 fichiers** sains ; syntaxe JS et
  `git diff --check` validés.
- Navigateur : trois vues, recherche « licences », Lina et Emma, fiches Benoit,
  Lina et Aurélien, navigation aller-retour ; absence de débordement à 375 px.
- Le contrôle global de coquille conserve un **faux positif préexistant** :
  il traite un SVG `data:` comme un chemin de fichier. Les nouveaux actifs
  sont contrôlés séparément par le vérificateur d’organigramme.
- Aperçu local : `http://localhost:4173/index.html#hermitage/commissions`.
  Le déploiement GitHub Pages de ce lot reste à vérifier après le push.
- **Ce relais est ANTÉRIEUR au relais du soir ci-dessus** : les portraits
  décrits ici (fenêtres SVG dans les photos de groupe) ont été remplacés le
  soir même par des portraits individuels.

### Historique précédent

## § 10 — Relais du 16 septembre, MATIN (Créer refondue, le morph du « + », le clavier, le dock)

**Historique antérieur au relais FCH ci-dessus.** Sept chantiers, dont quatre
nés d'un défaut que Noé a vu sur son téléphone. **Tout est commité et poussé**,
et GitHub Pages a construit chacun des sept.

### État Git et aperçu

- Branche `main`, arbre propre, `main` et `origin/main` au même point.
- **Sept commits**, dans l'ordre : `bfd1176` (Créer + la forme + le morph),
  `f6d15dd` puis `d4f38df` (le clavier), `0673769` (la porte du bilan),
  `1866401` (le rechargement automatique), puis `1bf56f2`, `e8f3da0`, `d9aaa5e`,
  `f0a605e` (le dock, en quatre passes).
- **Aucune donnée n'a été écrite en base de toute la session.** Les essais se
  sont faits en lecture, ou sur des données factices hors écran — rien à défaire.
- Aperçu : `http://localhost:50648`. Le port change d'une session à l'autre,
  **vérifier avec `preview_list` plutôt que de supposer**.

### § 2 — `#yuno/creer` : elle ne gère plus rien, elle inspire et elle ouvre

Le détail, avec ses raisons, est dans **`docs/yuno-spec.md`, « `#yuno/creer` —
l'atelier d'inspiration »**. Ce qu'il faut savoir ici :

- **LE DIAGNOSTIC EST CE QUI A TRANCHÉ, et il se remesure** : 20 publications —
  **18 idées sans date, 2 parues, ZÉRO programmée, ZÉRO en chantier**. La page
  portait trois blocs numérotés et **deux sur trois étaient vides à l'écran**.
  Le troisième l'était *structurellement* : « En chantier » lit les statuts
  intermédiaires, et **aucune publication n'en a jamais porté un seul** depuis
  l'ouverture du site.
- **L'AUTRE CHIFFRE A DONNÉ SA FORME À LA PAGE** : **27 sorties au carnet**,
  toutes avec leur photo, et **2 publications en sont sorties**. La matière est
  là, elle ne devient rien — et la page censée inspirer ne montrait pas une seule
  image.
- **Quatre temps** : l'idée du jour (gardée), *De la matière* (trois de ses
  photos, dont rien n'est sorti), *Tes quatre piliers* (en barres à échelle
  commune), les deux portes. **La matière passe devant les piliers** parce qu'une
  photo est concrète et qu'un classement est abstrait.
- **Le lien sortie → publication existait DÉJÀ en base** (`publications.evenement_id`,
  posé par le post à J+1 du 29 août) : rien de nouveau à saisir.
- **Partent avec le pipeline** : `partagerLAVenir`, `enChantier`,
  `lignePublication`, `construirePiliers`, et leurs styles (`.etape`,
  `.liste-flux`, `.pub-ligne`, `.vide-dessine`, `.point-pilier`).

### § B — LA FORME PERD SA COULEUR (demande de Noé, le même jour)

> *« J'aime pas que ce soit de couleur, qu'il y ait un contour (et un rectangle
> de couleur à gauche sur les idées de la banque). Mais je veux quand même
> qu'elle ressorte un peu. »*

- **LA SOLUTION ÉTAIT DANS LA GRAMMAIRE DU HUB** : *une tuile posée dans la page
  se distingue par sa SURFACE* (30 août). D'où **`--fond-releve` (#303032)**, le
  troisième cran de l'échelle des fonds, que **seule la carte de l'idée du jour**
  porte. Plus le titre à 1,75 rem et un cran d'espace.
- **PAS D'OMBRE, et ce n'est pas un oubli** : `--ombre` vaut `none` dans tout le
  hub sombre — une ombre portée ne se voit pas sur un fond presque noir. **Sur
  fond sombre, c'est la clarté qui soulève.**
- **Le pilier se dit en POINT, plus en aplat.** Sans ça, son étiquette pleine
  serait restée **le seul aplat coloré de l'écran** : on n'aurait pas retiré la
  couleur, on l'aurait concentrée.
- **Deux défauts trouvés en mesurant** : le titre ne prenait pas (une règle de
  spécificité supérieure le bloquait à 16,9 px — **huitième fois que ce piège se
  paie**), et la ligne de preuve tombait à **4,13:1** sur la surface relevée,
  sous le seuil.

### § C — LE « + » SE MÉTAMORPHOSE EN TUILE (vidéo à l'appui)

Le détail est dans **`CLAUDE.md`, « LE « + » SE MÉTAMORPHOSE EN TUILE »**.

- **C'est un FLIP**, posé **une fois dans la coquille** (`js/app.js`) : dix
  écrans ouvrent cette tuile, aucun n'a une ligne à changer.
- **Rien à déplacer** : la tuile est en bas, collée au clavier, depuis le
  13 août. Il ne manquait que le trajet entre les deux formes.
- **TROIS PIÈGES DE MESURE, et chacun faussait le repère ENTRE les deux moments
  d'un même mouvement** : la boîte lue *pendant* l'animation (elle rend sa taille
  écrasée), le **défilement du focus** (1038 px d'écart), et l'**ancêtre
  transformé** (un `transform` sur une section fait d'elle le bloc conteneur de
  ses descendants `fixed`). La parade est `offsetLeft/Top/Width/Height`.

### § D — LE CLAVIER : la tuile était dessous, sur NEUF écrans sur dix

**Défaut rapporté par Noé depuis son téléphone**, capture à l'appui : *« la tuile
est cachée par le clavier lorsque ça s'ouvre. »*

- **LA CAUSE** : la mesure vivait dans `js/taches.js`, **et seulement là**,
  branchée sur l'état local de cet écran. Les neuf autres n'avaient donc jamais
  `--bas-clavier`. **Troisième effet qui remonte dans la coquille pour la même
  raison** — l'argument y est écrit depuis le 13 août.
- **LA TUILE MONTE AVEC LE CLAVIER, PAS APRÈS LUI** (seconde demande de Noé) : on
  n'attend plus que le navigateur l'annonce — `visualViewport` ne prévient pas
  partout de la même façon —, **on pose la hauteur de la dernière fois**
  (`hub-clavier`) à l'instant où la tuile naît, puis on recale sur la mesure
  réelle passé 400 ms. Un clavier **physique** fait ainsi redescendre la tuile au
  lieu de la laisser flotter.
- **LES DEUX MOUVEMENTS SONT ACCORDÉS** : même durée et même courbe (260 ms) pour
  le morph et la montée — *deux gestes simultanés qui finissent ensemble se
  lisent comme un seul.* **Les deux constantes sont jumelles** (`DUREE_MORPH`
  dans js/app.js, la transition de `.capture` dans styles.css) : changer l'une
  sans l'autre les désaccorde.
- **8 px du clavier au lieu de 16**, et le retrait de sécurité tombe : le clavier
  couvre déjà la barre d'accueil, il comptait deux fois.
- **« Préremplir le contact » a disparu** : `autocomplete="off"` **ne suffit pas**
  sur Safari iOS, qui classe les champs en lisant leur placeholder — « Nom de la
  tâche » s'y lit comme un champ d'identité. **La parade est dans le libellé.**
- **LA BARRE ‹ › OK NE SE RETIRE PAS**, et c'est écrit dans `CLAUDE.md` pour ne
  pas y revenir : c'est une vue **native** de Safari, qu'aucune API web ne masque.
  Seule une application hybride le peut.

### § E — LA PORTE DU BILAN DÉBORDE SUR LE MATIN

- **20 h → 11 h 59 le lendemain**, tant que ni la gratitude ni le journal ne
  portent quelque chose. *Renversement assumé du 1er septembre, qui disait « pas
  de borne haute… un bilan du jour, non » : l'usage a tranché l'inverse.*
- **LA MOITIÉ QU'ON OUBLIERAIT EN N'ALLONGEANT QUE LA FENÊTRE** : avant midi,
  c'est la journée **d'HIER** qu'il faut ouvrir. Sinon le bouton du matin mène à
  une journée vierge.
- **Une seule fonction dit les deux** (`jourDuBilan`, js/rendez-vous.js) : elle
  rend le JOUR, ou rien. *Vérifié sur les vingt-quatre heures : aucun trou,
  aucun recouvrement.*

### § F — LE HUB SE RECHARGE QUAND UNE VERSION FRAÎCHE EST LÀ

**Défaut rapporté par Noé** : *« c'est push là ? parce que je ne vois pas de
différence. »* Le déploiement était bon — vérifié en ligne — et le cache se
mettait bien à jour. **Mais la page gardait en mémoire le JavaScript de
l'ouverture précédente**, et sur iPhone une application installée n'est jamais
vraiment fermée : « l'ouverture suivante » n'arrivait jamais.

- **LE SIGNAL VIENT DU SERVICE WORKER**, parce que c'est lui qui le voit : sa
  revalidation compare déjà l'ancienne réponse à la nouvelle. **Aucune version à
  monter à la main dans `sw.js`** — un numéro qu'il faut penser à incrémenter est
  un numéro qu'on oublie.
- **LE RECHARGEMENT SE FAIT AU RETOUR SUR L'APPLICATION**, jamais pendant qu'on
  écrit : une tuile ouverte, un champ qui a le focus ou une fenêtre le repoussent
  au retour suivant.
- *Il s'est déclenché tout seul pendant les essais du dock — le mécanisme
  fonctionne.*

### § G — LE DOCK, EN QUATRE PASSES (et chacune a sa raison)

Le détail est dans **`CLAUDE.md`, « LE DOCK : PLUS PETIT, ET L'ACTIF PLUS
GROS »**. Les demandes se sont enchaînées, et **aucune ne contredit la
précédente** — elles affinent :

1. *« Plus petit, mais l'actif plus gros que les autres. »* → l'écart se creuse
   des deux côtés (icône 16 → 25 px). **Ce qui l'avait perdue** : le dock de
   verre du 15 septembre avait gardé le fond et l'encre, mais perdu la taille, et
   une règle du hub forçait `a` et `a.actif` au même corps.
2. *« Rapproche-les »*, puis *« pas trop, il faut assez de place pour le
   texte »* → l'air passe **dans** l'onglet (22 px) et non entre eux.
3. *« L'onglet choisi doit déborder du rectangle global »*, puis *« centré, qu'il
   déborde autant en haut qu'en bas »* → le rail a une hauteur **fixe** (pas un
   minimum, qui se laisserait pousser), l'actif une hauteur **déclarée** (pas un
   rembourrage, qui varierait avec l'icône). **8 px de chaque côté.**
4. *« Uni, qu'on ne voie pas la démarcation du rectangle derrière »* → la couche
   du bas devient **opaque** ; les reflets se reposent dessus. Plus son ombre,
   *car une pastille opaque sans ombre est un TROU dans le rail.*
5. *« Que chaque onglet ait la même largeur »* → c'est le **rail** qui porte la
   largeur, calibrée sur le plus long mot.

**DEUX BORNES QU'IL NE FAUT PAS FRANCHIR** :
- **Le texte des onglets ordinaires ne descend pas sous 9,4 px.** *Mesuré à un
  cran de moins : « Calendrier » tombait à 8,4 px, où ce n'est plus un mot mais
  une trace.* Puisque le corps ne peut plus rétrécir, **c'est l'ICÔNE qui porte
  l'écart**.
- **L'encre des voisins ne s'efface pas davantage**, pour la même raison.
- **La cible tactile reste à 44 px** : ce qui rétrécit est ce qu'on VOIT, pas ce
  qu'on touche.

**DEUX ESSAIS QUI ONT ÉCHOUÉ, à ne pas refaire :**
- **La grille à pistes `1fr`** pour que le rail s'ajuste tout seul : elle égalise
  bien, mais **une piste `1fr` ne contribue pas sa largeur de CONTENU à la taille
  intrinsèque du conteneur** — le rail tombait à 188 px et « Calendrier » s'y
  coupait.
- **L'alignement de la pastille par le BAS** : elle ne sortait que par le haut, et
  le rail semblait posé de travers. C'est Noé qui a demandé le centrage.

**Et un vrai coupable trouvé en mesurant** : l'onglet du calendrier avait une
règle à lui, datant du temps où il ne portait qu'une icône. Elle ne faisait plus
que lui donner quatre pixels de rembourrage de plus — **et c'est cet écart qui
empêchait les largeurs d'être égales** (94 px contre 86). *Une règle qui survit à
sa raison finit toujours par en casser une autre.*

### § H — Ce qui a été vérifié, et comment

- **Hors écran** : `matiereLibre` et `reserveParPilier` sur des données factices
  (sortie déjà exploitée, sans photo, non vécue ; publication datée qui n'est ni
  idée ni parue) ; `jourDuBilan` sur les **vingt-quatre heures** ; la comparaison
  de versions du service worker sur **neuf cas** d'en-têtes et six chemins.
- **À l'écran** : la refonte de Créer et la banque de 375 à 1280 px ; le morph
  **photographié image par image** en pilotant `currentTime` ; les gardes du
  rechargement (tuile ouverte → la page survit ; refermée → elle recharge ; cinq
  retours d'affilée sans nouveauté → rien) ; le dock sur les cinq écrans du hub et
  sur Yuno, avec la troncature mesurée par `scrollWidth`.
- **En ligne** : GitHub Pages interrogé par son API (les sept builds `built`), et
  le contenu réellement servi vérifié fichier par fichier.
- **JAMAIS VU TOURNER À VITESSE RÉELLE** : le morph et la montée du clavier. Voir
  « par où reprendre ».

### § I — Les pièges re-payés (ils ne se devinent pas)

- **La spécificité** : `body[data-espace="yuno"] .pub-titre` (0-2-1) bat
  `.idee-jour-corps .pub-titre` (0-2-0). *Huitième fois.*
- **Le panneau du navigateur MASQUÉ ne fait pas tourner les animations** :
  `requestAnimationFrame` ne s'exécute pas, `playState` dit « running » et
  `currentTime` reste à 0. Pour photographier un morph, on met ses animations en
  pause et l'on pose `currentTime` à la main.
- **`getBoundingClientRect` compte les transformations** : mesurer un élément
  pendant son animation rend sa boîte écrasée.
- **Un ancêtre transformé change le bloc conteneur des descendants `fixed`.**
- **`--ombre: none`** : le hub sombre n'a pas d'ombres portées, et ce n'est pas un
  oubli.

### § J — PAR OÙ REPRENDRE (du plus périssable au moins pressé)

1. **UNE DERNIÈRE FOIS À LA MAIN : tuer l'application et la rouvrir DEUX fois.**
   Le rechargement automatique est en ligne, mais le téléphone de Noé tourne
   encore sur du code qui ne le connaît pas — il ne peut pas s'installer
   lui-même. Après ça, plus jamais.
2. **REGARDER LE MORPH ET LA MONTÉE DU CLAVIER À VITESSE RÉELLE, sur l'iPhone.**
   Les valeurs sont justes et les mouvements accordés, **mais rien n'a été vu
   tourner** : le panneau d'essai était masqué. Si les 260 ms paraissent lents ou
   rapides, c'est `DUREE_MORPH` (js/app.js) **et** la transition de `.capture`
   (styles.css) — les deux ensemble, jamais l'une sans l'autre.
3. **LA PREMIÈRE OUVERTURE APRÈS CE DÉPLOIEMENT MONTERA ENCORE EN RETARD** :
   aucune hauteur de clavier n'est connue tant qu'elle n'a pas été mesurée une
   fois. Dès la deuxième, c'est coordonné. *Ne pas conclure à un défaut sur un
   seul essai.*
4. **FAIRE VALIDER LES INVITES DE LA TUILE DE CAPTURE.** « La tâche, en quelques
   mots » et « L'événement, en quelques mots » remplacent « Nom de… » — **c'est un
   changement de mots, donc l'appel de Noé.** La seule contrainte est d'éviter le
   mot « Nom », qui rallume l'AutoFill d'iOS.
5. **DÉCIDER POUR LE DOCK DU FC HERMITAGE.** Il a sa propre classe (`.fch-nav`) et
   n'a **pas** reçu les quatre passes de ce soir : ni la pastille débordante, ni
   les largeurs égales, ni l'opacité. Noé n'a rien demandé pour lui.
6. **`#yuno/creer` UN JOUR ORDINAIRE.** Le bloc « De la matière » a été vu avec
   les données réelles, mais **le cas « tout exploité » et le cas « rien au
   carnet » n'existent que dans le code** — ils se liront le jour où ils
   arriveront.
7. **REPORTÉ DU 15 SEPTEMBRE, et toujours vrai** : l'accueil de Yuno n'a jamais
   été vu un jour ordinaire (seuls 2 des 7 rangs de sa cascade ont été vus en
   vrai) ; les écritures des modèles de messages et de préparation n'ont jamais
   été éprouvées de bout en bout ; le `+` de la feuille de préparation n'a pas été
   manipulé debout, au stade.
8. **Faux positif connu de `tools/verifier-coquille.js`** : une URL `data:` SVG
   d'une feuille de style, lue comme un chemin de fichier. **Ce n'est pas un
   fichier manquant** — ne pas chercher à « l'ajouter ». Il vient de
   `css/styles.css` et précède cette session.

### § K — Ce qui est TRANCHÉ et sort des questions ouvertes

- **« Le cache de la coquille sert l'ancien JS/CSS »** — point n° 1 du relais du
  15 septembre. **Réglé par le rechargement automatique** (§ F), à la réserve du
  point 1 ci-dessus. *En développement local, le service worker inverse déjà sa
  stratégie (réseau d'abord) ; c'est en production que le défaut vivait.*
- **« On ne voit pas la différence après un push »** — même cause, même
  correction. La chaîne de vérification reste bonne à connaître : `gh api
  repos/.../pages/builds` dit si Pages a construit, et `curl` sur le fichier
  servi dit ce que l'appareil recevra.
- **La barre ‹ › OK d'iOS** : question fermée, **c'est impossible depuis une page
  web**. Écrit dans `CLAUDE.md` pour qu'on n'y revienne pas.
- **Le pipeline éditorial de Yuno** (les statuts « à développer » et
  « brouillon ») : il n'a **jamais** été exercé en un mois, et la page qui le
  montrait a disparu. *Les statuts restent dans le CHECK — un CHECK s'élargit, il
  ne se resserre jamais — mais plus aucun écran ne les met en avant.*

---

## § 11 — Relais du 15 septembre, SOIR (l'accueil de Yuno, les modèles, les préparations)

**Elle a été remplacée en tête par « Relais — 16 septembre ».** Quatre chantiers,
tous sur le site Yuno, tous menés par des demandes de Noé corrigées au fil de l'écran.

### État Git et aperçu

- Branche `main`. Un seul commit pour la session entière, créé à la demande de
  Noé à la fin. Douze fichiers touchés, **deux nouveaux** : `js/argent-yuno.js`
  et `supabase/migrations/20260915200000_commande_payee_fusionne.sql`.
- **La migration a été APPLIQUÉE en base** (deux lignes de `commandes` passées de
  `payee` à `livree`). Le fichier SQL n'est donc pas « à jouer », il est le
  compte rendu de ce qui a déjà été fait.
- Aperçu : `http://localhost:4173/yuno.html#yuno`. Le port a changé en cours de
  session (61903 puis 4173) — vérifier avec `preview_list` plutôt que de
  supposer.
- **Le cache de la coquille servait l'ancien JS/CSS** : plusieurs retours de Noé
  portaient sur un défaut déjà corrigé. `sw.js` est passé en **v24** (nouveau
  module). *Ce point est réglé depuis le 16 septembre — le hub se recharge seul ;
  voir « Relais — 16 septembre », § F.*

### § 2 — L'ACCUEIL DU SITE YUNO : deux blocs fixes, et un classement

Le détail, avec ses raisons, est dans **`docs/yuno-spec.md`, « `#yuno` —
l'accueil du site »**. Ce qu'il faut savoir ici :

- **Le défaut était structurel, et il a été mesuré** : ce jour-là, deux des
  quatre blocs de l'accueil étaient VIDES (aucune sortie à venir, aucune
  publication programmée) pendant que le site portait 18 idées, 16 tâches, trois
  feuilles et 88 clubs jamais contactés. **Yuno vit par pics ; l'accueil ne
  savait parler que des pics.**
- **La règle posée** : le mur et le cap sont les deux seuls blocs fixes ; le
  reste est un CLASSEMENT — une carte chaude tirée d'une cascade à sept rangs,
  et trois portes choisies dans une réserve de sept.
- **Décisions de Noé, et elles ne se re-devinent pas :**
  - **48 h pour la carte de préparation.** J'avais proposé sept jours ; il a
    maintenu le seuil. La carte reste le signal du JOUR du match.
  - **La fournée s'ouvre dès le lundi et ne se ferme que faite.** Conséquence
    assumée : **le « match à couvrir » ne se montre qu'une fois le rituel passé**
    — le terrain devient la récompense du rituel. *Si ce rang ne se voit jamais à
    l'usage, c'est le classement qu'il faut rouvrir, pas la règle du lundi.*
  - **Le match proposé est à plus de 7 jours** (J+8 à J+21). **Et ça a forcé un
    changement de source** : `prochain_match_par_piste` ne sert que le match le
    plus proche de chaque club, or un club joue chaque week-end — la fenêtre ne
    trouvait AUCUN candidat. La carte lit `api.matchsEntre`, chargé avec les
    pistes.
  - **Une croix refuse la proposition** ; la clé porte la date
    (`<piste>:<jour>`) et se périme d'elle-même.
  - **Le cap passe EN PIED, en gravures**, et **sans son « pourquoi »** —
    aller-retour : je l'avais mis en toutes lettres (il ne se lit nulle part
    ailleurs), Noé l'a retiré le soir même. *Quatre lignes de prose en pied d'un
    tableau de bord, c'est un paragraphe qu'on ne relit jamais.* **Ne pas le
    remettre.**
- **Ce qui a été SUPPRIMÉ** : la machinerie de gestion des objectifs sur
  l'accueil de Yuno (menu discret, tuile d'ajout, fenêtre, handlers). Ces gestes
  vivent sur `#yuno/cap`. *Et ça réparait un défaut invisible : ces écouteurs,
  posés sur la section, attrapaient les clics venus des écrans du cub montés
  dedans — un menu pressé sur `#yuno/cap` remontait le module sous les doigts.*

### § B — L'ARGENT : « payée » a fusionné avec « livrée »

- **Décision de Noé** : *« payée et encaissée c'est la même chose pour moi, garde
  qu'un statut sur les 2 »*. Le cycle d'une commande s'arrête à `livree`.
- **Le cran de trop se payait en euros** : `argentDeYuno` ne comptait que les
  livrées, donc une commande passée en « payée » **sortait du compte au moment où
  l'argent arrivait**. Mesuré : 1 115 € affichés au lieu de 1 255 €, sur trois
  écrans.
- **Le CHECK ne s'est pas resserré** (règle du dépôt) : `payee` reste accepté et
  lisible, `COMMANDE_FINIE` le traite comme une livrée, plus rien ne l'écrit.
- **`js/argent-yuno.js` est né** pour porter `argentDeYuno`, `enEuros`,
  `mesuresDuCap`, `OBJECTIF_MATERIEL` et `COMMANDE_FINIE` : `js/photo.js` importe
  déjà `js/yuno.js`, un import en retour aurait refermé le cycle. Au passage,
  `OBJECTIF_MATERIEL` s'écrivait en double.

### § C — LES MODÈLES DE MESSAGES : aperçus et fiche

Détail dans **`yuno-spec.md`, « `#yuno/messages` »**.

- **Le défaut** : la page écrivait son titre TROIS fois et **s'ouvrait repliée sur
  elle-même** — vestige du bloc qui vivait en bas de la Passerelle.
- **Aller-retour important** : j'ai d'abord posé le message ENTIER sur chaque
  carte, éditable en place. Noé l'a repris : *« un texte qu'on peut modifier d'un
  clic est un texte qu'on modifie par accident »*, et quatre messages entiers
  faisaient 1 617 px. **Forme finale : un aperçu de trois lignes, une icône
  copier, et une fiche qui dit tout.** *(830 px sur téléphone.)*
- **La fiche n'a plus de croix** : le fond assombri et Échap suffisent, et c'est
  ce qui a permis de mettre ses trois icônes (copier · crayon · corbeille) **sur
  la ligne du nom**. `construireFenetre` a gagné `fermer: false` — à n'employer
  que là où la fenêtre ne porte que des icônes.
- **Supprimer ne s'écrit plus.** La règle visait la confusion de dessin (deux ×
  superposés), pas le fait d'être une icône : une CORBEILLE ne se confond avec
  rien, la confirmation reste, et elle seule rougit sous la main.

### § D — LES PRÉPARATIONS : modèles en cartes, une seule forme

Détail dans **`yuno-spec.md`, « `#yuno/preparations` »**.

- **La liste des modèles devient une grille de cartes**, l'aperçu étant la suite
  de leurs lignes — deux modèles nommés « Match » et « Concert » ne se
  distinguent que par ce qu'ils font cocher.
- **ALLER-RETOUR, et c'est le plus important de la session** : la page d'un
  modèle a eu un couple lecture/édition avec un crayon, calqué sur les modèles de
  messages. Noé l'a retiré : *« on va faire plus simple… modifiable directement
  ici »*. **Les deux dessins avaient fini par se ressembler** à force de retirer
  les cadres. **Ne pas remettre le crayon.**
- **Trois retraits successifs, demandés un par un** : les cadres arrondis, puis
  les filets qui les remplaçaient, puis l'anneau de focus doré. *L'anneau
  apparaissait malgré `:focus-visible` parce qu'un champ de TEXTE y répond
  toujours, même pris à la souris.* **C'est la seconde exception du dépôt à
  WCAG 2.4.7**, justifiée comme la première : le curseur dit où l'on écrit. Elle
  ne vaut QUE pour les champs de texte de ces pages — les boutons gardent le leur.
- **Les lignes portent un rond à cocher QUI NE SE COCHE PAS** : un modèle est le
  patron d'une feuille, le rond dit ce que la ligne deviendra. C'est un `<span>`
  décoratif, pas un bouton désactivé.
- **La feuille a pris la même forme**, ce qui renverse ce que j'avais écrit une
  heure plus tôt (« rien de tout cela ne touche une feuille »). **La limite tient
  quand même** : le rond d'une feuille reste un bouton de 44 px, sa ligne descend
  à 6 px de rembourrage et non à zéro — *deux cibles de 44 px sur des lignes de 30
  se chevaucheraient.*
- **DERNIER ALLER-RETOUR, à ne pas défaire** : les deux titres du bilan (« Ce qui
  a marché », « À refaire autrement ») sont passés en invite, puis **remis
  visibles** par Noé. La règle du journal du hub ne vaut pas ici : le journal pose
  UNE question qu'on connaît, le bilan en pose DEUX, et **une invite disparaît dès
  qu'on tape** — un bilan rempli ne disait plus à quelle question il répondait.

### § E — Ce qui a été vérifié, et comment

- `node --check` sur tous les modules, `node tools/verifier-gabarits.js` (39
  fichiers) après chaque passe.
- **Le vérificateur de gabarits a servi DEUX FOIS pour de vrai** : des accents
  graves dans des commentaires HTML de `js/preparations-commun.js` et de
  `js/yuno.js` refermaient la chaîne. `node --check` passait, la page ne se
  serait plus chargée. **Sixième et septième fois.**
- **Les sept rangs de la cascade et le classement des portes sont éprouvés hors
  écran**, avec des états factices : `carteDuMoment`, `portesDuJour`,
  `rituelAFaire`, `matchACouvrir`, `tachesEnTete` sont exportées pour ça.
- **Mesuré au navigateur** à 375 px et à 1240 px : portes, gravures, cartes de
  modèles, fiches, feuille. Aucun débordement horizontal.
- **Le geste `data-poser-match` a été éprouvé de bout en bout** depuis l'accueil
  (tuile de capture pré-remplie avec l'affiche, la date et les deux clubs) — rien
  n'a été écrit en base.
- **Quatre refus de match d'essai ont été écrits puis effacés** du `localStorage`
  de l'aperçu.

### § F — Les pièges re-payés (ils ne se devinent pas)

1. **`.porte-semaine` était DÉJÀ pris** — le bouton doré « Programmer ma
   semaine » de l'accueil du hub, dans `css/styles.css`, chargée sur les trois
   pages. La frise en héritait un aplat d'accent et sept cases écrasées à 6 px.
   **Huitième fois.** Renommée `.porte-frise`.
2. **`.bloc ul` met les listes en GRILLE (0-2-1) et en COLONNE** : il a fallu
   `.bloc ul.carte-clubs` pour égaler, PUIS redire `flex-direction: row`.
   **Deux corrections pour une seule liste.**
3. **`.bloc .liste-taches-pleine > .tache-ligne::before` pose `content: none`**
   sur toutes les lignes pleines du hub : une puce plus faible ne s'écrivait
   jamais. **Neuvième fois.**
4. **Le titre d'un écran du cap se disait deux fois** (la barre et le module
   monté) — défaut antérieur, corrigé : le `h1` du module se tait sur la galerie
   et les tâches, et le garde là où il porte le nom d'un cap ou d'un projet.

### § G — PAR OÙ REPRENDRE (du plus périssable au moins pressé)

1. ~~**VIDER LE CACHE DE LA COQUILLE AVANT DE JUGER QUOI QUE CE SOIT.**~~
   **TRANCHÉ LE 16 SEPTEMBRE** : le hub se recharge désormais tout seul quand une
   version fraîche est là — voir « Relais — 16 septembre », § F. Le constat
   restait juste : plusieurs retours de Noé portaient sur des défauts déjà
   corrigés que son navigateur ne montrait pas encore.
2. **REGARDER L'ACCUEIL DE YUNO UN JOUR ORDINAIRE.** Toute la cascade a été
   éprouvée hors écran, mais **un seul de ses sept rangs a été vu en vrai** (la
   fournée, puis le match à couvrir quand Noé a envoyé son message). Les rangs
   1 à 4 — sortie, commande, post d'un match — **n'ont jamais été vus à l'écran
   faute de données ce jour-là**.
3. **VÉRIFIER QUE « À COUVRIR » APPARAÎT VRAIMENT.** Elle ne se montre qu'une fois
   la fournée faite. Si elle ne se voit jamais en deux ou trois semaines, c'est le
   CLASSEMENT qu'il faut rouvrir (§ A), pas la règle du lundi.
4. **LES ÉCRITURES DES MODÈLES N'ONT PAS ÉTÉ ÉPROUVÉES DE BOUT EN BOUT** :
   modifier un modèle de message par sa fiche, en supprimer un, ajouter/retirer
   une ligne de modèle de préparation. Les gestionnaires existaient déjà et n'ont
   pas changé de forme, **mais rien n'a été écrit en base ce soir** — je n'ai pas
   voulu toucher aux données de Noé pour un essai.
5. **`prepa-ajout-bouton` sur la FEUILLE** : le `+` y remplace « Ajouter » depuis
   ce soir. À regarder au stade, au pouce — c'est le seul écran de cette série qui
   se manipule debout.
6. **Défaut ANTÉRIEUR corrigé au passage** : `js/cap-adresses.js` manquait à la
   coquille de `sw.js` depuis ce matin — hors ligne, un appareil qui ne l'avait
   jamais chargé ne démarrait pas. Ajouté. *Il reste une alerte de
   `tools/verifier-coquille.js` : une URL `data:` SVG d'une feuille de style, lue
   comme un chemin de fichier. **Faux positif de l'outil**, pas un fichier
   manquant — ne pas chercher à « l'ajouter ».*

---


## § 12 — Relais du 15 septembre, après-midi (navigation, typographie, événements)

Cette section décrit la session la plus récente et prime sur les descriptions
historiques de navigation et de typographie plus bas dans ce document.

### État Git et aperçu

- Branche : `main`. Commit **`ad5a782`** créé et poussé sur `origin/main` à la demande de Noé : navigation liquide, titres et typographie du hub/Yuno.
- **Commit de suivi demandé par Noé** : fiche complète d’événement, ajustements photo, jaune du dock Yuno et présent état des lieux sont regroupés dans le commit « Add full Yuno event pages and update project handoff ». Vérifier `git log` et `git status` à la reprise pour son identifiant et les éventuels changements ultérieurs.
- Aperçus : `http://localhost:4173/index.html#dashboard` et `http://localhost:4173/yuno.html#yuno`. Un serveur occupait déjà le port 4173 ; ne pas en démarrer un deuxième inutilement.
- Les captures et retours de Noé viennent de ces aperçus locaux. La connexion était initialement nécessaire, puis les pages ont été accessibles dans le navigateur intégré.

### Navigation : décisions validées

- **Yuno** : dock fixe en bas, compact, translucide et sombre, flou et reflets fins donnant une impression de verre liquide. Ne pas revenir à une grosse capsule opaque ou à un contour blanc épais.
- Cinq destinations : Accueil, Journal, Créer, Réseau, Calendrier. **Missions reste uniquement dans le menu dépliant.**
- Loupe et menu dépliant restent en haut, avec le titre de page **centré et jaune**.
- **Hub** : même dock avec Accueil, Perso, Calendrier. Menu dépliant en haut ; titre de chaque page sur la même ligne, **aligné à gauche** (centrage essayé puis annulé).
- Les couleurs actives suivent `--accent` : Perso violet/rose ; Yuno jaune. Le bleu fixe de la première version a été remplacé.
- Le bouton flottant « + » et le bas du contenu sont remontés/dégagés pour laisser la place au dock et à la zone de geste des téléphones.
- Styles du verre partagés dans `css/yuno.css` via `:is(.yuno-dock, .navigation.hub-dock)` ; cette feuille est aussi chargée par le hub. `js/app.js` crée les icônes du hub.
- `actualiserTitreDuHub()` dans `js/app.js` observe les rendus sous `#vue`, reprend le texte du premier h1 non masqué/non modal dans `#hub-titre-page`, et masque le titre d'origine avec `.hub-titre-dans-barre`. Les sites Yuno/FCH sont exclus. À vérifier notamment pour les pages à titres éditables ou avec plusieurs h1.

### Typographie : règle désormais choisie

- **Canela abandonnée.** Inter pour navigation, titres de page/section et informations pratiques ; Clash Display pour noms d'objectifs/projets et titres de sorties/publications/préparations.
- Clash : 600 par défaut, 700 sur un titre majeur de détail, romain, approche légèrement resserrée (`-0.015em`, `-0.025em` en gras).
- Inter : titre de page 800 et approche `-0.04em`, sections 700 et `-0.025em`, niveaux secondaires plus légers. Noé veut une hiérarchie de graisses nette, pas tous les titres en 600.
- Sections comme « Objectifs » réduites à **15 px**. Rubriques principales du menu à **16 px**, sous-pages à **13 px**.
- Libellés du dock également en Inter. Liens de Yuno sans soulignement, y compris au survol, toujours cliquables.
- Inter variable romain et italique installés localement dans `fonts/`, avec licence, préchargement dans `yuno.html` et entrées dans `sw.js`. Clash 600/700 était déjà présent.

### Fiche complète des événements Yuno (commit de suivi)

- L'aperçu photo reste une fenêtre. **Le crayon est remplacé par une icône d'agrandissement** (lien accessible) ouvrant `#yuno/evenement/<id>` ; le bouton « Tous les détails » est retiré.
- Nouvelle vue `vueEvenement(etat)` dans `js/yuno.js`, route ajoutée à `VUES`, onglet Journal actif. `BESOINS.evenement` charge événements, contacts, préparations, commandes et pistes : ouverture directe prévue.
- Page pleine largeur disponible : nom, type, date/lieu, photo entière, informations, préparation/bilan et prestation liée. L'argent continue de venir de la commande reliée par `evenement_id`.
- Lecture détaillée réutilise `ficheCompleteMoment()`. Édition directement dans la page via `formulaireModifierMoment()` et le gestionnaire existant : date, **heure ajoutée**, type, titre, lieu, clubs, montant/frais, note, photo, état d'œuvre si activé. Enregistrer revient à la lecture ; Annuler quitte l'édition.
- Le titre de préparation qui répétait le nom de l'événement sous « Préparation et bilan » a été supprimé. Le lien fourni par `bilanDeLaSortie()` reste accessible.
- Photo réduite : largeur intrinsèque, maximum 280 px dans sa colonne et hauteur 36vh ; **coins arrondis 16 px, sans bordure ni fond ni ombre**. `width:auto; height:auto` évite le rectangle vide de `object-fit:contain`, qui empêchait les arrondis de suivre la photo visible.
- Dernière demande appliquée : **20 px** entre photo et informations, et entre la grille photo/informations et Préparation/bilan (`gap:20px`, `margin-bottom:20px`, marge supérieure de la section suivante annulée). Si les informations sont plus hautes que la photo, la section suivante reste naturellement sous la grille entière : l'écart réel au bas de la photo peut alors être plus grand.
- En dessous de 720 px, grille sur une colonne. Aucun changement de schéma ni migration de base.

### Vérifications et limites pour la reprise

- Syntaxe JS (`node --check`) et `git diff --check` vérifiés après les modifications concernées ; `node tools/verifier-gabarits.js` réussit (38 fichiers).
- Navigation Yuno vérifiée visuellement dans un aperçu isolé puis sur une page connectée. Les derniers ajustements de fiche ont surtout été revus par les captures de Noé ; **pas de validation complète de sauvegarde ni de test de bout en bout** de la nouvelle route.
- À vérifier en priorité : accès direct/rechargement de la fiche, ouverture depuis l'agrandissement, édition/enregistrement/annulation, remplacement photo, petit écran, état après navigation arrière et éventuels formulaires longs.
- La fiche exploite les champs déjà disponibles : ne pas prétendre que tous les liens possibles (publications, contacts éditables, plusieurs commandes ou bilans) ont été audités. Elle reprend la première commande et le bilan existant.
- Le vérificateur de coquille a signalé plus tôt deux problèmes préexistants : `js/cap-adresses.js` absent du cache déclaré et une URL SVG `data:` interprétée comme fichier. **RÉGLÉS OU CLASSÉS le soir même** — le module a été ajouté à la coquille, et l'URL `data:` est un faux positif de l'outil (voir « Relais — 15 septembre, SOIR », § G.6).
- Noé a demandé le commit et le push du suivi après la mise à jour de cet état des lieux. Le succès du push ne prouve pas à lui seul que le déploiement du site est terminé.

---


> **Reprise immédiate : section « Relais — 15 septembre, après-midi » ci-dessous, puis § 7 bis pour les chantiers antérieurs.**
>
> Ce document dit **où en est le hub** — `CLAUDE.md` dit ce qu'il doit être, et
> les deux cahiers des charges (`yuno-spec.md`, `fch-spec.md`) font autorité sur
> leurs sites. La façon dont le hub **oriente** Noé a le sien :
> [orientation-spec.md](orientation-spec.md). À relire au début d'une session,
> à mettre à jour à la fin.
>
> **§ 3 raconte la dernière session** (15 septembre), en six chantiers :
>
> - **§ 2.1 — les MODÈLES DE MESSAGES de Yuno**, remplacés en base par quatre
>   textes de Noé ; l'ancienne « Relance courtoise » n'a pas de remplaçant ;
> - **§ 2.2 — la BARRE DU HUB s'affichait sur les deux sites** depuis le 29 août :
>   un élément déplacé emporte les règles qui le visaient ;
> - **§ 2.3 — « MESSAGE ENVOYÉ » revient chaque semaine**, quel que soit l'état de
>   la fiche — un compteur qu'on ne peut nourrir qu'une fois ne compte plus rien ;
> - **§ 2.4 — `#perso` DEVIENT UN HALL** : plus rien ne s'y coche, quatre portes
>   montrent l'état des pages qu'elles ouvrent, et la page coûte dix requêtes au
>   lieu de vingt et une ;
> - **§ 2.5 — le SITE YUNO prend la logique du hub** : son menu, cinq vitrines de
>   portes, et les contours de tuiles retirés ;
> - **§ 5.6 — les ÉCRANS DU CAP s'ouvrent DANS le site** (`#yuno/cap`,
>   `#yuno/objectif/<id>`, `#yuno/projet/<id>`, `#yuno/taches`) — ce sont les
>   modules du hub, montés dans le site, pas des copies.
>
> **TROIS DÉCISIONS ONT FAIT UN ALLER-RETOUR dans la session** (§ 2.3, § 2.4,
> § 5.6) : le bouton « Message envoyé », l'aperçu des habitudes, et surtout **la
> fenêtre d'objectif de Yuno, essayée puis retirée** — les caps ont une PAGE,
> comme dans le hub. **À lire avant de « corriger » l'un des trois.**
> **§ 5.7** dit les sept pièges re-payés, **§ 2.8** les huit écritures de test
> faites et défaites en base réelle.
>
> **§ 1 ante zero raconte le 7 septembre**, en cinq chantiers : les FILMS ET LES
> SÉRIES entrent dans la bibliothèque, qui devient un hall à deux portes ; les
> AFFICHES rapatriées de Wikipédia ; le MENU gagne un rang ; le BILAN du dimanche
> compte enfin le terrain ; l'HUMEUR quitte l'accueil. **Son § 2.3 liste cinq
> corrections de Noé** — à lire avant de toucher au menu.
>
> **§ 1 ante raconte les 2–4 septembre** : les PAGES DE DÉTAIL
> (`#projet/<id>`, `#objectif/<id>`, `#habitude/<id>`, les vues « 3 mois » et
> « Année »), puis la BIBLIOTHÈQUE. **Les deux dépliages sur place ont disparu de
> `#objectifs` ce jour-là** — c'est la décision que la fenêtre de Yuno avait
> oubliée douze jours plus tard.
>
> **§ 1 ante bis** le 1er septembre après-midi et soir (l'algorithme des blocs
> tient ses quotas ; « Ma semaine » garde ce qu'on y arrange ; « Mes journées »
> devient un journal). **Son § 2.9 liste les décisions qui ont fait un
> aller-retour** — il y en a beaucoup : **à lire avant de « corriger » quoi que
> ce soit dans la tuile d'une journée ou dans les blocs.**
>
> **§ 1 ante ter** le 31 août – 1er septembre au matin (le calendrier change de
> grammaire, les blocs de « Ma semaine » naissent), **§ 1 ante quater** le 30–31
> août au soir (« Ma semaine » naît, les tuiles d'ajout passent en pastilles),
> **§ 1 ante quinquies** le 30 dans la journée (le FCH prend sa charte, perso
> refond ses habitudes), **§ 1 ante sexies** le 29 au soir (perso devient un
> espace vivant), **§ 1 ante septies** le 29 dans la journée (l'accueil refondu),
> **§ 1 ante octies** le 28 au soir (la navigation à deux rangs), **§ 1 ante
> nonies** le 28 dans la journée, **§ 1 ante decies** le 27 après-midi,
> **§ 1 ante undecies** le 27 au matin, **§ 1 ante duodecies** le 26,
> **§ 1 ante terdecies** les 24–25, **§ 1 ante quaterdecies** le 24,
> **§ 1 ante quindecies** le 21, **§ 1 ante sexdecies** le 15,
> **§ 1 ante septdecies** les 14–15. Les § 4 et suivants décrivent l'état stable
> et les chantiers antérieurs.

## 0. La session du 15 septembre 2026 — PERSO DEVIENT UN HALL, ET YUNO PREND LA LOGIQUE DU HUB

**Six commits, tous poussés** : `f495fb1`, `b91e8e5`, `731ead0`, `dc30cf1`,
`e39f078`, `3141e54`, `246bfd6` — sept, en comptant le rattrapage des dates du
7 septembre qui dormait non commité.

**AUCUNE MIGRATION.** La base n'a pas changé de forme ; elle a changé de CONTENU
en un endroit (§ 1.1).

**`sw.js` est passé de v21 à v23**, en deux fois.

**UN FICHIER NEUF** : `js/cap-adresses.js` (43 lignes) — voir § 4.6.

---

### 0.1 Les modèles de messages de Yuno, remplacés EN BASE

**Demande de Noé**, quatre textes collés dans le chat : agence, club à
l'extérieur, club à domicile, média. **Écrits directement dans `modeles_messages`**
— ce n'est pas du code, c'est du contenu, et il n'y a pas de migration pour ça.

**Les quatre anciens ont été supprimés**, dont **« Relance courtoise », qui
n'avait pas de remplaçant** : « remplace les modèles actuels par ceux-là » a été
lu comme un remplacement complet du jeu. *Si la relance lui manque, c'est une
ligne à réécrire, pas un bug.*

### 0.2 La barre du hub s'affichait sur les deux sites

**Depuis le 29 août**, et personne ne l'avait vu. La règle « sur Yuno et FCH,
tout l'habillage du hub disparaît » ne masquait que `.haut` ; la barre d'onglets
en est SORTIE ce jour-là pour pouvoir rester collante, et la règle ne l'a pas
suivie.

**La leçon, et elle vaut pour la suite : un élément déplacé emporte les règles
qui le visaient.** C'est en les relisant qu'on voit celles qui ne le suivent
plus.

### 0.3 « Message envoyé » revient chaque semaine (Passerelle)

**Trois demandes successives de Noé**, et c'est l'ALLER-RETOUR le plus instructif
de la session :

1. d'abord « rajoute les contacts à *pas de contact*, et que le bouton passe
   l'état à *message envoyé* » ;
2. puis, devant le résultat : **« il faut que le bouton soit affiché de nouveau
   chaque semaine, sans prendre en compte l'état des contacts »**, qu'il fasse
   avancer d'un cran **jusqu'à « contact établi »**, et qu'au-delà il **note
   quand même l'envoi sans faire bouger l'état**.

**`statutApresEnvoi` faisait déjà tout le travail** — elle monte la fiche d'un
cran tant qu'elle n'a pas atteint « contact établi » et la laisse telle quelle
au-delà —, et `enregistrerLEnvoi` écrit toujours au journal. **Il n'y avait que
l'affichage à reprendre** : le bouton vit désormais À CÔTÉ du menu de relation,
jamais à sa place — le menu dit où on EN EST, le bouton dit qu'on vient d'ÉCRIRE.

**Pourquoi ça compte** : un compteur qu'on ne peut nourrir qu'une fois par
relation ne compte plus rien après le premier message. **Ne pas re-conditionner
ce bouton à un statut.**

*Au passage* : les fiches à « pas de contact » reparaissent dans les cartes de la
fournée (un contact tout juste ajouté en disparaissait), et l'envoi porte la
piste du club — sans quoi la piste restait « jamais contactée » et revenait dans
les propositions de la semaine suivante.

### 0.4 `#perso` devient un HALL — et ce n'est plus un tableau de bord

**Demande de Noé** : « des tuiles cliquables avec des aperçus ou des chiffres des
pages vers lesquels elles renvoient », **puis, dans la foulée : « finalement pas
besoin de cocher les habitudes depuis cette page »**.

**LE RAISONNEMENT, à ne pas défaire** : la page était un tableau de bord depuis
le 30 août, au critère « ce qui évolue et sur quoi on a une action à faire ». Ce
critère n'a pas changé de valeur — **c'est la PAGE qui a perdu ses gestes**, un
par un : l'humeur le 7 septembre, le mot du jour ensuite, les habitudes
aujourd'hui. Une page dont tous les gestes ont déménagé n'est plus un tableau de
bord : c'est un hall.

Quatre portes, et **l'exigence qui les tient** : *une tuile doit dire quelque
chose qu'on ignore avant de l'ouvrir* — sinon c'est un menu dessiné, et le menu
est déjà à un geste.

| Tuile | Son aperçu |
|---|---|
| Mes journées | les 7 derniers jours en frimousses, un point sous les soirs écrits |
| Ma bibliothèque | 4 vignettes livres et films alternés, le livre en cours, `+10 · +25 · autre` |
| Mes habitudes | **cinq séries en cours, en barres** (voir plus bas) |
| Mes intentions | l'intention relue du jour |

**DEUXIÈME ALLER-RETOUR, sur l'aperçu des habitudes.** D'abord trois lignes de
texte avec leur chiffre ; Noé : **« je suis pas fan, il faut trouver autre chose
de plus visuel »**, et **« pour l'affichage de la série il faut rester en jour
tout le temps, avec la série en cours et la série max comme avant »**. D'où des
BARRES : le remplissage est la série en cours, le trait clair posé dessus le
record — une barre qui touche son trait est une habitude à son sommet, et ça se
voit avant d'être lu. **Tout est converti en jours**, hebdomadaires comprises,
par la conversion que le hub emploie déjà pour classer la meilleure série.

**Le seul geste qui reste** : noter ses pages. Le bilan du jour RELÈVE les pages
lues, il ne sait pas les noter — sans ces boutons, une lecture demanderait
d'ouvrir la bibliothèque. *Ne pas les retirer en croyant nettoyer.*

**La page coûte dix requêtes au lieu de vingt et une** : la journée d'aujourd'hui
n'est plus chargée en arrivant (`journeeDe` en coûte sept, elle ne servait qu'au
mot du jour), la semaine du hall en coûte deux là où `resumeDesJournees` en coûte
cinq, le calendrier des journées ne se remplit que lorsqu'on pousse sa porte, et
les événements ne sont plus lus.

**Partent avec** : `construireTableauPerso`, `construireHabitudesDuJour`, le champ
« ce qui a compté » (c'était `journees.mot`, la colonne du journal du soir) et
vingt-trois règles CSS.

### 0.5 Le site Yuno — le menu, les portes, les contours

**Demande de Noé** : « reprendre l'organisation pour quelque chose de plus proche
de la logique du hub — les objectifs, les tuiles, les onglets, le menu
déroulant », **sans dénaturer le site**. Une proposition en quatre volets lui a
été soumise avant d'écrire une ligne ; il a ajouté « enlève aussi le contour des
tuiles » et demandé de commencer par le menu.

**LE MENU** — six entrées de navigation pour treize écrans : sept pages ne
s'atteignaient que par une porte en pied de page. Quatre rubriques (Le journal,
Créer, Missions, Réseau), **les cinq onglets inchangés** : ce sont les cinq
gestes quotidiens de l'atelier, et le menu donne le rang du dessous.

C'est **le même composant que le hub**, paramétré (`monterLeMenu`) : deux
mécaniques jumelles auraient fini par ne plus se replier pareil. **Le menu du hub
ne perce toujours pas le site** — `RUBRIQUES_YUNO` vit dans `js/yuno.js`, la règle
tient par les DONNÉES, pas par le code.

**LES CINQ VITRINES** — une porte montre ce qu'il y a derrière : six écussons
pour le vivier, les trois dernières fiches pour le réseau, trois idées tirées du
fonds pour la banque, les trois prochaines parutions pour l'éditorial, la feuille
de la prochaine sortie pour les préparations. **Le vivier et la banque tirent au
sort**, avec la graine du jour du mur de photos.

**LES CONTOURS** — cinq familles de tuiles les perdent (règle du hub du 30 août :
la surface suffit). **Gardent leur trait** : les tuiles posées DANS une fenêtre,
la carte de l'idée du jour dont le liseré est doré — un accent, pas un contour —,
les contrôles et les étiquettes, et les filets qui coupent sans cerner.

Le détail de ces trois volets vit dans **`docs/yuno-spec.md`**, qui fait autorité.

### 0.6 Les écrans du cap s'ouvrent DANS le site, sans être recopiés

**La correction de Noé, et c'est le troisième aller-retour** : les caps du site
ont d'abord reçu une FENÊTRE VOLANTE, au motif que Yuno ne pouvait pas emprunter
la page du hub sans sortir du site. Sa réponse : **« c'est pas du tout ça le
fonctionnement des objectifs sur le hub — ils ont une page entière juste pour
eux »**, et il faut « une page générale avec mes objectifs, mes projets, mes
tâches, à l'image du hub ». Sur le comment, interrogé : **« il faut que ce soit
mutualisé, mais avec la forme et la DA de Yuno »**, et les tâches **groupées
comme le hub**.

**LE MOTIF DE LA FENÊTRE ÉTAIT FAUX** : on peut monter la page du hub DANS le
site. Elle est partie avec six gestionnaires devenus morts. *Ne pas la refaire.*

| Adresse | Ce que c'est |
|---|---|
| `#yuno/cap` | « Mon cap » — ses objectifs, ses projets, ses périodes |
| `#yuno/objectif/<id>` | la page entière d'un cap : jalons, calendrier, rail des projets |
| `#yuno/projet/<id>` | la page entière d'un projet |
| `#yuno/taches` | « Mes tâches », groupées par série |

**CE SONT LES MODULES DU HUB** — `objectifs.js`, `objectif.js`, `projet.js`,
`taches.js`, 4 500 lignes qu'on ne recopie pas. Trois pièces ont suffi :

1. **`js/cap-adresses.js`** : les dix liens écrits en dur deviennent des
   fonctions qui lisent l'écran courant. **La base se DÉDUIT du hash, elle ne se
   déclare pas** — une variable de module aurait été partagée par les deux
   montages, le hub et le site vivant dans la même page.
2. **une garde sur l'habillage** : ces pages écrivent `data-espace` et le titre
   de l'onglet ; dans le site, **ça faisait revenir tout l'habillage du hub**.
3. **la DA suit toute seule**, ces écrans étant écrits en variables que
   `body[data-espace="yuno"]` a déjà remplacées.

**Le menu porte une rubrique « Mon cap »** avec « Mes tâches » dessous — la
structure du hub, où ce sont deux pages : la galerie compare, la page des tâches
range.

### 0.7 Ce que la session a appris (ou re-payé)

1. **L'ORDRE D'UNE RÈGLE CSS COMPTE AUTANT QUE SA SPÉCIFICITÉ.** Le retrait des
   contours de Yuno, posé en tête de fichier, ne retirait RIEN : les cinq règles
   qu'il corrige sont déclarées plus bas avec le même poids, et à poids égal
   c'est la dernière qui gagne. **Et je l'avais « vérifié » sur une capture
   réduite, où un filet de 1 px ne se voit pas.** C'est le hook de design qui a
   forcé la relecture. *Mesurer, pas regarder.*
2. **UNE INSERTION QUI ÉCHOUE EN SILENCE.** Le rendu de la fenêtre d'objectif
   n'a jamais été branché — un `replace` sans `assert` dont le motif ne
   correspondait plus. **Toute substitution mérite son assertion.**
3. **`#yuno` N'EST PAS `#yuno/`.** La détection du site exigeait un slash ; les
   tuiles de l'accueil renvoyaient donc vers le hub, sans le dire. *Le test porte
   sur le premier SEGMENT du hash, et sept cas le vérifient.*
4. **UN MENU OUVERT NE SURVIT PAS À UN CHANGEMENT DE PAGE** — défaut qui existait
   pour le hub depuis le 28 août, révélé seulement quand deux menus ont partagé
   le même composant : celui du site restait déplié en quittant le site et se
   superposait à celui du hub.
5. **OFFRIR UN GESTE SANS LE BRANCHER EST PIRE QUE DE NE PAS L'OFFRIR.** La croix
   de retrait d'un jalon existait dans le gabarit partagé depuis le premier jour
   et n'était écoutée NULLE PART — ni par Yuno, ni par le FCH.
6. **LE TAMPON DE LA CONSOLE MENT** (troisième fois) : il garde les erreurs des
   chargements précédents, rechargement compris. Un onglet NEUF tranche.
7. **LES MODULES ES RESTENT EN MÉMOIRE** : changer un fichier et naviguer par
   `location.hash` ne recharge rien. Il faut un vrai rechargement.

### 0.8 Les écritures de test en base réelle, toutes annulées

Il n'y a pas de base de bac à sable : **vérifier un geste, c'est écrire pour de
vrai**. Huit écritures ont été faites puis défaites dans la session, chacune
recontrôlée en base :

- une relance sur **Laura Druelle** (Paris FC) et un envoi sur la fiche **Stade
  Rennais** — statut, `date_dernier_envoi` et ligne de journal remis en état ;
- une séance de **25 pages** sur *L'homme-dé* ;
- une **humeur** et un **mot du jour** au 15 septembre ;
- un **événement d'essai** avec sa feuille de préparation et ses quatre lignes ;
- une **publication d'essai** datée ;
- un **jalon d'essai** sur « Être accrédité à la CAN 2027 ».

**Les deux vitrines qui ne pouvaient pas se voir** (préparations, éditorial) ont
été vérifiées ainsi, plutôt que déclarées bonnes sur la foi du code.

### 0.9 Un ignore de design, posé et assumé

`.impeccable/config.json` porte une exception de plus : **`side-tab` sur
`css/yuno.css`**. Chez Yuno, la barre latérale colorée porte une VALEUR — le
pilier d'une idée, la teinte d'un club, la troisième couleur du site sur le filet
d'intro de la banque. Trois exceptions du même type existaient déjà pour
`css/styles.css` depuis le 25 août. *Le seul cas ornemental, `.invite-moment`, a
été retiré avec les contours.*

---

## 0 ante zero. La session du 7 septembre 2026 — LA BIBLIOTHÈQUE À DEUX RAYONS, ET LE MENU À TROIS RANGS

> **Une erreur de date, corrigée en fin de session** : j'ai daté tout ce travail
> du 5 septembre — quarante-trois occurrences dans le code, les commentaires,
> `CLAUDE.md` et ce document — alors qu'on était le 7. Tout est repris, et la
> migration renommée. *La date du jour est dans le contexte de session : la lire
> plutôt que de la déduire du dernier commit.*

**Trois commits, tous poussés** : `0911654`, `5e63a77`, `9586d08`.

**UNE MIGRATION, appliquée à la base réelle** :

| | |
|---|---|
| `20260907120000_films_series.sql` | `films`, `films_seances`, `films_citations`, le bucket privé `affiches` et ses quatre politiques, RLS et grants |

**UN OUTIL DE PLUS** : `tools/affiches-films.py` — voir § 1.2.

**`sw.js` est passé de v18 à v21**, en trois fois. C'est ce qui fait qu'un
correctif arrive dès la PREMIÈRE ouverture au lieu de la seconde : la coquille
est servie « en cache d'abord, revalidation ensuite », donc un nom de cache
inchangé sert l'ancien JS une fois. **À bumper à chaque déploiement qui touche la
coquille.**

---

### 0.1 La bibliothèque prend un second rayon

**La demande de Noé, en deux temps** : *« fais la même chose que les livres mais
pour les films/séries, donc dans la page ma bibliothèque mets 2 entrées, 1 pour
les livres 1 pour les films/séries »*, puis, devant une première bascule : *« je
préférerais que ce soit vraiment 2 portes, donc 2 tuiles cliquables qui nous
permettent d'aller sur la page des livres ou la page des films/séries. Avec un
livre en cours sur cette page. »*

**TROIS ÉCRANS, ET LE PREMIER EST UN HALL** : `#perso/bibliotheque` montre ce
qu'on lit ou regarde en ce moment, puis deux portes vers `#perso/livres` et
`#perso/films`.

**DES PORTES ET NON UNE BASCULE, et c'est lui qui a tranché.** Les deux rayons
ont vécu une heure en `.affichages`. Mais **une bascule dit « la même chose, vue
autrement »** — l'étagère et la liste, le mois et la semaine ; or ce sont **deux
bibliothèques**. Et ça rend sa place à ce qu'on FAIT : la page ne s'ouvre plus
sur cinquante titres mais sur ce qu'on lit ce soir.

**UN SEUL CODE POUR LES DEUX RAYONS**, et c'est le vrai travail :

| Fichier | Ce qu'il porte |
|---|---|
| `js/bibliotheque.js` *(nouveau)* | le descripteur `RAYONS`, le hall, l'étagère, la liste, les filtres, le tri, le formulaire |
| `js/fiche-oeuvre.js` *(nouveau)* | la page d'une œuvre, `#livre/<id>` comme `#film/<id>` |
| `js/livre.js` · `js/film.js` | six lignes chacun : ils nomment leur rayon |
| `js/api.js` | `fabriquerRayon(...)` — un patron, deux jeux de douze fonctions |
| `js/orientation.js` | `avanceeDeLOeuvre` et `oeuvreEnCours`, généralisées |

**Les tables, elles, sont SÉPARÉES** (`films`, `films_seances`,
`films_citations`, bucket `affiches`) : c'est l'argument du 2 septembre pour le
bucket des couvertures — deux natures, deux réserves. Un film n'a ni pages ni
auteur, et une table nommée « livres » qui porterait des films serait un nom qui
ment. **Ce qui diffère tient dans un objet** : les tables, les mots, les états,
et cinq noms de colonnes.

**BILAN MESURÉ : 1 269 lignes posées, 1 962 retirées.** Une fonctionnalité
entière en plus, et le dépôt qui maigrit — c'est ce que vaut le partage plutôt
que la copie.

**Deux règles propres aux films** :
- **un FILM ne se compte pas** — ni jauge, ni « +1 », ni journal sur sa fiche :
  un bloc qu'aucun geste ne peut remplir est une promesse qu'on ne tient pas.
  Une **série** se compte comme un livre ;
- **« Film » ne s'écrit pas sur les tuiles.** Mesuré sur les 31 films importés :
  le mot s'affichait 31 fois, ne distinguait rien, et poussait le réalisateur
  hors de la ligne. Seule « Série » se dit. *C'est la leçon de « en sommeil » sur
  les habitudes.*

**31 FILMS IMPORTÉS** depuis deux captures de sa base Notion, avec réalisateur,
note, genres et état. Les genres reprennent SES mots — Drame, Comédie, Thriller,
Histoire, Biopic, Romance : renommer sa table en l'important aurait fait deux
vocabulaires pour une même bibliothèque.

---

### 0.2 Les affiches, rapatriées de Wikipédia

**Demande de Noé** : *« rajoute les couvertures des films »* — le champ existait,
il fallait le remplir.

**28 sur 31**, dans le bucket privé `affiches` (2,7 Mo, 99 Ko en moyenne). Sans
affiche, faute de page anglaise : **Fatal**, **Golo et Ritchie**, **Nous, les
Leroy** — tuile pointillée, c'est déjà la règle de l'étagère.

**`tools/affiches-films.py`** résout, sur le motif de `telecharger-logos.py` :
une TABLE ÉCRITE (film → page fr.wikipedia), le lien de langue vers
en.wikipedia, puis **le paramètre `image` de son infobox**, lu dans le wikitexte.
Il rend un JSON et ne téléverse rien — le bucket est privé et RLS ne l'ouvre
qu'à `authenticated`, donc l'envoi se fait depuis le hub connecté par
`televerserImage` et `modifier` du rayon (mode d'emploi en tête du fichier).

**POURQUOI PAS TMDB** : son API exige une clé, donc un secret. Wikipédia répond
sans clé, comme ESPN pour les écussons.

> **Le premier essai cherchait la page par « titre + réalisateur », et c'était
> faux** : *The Odyssey* pour **Oppenheimer**, *Guru* pour **Boîte noire**,
> *Vive la France* pour **Fatal**. La leçon de `telecharger-logos.py` s'est
> vérifiée du premier coup — **un rapprochement rejoué à chaque exécution peut
> changer une affiche dans le dos de Noé.** Trois titres ont encore dû être
> corrigés à la main après vérification (`À l'abordage (film, 2020)` tombait sur
> un film de 1952).

*Les 28 affiches ont été relues à l'écran, une par une : aucune ne se trompe de
film.*

**UNE ADRESSE DE DÉPÔT DANS LE USER-AGENT, PAS UN E-MAIL.** La première version
mettait `noedelahaye@gmail.com` dans le User-Agent Wikimedia — repéré avant le
push. Le dépôt est PUBLIC : y écrire son adresse la donnerait aux moissonneurs.

---

### 0.3 Le menu gagne un rang, et les pages passent à la première personne

**Demande de Noé** : *« Général et perso doivent être regroupés dans le menu
déroulant, avec un sous-titre déroulant "le cap"… il y a un peu trop de
sous-pages, il faudrait créer des sous-pages qui regroupent des sous-sous pages.
Enfin même pas des sous-pages, juste des titres. »* Il a demandé une
**proposition** avant l'implémentation, et tranché quatre arbitrages.

**Le menu replié passe de six lignes à quatre** :

```
● Général                     ← un titre, pas un lien : il n'a pas de page
   ● Mon cap ▾                   Mes objectifs · Mes projets · Mes tâches ·
   Ma semaine                    Mes périodes · Mon chemin · Mon temps ·
   Mes journées                  Mes intentions
   Mes habitudes
   ● Perso
   Ma bibliothèque
● FC Hermitage ▾ · ● Formation ▾ · ● Yuno ▾      (leurs 3-4 liens, à plat)
```

**LE MÊME GESTE À TOUS LES RANGS** — le mot mène à la page, la flèche déplie.
C'était déjà la règle des grands titres ; le rang des groupes la reprend telle
quelle plutôt que d'inventer un second geste pour un même mouvement.

#### Les cinq corrections de Noé, dans l'ordre — À LIRE AVANT DE « CORRIGER » LE MENU

1. **« Non, pas de sous-page en dessous de Ma semaine — juste page en dessous de
   page. »** J'avais lu « place-les sous Ma semaine » comme « à l'intérieur » ;
   il voulait dire « en dessous dans la liste ». **Un seul groupe existe,
   "Mon cap"** — un pli de plus se paie d'un geste de plus.
2. **« Mes intentions en dernier dans le cap. »** Elles étaient posées après les
   objectifs, par parenté. L'ordre du groupe suit ce qu'on y FAIT, et une
   intention ne se fait pas : elle se relit.
3. **« Garde la petite pastille violette devant Perso »**, bien qu'il soit devenu
   une feuille : il a perdu ses sous-pages, pas son espace.
4. **« Garde la couleur grise pour ce qui concerne Général. »** C'était un VRAI
   défaut : `--couleur-espace` est posée sur le `body` par l'espace courant, si
   bien qu'ouvrir le menu depuis perso peignait en violet les pastilles de
   « Général » et de « Mon cap ». Une valeur neutre sur `.menu` arrête
   l'héritage — **une pastille dit toujours l'espace de sa LIGNE, jamais celui de
   l'écran.**
5. **« Mets Mon temps dans le cap, au-dessus de Mes intentions. »** Il suit
   « Mon chemin » : les deux regardent en arrière.

#### La première personne, et ce qu'elle a entraîné

**« Transforme tous les noms des pages à la 1re personne »** — et ces noms sont
AUSSI ceux des pages : un nom dans le menu et un autre en tête de page, ce serait
deux noms pour une page. Les `<h1>` et les titres du navigateur ont suivi.
*Vérifié à l'écran sur les treize adresses : le titre de la page et celui de
l'onglet disent partout la même chose.*

**« GÉNÉRAL » A CHANGÉ DE PORTEUR**, et c'est la conséquence que Noé n'avait pas
demandée mais qui découle de son choix : c'était le nom de la page `#objectifs`,
c'est désormais le grand titre du menu. **La page s'appelle « Mon cap »** — son
propre mot. Le suffixe d'étage (« — le cap », « — le comment ») est tombé avec.

**Elle s'arrête aux espaces** (« Ses objectifs » désigne l'espace) **et ne touche
pas les phrases** : le hub continue de tutoyer partout ailleurs.

#### Trois pages de perso ont disparu

**Décision de Noé** : *« pas besoin de la page l'humeur, tu peux supprimer ; les
rendez-vous tu peux supprimer, les victoires aussi. »* Leurs sections, leurs
fabriques de HTML et leurs formulaires sont partis avec elles — un bloc sans
porte est du code mort.

**Ce qui existe ailleurs** : un rendez-vous se pose au calendrier, « Mon chemin »
est la page des victoires.

**CE QUI DISPARAÎT VRAIMENT** : la **courbe d'humeur des 30 jours**, qu'aucun
autre écran ne dessine, et le **bouton qui ajoutait une victoire à la main** (les
victoires automatiques continuent de s'écrire). *Git les garde :
`construireCourbeHumeur`, `construireVictoiresPerso` et `construireRendezVous`
se retrouvent au commit `c874fff`.*

---

### 0.4 Les heures mesurées oubliaient le terrain

**Défaut rapporté par Noé** : *« qu'est-ce qui est compté dans ce dashboard ? Ça
ne me paraît pas juste… j'ai rajouté un événement FCH dans la semaine dernière
qui n'a pas été ajouté. »*

**Sa question portait sur les publications ; le vrai manque était ailleurs.**
Elles ÉTAIENT comptées. Ce qui manquait, ce sont les **ÉVÉNEMENTS** : le bilan ne
pesait que les durées DÉCLARÉES — tâches et publications — et jamais le temps
passé sur place, qui se mesure entre `date_debut` et `date_fin`.

**ET LE HUB SE CONTREDISAIT** : `chargeDeLaSemaine` compte le terrain depuis le
27 août, et « Mon temps » l'affiche. Deux comptes pour une même semaine, et c'est
celui du dimanche soir qui avait tort.

*Mesuré sur la semaine du 31 août, contre la base : 20 h 45 → **35 h 15**, le
club de 10 h 10 → 20 h 10, le perso de 7 h → 11 h 30, et le dénominateur du
silence des durées de 27 → 33 choses terminées. Les cinq événements datés valent
14 h 30 ; le sixième, un match sans heure de fin, reste sans durée — et c'est
voulu.*

- **Le TRAITEMENT n'entre pas** (90 min par séance du club) : la tuile dit
  « mesurées », et le traitement est une estimation. C'est le travail de
  « Mon temps ».
- **Sur « il faut que ce soit dynamique »** : le bilan se recalcule à chaque
  ouverture, il n'y a pas de cache de données. Ce qui l'a fait paraître figé,
  c'est l'absence des événements — plus le service worker.

---

### 0.5 L'humeur quitte l'accueil, et le bonjour se souvient du jour

**Décision de Noé** : *« la note d'humeur ne doit plus apparaître en haut à
droite de la page d'accueil, elle n'est notée qu'à la fin de la journée dans le
bilan du jour. Bonjour Noé apparaît donc que lors de la 1re ouverture, après on
passe au texte dynamique. »*

**Et ça se tient** : une humeur demandée le matin dit comment on se réveille ;
posée le soir dans une journée qu'on relit, elle la RÉSUME. C'est la question que
le hub avait choisie le 1er septembre — la poser aussi le matin en faisait deux.

**J'AI RETIRÉ LES DEUX AUTRES ENDROITS** : la tête de l'accueil et celle de
`#perso`. *C'est une lecture de sa phrase (« qu'à … dans le bilan du jour ») qui
va un cran plus loin que le mot « accueil » ; à corriger d'une phrase si elle
dépasse.*

**LE SALUT A CHANGÉ DE SIGNAL.** Depuis le 29 août, le hub saluait tant que
l'humeur n'était pas notée — ce signal est parti avec elle. C'est désormais
`localStorage['hub-salut']`, le jour de la dernière salutation : une ligne dans
le navigateur, pas une colonne en base, parce qu'une commodité d'affichage propre
à l'appareil ne dit rien de la vie de Noé. **Conséquence assumée : le hub salue
une fois par jour ET PAR APPAREIL.** Si le stockage refuse (navigation privée),
on salue.

**LA DÉCISION SE PREND UNE FOIS, AU MONTAGE** : la relire à chaque rendu ferait
basculer « Bonjour Noé » en « 11 choses aujourd'hui » sous les yeux, au premier
clic. *Vérifié : première ouverture → « Bonjour Noé » ; rechargement → « 11
choses aujourd'hui. » ; le bilan du jour porte toujours ses cinq frimousses.*

**Sont partis avec** : `construireHumeurDuJour`, la source `humeur` du tableau de
bord et son cache daté, les trois gestes de l'accueil (répondre, rouvrir, « un
mot ? »), `api.humeurDuJour`, et six règles CSS — dont le champ « un mot sur ta
journée », la tuile d'une journée ayant son propre journal, plus grand.

---

### 0.6 Ce qui a été vérifié, et comment

Tout au navigateur, sur la base réelle, puis remis en état :

- **la bibliothèque** : les deux portes, les deux étagères et leur retour au
  hall ; noter des pages depuis le hall (72 → 82) et depuis le tableau de bord
  perso, la séance retirée ensuite (82 → 72) ; **une série créée par le
  formulaire** (nature = Série, 8 épisodes), « +3 » noté, sa fiche vérifiée
  (3/8, 38 %, 1 soirée), puis **supprimée par le menu de sa fiche** — base
  revenue à 31 films, 0 séance ; les filtres du rayon films (État, **Nature**,
  Genre, Note) avec leurs comptes ; la vue liste et ses réglages sur place ;
- **le menu** : les trois rangs, les plis, les couleurs de pastilles calculées
  (gris 139,146,139 pour Général et Mon cap, violet pour Perso) ;
- **les treize adresses renommées** : `<h1>` et titre d'onglet identiques ;
- **le bilan** : recalculé contre une requête SQL sur les six événements de la
  semaine ;
- **l'accueil** : « Bonjour Noé » puis « 11 choses aujourd'hui. », zéro frimousse
  sur `#dashboard` et sur `#perso`, cinq dans la tuile d'une journée ;
- **téléphone (375 px)** : aucun débordement sur le hall, l'étagère ni le menu ;
- **quinze écrans parcourus** sans une erreur de console.

### 0.7 Trois régressions introduites et réparées dans la session

Elles disent toutes la même chose : **retirer du code demande de relire ce qui
le référençait.**

1. **`NIVEAUX_HUMEUR`** était déclarée au milieu du bloc de la courbe d'humeur et
   est partie avec lui : la page perso ne se chargeait plus.
2. **`rendreHumeur`** restait appelée au premier rendu de l'accueil, qui ne
   montait plus.
3. **`.recherche { max-width: 32rem; }`** partageait sa règle avec
   `.note-humeur` et a disparu avec elle.

> **ET LE TAMPON DE LA CONSOLE M'A FAIT DOUTER TROIS FOIS d'un code déjà
> correct** : `read_console_messages` garde les erreurs des chargements
> précédents, même après un rechargement. **C'est un onglet NEUF qui tranche.**
> Même leçon pour le service worker : devant un écran qui n'a pas bougé alors que
> le code a changé, vider le cache AVANT d'accuser le calcul.

### 0.8 Le piège des gabarits, payé une cinquième fois

Un commentaire HTML citait deux adresses **entre accents graves**, à l'intérieur
d'un gabarit : la chaîne se refermait, `node --check` passait, et la page ne se
chargeait plus. `node tools/verifier-gabarits.js` l'a vu et nommé la ligne.
**Le lancer avant de pousser n'est pas facultatif.**


### 0.9 Ce qui attend une réponse de Noé

Les questions ouvertes vivent au **§ 6 bis**, avec ce que la session a tranché :
c'est là qu'on reprend, et une liste à deux endroits finit par ne plus dire la
même chose.

## 0 ante. La session des 2–4 septembre 2026 — LES PAGES DE DÉTAIL, PUIS LA BIBLIOTHÈQUE

> **Une seule session pour trois jours** : la conversation n'a pas été coupée, et
> les seize commits de `2432c35` à `c874fff` forment une suite. Les sessions
> antérieures ne glissent donc pas d'un rang — renommer dix-sept titres pour un
> découpage que rien ne demande coûterait plus qu'il ne rapporte.

**TROIS MIGRATIONS, appliquées à la base réelle** :

| | |
|---|---|
| `20260902090000_echeance_etape.sql` | colonne `projets_etapes.echeance` |
| `20260902140000_couverture_livre.sql` | colonne `livres.couverture` + le bucket privé `livres` et ses quatre politiques |
| `20260902160000_themes_livre.sql` | colonne `livres.themes` (`text[]`) + index GIN |

**QUATRE FICHIERS NEUFS** : `js/projet.js`, `js/objectif.js`, `js/habitude.js` et
`js/livre.js` — quatre pages de détail, quatre espaces montés par `js/app.js`.

**`js/objectifs.js` est passé de 2 295 à 1 423 lignes** : les deux dépliages sur place et toutes leurs machineries l'ont
quitté. Il ne lui reste que ce pour quoi il est fait — **trois galeries qui
comparent** (les caps, les projets, les périodes) et les formulaires du hub.

### 0z.1 La demande, et les deux choix que Noé a tranchés

> « Pour les projets, chacun d'eux doit avoir sa propre page (à ouvrir depuis la
> page projet) dans laquelle un calendrier en vue mois et semaine et une colonne
> pour les tâches et étapes que l'on pourra glisser dans le calendrier pour les
> programmer. La page doit contenir tous les détails du projet également. »

Deux questions se posaient avant d'écrire une ligne, et les deux étaient les
siennes :

1. **Glisser une ÉTAPE sur un jour — qu'est-ce que ça écrit ?** Une étape n'avait
   pas de date, et c'était une règle écrite : *« elle découpe le TRAVAIL, pas le
   calendrier »* (29 août). Deux réponses possibles — fabriquer une tâche qui la
   porte, ou donner un jour à l'étape. **Noé a choisi la seconde** : ce qu'on
   glisse doit être ce qu'on retrouve.
2. **Que fait la tuile de la galerie ?** **Elle ouvre la page** : deux endroits
   qui montrent la même chose finissent par se contredire.

Puis, devant la première version, **deux corrections qui ont refait la page** :

3. *« Plutôt qu'une répétition des étapes et des tâches, faisons une colonne à
   gauche du calendrier pour les étapes comme elles sont affichées actuellement,
   et que l'on peut glisser-déposer à une date du calendrier ; et à droite
   pareil, une colonne pour les tâches que l'on peut filtrer. »* La page portait
   TROIS listes — une colonne « À poser », puis la frise entière et la liste
   entière sous le calendrier : une étape sans date s'affichait **deux fois, à
   deux endroits qui ne se ressemblaient pas**. Elle en porte deux, une de chaque
   côté du calendrier, et **chaque chose n'y est qu'une fois**.
4. *« Plutôt que "à faire" pour le filtre des tâches, c'est les tâches
   programmées. »* Et c'est plus juste : « à faire » CONTENAIT « à poser », si
   bien que passer de l'un à l'autre ne retirait rien. Les trois filtres sont
   maintenant **disjoints** — à poser · programmées · faites — et, mis bout à
   bout, ils font exactement le projet.

### 0z.1 bis La page d'un objectif, dans la foulée

**La demande** : *« on va faire pareil pour les objectifs : une page indépendante
pour chacun avec tous les détails, un calendrier qui permet de poser les jalons.
Et une vue (et un lien vers la page détail) des projets qui lui sont
rattachés. »*

**C'EST LA PAGE D'UN PROJET, UN ÉTAGE PLUS HAUT** — mêmes trois colonnes, même
geste, mêmes mots.

**MAIS LES PROJETS NE SONT PAS DANS UNE COLONNE**, et c'est Noé qui l'a vu :
*« les projets ne sont pas à "poser" »*. **Les deux colonnes qui encadrent un
calendrier sont une RÉSERVE : ce qu'elles portent se glisse sur un jour.** Un
projet n'a pas d'échéance qu'on déplace du doigt — il a une page. Les y mettre
promettait un geste qui n'existe pas. Ils forment donc **un rail pleine largeur
SOUS le calendrier** — celui de l'accueil, tuile pour tuile, avec un lien vers
la page de chacun ; la colonne de droite ne garde que les tâches accrochées au
cap **sans projet**, qui elles se posent. *Le rail a été demandé au-dessus du
calendrier, puis corrigé en dessous dans la foulée.*

**UN JALON N'A EU BESOIN D'AUCUNE MIGRATION** : il porte une `echeance` depuis le
premier jour, et le calendrier savait déjà le lire, le déplacer, le corriger et
le supprimer. **C'est la seule différence avec l'étape d'un projet**, qu'il a
fallu doter d'une colonne le matin même — et elle dit quelque chose de vrai : un
jalon a toujours été un point du calendrier, une étape un morceau de travail.

**L'argent de « Rembourser mon matériel » a suivi l'écran** : il ferme la page du
cap.

**PUIS LA PAGE A PERDU SA TROISIÈME COLONNE** (*« supprime la colonne de
droite »*) : un cap n'a qu'une chose à poser sur son calendrier, ses jalons. Les
tâches accrochées au cap sans projet ne s'affichent donc plus ici — **conséquence
assumée**, elles vivent dans l'espace Tâches et au calendrier quand elles ont une
date. Le calendrier prend la place rendue, et les deux colonnes arrivent dès
1000 px.

### 0z.1 ter Une vue « 3 mois », et sa forme à elle

**La demande** : *« rajoute une vue 3 mois au calendrier »* — puis, devant trois
grilles de mois empilées : *« les 3 mois doivent être 3 colonnes, ça ne doit pas
avoir la même forme que les mois de la vue mois, c'est trop long »*.

**IL A RAISON, ET C'EST UNE QUESTION DE NATURE.** Une grille de mois est faite
pour qu'on LISE un jour ; le trimestre répond à « où sont les échéances, où sont
les creux ». Sa case porte donc son numéro et des POINTS — le choix du calendrier
de « Mes journées », pour le même motif. *Mesuré à 1210 px : 295 px pour les trois
mois, contre 1 700 pour trois grilles empilées.*

**CE QU'ON GARDE, ET C'EST LE PLUS UTILE** : la case reste un `.cal-jour` avec sa
date, donc **un jalon se glisse à deux mois sans changer de vue**. Aucune autre
vue ne le permettait.

**PUIS LES TROIS MOIS SE SONT COLLÉS** (*« les mois doivent être collés côte à
côte, le L de lundi, M de mardi… ne doit pas y être, seulement le mois doit être
inscrit à cette place »*). Un seul cadre pour les trois — trois `.cal-grille`
voisines gardaient chacune son contour et ses coins arrondis au milieu du
trimestre —, et le nom du mois prend le rang des initiales, qui ne servaient à
rien : on ne vise pas un mardi dans cette vue. *Mesuré : 274 px pour les trois
mois, et les colonnes se touchent au pixel.*

### 0z.1 quater Et une vue « Année », par semaines

**La demande** : *« crée une vue par année, par 12 mois plutôt (mais appelée
année) ; tu ne référence pas tous les jours, seulement les semaines… Quand on
déplace un jalon dedans, ça se place au lundi de la semaine choisie. »* Puis :
*« les numéros doivent dire le numéro de la semaine plutôt que le numéro du
lundi »*, et *« quand j'appuie sur une semaine ça doit me mener à sa vue semaine,
et quand je clique sur le nom du mois ça doit m'amener vers sa vue mois »*.

**MÊME MOUVEMENT QUE LE TRIMESTRE, D'UN CRAN ENCORE** : des barres dans un jour,
puis des points dans un jour, puis des points dans une SEMAINE. *Mesuré : 398 px,
la hauteur d'une vue mois, pour douze mois.*

**DEUX DÉFAUTS TROUVÉS EN LE CONSTRUISANT** :
1. **Une semaine rangée par son LUNDI laissait un TROU.** La semaine du 31 août
   n'était d'aucun des douze mois d'une année ouverte en septembre, **et les
   échéances du 2 et du 3 septembre ne se voyaient nulle part**. La règle est
   celle d'ISO 8601 — le mois du JEUDI : aucune semaine deux fois, aucune
   oubliée.
2. **Le numéro de semaine se trompait en fin d'année.** Compter depuis « le jeudi
   de la semaine du 1er janvier » échoue quand celui-ci appartient à l'année
   d'avant : le 4 janvier 2027 sortait en semaine 2 au lieu de 1. *Dix cas de
   bord vérifiés depuis, dont les semaines 53.*

**C'EST UNE VUE OÙ L'ON ZOOME**, la seule du hub où un appui n'ouvre pas la tuile
de capture : on ne pose pas une chose « dans une semaine », on descend d'un cran
pour voir où.

**`#calendrier`, le site Yuno et celui du club gardent leurs trois vues** : la
barre sait déplacer et nommer le trimestre comme l'année, mais c'est l'option
`vues` qui décide page par page.

**LA FENÊTRE GLISSE D'UN MOIS, elle ne se tourne pas comme une page.** J'avais
posé un pas de TROIS mois — septembre-novembre sautait à décembre-février — et
Noé l'a corrigé deux fois, la seconde avec un exemple : *« la période actuelle
est septembre-novembre ; si j'appuie sur la flèche qui va vers la droite, la
période doit être octobre-décembre »*. **Une fenêtre de trois mois n'est pas une
page de trois mois** : on la fait glisser pour suivre une échéance qui arrive au
bord. *Vérifié à la vraie souris : sept–nov → oct–déc → nov–janv, et retour.*

**UN DÉFAUT ANCIEN TROUVÉ EN VÉRIFIANT CE PAS.** `deplacerAncre` déplaçait
l'ancre avec `setMonth`, **qui déborde quand le mois d'arrivée est plus court que
le jour de départ** : depuis le 31 janvier, « mois suivant » donnait le 3 mars —
**février était sauté**, et ça touchait le calendrier plein écran depuis
toujours, un mois sur sept. L'ancre repart maintenant du 1er du mois.

### 0z.1 quinquies Et une page par HABITUDE

**La demande** : *« chaque habitude doit avoir une page dédiée également, avec
toutes les stats intéressantes et les détails (dont depuis quand je l'ai
ajoutée/commencée) + un calendrier qui permet de voir quand l'habitude a été
faite ou non (vue mois, 3 mois). »*

**MÊME MOUVEMENT, AUTRE NATURE.** Un cap a des jalons à POSER ; une habitude n'a
rien à poser, **elle revient**. Son calendrier regarde donc en arrière, et c'est
**la seule grille du hub où l'on coche un jour passé** au lieu d'y déposer
quelque chose.

**LA CARTE RESTE**, à la différence des caps et des projets dont le dépliage a
disparu : elle est un tableau de bord qu'on lit tous les jours pour cocher, pas
un index dupliqué. Son nom devient la porte.

**Ce que la page ajoute** : **la première fois** (et non la date de création —
*« la date où l'on a TAPÉ une habitude ne dit rien »*), **les deux séries en
couleur** — celle en cours et le record, sous le même réglage du −1 —, tous ses
paliers, son rythme, et le calendrier.

**HUIT CORRECTIONS DE NOÉ, ET DEUX SONT DES RÈGLES DU HUB QUE J'AVAIS
OUBLIÉES** :
1. *« Plutôt que "8 avant 10", montre ce que j'ai fait, donc 2/10. »* C'est la
   **philosophie n° 1** — le hub est un miroir de ce qui a été accompli, pas une
   liste de ce qui reste. Les deux tuiles n'en font plus qu'une : le total EST le
   numérateur.
2. *« Enlève le "posé le…", la donnée 1ère fois est plus intéressante. »*
3. *« La vue mois doit prendre toute la largeur, comme les autres vues mois
   utilisées sur le site, la même forme. »* Elle empruntait la grille compacte du
   trimestre — une forme que le hub n'a nulle part ailleurs.
4. *« La case des initiales des jours doit être plus fine. »* `grid-auto-rows`
   vaut pour tous les rangs implicites, en-tête compris : la rangée faisait 48 px
   comme un jour. *Mesuré après : 14 px.*
5. *« Pour les séries journalières, le graphique doit être par jour et non par
   semaine, montre les 14 derniers jours »*, puis *« avec le dernier jour à
   gauche »*. **La maille doit suivre ce que l'habitude COMPTE** : une quotidienne
   compte des jours depuis le 30 août, et sa courbe le disait en semaines — « 7
   sur 7 » et « 4 sur 7 » y faisaient deux barres pleines. *Une barre qui ne peut
   pas montrer un écart ne montre rien.* Et on lit de gauche à droite : la
   première chose lue doit être aujourd'hui.
6. *« Supprime "où elle en est" »*, puis *« supprime les petits ronds et en
   sommeil »*. **Ce qui se montre n'a pas à se nommer** — la coupe de la tuile
   d'une journée, la veille. L'élan faisait ici un sixième chiffre, dans une
   autre unité et sous une autre forme, au-dessus de cinq qui se comparent ; il
   reste où il vit, sur les cartes.
7. *« Remets la 1ère fois à la place qu'elle était au début, en dessous des
   stats, en petit comme dernière fois. »* Elle était montée en tête, en corps de
   texte, où **elle pesait autant que le pourquoi de l'habitude** — alors que
   c'est un fait de même nature que les deux qui la suivent.
8. *« Les chiffres des dashboards doivent être en Clash Display. »* La règle de
   `.chiffre-cle` et du bilan de « Ma semaine » : un chiffre qu'on vient VOIR se
   donne du poids, un chiffre qu'on vient COMPARER garde sa chasse fixe.

**UN CINQUIÈME CHIFFRE, ET C'EST LE SEUL DU HUB QUI COMPTE UN MANQUE** : *« il
faut rajouter aussi comme stat le pourcentage de fois où elle a été complétée, en
prenant comme date référence la 1ère fois où elle a été faite. »* La règle des
habitudes l'interdit depuis le 30 août — « aucun taux de réussite » — et Noé le
redemande, donc il existe ; **ce qui le rend tenable, c'est qu'il est un parmi
cinq**, à côté de quatre qui ne peuvent que monter, sans rouge ni seuil.
L'attendu se déduit de la cadence (`jours × cadence / 7`), le taux est plafonné à
100 %, et une habitude jamais pratiquée n'en a pas. *Vérifié hors écran : 5 jours
sur 7 en quotidienne donnent 71 %, 6 pratiques pour 6 attendues donnent 100 %.*

**LE RECORD DE SÉRIE ÉTAIT DÉJÀ CALCULÉ** et ne s'affichait nulle part —
`serieDeLHabitude` le rend depuis le premier jour, sous le même réglage du −1. Il
n'y avait rien à recalculer, seulement à le montrer.

**LES DEUX SÉRIES ONT DEMANDÉ CINQ PASSES DE PLUS**, et chacune corrige une
erreur de ma part : les mots (« jours tenus » / « au mieux » demandaient de
deviner qu'il s'agissait d'un record → « série en cours » / « série max »), la
forme (la tuile entière était teintée → **seul le chiffre**), la couleur (la MÊME
des deux côtés → **pas de violet, et une par mesure**), puis **une ÉCHELLE** —
vert au début, bleu après trois, jaune à deux crans du record, **or en dégradé
quand les deux sont à égalité**, orange pour le record — et enfin le retrait de
« tu y es », *« c'est les couleurs qui me le disent »*.

**UNE FLAMME À CINQ JOURS D'AFFILÉE**, et ce n'est PAS la série : celle-ci recule
d'un cran quand un jour manque, donc « 7 jours tenus » peut avoir deux trous
dedans. La flamme dit cinq jours SANS trou. **L'une protège, l'autre récompense**
(`joursDAffileeDeLHabitude`, js/orientation.js).

**L'échelle est vérifiée hors écran** — dix cas, dont ceux qui piègent : série et
record à 1 le premier jour (or, pas jaune), série 2 sur record 5 (vert, pas
jaune).

**ET LA CARTE A MAIGRI D'AUTANT** (*« moins d'infos, seulement l'essentiel, avec
le voc qu'on a corrigé ; pas de graphique ici »*) : plus de sparkline ni de
légende, « série en cours » au lieu de « jours tenus », « 2/10 vers le palier »
au lieu de « encore 8 avant 10 · 2 au total », et une quotidienne ne dit plus
« pas encore aujourd'hui » — son rond le dit, et ce mot comptait un manque.
*Mesuré : une carte passe de 300 px à 137.* **C'est la conséquence directe de la
page** : ce qui traînait sur la carte y était parce qu'il n'y avait nulle part où
le poser.

**L'ÉLAN A QUITTÉ LE HUB**, en deux temps (« supprime les petits ronds et en
sommeil », puis « enlève alors en sommeil et les petits points ») : il n'existe
plus nulle part à l'écran. **Ce qui l'a tué n'est pas son calcul mais son mot** —
« en sommeil » s'affichait sur les neuf habitudes à la fois, et un mot identique
partout ne distingue rien. Les seuils restent dans js/orientation.js ; y remettre
un affichage est l'affaire de trois lignes.

**LA LIGNE DU TABLEAU DE BORD PERSO PORTE LES DEUX SÉRIES** (« les stats
présentes doivent être série en cours et série max, avec le code couleur »), aux
mots et aux couleurs de la page. La règle à seuils est sortie de l'écran pour
`rangDeLaSerie` (js/orientation.js), **vérifiée sur dix cas** : deux copies d'une
règle de couleur finissent par ne plus colorer pareil, et ça ne se voit qu'à
côté.

**LES DEUX CHIFFRES SONT TOUJOURS LÀ, ZÉRO COMPRIS** (« je ne vois pas la série
max là », « si la série en cours est 0 mets 0 ») : le record se taisait à égalité
et la série se taisait à zéro. **Une colonne vide ne se lit pas comme "c'est
pareil", elle se lit comme "il n'y a rien"** — et dans deux colonnes alignées, on
ne savait plus lequel des deux chiffres manquait. En **Google Sans**, comme le
décompte des heures du bilan : à 13 px, deux chiffres seuls s'étalent en chasse
fixe au lieu de se lire.

### 0z.1 sexies L'émoji d'une habitude ne s'enregistrait pas

*« Ajouter un émoji ne fonctionne pas pour l'instant. »* **La panne était en deux
morceaux, et le premier était MUET** : le formulaire le demandait depuis le
30 août, la base a sa colonne, et l'objet `valeurs` de l'enregistrement ne le
reprenait pas — la valeur partait à la poubelle sans erreur ni signe.

**Le second était le champ lui-même** : un `text` étiqueté « Émoji (facultatif) »,
qui demandait d'en TAPER un, c'est-à-dire de connaître ⌃⌘Espace. Il devient un
**carré cliquable à gauche du nom** (forme demandée, Notion en référence), qui
ouvre un panneau : un champ de texte qui prend le focus — sur iPhone le clavier
monte de lui-même, sur Mac le raccourci d'Apple écrit dedans — et **soixante-quatre
émojis choisis** en dessous, pour le doigt.

**Aucune API du navigateur n'ouvre le sélecteur du système** ; c'est ce qui a
décidé de cette forme. `emojiDeLaSaisie` ne garde que la dernière suite
pictographique de ce qui est tapé, **jointures et teintes de peau comprises** —
sinon une famille ressortirait coupée en deux. *Vérifié sur sept cas.*

**ET UN PANNEAU NE SE RETOURNE PLUS QUE SI ÇA AIDE** (`placerLePanneau`) : la
règle basculait vers le haut dès qu'il dépassait en bas, sans regarder la place
au-dessus — le panneau des émojis, ouvert au premier champ d'une tuile, allait se
faire couper par le haut. Ce qui ne tient toujours pas DÉFILE au lieu de
déborder. *Le défaut touchait tous les panneaux du hub.*

**UNE SEULE REQUÊTE DE PLUS EN BASE** : `faitsDeLHabitude` lit tous les faits
d'une habitude, sans fenêtre. Le cumul depuis toujours et un calendrier qu'on
peut remonter mentiraient tous les deux sur soixante jours.

### 0z.1 septies Les durées en cochant, et l'ordre chronologique d'un découpage

**LES DURÉES PROPOSÉES EN COCHANT** : *« ajoute une option 5 min dans les
propositions de durée lorsque je finis une tâche, et enlève 1 h 30 »* —
`DUREES_FAITES` passe à **5 min · 30 min · 1 h · 2 h · 3 h**. Le pas court
manquait : beaucoup de ce qu'on coche là ne dure pas une demi-heure, et ces
tâches repartaient **sans durée**, ce que la première ligne de `#temps` compte
déjà. *J'ai d'abord modifié `DUREES_PROPOSEES`, la liste de la tuile de capture —
il y en a deux, et ce sont deux questions : l'une réserve un créneau, l'autre dit
ce qui a été fait. Vérifié à l'écran avant de conclure.*

**L'ORDRE CHRONOLOGIQUE DES JALONS ET DES ÉTAPES** : *« il faut qu'ils soient
dans l'ordre chronologique, donc que leur position s'adapte en fonction de la
date qui leur est attribuée »*. Un jalon glissé au calendrier sur une date plus
lointaine que son voisin restait devant lui dans la frise — **les deux moitiés de
la même page se contredisaient**.

`rangerParEcheance` (js/format.js) ne fait bouger que **les marches datées, et
seulement les unes par rapport aux autres** : elles se rangent dans les places
qu'elles occupaient déjà, ce qui n'a pas de date ne bouge pas d'un rang.

> *Le tri global par date était mon premier réflexe, et il est faux ici.* Un
> découpage n'est pas une galerie, c'est un CHEMIN — mesuré sur les données de
> Noé : « Laisser une com qui tourne sans moi » porte cinq jalons sans date puis
> un daté au 15 décembre qui en est la **conclusion**, et le tri « datés
> d'abord » l'aurait mis en tête.

**Vérifié à l'écran** : le cap aux quatre jalons datés se range par date (une
date poussée à janvier renvoie « 900 abonnés » en fin de frise, puis remise) ; le
cap aux cinq indatés garde son ordre ; « Monter/Descendre » disparaît entre deux
marches datées et reste à la frontière avec une indatée. *La base a été remise
dans son état.*

### 0z.1 octies Le cul-de-sac de la tuile de capture, sur téléphone

*« Je ne peux pas modifier la date lorsque je crée une tâche/un événement ;
depuis le + de bas de page je peux cliquer sur la tuile, sélectionner une date,
mais après je suis bloqué, je ne peux pas enregistrer. »*

**C'EST LE PIÈGE QUE LE CLAUDE.md DÉCRIVAIT DEPUIS LE 30 AOÛT, payé pour de
vrai.** Le champ `debut` est EXIGÉ et vit dans un `.capture-popover[hidden]`.
Vide, il rend le formulaire invalide — et comme le navigateur ne sait pas montrer
sa bulle sur un champ qu'il ne peut pas atteindre, **il refuse d'envoyer sans
rien dire** : le bouton ne répond pas, l'événement `submit` ne part même pas,
aucun message n'apparaît.

**Et l'écran mentait doublement** : la pastille garde son libellé par défaut, qui
est le jour d'ouverture de la tuile — à l'œil, la date avait l'air posée.

**Reproduit à l'écran** avant de corriger (viewport 375 px, `--bas-clavier`
simulé à 300 px) : `checkValidity()` faux, ligne d'erreur masquée, tuile inerte.
**Après** : le panneau de la date s'ouvre de lui-même, le champ prend le focus,
la bulle du navigateur a où se poser. La validation est reprise à la main —
`novalidate` sur le formulaire, une garde en phase de CAPTURE dans
`brancherCapture`, écrite une fois pour les **dix écrans** qui portent cette
tuile (vérifié : tous les dix appellent `brancherCapture`).

**Deux autres silences du même genre, corrigés dans la foulée** : retirer la date
écrivait `0` dans le champ de durée, qui porte `min="5"` — invalide, dans un
panneau replié, donc le même refus muet ; et un titre vide repartait par un
`return` nu. Le curseur y revient maintenant avec « Il lui manque son nom. »

### 0z.1 nonies La série avance quand on coche, et la flamme passe dans la colonne

*« Pour l'affichage des habitudes dans la page perso, il doit y avoir l'évolution
en direct : si je coche une case, je dois voir que la série a avancé. »*

**La série s'arrêtait AVANT aujourd'hui** (règle du 30 août), si bien que le seul
geste quotidien de la page ne produisait **aucun retour sur la mesure qu'il
sert** — on cochait, et le chiffre attendait le lendemain.

La règle ne bouge pas d'un pouce, **elle se complète** : ce qu'elle protège,
c'est le SILENCE d'une journée en cours, pas le fait accompli. Un jour non coché
ne compte toujours jamais comme manqué ; une fois le rond plein, il n'y a plus
rien d'incertain. C'est déjà ainsi que la flamme se compte. La semaine en cours
suit la même règle un cran plus haut, et **elle ne peut que faire monter**.

**Vérifié hors écran** (2/3 laisse la série à 0, 3/3 la porte à 1 ; un trou coûte
toujours un cran, jamais tout) **et à l'écran** : cocher « Lire un peu » fait
passer ses deux chiffres de 3 à 4 sur-le-champ, décocher les ramène. *La base a
été remise dans son état — aucun fait du jour.*

**ET LE CORRECTIF N'ÉTAIT PAS SUR SON TÉLÉPHONE.** Noé a rapporté que « le
changement dynamique ne fonctionne pas sur mobile » : le commit était fait, pas
poussé. **Rien n'était cassé côté mobile ; la leçon est de POUSSER en répondant**,
pas de chercher un défaut là où il n'y en a pas.

**LA FLAMME PASSE DANS LA COLONNE** (« il faut ajouter la flamme dans cet
affichage aussi »), à cinq jours sans un trou. Elle ne dit pas la même chose que
le chiffre : la série RECULE d'un cran quand un jour manque, donc « 7 » peut
avoir deux trous dedans ; la flamme dit cinq jours SANS trou — **l'une protège,
l'autre récompense**. Dessinée et non en émoji, elle prend la couleur du rang.
Le dessin descend dans `js/gabarits.js` (`flammeDeSerie`) : la page d'une
habitude importe déjà `js/perso.js`, et l'inverse aurait fait un cycle.

**LE CHIFFRE ET SA FLAMME NE FONT QU'UN BLOC, CENTRÉ** (correction de Noé) :
alignés à droite, le groupe poussait son chiffre vers la gauche, si bien que
« 5 🔥 » et « 4 » ne tombaient plus sur la même verticale et que le feu se lisait
comme appartenant à la colonne d'à côté. *Mesuré : le centre du contenu tombe au
même pixel sur toutes les lignes, avec flamme comme sans.*

### 0z.1 decies Les couvertures, et l'étagère

*« J'aimerais pouvoir rajouter la couverture du livre, ce qui permettrait d'avoir
un aperçu visuel dans la bibliothèque. »* Deux choix tranchés par Noé : **une
photo qu'on prend** (et non un lien collé — l'image vit dans le hub, elle ne peut
pas disparaître, et regarder sa bibliothèque ne prévient personne) et **une
étagère de couvertures** (et non une liste avec vignettes).

**RIEN N'ÉTAIT À ÉCRIRE POUR LE STOCKAGE** : le hub a la machinerie depuis le
21 août pour le Carnet de terrain. Le bucket est devenu un PARAMÈTRE
(`televerserImage`, `urlsDesPhotos`, `supprimerImage`) plutôt qu'une seconde
copie, et un bucket `livres` a été créé avec les quatre mêmes politiques que
`moments`. *La clé du garde-manger d'adresses signées porte désormais sa réserve
— conséquence assumée : les adresses déjà gardées pour « moments » se resignent
une fois.*

**Deux défauts trouvés en éprouvant, et le second était muet** :
- `.bloc ul` et `.bloc li` mettent toutes les listes du hub en flex ; mes règles
  de grille, écrites au nom de classe seul, perdaient. **Sixième fois que ce
  piège se paie.** *Mesuré : l'étagère s'empilait, la tuile se mettait en ligne.*
- **la couverture d'un livre supprimé restait dans le stockage** :
  `retirerAussitot` sort la ligne de la liste TOUT DE SUITE, si bien qu'un
  `liste.find()` fait au moment de l'écriture ne trouvait plus rien et le chemin
  partait à `undefined`. On lit la couverture AVANT. *Vérifié : deuxième essai,
  le fichier part avec son livre ; le bucket est revenu à zéro.*

**Et un défaut que la fonctionnalité a RÉVÉLÉ** : le livre en cours n'avait pas
de menu à trois points — c'est celui qu'on voudrait illustrer en premier, et il
était le seul qu'on ne pouvait ni modifier ni retirer sans le finir d'abord.

**« autre » arrive sur le tableau de bord** (*« il faut que je puisse noter le
nombre exact de pages en plus que j'ai lu dans la page perso, pas que +10 et
+25 »*) : le bouton existait sur la bibliothèque et manquait là où l'on note
vraiment ses pages tous les soirs. Le geste était déjà branché pour les deux
écrans — rien à câbler, seulement à offrir.

**LES TUILES SONT PASSÉES DE 9 À 6,5 REM** (*« plus compactes, plus longues que
larges, de manière à pouvoir en mettre côte à côte »*) : c'est la mesure d'un dos
de livre sur une étagère, pas d'une affiche. *Mesuré sur une étagère de sept :
quatre de front dans 523 px, contre trois avant.*

**Vérifié à l'écran** : création avec couverture, affichage sur le livre en
cours et dans l'étagère, tuile pointillée pour un livre sans image, suppression
qui emporte le fichier, et le Carnet de Yuno qui charge toujours ses photos
malgré le changement de clé. *Un livre d'essai a été créé puis supprimé ; la base
est revenue à un livre et zéro fichier de couverture.*

### 0z.1 undecies La fiche d'un livre

*« Il faut que je puisse cliquer sur chaque livre pour avoir une fiche avec tous
les détails, et où je peux modifier l'état et la note. »* → `#livre/<id>`, sur le
modèle de la page d'une habitude.

**Ce qu'elle ajoute et qui n'existait nulle part : le JOURNAL DE LECTURE.** Les
séances sont en base depuis le premier jour — ce sont elles qui donnent les pages
lues et le rythme — et on ne les voyait jamais. Elles s'y retirent aussi, seul
moyen de corriger un « +25 » touché deux fois.

**L'état et la note se règlent SUR PLACE** : ce sont les deux choses qu'on vient
changer. La pastille d'état est celle d'un projet, au trait près. Passer à « lu »
passe par `terminerLivre` et non `modifierLivre` — sinon la victoire serait
manquée.

**Vérifié à l'écran** : la fiche s'ouvre depuis l'étagère, le panneau d'état
propose ses quatre options avec leurs points de couleur, la note se pose (4 en
base) et se retire en retouchant la même étoile (null en base). *La base est
revenue à son état — le livre de Noé est sans note, comme avant.*

### 0z.1 duodecies Chercher un livre, et filtrer

*« Il faudrait que je puisse avoir une vue de ce type également pour pouvoir
chercher un livre précis et filtrer selon la note, l'état ou le type de livre »*
— une capture de sa base Notion à l'appui.

**Deux vues pour deux questions** : l'étagère répond à « qu'est-ce que j'ai lu »,
la liste à « où est CE livre ». La bascule reprend `.affichages`, le groupe de
boutons du calendrier.

**Les thèmes sont la donnée qui manquait** — `livres.themes`, un `text[]` : un
livre en porte plusieurs, et une colonne texte aurait obligé à choisir. La base
n'impose rien ; la liste de saisie s'allonge sans migration.

**Vérifié à l'écran** sur une bibliothèque d'essai de douze livres reprise de sa
capture : les filtres sortent avec leurs comptes (À lire 1 / En cours 2 / Lu 10,
Psycho 6 / Roman 3 / Relation humaine 2…), « levy » ramène ses deux Marc Levy
sans perdre le curseur, le filtre Roman en ramène trois. *Les douze livres
d'essai ont été supprimés ; la base est revenue à un livre.*

**Septième fois que la spécificité se paie** : `.bloc ul:not(.liste-jalons)`
passe toute liste du hub en grille de 21 rem au-delà de 60 rem. Même poids que ma
règle, mais elle pose `grid-template-columns` que je ne redisais pas — la liste
se cassait en trois colonnes. *Ce qu'on ne redit pas reste.*

### 0z.1 terdecies Vingt livres entrent dans la bibliothèque, avec leurs couvertures

*« Tu peux intégrer ces livres à la bibliothèque, en mettant leur couverture
également en les trouvant sur internet »* — une capture de sa base Notion à
l'appui : 19 livres avec titre, auteur, thème, statut et note.

**COMMENT LES COUVERTURES ONT ÉTÉ TROUVÉES**, parce que ce chemin resservira :
Google Books était **à quota** (429 sur la clé anonyme, depuis la page comme
depuis le shell), et Open Library couvre mal l'édition française — 6 sur 19, dont
une fausse. Le chemin qui marche : **récupérer les ISBN** (Open Library pour
douze, une recherche web pour les autres), puis tirer la couverture par ISBN-10
sur l'endpoint d'Amazon. **18 sur 19.**

- **Une planche contact avant d'écrire quoi que ce soit** : les dix-huit images
  ont été regardées côte à côte avec leur titre. *Une couverture fausse est pire
  qu'une couverture absente.*
- **Les images ont transité par un dossier temporaire du dépôt**
  (`img/tmp-couv/`), servi en même origine par le serveur de développement, puis
  la page les a envoyées au bucket avec sa session. **Le dossier a été
  supprimé** ; l'arbre de travail est propre.
- **La seule manquante est « S'affranchir de la dépendance affective »** : son
  ISBN commence par 979, un préfixe sans ISBN-10, et l'endpoint par ISBN ne rend
  rien. Elle est dans l'étagère avec sa tuile pointillée.

**TROIS DÉCISIONS PRISES SEUL, ET QUI ATTENDENT L'AVIS DE NOÉ** :

- **« GOAT » est devenu 5 étoiles.** La note du hub va de 1 à 5, et quatre livres
  étaient au-dessus des cinq étoiles dans son Notion. **Ils sont désormais
  indistinguables de ses autres 5 étoiles** — si ce rang compte, c'est une marque
  à ajouter, pas un oubli à corriger.
- **AUCUNE VICTOIRE N'A ÉTÉ ÉCRITE.** Passer les 17 livres en « lu » par le geste
  normal en aurait créé 17, toutes datées du jour, et « Le chemin » aurait montré
  une lecture de plusieurs années tassée sur une date. Ils ont été posés
  directement à l'état « lu ». *Vérifié : les deux seules victoires du jour sont
  des tâches de Noé.*
- **Deux corrections d'orthographe** : « Connaissance illimité » → *illimitée*,
  « Eckart Tolle » → *Eckhart*.

**Ni dates de lecture, ni nombres de pages** : l'information n'existait pas, et
elle n'a pas été inventée.

### 0z.1 quaterdecies La forme de l'étagère, en quatre passes

Chacune vient d'une remarque de Noé, et chacune a sa raison :

1. **6,5 rem par couverture** au lieu de 9 (« plus compactes, plus longues que
   larges, de manière à pouvoir en mettre côte à côte »). C'est la mesure d'un
   **dos de livre sur une étagère**, pas d'une affiche : on reconnaît une
   couverture à sa couleur et à sa forme avant d'en lire le titre. *Mesuré :
   quatre de front dans 523 px, contre trois.* L'écart tombe à 12 px et les
   corps d'un cran.
2. **La couverture s'éteint vers le bas, et le texte y remonte.** Un MASQUE et
   non un dégradé par-dessus : un calque devrait porter la couleur du fond et se
   trahirait partout où ce fond change. Le fondu est monté **deux fois** — 58 %,
   puis 38 %, puis **20 %**. *Conséquence assumée : une couverture dont le bas
   porte du texte le perd.*
3. **Le titre en Clash Display 700** (« je ne la trouve pas assez imposante par
   rapport au reste ») : c'est la police des titres du hub, et c'en est un — le
   nom du livre est ce qu'on lit une fois la couverture reconnue, le reste de la
   tuile n'est que du service.
4. **Les infos s'alignent d'une tuile à l'autre** : chaque bloc **réserve sa
   hauteur** — deux lignes pour le titre, une pastille pour le thème.
   **`subgrid` a été essayé et il se bat avec le retrait du titre** : une marge
   NÉGATIVE réduit ce que l'élément demande à sa rangée, et la rangée du titre
   tombait à zéro — le texte débordait sous la couverture, les étoiles
   s'écrivaient sur l'auteur. *Deux mécanismes qui se disputent la même hauteur,
   c'est un de trop.* Prix assumé : la tuile passe de 221 à 236 px.

**Le menu à trois points ne se voyait pas** : les quatre conteneurs de la
bibliothèque manquaient à la liste de ceux qui le révèlent au survol. Le bouton
répondait au clic, il était seulement invisible — **seconde fois que ce piège se
paie**, après la carte d'une habitude le 30 août. Sur la fiche il est visible en
permanence ; sur une couverture il porte un disque sombre, l'image pouvant être
claire comme sombre.

### 0z.1 quindecies Les filtres et le tri passent derrière deux icônes

*« Ajoute une icône qui permet de rajouter des filtres pour l'étagère, et fais la
même chose pour la liste »*, puis, capture Notion à l'appui : *« ça doit être
comme ça le filtre »*, puis *« rajoute le bouton de tri aussi, accessible sur les
2 vues »*.

**Ce que la forme de Noé apporte sur la mienne, et c'est l'essentiel** : l'icône
ouvre une **rangée de critères**, chaque critère est une pastille avec son
panneau — et **on coche PLUSIEURS valeurs**. « Les 5 étoiles ET les 4 » est une
question qu'on se pose, et le choix unique que j'avais écrit une heure plus tôt
ne savait pas y répondre.

- **Une pastille dit ce qu'elle retient** — le premier en toutes lettres, les
  suivants comptés (« Note : ★★★★★ +1 ») : trois valeurs écrites feraient une
  phrase.
- **Le compte reste DEHORS, sur l'icône** : un filtre posé qu'on ne voit plus est
  une bibliothèque qui ment sur ce qu'elle contient.
- **L'icône de tri ouvre son panneau directement** — c'est un réglage unique. Le
  même tri retouché **se retourne**, ce qui évite un second bouton pour le sens.
- **« Par défaut » n'est pas une absence de tri** : c'est l'ordre du hub.
- **Tout vaut pour LES DEUX vues.** Les filtres n'étaient dans la liste que parce
  qu'ils y occupaient trois rangées.

### 0z.1 sexdecies La liste devient un tableau qu'on trie et qu'on corrige

*« Rajoute le nom des colonnes dans la vue liste, et en appuyant dessus ça permet
de trier par leur type ; je dois également pouvoir modifier directement depuis la
vue liste, l'état, la note et le type de livre. »*

**Un en-tête est le tri à portée de colonne** : le panneau couvre les mêmes clés,
mais on ne va pas le chercher pour dire « range-moi par auteur » quand le mot est
là, en face. **Les deux chemins écrivent le MÊME état** — un tri réglable à deux
endroits sans s'accorder serait pire que pas d'en-tête.

- **Les noms de colonnes en minuscules, la première lettre exceptée** (correction
  de Noé) : les capitales espacées sont le dessin d'un LIBELLÉ DE SECTION dans le
  hub, or ce n'en est pas un.
- **Les colonnes sont déclarées UNE fois** (`--colonnes-livres`) : deux gabarits
  séparés finiraient par ne plus tomber en face.
- **L'en-tête disparaît sur téléphone**, où la ligne se replie en trois rangs.
- **Trois colonnes se règlent sur place** — l'état, la note, le thème : exactement
  les trois que la fiche laisse changer d'un geste. **Le nom reste la porte et lui
  seul** : la ligne ne peut plus être un lien entier depuis qu'elle porte des
  contrôles, un bouton dans un lien n'étant ni valide ni cliquable.
- **Passer à « lu » écrit une victoire**, ici comme sur la fiche : c'est
  `terminerLivre` qui le sait.

**Vérifié en écrivant pour de vrai puis en remettant** : note 3 → 5 → 3, thème
« essai » ajouté puis retiré, tri par auteur dans les deux sens.

### 0z.1 septdecies LES ALLERS-RETOURS DE CETTE SESSION — à lire avant de « corriger »

| J'avais écrit… | Noé a tranché | Pourquoi il a raison |
|---|---|---|
| La vedette EXCLUAIT le livre en cours de l'étagère, et « la liste ne met personne en avant » | **Les livres en cours passent au-dessus des DEUX vues, et reparaissent plus bas dans la forme de chacune** | Une bibliothèque doit être COMPLÈTE là où on la parcourt : chercher un titre et ne pas le trouver parce qu'il est en haut, c'est un livre manquant |
| Les cartes après la barre de réglages | **Les cartes AVANT la barre** | La barre est un réglage, les cartes sont ce qu'on vient FAIRE — on ne met pas le mode d'emploi avant l'objet |
| Un panneau unique contenant les trois filtres, un choix par critère | **Une rangée de pastilles, un panneau par critère, PLUSIEURS valeurs cochées** | « Les 5 étoiles ET les 4 » est une question qu'on se pose |
| Les filtres réservés à la liste | **Les filtres valent pour les deux vues** | Ils n'étaient là que parce qu'ils occupaient trois rangées |
| Le fondu à 58 % | **38 %, puis 20 %** | Deux fois « plus haut » — c'est son œil qui décide |
| Le titre en police de texte à 700 | **Clash Display** | Le nom du livre est un titre, le reste de la tuile est du service |
| `subgrid` pour aligner les infos | **Hauteurs réservées** | Une marge négative et une subgrille se disputent la même rangée |

### 0z.2 Ce qui est parti de `#objectifs`

- le dépliage d'un PROJET : `detailProjet`, `friseEtapes`, `surQuoiIlSeMesure`,
  `capsServis`, `etat.projetGalerie` et les gestes qui les ouvraient ;
- le dépliage d'un CAP : `detail`, `frise`, `tuileProjet`, `ligneTache`,
  `blocDesFaites`, `construireArgent` ;
- **les deux machineries** — franchir un jalon ou une étape, les ordonner, les
  poser, les modifier, les supprimer ; cocher une tâche, la rattacher, relire ce
  qui est fait ; les prestations et le matériel. Rien de tout cela n'y était
  atteignable autrement que par un dépliage.

**Les galeries gardent tout ce qui se COMPARE** : les tuiles, leurs marches et
leurs jauges, la pastille d'état d'un projet, les menus — modifier, marquer
atteint, supprimer — et les périodes. **Quatre requêtes au chargement au lieu de
six.**

### 0z.3 Ce qui a été mis en commun plutôt que recopié

| Ce qui a bougé | Où | Pourquoi |
|---|---|---|
| `construireMenuDiscret` | `js/objectifs.js` → `js/gabarits.js` | les deux pages en portent un sur chaque ligne |
| `FORMULAIRES`, `grouperLesTaches`, `jaugeDuProjet`, `motDeLAvancee`, `motDuMouvement`, `pastilleEtat`, `marches`, `ETATS_PROJET*` | exportés de `js/objectifs.js` | une jauge ou des marches qui diraient deux choses selon l'écran feraient croire celui qu'on regarde le plus |
| `.semaine-en-main` → `.en-main` | `css/styles.css` | deux pages s'en servent ; le nom ne pouvait plus dire « semaine » |
| `.semaine-programmation`, `.semaine-grille`, `.semaine-vivier` | `.projet-page-*` ajouté par une virgule | même geste, mêmes règles, une seule déclaration |

**`construireBarrePeriode` prend une option `vues`** : la page d'un projet
n'offre que le mois et la semaine. Un agenda y répéterait la liste de ses
tâches, qui vit juste en dessous.

**`etape` est un TYPE du calendrier, jamais une NATURE** — exactement le statut
du « bloc » de « Ma semaine ». Le reste s'est branché tout seul :
`champsApresDeplacement` range déjà toute date inconnue dans `echeance`, et
`champsDeModification` demande un titre et une échéance à ce qui n'est ni un
événement ni une publication. Il n'a fallu ajouter que l'écriture
(`appliquerAuCalendrier`, `effacerDepuisLeCalendrier`) et trois entrées de
vocabulaire (`TYPES`, `SIGNES`, `VERBE_SUPPRESSION`).

### 0z.4 Trois défauts trouvés en vérifiant dans le navigateur

1. **`deprogrammer` recevait un objet, `zone.quand` passe une CHAÎNE.** Ramener
   une barre dans la colonne levait une `TypeError` sans un mot à l'écran : le
   geste ne faisait simplement rien. Trouvé en le mesurant, pas en le lisant.
2. **Le titre de l'onglet et la couleur de la page repassaient au neutre après
   coup.** `app.js` les écrit dans `afficherEspace`, et il l'appelle **une
   seconde fois au démarrage** — Supabase rend un événement de session juste
   après qu'on s'y abonne. Les deux se REPOSENT donc à chaque passage du routeur,
   `naviguer` compris, même quand le projet n'a pas changé.
3. **Le nom `.projet-tete` était DÉJÀ PRIS** par la tuile de projet du tableau de
   bord : la tête de la page héritait d'un `display: flex` et se rangeait sur une
   seule ligne, titre compris. `.fiche-tete`, essayé ensuite, était pris lui aussi
   — par `css/fch.css`, **qui est chargée sur les trois pages d'entrée**. Elles
   s'appellent `.projet-page-*`. *Sixième fois que ce piège se paie ; la
   convention dit maintenant explicitement de greper les TROIS feuilles.*
4. **Une spécificité qu'on n'égale pas est une règle qu'on n'écrit pas**, et
   c'est la SEPTIÈME fois. Les deux colonnes portent les listes de `#objectifs`
   telles quelles, mais elles vivent dans une `.bloc` — et au-delà de 60 rem,
   `.bloc ul:not(.liste-jalons)` (0-2-1) passe toutes les listes du hub en
   GRILLE. Écrite `.projet-page-colonne .cap-taches` (0-2-0), ma règle perdait :
   la liste restait une grille, où chaque ligne garde `min-width: auto` et refuse
   de descendre sous la largeur de son contenu. *Mesuré à 1500 px : des lignes de
   315 px dans une colonne de 270, le menu à trois points 45 px hors de l'écran.*
   Il a fallu écrire `ul.cap-taches`.

### 0z.5 Ce qui a été vérifié dans le navigateur, sur les vraies données

- la galerie ouvre la page, l'onglet prend le nom du projet, la page prend la
  couleur de son espace (mesuré : `fch` → `#7ba5dc`, `formation` → teal) ;
- **glisser une étape depuis la colonne de gauche** et **une tâche depuis celle
  de droite** écrit leur échéance (vérifié en base) ; **les ramener dans une
  colonne** l'efface, et les deux colonnes déprogramment ;
- **toucher le titre puis toucher un jour** — le chemin du doigt, et le seul que
  le clavier puisse suivre — pose la même chose ;
- **les trois filtres** : 11 à poser, 1 programmée, 2 faites, et **rien de fait
  ne se glisse** (aucune ligne prenable sous « Faites ») ;
- **le cap servi se lit à côté du titre**, en petit et en gris (12,2 px contre
  22,5), sous le titre en dessous de 720 px ; la ligne « CE QU'IL SERT » qui
  disait la même chose plus bas est partie avec ;
- **la date d'une étape a la forme de celle d'une tâche** — 11,25 px en encre
  discrète contre 13,125 px en encre pleine pour son titre. *Elle est arrivée
  nue dans la frise et héritait du corps de la page : `.cap-tache-date` n'a aucun
  style à lui, tout vient de `.cap-tache-service` qui l'entoure ailleurs.* ;
- **la mise en page à trois colonnes** : 82 px par jour à 1200 px, une seule
  colonne en dessous, **aucun débordement de 375 à 1500 px** ;
- ouvrir une étape depuis le calendrier, changer sa date, la franchir (une
  victoire `source = 'etape'` est écrite), revenir dessus (elle est retirée),
  la supprimer ;
- poser une étape avec sa date, poser une tâche par le « + » (elle arrive
  **déjà rattachée au projet**), la supprimer par son menu ;
- réordonner les étapes, le menu restant ouvert ;
- le formulaire du projet, dont la pastille « Objectifs servis » n'offre que les
  caps de son espace ;
- **la page d'une habitude** : ses **cinq chiffres** en Clash Display 700 — dont
  **les deux séries en couleur** et « 67 % complétée » —, sa ligne de rythme
  (« Première fois le 31 août 2026 · Dernière fois hier · 2 par semaine en
  moyenne »), ses six paliers en pastilles, son calendrier en vue mois (forme du
  site, pleine largeur) et en 3 mois (compacte) ; **cocher le 2 septembre à la
  souris** fait passer « 2/7 » à « 3/7 » et « 2/10 » à « 3/10 », décocher les
  ramène. **Ni titre de section, ni jauge d'élan.** Sa sparkline compte
  **14 barres pour une quotidienne** (la plus récente à gauche : « mer. 2 sept. »
  en premier, « jeu. 20 août » en dernier) et **12 pour une hebdomadaire**, la
  légende suivant la maille ;
- **la vue Année** : 52 semaines et 8 cases muettes, numéros ISO, un jalon lâché
  sur la semaine 46 s'est posé **au 9 novembre, son lundi** ; presser une semaine
  ouvre sa vue Semaine (« 14 – 20 septembre 2026 »), presser « oct. 26 » ouvre sa
  vue Mois — les deux à la vraie souris ;
- **la page d'un cap** : sa tuile l'ouvre, l'onglet prend son nom, la page prend
  la couleur de son espace ; glisser un jalon sur un jour écrit son échéance et
  le ramener l'efface — **y compris depuis la vue 3 mois, à deux mois de
  distance** ; **le rail des projets glisse** (six tuiles, 1 594 px de contenu
  dans 1 170) et chaque tuile mène bien à `#projet/<id>` ; une
  tâche posée « sans projet » naît accrochée au cap et se supprime par son menu ;
  l'argent de « Rembourser mon matériel » s'affiche entier (1 255 € sur 5 195 €,
  ses 18 lignes) ;
- **`#objectifs` et ses trois vues, `#semaine`, `#dashboard`, `#taches`,
  `#calendrier`, `#perso`, `#chemin`, `#temps` intacts** ; le menu d'un cap dans
  la galerie garde ses trois entrées et son formulaire ses huit champs ;
- **mobile 375 px : aucun débordement horizontal.**

**La bibliothèque, du 3 au 4 septembre** :

- **la chaîne complète d'une couverture** — créer un livre avec une image,
  l'afficher sur la carte du livre en cours et dans l'étagère, la tuile
  pointillée pour un livre sans image, et **la suppression qui emporte le
  fichier** ;
- **l'étagère à sept livres d'essai** : quatre de front dans 523 px, titres,
  thèmes, états et notes au même pixel d'une tuile à l'autre, tuile pointillée
  comprise ;
- **la fiche** : le panneau d'état et ses quatre options colorées, la note posée
  (4 en base) puis retirée en retouchant la même étoile (null en base), le
  journal de lecture et ses séances ;
- **la liste** sur douze livres repris de sa capture Notion : filtres avec leurs
  comptes (À lire 1 / En cours 2 / Lu 10 ; Psycho 6 / Roman 3…), « levy » qui
  ramène ses deux Marc Levy **sans perdre le curseur**, le filtre Roman qui en
  ramène trois ;
- **le tableau** : tri par auteur dans les deux sens, et les trois réglages sur
  place écrits en base puis remis (note 3 → 5 → 3, thème « essai » ajouté puis
  retiré) ;
- **le Carnet de Yuno charge toujours ses photos** malgré le changement de clé du
  garde-manger d'adresses signées.

**Toutes les données d'essai ont été remises comme elles étaient** : les vingt
livres d'essai supprimés, les thèmes posés pour l'écran retirés, aucun fait
d'habitude laissé au jour. **Seuls restent les vingt livres que Noé a demandé
d'importer.**

**Un piège d'outillage rencontré tout au long** : le panneau du navigateur
peignait parfois la page à un mauvais décalage de défilement — écran noir alors
que le DOM était juste. **Les mesures du DOM font foi** ; pour une capture
fidèle, masquer temporairement ce qui précède le bloc à regarder.

### 0z.6 Ce qui reste ouvert

**Les pages de détail** :

- **Elles ne sont pas dans le menu**, et c'est voulu : on y entre par la galerie,
  par un projet déplié dans son cap, ou par la carte d'une habitude. Si Noé veut
  un accès direct à un projet précis, c'est une décision à prendre, pas un oubli.
- **Le calendrier d'une page n'a pas de vue « jour »** ni de bloc : elle n'existe
  pas ailleurs non plus, et rien ne l'a demandée.
- **Rien n'empêche encore de dater une étape déjà franchie.** Ce n'est pas faux —
  on peut noter après coup quand on l'a faite — mais ce n'est pas non plus
  décidé.

**La bibliothèque** :

- **« GOAT » attend une réponse.** Quatre livres importés valaient plus que cinq
  étoiles dans son Notion, et ils sont aujourd'hui confondus avec ses autres
  5 étoiles. Trois façons d'y répondre, si la distinction compte : une sixième
  valeur de note, une colonne `coup_de_coeur`, ou un thème « GOAT ». **Ne pas
  trancher sans lui.**
- **Une couverture manque** — « S'affranchir de la dépendance affective ». Il
  peut la poser en photo depuis sa fiche.
- **Aucune date de lecture sur les dix-neuf livres importés** : ni `commence_le`,
  ni `fini_le`, ni pages. Le rythme et l'avancée sont donc muets pour eux ; c'est
  juste, pas un défaut.
- **La liste ne se modifie pas au clavier.** Les trois cellules réglables
  s'atteignent à la tabulation et s'ouvrent à Entrée, mais aucune touche ne
  circule DANS un panneau. Rien ne l'a demandé.
- **Les thèmes ne se créent pas depuis l'écran** : la liste offerte vit dans
  `THEMES_LIVRE` (js/perso.js) et s'allonge en une ligne, sans migration — mais
  il faut passer par le code. La base, elle, n'impose rien.

## 0 ante bis. La session du 1er septembre 2026 (après-midi et soir) — LES BLOCS TIENNENT, ET « MES JOURNÉES » DEVIENT UN JOURNAL

**Vingt-deux commits poussés, tout est sur `main`, et l'arbre de travail est
propre** — c'est la première chose à savoir : contrairement à la session
précédente, il n'y a rien en attente.

**UNE MIGRATION, ET UNE COLONNE** — les deux appliquées à la base réelle :

| | |
|---|---|
| `20260901120000_blocs_de_la_semaine.sql` | table `semaines_blocs` (+ `grant`) |
| `20260901180000_gratitude_du_jour.sql` | colonne `journees.gratitude` |

### 0.1 L'algorithme des blocs, corrigé trois fois

**Le reproche de Noé** : *« ce n'est pas normal qu'on n'atteigne pas le quota
pour la formation, quelle règle fait que ce n'est pas atteint ? Il faut que les
jours soient équilibrés, là il y a beaucoup de déséquilibre. »*

Trois règles étaient en cause, et **chacune a été corrigée là où elle vit** :

1. **Le repli sur la journée entière était collé à toute pose.** Le club, servi
   le premier, débordait donc sur le MATIN — la seule plage que la formation
   puisse prendre, puisqu'elle s'arrête à 20 h. *Mesuré : le club posait
   10 h–11 h le mardi, la formation tombait à 1 h 30 ce jour-là, et c'était
   exactement l'heure qui manquait au total.* **On sert chacun chez soi d'abord,
   on ne déborde qu'ensuite**, en deux tours qui parcourent chacun la semaine
   entière.
2. **La part d'un jour ignorait ce qu'il portait déjà** : le mardi recevait ses
   4 h de club EN PLUS des 4 h de son entraînement. *Mesuré : 9 h le lundi,
   9 h 30 le mardi, 2 h 30 le samedi, rien le dimanche.*
3. **La part était plafonnée à 4 h**, ce qui confondait « un BLOC fait 4 h au
   plus » et « un espace reçoit 4 h par jour ». 26 h sur six jours font 4 h 20.

**Le reliquat va au jour le moins chargé**, le classement refait à chaque pas ;
**et ce qui reste sous l'heure RALLONGE un bloc existant** au lieu d'être perdu
(demande de Noé : *« tu peux mettre 3 h au lendemain, quelle règle t'en
empêche ? »* — aucune, sinon une que le hub s'était posée à lui-même).

*Mesuré après correction : club 26 h sur 26 visées, formation 15 h sur 15, six
jours entre 6 h 30 et 7 h 30.*

**LA PAUSE DU MIDI EST DEVENUE PUBLIQUE** (`pauseDuMidi`, js/orientation.js).
Elle n'existait que dans l'algorithme ; la grille, qui glisse dans les vides
d'une journée ce qui n'a pas d'heure, y voyait un trou comme un autre et y
posait une tâche perso. **Une heure gardée libre qu'un autre écran remplit n'est
plus une heure gardée libre.**

**L'HEURE POSÉE PASSE AVANT TOUT** (règle de Noé). Une tâche qu'aucun bloc ne
porte se dessine **à son heure** ; dans un bloc, elle reste une liste. Yuno et le
perso n'ayant aucun bloc, **aucune de leurs tâches n'était jamais à l'heure
prévue** — la tâche Yuno de 13 h se dessinait à 16 h 42.

### 0.2 « Ma semaine » garde ce qu'on y arrange

**Renversement de la règle du 31 août** (« un bloc ne s'enregistre pas, les blocs
ne doivent être que de l'affichage »). Le motif tenait — rien à maintenir, rien
qui périme — mais son PRIX est apparu à l'usage : une semaine réorganisée à la
main se retrouvait reproposée telle quelle au rechargement.

- **Une table à part, `semaines_blocs`**, et surtout PAS une colonne de
  `semaines` : là-bas, **l'existence d'une ligne signifie que la semaine est
  validée** (`etat.validee` et le bandeau du dimanche s'y fient tous les deux).
- **Elle ne garde que ce que Noé a touché.** Sans ligne, le hub propose.
- **« Reproposer les blocs » EFFACE la ligne** au lieu d'en écrire une neuve :
  sans ligne, le hub reproposera — donc *mieux* si les données ont bougé.
- **Un seul chemin pour les quatre gestes**, et **sans retour en arrière si
  l'écriture échoue** : défaire le geste de Noé parce que le réseau a hoqueté
  serait pire que de le lui dire.

*Cycle vérifié de bout en bout : bloc retiré → 14 en base → rechargement, il ne
revient pas → « Reproposer » → 15 blocs et la ligne effacée.*

### 0.3 Le bilan de la semaine passée

- **Les victoires en sortent** : terminer une tâche en écrit une, si bien que
  « 18 victoires » et « 17 tâches terminées » recopiaient presque la même chose.
- **Les heures mesurées disent OÙ elles sont parties**, une pastille et un
  chiffre par espace, sur un seul rang. *Le NOM de l'espace imposait une ligne
  par espace, donc une tuile plus haute, donc ses voisines étirées : dans une
  grille, tout un rang prend la hauteur du plus grand. Mesuré : 106 px ramenés à
  87, zéro écart avec ou sans le détail.*
- **Une tuile de plus : les projets traités** — ceux pour qui une tâche a été
  faite **ou un événement a eu lieu**. « 17 tâches terminées » dit combien, pas
  sur quoi.
- **C'est une galerie de tuiles**, et les chiffres sont en **Clash Display 700**,
  la police du titre. Les heures du détail, elles, sont passées en **Google
  Sans** : la chasse fixe étalait « 1 h 55 » sur 47 px, ramenés à 27.

### 0.4 Les propositions du dimanche — une phrase, et le détail au clic

**Demande de Noé** : *« on ne comprend pas vraiment ce que ça veut dire ; plutôt
une petite phrase, et quand on clique dessus on voit un détail avec l'action
proposée. »*

**Ce que ça renverse, et il faut le dire** : la forme du 31 août se comprenait
d'un REGARD — un chiffre en gros, trois mots dessous. Mais un regard ne dit pas
ce qu'il faut en faire, et le constat qui l'expliquait dormait dans un `title`
que personne n'ouvre. **On avait déplacé le sens jusqu'à le perdre.**

- **Deux textes** : `court` sur la carte, `constat` dans le détail. Les
  inférences d'`orientation.js` écrivent les deux.
- **Accepter coûte un geste de plus**, et c'est le prix assumé : la règle
  « aucun constat sans proposition » ne bouge pas, elle change d'endroit.
- **Triées par espace**, tri stable.
- **LA GRILLE DES CONSTATS N'AVAIT JAMAIS EXISTÉ** : `.rdv-cartes` posait
  `display: grid` sans effet depuis le 31 août — `.bloc ul` met toutes les
  listes du hub en flex-colonne et pèse une balise de plus. *468 px de haut là
  où trois colonnes en font 165.* `auto-fit` remplace `auto-fill`, qui
  FABRIQUAIT neuf colonnes vides pour sept cartes à 1920 px.
- **Toutes les tuiles ont la même taille** : `grid-auto-rows: 1fr` **et**
  `align-items: stretch`, qui se redit — une règle plus générale pose `start`.

### 0.5 « Mes journées » devient un journal

C'est le gros morceau de la session. La page s'appelle désormais **« Mes
journées »** partout (h1, menu, porte).

- **UN CALENDRIER, MOIS ET SEMAINE.** Ce n'est **pas** `construireGrille` : la
  grille du calendrier dessine des barres — ce qui est posé, ce qui arrive. Ici
  on ne pose rien, on CHOISIT un jour ; la case porte des **signes** — la
  frimousse de l'humeur, un point par espace qui a bougé, un point creux si un
  mot a été écrit. Aucun compte, aucun score. Un jour à venir ne s'ouvre pas.
- **Une requête par table, jamais par jour** (`resumeDesJournees`) : `journeeDe`
  en coûte sept, un mois en aurait coûté deux cents.
- **Le détail s'ouvre en TUILE VOLANTE**, pas sous la grille : un calendrier sert
  à choisir, et ce qu'on a choisi n'a pas à occuper la page en permanence.
- **L'écriture est l'élément principal** : le champ passe de 2 lignes à 16 rem,
  **sans rectangle** — un champ encadré dit « remplis ce formulaire ».
- **UNE GRATITUDE**, colonne `journees.gratitude`. Colonne à part et non ligne de
  plus dans `mot` : `mot` est libre, la gratitude est une **question posée**, et
  on voudra les relire séparément.
- **UNE NOTE DU JOUR**, sur la ligne du jour. `enregistrerHumeur` prenait déjà
  une date ; seul l'écran ne savait parler que d'aujourd'hui.
- **LES HABITUDES SE COCHENT, pour ce jour-là.** Le bloc ne montrait que les
  cochées, en pastilles muettes : il ne disait rien de ce qui restait.
- **Le relevé se replie derrière une icône** ; les habitudes en sont sorties,
  parce que **le repli contient ce que le hub RELÈVE, et les habitudes sont la
  seule chose qu'on vient COCHER**.

### 0.6 Une porte du soir sur l'accueil

Tous les jours **à partir de 20 h**, « Faire le bilan du jour » → la journée du
jour. Même heure que le rendez-vous du dimanche — c'est l'heure où la journée est
finie. **Pas de borne haute** : elle s'arrête à minuit, la journée change.
**Elle mène au jour NOMMÉ** : ouvrir à 23 h 50 et écrire à 00 h 05 écrit toujours
dans la journée qu'on ferme. **Elle s'efface dès que le journal ou la gratitude
est écrit** — pas sur la note du jour, qui se répond d'un doigt depuis trois
écrans.

### 0.7 Ce qui a été vérifié, et comment

- **Les blocs, hors écran** (`node`, sur un instantané des données réelles) :
  quotas atteints, jours équilibrés, cas limites — semaine vide, régime intense
  des deux côtés, échéance qui pousse le plafond.
- **Dans le navigateur, à quatre largeurs** (1920, 1440, 1000, 800, 375) : les
  colonnes des constats, la grille des blocs, la tuile d'une journée.
- **En base** : l'arrangement des blocs écrit puis effacé ; **cocher une habitude
  depuis le 11 août écrit au 11 août** (vérifié sur une habitude sans historique,
  pour ne pas risquer une victoire de palier), puis décoché — **les données de
  Noé sont revenues à leur état d'origine**.
- **Ce qui n'a PAS été vérifié** : rien n'a été écrit dans le journal ni dans la
  gratitude de Noé — le chemin d'écriture n'a pas changé, seul le champ a grandi.

### 0.8 Trois défauts d'outillage, trouvés en chemin

1. **`tools/verifier-gabarits.js` ÉTAIT AVEUGLE, et il a été corrigé.** Il
   suivait un simple drapeau « dans un gabarit », qui basculait à l'envers au
   premier gabarit IMBRIQUÉ dans une interpolation — `${x ? \`…\` : ''}`. À
   partir de là il lisait le HTML comme du CODE, la première apostrophe française
   y ouvrait une fausse chaîne, et **tous les commentaires du fichier échappaient
   au contrôle**. Il a dit « sains » pendant que la page ne se chargeait plus. Il
   tient maintenant une PILE. *Un outil qui rassure à tort est pire que pas
   d'outil.* **Et un accent grave PAR PAIRES est tout aussi dangereux** : un
   commentaire HTML n'existe pas pour JavaScript.
2. **Un nom de FONCTION déjà pris** (`construireHabitudesDuJour`, deux fois dans
   js/perso.js) : le module s'est chargé sur « Identifier has already been
   declared » et a emporté tout l'écran. `node --check` passe. La règle du dépôt
   sur les classes CSS vaut pour les fonctions.
3. **`getBoundingClientRect` MENT sur un `<details>` fermé** : Chrome masque le
   contenu par `content-visibility`, ce qui laisse une géométrie périmée. J'ai
   cru à un bug du repli pendant dix minutes. Le signal juste est
   `getComputedStyle(details, '::details-content').contentVisibility` — ou une
   capture d'écran.

### 0.9 LES ALLERS-RETOURS — à lire avant de « corriger » quoi que ce soit

Cette session en compte beaucoup, et **plusieurs portent sur des règles que
j'avais défendues avant que Noé ne les renverse**. Ne pas les rétablir sans
rouvrir la question.

| Ce que j'avais posé | Ce que Noé a tranché, et pourquoi |
|---|---|
| La note du jour **ferme** la tuile (« en fin de journée » = en bas) | **En haut**, sur la ligne du jour. *Ce qui change, c'est la QUESTION, pas le rang : on ne fait pas défiler une page pour répondre d'un doigt.* |
| Le tri des habitudes **figé** au rendu (« une pastille qui saute fait perdre sa place ») | **Dynamique** : décocher renvoie à la fin. *Un tri figé laisse une pastille « faite » en tête alors qu'elle ne l'est plus — pire que de perdre sa place.* |
| Les habitudes en **colonne** dans le relevé | **Une ligne au-dessus des colonnes**, puis **hors du repli**. *Les habitudes sont une CHECK-LIST qu'on parcourt ; le reste, des relevés qu'on lit.* |
| Le relevé en flux `columns` à deux colonnes | Flux **conservé** pour les relevés, mais **jamais pour garantir la place d'un bloc** : c'est la hauteur du contenu qui décide de ce qui bascule à droite. |
| `--accent-doux` pour une habitude faite | **Vert `--famille-corps` à 30 %, sans contour.** *Le vert du hub, celui de la coche d'une tâche ; il dit « tenu », pas « bien ».* |
| Les libellés au-dessus des champs | **Aucun titre** : la note, la gratitude, le journal, les habitudes. *Ce qui se montre n'a pas à se nommer* — mais `aria-label` prend le relais, sans quoi les champs n'ont plus de nom accessible. |
| « Un bloc ne s'enregistre pas » (31 août) | **L'arrangement se garde.** *Le motif tenait ; c'est son prix que l'usage a révélé.* |
| Le chiffre d'un constat en Geist Mono | **Google Sans**, comme les barres du calendrier — la chasse fixe est pour ce qui se COMPARE. |

**Et une correction que je dois à Noé** : j'ai annoncé « vérifié, noter le
31 août n'a créé aucune ligne au 1er septembre » alors que **le clic était avalé**
par une garde de `#perso` (`.ajout-volant` → `return`) et que la valeur était
déjà la bonne. La vérification ne valait rien. **Une mesure qui ne peut pas
échouer ne prouve rien.**

## 0 ante ter. La session du 31 août – 1er septembre (matin) — LE CALENDRIER, ET LES BLOCS DE LA SEMAINE

**Deux commits poussés, et un chantier NON COMMITÉ** — c'est la première chose à
savoir en reprenant. Aucune migration : rien de cette session ne touche au
schéma.

| | |
|---|---|
| `922a009` | le calendrier se lit d'un regard, « Ma semaine » a la place de poser |
| `b13da70` | le hub propose une forme de semaine, les constats tiennent en deux lignes |
| *(non commité)* | **l'échelle horaire, les deux cases à cocher, le placement dans les blocs, l'algorithme refondu** — `js/orientation.js`, `js/semaine.js`, `js/calendrier-commun.js`, `css/styles.css`, `CLAUDE.md` |

**`sw.js` est passé en `v11`** (commit `922a009`) : Google Sans y est ajoutée.
Le téléphone servira une fois la version précédente au premier lancement —
**ouvrir deux fois** si l'écran semble d'hier.

### 0.1 LA GRILLE DE « MA SEMAINE » EST PLUS GRANDE — et ce que ça a appris

Ligne à **23 rem**, titre de barre à **11,25 px**, hauteur minimale à **29 px**,
titres sur **trois lignes**. Porté par `.semaine-grille` seule, au-delà de
720 px : le calendrier plein écran et l'aperçu de l'accueil ne bougent pas, et
sept colonnes à 375 px ne gagneraient rien à écrire plus gros.

**Un premier essai est allé trop loin et a été ramené d'un cran** (28 rem,
12,2 px). Ce qu'il a appris, et qui resservira : **les corps ne peuvent pas
rendre 15 à 20 %** — 12,2 px moins 17 %, c'est la taille d'avant. Entre « trop
gros » et « comme avant », il n'y a qu'un cran.

Le **retrait du titre derrière le rond est passé en `em`** (`1.745em`) : à la
taille commune il rend les 18 px d'avant au centième près, mais le rond grandit
avec le texte et un retrait figé lui laissait 3,2 px d'air au lieu de 4,6.

La colonne « À poser » rend **une tuile de plus** (30 rem contre 26) : le plafond
n'a jamais été un chiffre pour lui-même, il dit « ne dépasse pas la semaine ».
Mesuré : la colonne finit à 450 px, la grille à 452.

### 0.2 LE CALENDRIER CHANGE DE GRAMMAIRE — la couleur dit l'espace, la forme dit la nature

**Sur les trois calendriers à la fois** (hub, Yuno, FC Hermitage), par une seule
règle : les sites n'en surchargeaient aucune.

| | sa forme | son titre |
|---|---|---|
| **événement** | tuile **pleine**, encre sombre, sans trait, **hauteur = sa durée** | **gras** (600) |
| **publication** | ligne, trait à gauche, **voile à 10 %** | normal |
| **tâche** | ligne, trait à gauche, **rien** | normal |

**Ce que ça renverse** : depuis le 13 août, une tâche n'était qu'un trait de
couleur — « une chose à faire, pas une chose qui arrive » —, l'aplat étant
réservé à ce qui ARRIVE. La distinction était juste ; c'est le MOYEN qui change.
Trois natures et quatre espaces se lisaient sur un seul canal ; ils en ont deux.

**Une tâche est une LIGNE, pas une tuile** :

    | ○ 13:00 Mind-Map résumé 1

- **elle est en FLUX, surtout pas en flex** : un conteneur flex donne à chaque
  enfant son propre alignement transversal, et trois réglages faisaient trois
  hauteurs. Noé l'a renvoyé d'une phrase — « rien n'est aligné ».
- **l'heure est écrite DANS le titre**, avec une **vraie espace** : deux `<span>`
  collés sont un seul mot pour le navigateur, qui ne peut pas couper entre eux.
- **rayon à 6 px**. Il est monté à 10 (`--rayon-controle`) pendant une heure,
  puis Noé a demandé de revenir : à 22 px de haut, l'angle mange la première
  lettre. **Ne pas y retourner sans regarder une semaine chargée.**

**L'ordre d'une journée : l'heure, puis l'ESPACE.** Le second tri départage tout
ce qui tombe à la même heure — et surtout ce qui n'en a pas : une journée sans
horaire s'affichait dans l'ordre où les tables avaient été lues. L'ordre est
celui des journées de Noé (club, formation, Yuno, soi) et vit désormais dans
`js/format.js` (`ORDRE_ESPACES`, `rangDEspace`) : « Le chemin » et « Le temps »
le récitaient chacun de leur côté.

### 0.3 GOOGLE SANS ENTRE DANS LE HUB

Noé l'a reconnue sur Google Agenda et l'a apportée. **Elle est sous SIL Open
Font License** — je l'avais annoncée propriétaire, c'était faux, et la licence
est gardée à côté d'elle (`fonts/GoogleSans-OFL.txt`).

- **`tools/installer-google-sans.py`** la rapatrie et l'allège, comme les autres
  outils du dépôt : deux axes figés sur trois (seule la graisse sert),
  sous-réglage latin — **4,8 Mo de TTF donnent 57 Ko**.
- **Elle porte le titre ET l'heure des barres**, et le compteur d'heures de
  « Ma semaine ». Gilroy quitte les barres ; il ne lui reste que les onglets.
- **L'italique n'a pas été gardée** : elle ne servait qu'aux publications, qui
  ne penchent plus. `--italique` la refait en une commande.

### 0.4 « CE QUE JE VOIS » — des cartes, plus des paragraphes

Sept constats en **131 px sur quatre colonnes**, entre le bilan et la grille.

    ▌ 16 h 30 / 26 h          →
      Le club, 3 séances

Bord gauche à la couleur de l'espace, **chiffre** en évidence, **mot** en trois
mots. La phrase entière passe dans le `title` et le nom accessible — la parade
des habitudes. **Toute la carte porte le geste** : un libellé de bouton coûtait
une troisième ligne. Chaque constat et chaque inférence portent désormais un
`espace`, un `chiffre` et un `mot` (js/orientation.js, js/rendez-vous.js).

**Ils sont passés ENTRE le bilan et la grille** : ils servent à décider de ce
qu'on va poser, ils doivent être sous les yeux au moment où l'on pose.

### 0.5 LES BLOCS DE « MA SEMAINE » — le gros morceau

**La demande** : *« je fonctionne beaucoup en bloc par jour — 3 h le matin sur la
formation, 4 h l'après-midi pour le FCH. J'aimerais que le site me propose une
organisation comme ça. »*

**UN BLOC NE S'ENREGISTRE PAS** (décision de Noé) : pas de table, pas de
migration. Ils se recalculent à chaque ouverture, et **ce qui reste d'une
programmation, ce sont les TÂCHES qu'on a posées dedans**. Le bloc est
l'échafaudage, pas le mur.

**L'ALGORITHME, dans sa forme finale** (`blocsDeLaSemaine`, js/orientation.js —
éprouvable hors écran comme le reste) :

1. **Le club et la formation SEULS** reçoivent des blocs. Ce sont les deux
   espaces à quota — un contrat, des heures dues. Yuno et le perso vivent en
   dehors : leur temps ne se planifie pas, il se prend. Mais **leurs événements
   occupent la journée** : aucun bloc ne vient se poser dessus.
2. **Ce qui est déjà posé commande** : un événement du club fait naître un bloc
   qui l'ENGLOBE — « il ne déduit pas ce que j'ai déjà posé, il dit bien que
   c'est un bloc de 4 h ». Le quota s'y verse en entier.
3. **Six jours sur sept**, un jour de repos sans club ni formation. La part d'un
   jour se calcule sur le budget de DÉPART divisé par six, pas sur ce qui reste :
   sinon les premiers jours se servent et les derniers restent vides.
4. **Une heure de pause entre 12 h et 14 h**, réservée en FIN de tranche
   (13 h–14 h) : placée à 12 h, elle coupait le matin à 2 h et la formation
   plafonnait à 12 h en cinq jours.
5. **Plusieurs blocs par jour et par espace**, **jamais moins d'une heure**,
   **pas de formation après 20 h**, quatre heures au plus.
6. **Regroupement** : deux blocs du même espace séparés par un seul bloc de
   l'autre s'échangent, pour ne pas entrelacer.
7. **Les échéances passent devant le quota** : quand le prochain livrable de la
   formation demande plus, c'est lui qui commande — un quota est une moyenne,
   une échéance est une date.

*Mesuré au dernier état : 6 jours utilisés, 26 h / 26 h de club, 13 h 30 / 15 h
de formation, zéro entrelacement, zéro bloc sous 1 h, zéro chevauchement.*

**L'AFFICHAGE : deux cases à cocher, pas trois vues.** « Les blocs » et « Ce qui
est posé » s'activent indépendamment. Quand les deux sont cochées :

- **les blocs perdent tout leur texte** (heure, espace, durée) et redeviennent
  des cadres ;
- **les tâches entrent DANS le cadre**, en vraies barres — pas en texte : une
  liste écrite n'a ni rond à cocher, ni menu, ni ouverture. Elles ne peuvent pas
  être *enfants* du bloc (un bouton ne s'imbrique pas dans un bouton) : c'est
  leur position qui les met dedans, **6 px de marge, centrées en largeur** ;
- **une ligne par élément**, et ce qui ne tient pas est **caché et compté**
  (« +2 ») ;
- **ni rond ni heure** : cette grille sert à programmer, pas à faire.

**L'HEURE D'UNE TÂCHE EST UNE ÉCHÉANCE, PAS UN CRÉNEAU** — la clé de tout :

> *« L'horaire que je mets à mes tâches, c'est l'heure à laquelle je souhaite les
> avoir finies… elles appartiennent à ce bloc, c'est une LISTE dans le bloc, je
> peux les faire dans l'ordre que je veux. Il y a juste les événements et les
> publications qui respectent un horaire strict. »*

Une tâche « avant 13 h » appartient donc au bloc qui se termine **à 13 h ou
avant**, et non à celui qui contiendrait 13 h.

**Les tâches Yuno et perso**, qui n'ont plus de bloc à elles : avec un horaire et
un bloc qui le contient, elles y entrent quel que soit son espace ; avec un
horaire sans bloc, elles se placent à leur horaire ; **sans horaire, dans les
VIDES de la journée** — ce qu'aucun bloc n'occupe.

**LA COLONNE EST LA JOURNÉE, DE 10 H À 22 H**, graduée, deux rem par heure. Le
vide a la taille du temps qu'il dure. La hauteur d'un bloc est **exactement** sa
durée, posée en style inline : le plancher de 24 px — une taille de cible — le
faisait mordre sur le suivant, et la cascade ne suffisait pas à le défaire.
*Ce que ça coûte : sur cette grille, un bloc court n'est plus une cible de
24 px. Acceptable parce qu'on programme à la souris ; à rouvrir si le doigt s'en
mêle.*

**LES GESTES** : on glisse un bloc, **on choisit l'heure où il tombe** (arrondie
à l'heure ronde, avec un repère qui l'écrit), et **ce qu'il rencontre est poussé
derrière lui** — la durée ne bouge jamais, deux blocs ne se superposent jamais.
On règle un bloc par une fenêtre aux **pastilles du hub**
(`construireFormulaire` + `brancherChoix`), on en **ajoute** un soi-même (les
quatre espaces y sont offerts), et « Reproposer les blocs » ramène tout.

**UN COMPTEUR** dit les heures placées, sur une seule ligne, avec un rond de
couleur et sans le nom de l'espace — et **sans le perso** : l'espace perso ne
mesure rien, en compter les heures en ferait un quatrième chantier.

### 0.6 CE QUI A ÉTÉ VÉRIFIÉ, ET COMMENT

**Tout ce qui suit a été mesuré dans le navigateur, sur les données réelles de
Noé**, jamais déduit du code :

- l'agrandissement et sa réduction (hauteurs de ligne, corps, largeurs) ;
- les contrastes des barres du calendrier — 8,4 à 9 pour le texte ordinaire,
  6,94 pour l'encre sombre sur le bleu du club, 4,43 pour une tâche faite ;
- le tri par espace, journée par journée ;
- l'algorithme des blocs, **d'abord hors écran** sur des faits factices
  (`node --input-type=module`), puis sur les vraies données : jours couverts,
  totaux par espace contre les quotas, doublons, entrelacements ;
- le placement : chevauchements, débordements de cadre, marges aux quatre côtés,
  tâches rangées dans un bloc d'un autre espace ;
- les gestes : glisser un bloc d'un jour à l'autre et **dans** sa journée, régler
  par la fenêtre, ajouter, déposer une tâche dans un bloc — ce dernier testé sur
  une vraie tâche (« Photos U7 »), **remise ensuite dans son état d'origine**.

**Ce qui n'a PAS été vérifié** : rien au doigt, et le rendez-vous du dimanche
n'a toujours jamais été validé pour de bon.

### 0.7 LES PIÈGES PAYÉS — six défauts MUETS

Cette session a été une leçon sur les défauts qui ne disent rien :

1. **`const MARGE` déclarée après son premier usage** — zone morte : la fonction
   levait une ReferenceError au premier bloc, six barres gardaient l'ancien
   placement, **rien à l'écran**.
2. **`max-height` ignoré** : en CSS, un `min-height` l'emporte sur lui. L'
   événement dépassait de 6 px — exactement la marge qu'on venait de poser.
3. **`position: relative` oubliée** : `left`/`right` ne font alors que DÉCALER
   la barre sans la rétrécir. 12 px de marge à gauche, 12 px de débordement à
   droite.
4. **`brancherDeplacement` refusait le dépôt sur le jour d'origine** — la garde
   est juste partout ailleurs (décaler une tâche de zéro jour écrirait ce
   qu'elle porte déjà), mais l'essentiel du geste des blocs se passe DANS une
   colonne.
5. **`champsApresDeplacement` mourait sur un bloc**, qui n'a ni colonne ni
   table : le glissement « ne marchait pas » alors qu'il était branché.
6. **Le rattrapage ignorait les tâches FAITES** : le lundi de Noé n'avait aucun
   bloc perso ni Yuno, et pour cause — toutes ses tâches de ce jour-là étaient
   cochées. Trouvé **en instrumentant**, pas en relisant.

**Et la spécificité CSS, cinq fois** : `.bloc li[data-espace]` (une classe, un
type, un attribut), `.bloc ul` et son `flex-direction: column` qu'il faut
redire, `.cal-semaine .cal-barre-element:not(…) .cal-barre-titre` à quatre
classes. **Le compte des sélecteurs se fait, il ne se devine pas.**

### 0.8 LES DÉCISIONS QUI ONT FAIT UN ALLER-RETOUR — NE PAS LES « CORRIGER »

| Ce qui a été essayé | Ce qui a été retenu, et pourquoi |
|---|---|
| rayon des barres à 10 px | **6 px** — à 22 px de haut, l'angle mange la première lettre |
| publications en **italique** | **plus d'italique** — le remplissage distingue déjà les trois natures ; la police italique a été retirée de `fonts/` |
| tâches en **aplat teinté** | **rien** — « une chose à faire, pas une chose qui arrive » (le motif du 13 août tient) |
| tâches avec une **pastille ronde** en tête | **le trait à gauche** — il tient la colonne sans rien coûter à la ligne |
| **trois vues** (blocs / posé / les deux) | **deux cases à cocher** — la troisième combinaison n'a pas à être nommée |
| **texte écrit** dans les blocs | **les vraies barres**, qui gardent leurs gestes |
| barres posées **à leur heure** par-dessus les blocs | **rangées dans le cadre** — deux systèmes de placement ne tiennent pas dans 130 px |
| **un seul bloc** par espace et par jour | **plusieurs** — un seul de 4 h plafonnait la semaine à 24 h, sous les 26 h visées |
| blocs **perso partout**, puis un dimanche entier | **aucun bloc perso ni Yuno** — ils n'ont pas de quota |
| marge des événements à **12 px** | **6 px**, comme les tâches — les 12 masquaient le vrai défaut (la position relative) |
| compteur en **Geist Mono** | **Google Sans** — exception de VOISINAGE : il touche la grille, et deux polices qui se touchent se voient |

**Deux règles se contredisent encore**, et c'est Noé qui tranchera : « un seul
bloc par jour » (retiré) et « les quotas doivent être tenus » ne peuvent pas être
vraies ensemble. Aujourd'hui le club atteint 26 h / 26 h, la formation reste à
13 h 30 / 15 h — il lui manque 1 h 30 que les créneaux libres de cette semaine ne
peuvent pas absorber.

## 0 ante quater. La session du 30–31 août 2026 (soir et nuit) — MA SEMAINE, ET LA FORME DES TUILES D'AJOUT

**Six commits, tous poussés, aucune migration** : rien de ce qui a été fait ici
ne touche au schéma — tout écrit dans des colonnes qui existaient déjà.
`sw.js` passe en **v10** (`js/semaine.js` y est ajouté) : le téléphone servira
une fois la version précédente au premier lancement, puis basculera.

| | |
|---|---|
| `afeb669` | la page « Ma semaine », la largeur, les tuiles sans contour, les choix en pastilles |
| `157d8a7` | la grille de « Ma semaine » sait ajouter, et le « + » revient |
| `3e674b9` | la ligne du vivier tient dans sa colonne |
| `c796c52` | une tâche posée se rouvre, et `corriger` ne vit plus qu'en un endroit |
| `c6e2bb1` | l'horaire se corrige, sur une tâche comme sur une publication |
| `8a9a16b` | ce qu'on pose depuis un calendrier est une tâche par défaut |

**LA SESSION S'EST JOUÉE EN DEUX MOUVEMENTS**, et le second est né du premier :
d'abord **une page** — le rendez-vous du dimanche, qui disait la semaine sans
permettre d'y rien poser, devient l'écran où on la programme ; ensuite **une
forme** — en la construisant, Noé a repris une à une les tuiles d'ajout du hub
entier, et elles se lisent maintenant comme la tuile de capture.

**Le rythme compte pour comprendre le document** : la seconde moitié s'est faite
en une quinzaine de corrections successives, souvent d'une phrase, et **plusieurs
se sont renversées**. Le § 4.7 les liste — à lire avant de « corriger » quoi que
ce soit dans les tuiles d'ajout.

### 0.1 « MA SEMAINE » — le rendez-vous du dimanche devient une page

**La demande de Noé**, le soir : une page pour les propositions du dimanche,
atteinte par un bouton d'accueil qui apparaît aux mêmes horaires, montrant la
**semaine qui arrive** avec les **tâches non programmées sur le côté**, qu'on
**glisse dans le calendrier**, plus un **bilan de la semaine passée en quelques
chiffres**. « Je ferai cette programmation essentiellement sur ordinateur. »

**Ce que ça répare, et c'est le vrai sujet.** Le rendez-vous vivait en bandeau
sur l'accueil : il DISAIT la semaine et ne permettait de rien poser. Le constat
était au bon endroit, le geste nulle part.

**Trois décisions prises avec lui avant d'écrire** : le bouton **remplace** le
bandeau (il ne s'y ajoute pas) ; le vivier porte les tâches **sans date ET
celles restées ouvertes** — sinon elles restent coincées dans la semaine d'avant
et disparaissent de la programmation ; le bilan tient en **victoires, tâches
terminées, heures mesurées, humeur, habitudes**.

**Trois ajouts en cours de route**, demandés pendant l'écriture : la colonne se
limite à **huit tuiles et défile** (dix-sept tâches faisaient une colonne trois
fois plus haute que la grille d'en face) ; chaque tuile porte une **croix
« pas cette semaine »** ; et **la porte de l'accueil se réduit à un bouton**.

**LA COLONNE AUSSI, dans la même passe** : plus de sous-titre, plus de titres de
groupe, une seule liste où **ce qui était posé et n'a pas été fait passe
devant**, avec **la date de son ancien jour à droite de la tuile**. Cette date
remplace les deux titres qu'elle rendait inutiles, et c'est une vraie date — un
relatif (« il y a 4 jours ») compterait les jours perdus.

**LA PORTE A MAIGRI LE SOIR MÊME.** Elle était née bandeau — titre « Ta semaine
qui vient », intervalle de dates, phrase expliquant ce qu'il y avait derrière,
puis le bouton. Noé : *« le bouton doit simplement dire "Programmer ma semaine"
et être dans la forme du bouton actuel »*. Trois lignes au-dessus de la journée
pour un seul geste : le nom du bouton dit ce que la phrase disait, et les dates
s'écrivent en tête de la page qui s'ouvre.

**ET LA PAGE A CHANGÉ DE NOM dans la foulée** : « Programmer la semaine » est
devenu **« Ma semaine »** — `<h1>`, onglet du navigateur et menu, un seul nom
pour une page (la leçon de « Général »). Le verbe reste sur le bouton de
l'accueil, où il est à sa place.

**UN DÉFAUT DE FOND TROUVÉ EN CHEMIN — le rendez-vous validait la MAUVAISE
semaine.** `semaineDe(maintenant)` rend « la semaine où l'on est » : le dimanche
à 20 h, celle qui s'achève. Le bandeau s'appelait « Ta semaine qui vient » et
affichait la charge de celle qui finissait ; pire, `validerLaSemaine` écrivait
le lundi PASSÉ — le rendez-vous revenait donc le lendemain matin comme s'il ne
s'était rien dit. `pivotDeLaSemaine` (js/orientation.js) fait la bascule.

**UN SECOND, plus petit** : « la porte du dimanche passe devant » était écrit
dans `CLAUDE.md` depuis le 29 août et le code ne l'avait jamais tenu — les deux
bandeaux pouvaient s'empiler. La porte est passée au-dessus dans le balisage, et
le bandeau de l'après se tait tant qu'elle est ouverte.

**UN TROISIÈME, trouvé en mesurant** : les écouteurs de la page étaient branchés
APRÈS `await charger()`, donc absents pendant les treize requêtes. La page
s'affichait, les tâches étaient visibles, et les toucher ne faisait rien.
Squelette, écouteurs, données — dans cet ordre.

**Ce qui a été mis en commun plutôt que recopié** : `jourSousLePoint`,
`prendreEnMain`, `suivreLaMain` et `viserLeJour` sortent de
`brancherDeplacement` et sont exportés ; le glissement vers le vivier passe par
une option `zones` de cette même fonction, pas par une seconde mécanique.

*Ce qui a été vérifié de cette page, et ce qui ne l'a pas été : § 1.8, qui
couvre la session entière.*

### 0.2 LA GRILLE DE « MA SEMAINE » SAIT AUSSI AJOUTER, ET CE QUI EST POSÉ SE ROUVRE

Deux demandes, à quelques minutes d'intervalle, et elles renversent toutes deux
une décision de la veille au soir.

**« Depuis la page ma semaine je dois pouvoir ajouter (événement, publication et
tâche) via le calendrier, et tu peux mettre le plus de bas de page aussi. »** La
tuile de capture s'ouvre donc en touchant un jour, et le **« + » flottant** est
là comme sur l'accueil et les tâches. Le « + » ouvre sur le **lundi de la
semaine programmée** et non sur aujourd'hui : ce qu'on pose ici appartient à la
semaine qu'on remplit.

**« Il faut que je puisse modifier aussi en appuyant sur une tâche posée. »** La
grille était une **pure surface de placement** — c'était écrit noir sur blanc
dans `CLAUDE.md` la veille : « on n'y modifie pas ce qui est déjà posé, le
calendrier est à un clic ». La règle était défendable et elle est tombée pour
une raison simple : **une page où l'on programme sa semaine doit pouvoir
corriger ce qu'on vient d'y poser.** Toucher une barre ouvre désormais la même
fenêtre de détail qu'à l'accueil et au calendrier.

**UN JOUR TOUCHÉ FAIT DEUX CHOSES, JAMAIS LES DEUX À LA FOIS** : il POSE la
tâche qu'on a en main s'il y en a une, sinon il OUVRE la tuile. Les deux passent
par le geste du calendrier (`brancherSelection`), et ce n'est pas qu'une
question de cohérence — la sélection appelle `preventDefault` au poser du doigt,
ce qui **avale le clic** sur lequel un second chemin se serait appuyé. Le
placement au clic, qui existait depuis la veille, a donc été retiré au profit de
ce chemin unique.

### 0.3 CORRIGER ET EFFACER NE VIVENT PLUS QU'EN UN ENDROIT — ET L'HORAIRE SE RATTRAPE

**En branchant la fenêtre de détail, j'ai trouvé `corriger` et `effacer` en
double, MOT POUR MOT**, dans `js/dashboard.js` et `js/calendrier.js` — la table
qui dit dans quelle colonne chaque nature range sa date. « Ma semaine » en
aurait fait une troisième copie. Elles vivent maintenant dans
`calendrier-commun.js` (`corrigerDepuisLeCalendrier`, `effacerDepuisLeCalendrier`),
comme `poserAuCalendrier` avant elles, et pour la même raison : **c'est dans la
copie oubliée qu'un champ finit par manquer.** Bilan : 181 lignes retirées, 91
posées.

**ET C'EST EXACTEMENT CE QU'IL MANQUAIT.** Demande de Noé dans la foulée :
*« dans les modifications, il faut que je puisse modifier ou rajouter
l'horaire »*. Une tâche et une publication **portent une heure en base** et la
posent à la capture ; aucune fenêtre de modification ne la redemandait. Une
heure mise de travers ne se rattrapait donc nulle part.
- **Pas sur un jalon** : il marque une étape, il n'occupe pas d'heure — et sa
  table n'a pas la colonne. L'écriture ne pose le champ que si le formulaire l'a
  offert (`champs.heure !== undefined`) ; lui écrire une colonne qu'il n'a pas
  ferait échouer la ligne.
- **Vidée, elle repasse à `NULL`** : minuit n'existe pas dans le hub.

**ET CE QU'ON POSE DEPUIS UN CALENDRIER EST UNE TÂCHE PAR DÉFAUT** (dernière
demande de la session). C'était un événement, sans raison écrite nulle part,
alors que l'espace Tâches et l'accueil posaient déjà une tâche. **La règle du
filtre passe avant** : quand une seule nature est cochée, c'est elle qu'on vient
poser. Le changement vaut aussi pour le calendrier du site FCH et pour Yuno hors
vue éditoriale — *si Yuno doit rester sur « Événement », c'est une ligne, et
c'est une question ouverte.*

### 0.4 LA PAGE PREND TOUTE LA LARGEUR DE L'ÉCRAN

Demande de Noé, en une phrase : *« sur ordinateur, le site doit utiliser toute
la largeur »*. Le hub portait un plafond de **1240 px** hérité de Bac-3 : sur un
écran de 1728 px, cela laissait **488 px de vide** de part et d'autre.

**Ce que ça ne change pas, et c'est ce qui rend la suppression possible** : la
règle « la mise en page prend toute la largeur, le texte jamais » était déjà
écrite, et c'est le plafond qui la contredisait. Les listes savaient déjà se
ranger en colonnes (`repeat(auto-fill, minmax(21rem, 1fr))`) ; elles en prennent
simplement quatre ou cinq au lieu de trois.

**Ce qui a été ajouté pour que ça tienne** :
- **une mesure sur le texte courant** — `.espace > p`, `.sous-titre`, `.vide`
  s'arrêtent à 68 caractères. Sans elle, un sous-titre aurait couru sur 1600 px
  et l'œil aurait perdu la ligne en revenant à gauche ;
- **un quatrième palier de marge** (48 px au-delà de 100 rem) : toute la largeur
  ne veut pas dire bord à bord ;
- **le voile du menu ne recentre plus rien** — il refaisait le calcul
  `(100vw - --colonne-max) / 2` pour aligner son panneau sur le bouton, calcul
  qui n'a plus d'objet ; il reprend la marge.

`--colonne-max` **reste défini** et vaut `none` : les trois conteneurs qui s'y
alignaient (`.entete`, `.barre-onglets`, `#vue`) n'ont pas bougé, et y remettre
une valeur suffit à revenir en arrière.

**Mesuré à 1728 px** : `#vue` occupe 1728, le contenu 1632 (marges de 48), aucun
débordement horizontal sur les dix écrans du hub ni sur les deux sites. À
1440 px, la grille de `#semaine` passe de 780 à 1052 px et le sous-titre reste à
642. **Vu à l'écran** : l'accueil, `#semaine`, le site Yuno et celui du club.

> **Piège d'outillage à connaître** : au-delà de ~1440 px de viewport émulé, les
> captures d'écran du panneau ne sont plus fiables — le contenu y paraît occuper
> 40 % de la largeur alors que le DOM le mesure plein. C'est le même repère
> faussé que les coordonnées de clic. **Mesurer, ne pas juger sur la capture.**

### 0.5 LES TUILES PERDENT LEUR CONTOUR, LES CHOIX DEVIENNENT DES PASTILLES

Deux demandes de Noé, à la suite, et elles vont ensemble : une forme doit dire
ce qu'on fait avec.

**LES CONTOURS.** *« Sur les tuiles, j'aime pas trop avoir des contours
(uniquement pour des tuiles à l'intérieur d'une tuile). »* La règle est juste :
une tuile posée dans la page se distingue par sa surface — `--fond-carte` sur
`--fond` —, le filet ne fait que redire ce que la couleur dit déjà. Il ne
redevient utile qu'entre deux surfaces voisines, c'est-à-dire quand une tuile
est dans une autre. Fait en un seul endroit, par `border-color: transparent`
(le fond est peint sous la bordure : rien ne bouge d'un pixel, et la barre
d'espace de `.bloc li`, calée sur ce 1 px, ne bouge pas non plus).

**La tuile du vivier a dû changer de surface** : sur `--fond-doux`, elle
n'existait que par son filet. Passée sur `--fond-carte`.

**LES CHOIX.** *« Les menus déroulants doivent être des pastilles… et elles
doivent toutes être côte à côte »*, puis *« sans leur titre »*. Le déclencheur
avait l'allure d'un champ, au motif écrit dans le code que « dans un formulaire,
un choix est un champ comme un autre ». Ce motif tombe : on n'écrit pas dans un
choix, on y prend. Les dix-sept formulaires du hub sont servis d'un coup —
`construireFormulaire` sort les choix du fil et les range en une bande, à la fin,
comme la tuile de capture.

**Puis trois corrections de Noé, dans l'ordre où elles sont venues** : *« sans
leur titre »* (les libellés au-dessus des pastilles ont disparu, déplacés dans
le `title` et le nom accessible) ; *« sans la flèche sur le côté, et avec des
couleurs »* (le chevron retiré, la pastille teintée de la couleur que le hub
emploie déjà pour cette valeur — espace, priorité, famille, déduite des options
et non déclarée) ; enfin, en voyant le point de couleur des régimes : *« t'as
rajouté le rond de couleur donc on peut enlever le titre aussi pour déclarer une
période »* — la seule exception envisagée est tombée d'elle-même.

**Deux derniers réglages, à la capture d'écran près** : Noé a montré la pastille
« P1 » de la tuile de capture — *« la couleur de la pastille, comme celle-là »* —
et le fond teinté a laissé place au **contour seul**, encre et filet de couleur
sur fond vide ; puis *« les pastilles doivent être en haut plutôt qu'en bas »*,
ce qui renverse l'analogie avec la tuile de capture au profit de ce que les
formulaires faisaient déjà : « Espace » ouvrait celui d'un objectif. **Ce qui
cadre se pose avant ce qu'on écrit.**

**Puis deux vocabulaires de couleur propres aux habitudes** : la **cadence** se
lit en **sept bleus différents**, du plus pâle (une fois) au plus franc (tous les
jours) — la teinte marche de 202° à 227°, la clarté de 78 à 64 %. *Un unique
bleu mêlé au gris avait été fait d'abord ; Noé l'a écarté — « là c'est juste la
saturation qui est modifiée » — et il avait raison : mélanger une couleur à du
gris n'en change pas la teinte.* Et **« Sans famille » et « intendance » ont
échangé leur couleur** — le vide prenait l'accent de la page et ressemblait à un choix fait,
la vraie famille portait le gris. Le gris va à l'absence de choix.

*Ce que ça a demandé au passage* : une teinte qui pose son attribut **même sans
valeur** (`vide: true`), sans quoi « Sans famille » n'avait aucune accroche CSS
à lui et retombait sur l'accent.

**PUIS LES DATES SONT DEVENUES DES PASTILLES**, à la suite des choix, avec le
logo du calendrier : elles disent le nom de leur champ tant qu'elles sont vides
(« Échéance », « Du »), puis la date en court. Le champ natif reste, invisible,
par-dessus la pastille — c'est lui qu'on touche, donc le sélecteur du navigateur
s'ouvre sans une ligne de JavaScript, et un champ requis reste focusable (un
champ requis inatteignable bloque l'envoi en silence).

**La parenthèse d'un libellé ne monte pas dans la pastille** : « Jusqu'au (vide
= un seul jour) » tenait une ligne à lui seul dans la fenêtre de modification du
calendrier. Elle part vers le `title`. Résultat mesuré : cette fenêtre, qui
demandait de faire défiler, tient maintenant d'un seul tenant.

**ET L'ÉCHÉANCE D'UN OBJECTIF EST DEVENUE OBLIGATOIRE** (décision de Noé). La
colonne reste nullable — rien ne casse pour les lignes anciennes — mais le
formulaire l'exige. Un cap sans date n'est pas un cap. Le jalon garde la sienne
facultative.

**PUIS LA TUILE A PRIS SA FORME DÉFINITIVE**, en trois demandes : le **texte
principal perd son cadre et son étiquette** — une invite en gris qui s'efface
dès qu'on écrit, comme « Nom de la tâche » ; **le curseur y va à l'ouverture**,
clavier compris ; et **le bouton de fin perd son contour**.

**L'ORDRE A ÉTÉ CHERCHÉ EN TROIS ESSAIS**, tous le même soir : la rangée de
pastilles en pied (après tous les champs), puis en tête (avant le texte), puis
enfin **sous le texte, séparée de lui par un blanc plus large**. C'est celui de
la tuile de capture, et il ne tenait pas sans ce blanc — la vedette se noyait
dans la rangée, et c'est exactement ce qui avait fait remonter les pastilles au
tour d'avant. **Le blanc n'est donc pas du confort : c'est lui qui rend cet
ordre possible.**

*Le piège du clavier sur iPhone, et comment il est contourné* : un `focus()`
programmé hors d'un geste de l'utilisateur ne lève pas le clavier sur iOS, or
l'événement `toggle` d'un `<details>` est mis en file — donc tiré du geste. On
intercepte le clic sur le sommaire, on ouvre soi-même, on donne le focus dans la
foulée. Un second chemin (`toggle` en capture, il ne remonte pas) rattrape les
tuiles qu'un espace ouvre lui-même, comme « Déclarer une période ».

**ET UN VRAI MANQUE A ÉTÉ COMBLÉ AU PASSAGE** : depuis la tuile d'un projet, on
peut enfin le **rattacher à un ou plusieurs objectifs** — une pastille juste
après celle de l'espace. Le lien existait en base depuis le 27 août et ne se
posait que d'un endroit : poser un projet depuis un cap déjà ouvert. Un projet
créé depuis la galerie ne pouvait donc plus jamais être rattaché — et six des dix
projets de Noé ne servent aucun cap.

*Quatre précautions dans l'écriture* : le panneau **ne se referme pas** entre
deux coches (`type: 'choix-multiple'`, le seul du hub) ; l'enregistrement
**accorde** au lieu de réécrire — il retire les décochés, ajoute les cochés, et
ne touche jamais aux liens vers un JALON, que la pastille n'offre pas ; la
pastille dit **lequel** quand il n'y en a qu'un, les compte au-delà ; et le menu
**ne montre que les objectifs de l'espace choisi**, en décochant ce qui sort de
l'espace quand on en change (sinon un lien invisible s'enregistrerait). C'est la
seule dépendance entre deux champs d'un formulaire du hub.

**Vérifié dans les deux sens sur ses vraies données** : « Suivi de l'alternance »
rattaché à « Laisser une com qui tourne sans moi », relu en base, puis détaché et
relu à zéro. Le projet est revenu dans l'état où il était.

**La règle qui commande tout ça, dans ses mots** : *« cette tuile d'ajout [la
capture] est ma référence, où tout ce qui peut être une pastille l'est pour
simplifier la tuile, mais en respectant ce qui nécessite un espace de texte. »*
Mesuré sur « Déclarer une période » : cinq pastilles sur une rangée et **un seul
champ de texte**, là où il y avait six champs empilés.

**Et le filet des pastilles a maigri** : l'encre garde la couleur pleine, le
contour la porte à 70 %. Il tenait déjà le minimum géométrique — 1 px —, donc
c'est la couleur qui recule ; sous 1 px, le trait disparaîtrait sur un écran non
retina.

**Deux défauts trouvés en le faisant, et corrigés :**
- **le panneau se faisait couper.** Les choix étant désormais en bas du
  formulaire, le dernier ouvrait son menu dans le bord de la tuile, qui défile.
  Mesuré sur « Déclarer une période » : la troisième option restait invisible.
  `placerLePanneau` le retourne vers le haut, ou vers la gauche.
- **trois pastilles disaient « Normal ».** Sans titre au-dessus d'elles, les
  régimes d'une période ne se distinguaient plus. Elles portent la couleur de
  leur espace (`marqueEspace`) — une couleur, pas un mot revenu par la fenêtre.
- **la couleur ne suivait pas la valeur.** `poserLeChoix` réécrit le contenu du
  déclencheur sans redessiner le formulaire : il emportait le point de couleur
  et laissait la teinte de l'ancienne valeur. Changer une priorité laissait donc
  la pastille dans la couleur de la précédente.

**L'étiquette d'un choix ne pointait sur rien** depuis le début : `<label for>`
visait un id que le déclencheur ne portait pas. Réparé au passage, même si
l'étiquette a disparu ensuite.

**Vérifié à l'écran** : les formulaires objectif, période, habitude, et la
fenêtre de modification du calendrier ; l'accueil, `#semaine`, `#objectifs`,
`#perso`, les deux sites. Aucune erreur de console sur les dix écrans.

### 0.6 UN PROJET SE RATTACHE ENFIN À SES OBJECTIFS

Demande de Noé : *« depuis la création ou modification d'un projet on doit
pouvoir lier à un ou plusieurs objectifs, donc une pastille qui permet de
sélectionner les objectifs concernés, après la pastille de l'espace. »*

**CE QUE ÇA RÉPARE, ET C'EST UN VRAI TROU.** Le lien existait en base depuis le
27 août — `projets_cibles`, plusieurs objectifs par projet — et ne se posait QUE
d'un endroit : poser un projet **depuis un cap déjà ouvert**. Un projet créé
depuis la galerie ne pouvait donc **plus jamais** être rattaché. Six des dix
projets de Noé ne servent aucun cap.

- **`type: 'choix-multiple'`**, le seul du hub : le panneau **ne se referme
  pas** entre deux coches — un menu qui se referme à chaque option obligerait à
  le rouvrir autant de fois qu'on veut de liens.
- **La pastille dit LEQUEL quand il n'y en a qu'un**, et les compte au-delà
  (« 2 objectifs ») : trois titres dans une pastille feraient une phrase.
- **Le menu ne montre que les objectifs de l'espace choisi** (correction de Noé)
  et **décoche ce qui sort de l'espace** quand on en change — sinon un lien
  invisible s'enregistrerait. C'est la règle de la tuile de capture, où « un
  projet devenu incohérent s'efface ». **C'est la seule dépendance entre deux
  champs d'un formulaire du hub**, d'où un branchement nommé dans `poserLeChoix`
  plutôt qu'un mécanisme général.
- **L'icône est une CIBLE** et non un maillon (correction de Noé) : un projet
  *vise* un cap.
- **L'enregistrement ACCORDE, il ne réécrit pas** (`accorderLesCibles`) : il
  retire les décochés, ajoute les cochés, et **ne touche jamais aux liens vers un
  JALON**, que la pastille n'offre pas. Effacer ce qu'un écran ne montre pas
  serait le pire des défauts : invisible au moment où il se produit.

**ET L'ÉCHÉANCE D'UN OBJECTIF EST DEVENUE OBLIGATOIRE** (décision de Noé, même
moment). La colonne reste nullable — rien ne casse pour les lignes anciennes —
mais le formulaire l'exige. Un cap sans date n'est pas un cap : c'est une
intention, et les intentions ont leur page dans perso, où justement rien ne se
mesure. **Le jalon garde la sienne facultative** : il découpe un objectif qui
porte déjà la date.

### 0.7 LES DÉCISIONS QUI ONT FAIT UN ALLER-RETOUR — NE PAS LES « CORRIGER »

C'est la section à lire avant de toucher aux tuiles d'ajout. Chacune de ces
formes a été essayée, puis renversée par Noé ; la remettre serait refaire le
chemin à l'envers.

| Ce qui a été essayé | Ce qui a été retenu, et pourquoi |
|---|---|
| La rangée de pastilles **en pied** de formulaire | **Sous le titre**, séparée par un blanc plus large. Elle est passée par le pied, puis par la tête (avant le texte), avant de se poser là. **Le blanc n'est pas du confort** : sans lui la vedette se noyait dans la rangée, et c'est ce qui l'avait fait remonter au tour d'avant. |
| Un **titre au-dessus** de chaque pastille | **Aucun titre.** Le libellé vit dans le `title` et le nom accessible — la parade déjà employée sur la ligne d'une habitude. |
| **Garder le titre** pour les trois régimes d'une période (ils disent tous « Normal ») | **Un point de couleur** à la place. Noé l'a tranché en le voyant : « t'as rajouté le rond de couleur, donc on peut enlever le titre aussi ». |
| Une pastille à **fond teinté** (14 %) | **Contour seul, fond vide** — le dessin de la pastille « P1 » de la capture, que Noé a montrée en photo. Cinq pastilles remplies font cinq taches ; cinq contours font une rangée. |
| Un **seul bleu mêlé au gris** pour la cadence d'une habitude | **Sept bleus différents** (202° → 227°, clarté 78 → 64 %). « Là c'est juste la saturation qui est modifiée » : mélanger une couleur à du gris n'en change pas la teinte. |
| Un **bandeau complet** sur l'accueil (titre, dates, phrase, bouton) | **Un bouton, et rien d'autre** : « Programmer ma semaine ». Trois lignes pour un seul geste. |
| La page nommée **« Programmer la semaine »** | **« Ma semaine »** — un seul nom dans le `<h1>`, l'onglet et le menu. Le verbe reste sur le bouton : un bouton dit ce qui va se passer, un titre nomme ce qu'on regarde. |
| La grille de « Ma semaine », **pure surface de placement** | **On y rouvre ce qui est posé** (§ 1.2). |
| Le vivier en **deux groupes titrés** (« Sans date », « Restées ouvertes ») | **Une seule liste**, les glissées en tête, **la date de leur ancien jour à droite** — elle dit ce que les titres disaient, sans coûter deux lignes. |
| **« Sans famille » en accent, « intendance » en gris** | **Inversé.** Le gris va à l'absence de choix, la couleur au choix. |

### 0.8 CE QUI A ÉTÉ VÉRIFIÉ, ET COMMENT

Tout dans le navigateur, **sur ses vraies données**, et remis dans l'état
d'avant à chaque fois — il n'y a pas de base de bac à sable.

- **Le glissement d'une tâche du vivier vers un jour** (elle atterrit dans la
  bonne colonne), **le glissement inverse** qui la déprogramme, et **la croix**
  qui la range sous « mises de côté » — celle-ci **survit à un rechargement**,
  donc elle est bien écrite. Le « Remettre » la rend au vivier.
- **La fenêtre de détail** sur « Ma semaine » : ouverture, « Modifier »,
  formulaire pré-rempli, enregistrement — la fenêtre se referme et la base garde
  les mêmes valeurs. **Et sur le calendrier**, sur un ÉVÉNEMENT, qui passe par
  la branche la plus fournie de `corriger` — c'est le test qui valide le
  déménagement du § 1.3.
- **L'horaire, en aller-retour complet** : 18:00 posé sur une tâche → écrit
  `18:00:00`, la barre affiche l'heure devant le titre ; rouvert → pré-rempli ;
  vidé → `NULL`.
- **Le rattachement d'un projet**, dans les deux sens : « Suivi de l'alternance »
  lié à « Laisser une com qui tourne sans moi », relu en base, puis délié et
  relu à zéro.
- **La largeur**, mesurée à 1728 px : `#vue` occupe 1728, le contenu 1632,
  **aucun débordement** sur les dix écrans du hub ni sur les deux sites.
- **La colonne du vivier** : `scrollWidth === clientWidth`, et les dix-sept
  croix tombent toutes à l'intérieur de la colonne, à 1400 px comme à 375.
- **Aucune erreur de console** sur les dix écrans, après chaque changement.

**CE QUI N'A PAS ÉTÉ VÉRIFIÉ, et il faut le dire :**
- **« C'est ma semaine » n'a jamais été pressé.** Il écrit une ligne dans
  `semaines` et **aucun écran ne permet de la retirer** : la presser en essai
  aurait supprimé la porte du dimanche soir de Noé. Le chemin d'écriture est
  inchangé, seule la date passée diffère.
- **Rien au doigt.** Le chemin tactile — choisir la tâche, puis toucher le jour —
  n'a été éprouvé qu'à la souris. C'est la leçon du 29 août sur le balayage : un
  geste tactile ne se vérifie pas en simulant des événements.
- **Les tuiles d'ajout des deux sites n'ont pas été ouvertes une à une.** Leurs
  ACCUEILS, eux, ont été regardés après la disparition des contours et après la
  suppression du plafond de largeur : les lignes du club et les tuiles
  d'objectif de Yuno se lisent bien. Mais les formulaires eux-mêmes — qui
  passent par le même `construireFormulaire` que le hub — n'ont été couverts que
  par le balayage d'erreurs.

### 0.9 LES PIÈGES PAYÉS, ET CEUX QUI SE REPRÉSENTERONT

- **`minmax(0, 1fr)` — quatrième fois.** La liste du vivier est une grille ; sa
  piste implicite vaut `auto`, c'est-à-dire la largeur MINIMALE du contenu :
  **315 px mesurés pour une colonne qui en fait 296**. La croix, au bout de la
  ligne, tombait hors du champ. Symptôme rapporté par Noé, pas vu par moi : ça ne
  se voit jamais sur l'écran large où l'on travaille.
- **`.bloc ul` et `.bloc li` habillent TOUTES les listes du hub** — colonne,
  carte, cadre, barre de couleur. Deux listes neuves s'y sont fait prendre le
  même soir : les chiffres du bilan s'empilaient (et leur `flex-basis` de 7 rem
  devenait une HAUTEUR de 105 px), les tuiles du vivier portaient deux cadres.
  **L'annulation se scope au type** (`.bloc li.vivier-tache`) : `.bloc
  li[data-espace]` pèse deux classes ET un type, et l'emporte sur deux classes
  nues.
- **Les écouteurs branchés APRÈS `await charger()`** n'existent pas pendant les
  treize requêtes de la page : elle s'affichait, les tâches étaient visibles, et
  les toucher ne faisait rien. **Squelette, écouteurs, données — dans cet ordre.**
- **Un `<summary>` ouvert par le navigateur ne lève pas le clavier sur iPhone** :
  l'événement `toggle` est mis en file, donc tiré du geste. On intercepte le clic,
  on ouvre soi-même, on donne le focus dans la foulée.
- **Le panneau d'un menu se faisait couper** par le bord de la tuile depuis que
  les choix sont en bas du formulaire. Il se retourne (`placerLePanneau`).
- **Extraire une fonction commune : vérifier l'ORDRE des deux copies.** `corriger`
  précédait `effacer` dans l'accueil, l'inverse dans le calendrier ; une découpe
  identique dans les deux fichiers a dupliqué du code mort dans le second.
  Rattrapé par relecture, `git checkout`, et une seconde passe.
- **Outillage — deux pièges qui font accuser le code à tort** : les coordonnées
  de clic du panneau ne sont **pas** dans le repère de la capture d'écran dès
  qu'une taille est émulée (facteur 2,27 mesuré) ; et **`navigate` vers la même
  URL avec un simple changement de `#` ne recharge pas** le document — les
  modules restent ceux d'avant, et l'on croit que le code ne marche pas. Les deux
  sont notés dans ma mémoire de travail.

## 0 ante quinquies. La session du 30 août (jour) — LE FCH PREND SA CHARTE, PERSO REFOND SES HABITUDES

**Trois commits poussés** — `94954d8` (le FCH), `69f8147` (les habitudes),
`9b37534` (la doc). Deux migrations appliquées en base :
`20260830120000_temps_fort_fch`, `20260830140000_emoji_habitude`.

La session s'est jouée en deux temps sans rapport l'un avec l'autre : d'abord la
**lecture du dossier FCH de Noé et de son Drive**, qui a fourni la plupart des
réponses que le site cherchait depuis le 7 août ; ensuite une **refonte des
habitudes** menée par petites corrections successives, dont plusieurs se sont
renversées en cours de route (le § 4.7 CI-DESSOUS — celui de cette
section-ci, pas celui du § 2 — à lire avant d'y toucher).

*La soirée du même jour a sa section à elle, § 2 : elle n'a rien à voir avec
celle-ci.*

### 0.1 LE DOSSIER FCH RÉPOND AUX QUESTIONS OUVERTES DU CAHIER DES CHARGES

Noé a donné accès à son dossier `~/Documents/FCH` (15 180 fichiers) et à son
Drive. Trois des quatre questions ouvertes de `fch-spec.md` § 9 y avaient leur
réponse. **Le club avait déjà écrit ce que le site essayait de deviner.**

**LES RUBRIQUES ÉDITORIALES.** Le spec proposait « avant-match, portrait de
joueur, coulisses… » — six rubriques inventées faute de mieux. L'arborescence
`Communication/Réseaux/` en donne d'autres, éprouvées sur trois saisons :
Programmation du week-end, Résultats du week-end, Présentation des catégories,
Trombinoscopes, Reprises, Licences, Calendrier, Saison & plannings, Bilans de
saison, Recrutement, Entente.

**Le chiffre qui justifiait le changement : 42 des 44 publications FCH ne
portaient AUCUNE rubrique.** Le champ n'était pas rempli parce qu'on ne
proposait pas les bons mots.

*Trois sorties, toutes de Noé* : les **anniversaires** sont des storys et ne
passent pas au calendrier éditorial (le projet et sa tâche à la quinzaine
restent — ~13 visuels par mois, la charge est réelle) ; le **joueur de la
semaine** désignait autre chose, hors réseaux ; le **MPP** (MonPetitProno × FCH)
n'est pas décidé pour cette saison.

**LE CALENDRIER DE LA SAISON**, neuf dates fermes, tirées de son affiche « Nos
Évènements 2026/2027 » : pétanque 26 sept · Tournoi Rose 17 oct · **goûter de
Noël 19 déc** · futsal 9–10 janv · loto 13 ou 20 févr · matinée saucisses 11 ou
18 avr · pétanque 12 juin · journée du club 26 juin. **Le goûter a été posé** —
c'était la seule des trois dates de son alternance absente de la base, et elle
tombe quatre jours après son objectif « laisser une com qui tourne sans moi ».

**LES PARTENAIRES.** Le Google Sheet « Listing entreprise 2026-2027 » (modifié
le jour même) porte **288 entreprises**, un tableau de bord à six états, et
**12 050 € sur les 26 000 visés** — cible chiffrée corrigée par Noé, le document
d'objectifs d'alternance du Drive étant celui de l'an dernier, donc obsolète.

**RECADRAGE DE NOÉ, et il est important** : *« les partenaires ne sont pas ma
mission principale au FCH »*. Son document de responsabilités le confirme —
la commission Partenaires est celle de **Lorenzo** ; Noé y tient **une seule
ligne** (« contribuer à leur visibilité »), tandis que la **Communication est SA
commission**, cinq axes et une quinzaine de missions. Ce qui reste son travail,
ce sont les **contreparties** — et Noé a précisé qu'elles se déduisent du
**pack** (le dossier partenaires en définit cinq), pas des notes du Sheet.

### 0.2 LA CHARTE OFFICIELLE REMPLACE LES COULEURS RELEVÉES À L'ŒIL

`CharteGraphiqueFCH.pdf` donne **trois rampes de cinq** — bleu, rouge, or — et
non trois couleurs. Le site travaillait depuis le 7 août sur des valeurs
relevées sur le logo, et devait donc **inventer** tous ses bleus intermédiaires
(`#1e47a8`, `#16337d`, `#3a5cba`, `#23499f`, `#0a102c`), dont aucun n'existe au
club. C'est ça le vrai gain : **on ne devine plus un bleu foncé, on prend celui
du club.**

Mesuré : la tuile passe au 3e barreau (`#324c8f`) et **se détache MIEUX** qu'avant
— 1,30:1 contre le fond en haut du dégradé au lieu de 1,18 ; 1,95:1 au pied au
lieu de 1,66.

**Gilroy remplace Clash Display et Instrument Sans sur le site**, et ne coûte
aucun octet : elle était déjà chargée par `css/yuno.css` en 400/500/600/700/900
— les cinq graisses de la charte — et son fichier Bold vient des ressources du
FCH depuis le 13 août. Geist Mono garde les compteurs (la charte ne donne pas de
chasse fixe). Bellandha reste dehors : c'est une anglaise de logo.

**`--erreur` ne bouge pas, et ce n'est pas un oubli** : ce n'est pas un jeton
d'identité, la charte n'en dit rien, et l'aligner sur le rouge du club ferait
tomber un message de formulaire de 4,7:1 à 2,0:1.

### 0.3 « LA SAISON » — la com du club est CYCLIQUE, et l'outil ne le savait pas

C'est le fait que le dossier a révélé : l'essentiel de la charge éditoriale du
club revient. Un bloc en tête de `#hermitage/creer` répond à « est-ce que ma com
tourne ? », question que le calendrier ne posait jamais.

**Il ne crée rien qu'il ne sache déjà** : deux séries hebdomadaires tournaient
depuis le 9 septembre — « Programmation de la semaine » (15 parutions) et
« Programmation foot à 5, 8 et entente » (13) — **sans qu'aucune ne porte de
rubrique**. Le mécanisme marchait, il était invisible.

**UNE RUBRIQUE PORTE PLUSIEURS RYTHMES**, tranché par Noé : les deux séries
ci-dessus sont toutes deux de la « Programmation du week-end ». La rubrique est
l'étage du dessus, les séries sont sa mécanique.

**LE HUB NE DIT PAS CE QU'IL NE SAIT PAS**, et c'est l'écran qui l'a montré : la
première version proposait de poser « Programmation du week-end » alors qu'elle
tournait déjà sous un autre nom. Le rapprochement ne peut se faire que sur la
RUBRIQUE — un titre libre ne se compare pas. Tant qu'une série est sans
rubrique, « ce qui manque » est une devinette : le bloc se tait et montre le
geste qui débloque.

`rubriquerSerie` (js/api.js) **écrit aux deux étages** — le modèle de la série ET
les occurrences à venir. Sans ça, 28 parutions déjà générées seraient restées
orphelines pendant seize semaines. Ce qui est passé ne bouge pas.

### 0.4 LES TUILES D'IDÉES, ET L'ACCUEIL DU SITE QUI REDEVIENT UN ATELIER

Trois demandes de Noé sur `#hermitage/creer`, **toutes en options et non en
règles communes** — `.pub-*`, `corpsPublication` et `construireAVenir` servent
aussi à Yuno, qui n'a rien demandé (vérifié à l'écran : son écran Créer est
identique) :

- **l'état devient un menu déroulant** — LA pastille du calendrier, extraite en
  `pastilleStatutPublication` et partagée. Elle sait ce que le bouton ne savait
  pas : sauter un cran, revenir en arrière ;
- **elle passe EN CREUX ici, et c'est une question de NOMBRE** : onze pastilles
  d'affilée, toutes au rouge de début de cycle, se lisent comme onze alertes ;
- **une seule parution par série** (39 tuiles → 11) ;
- **118 px → 77** par tuile.

**L'ACCUEIL DU SITE ÉTAIT À L'ENVERS**, et c'est la spec qui le disait : *« le
site est l'ATELIER, la page du hub est le BILAN — c'est la seule division qui
justifie deux écrans »*. Or le site n'affichait **aucune tâche**, ouvrait sur
trois tuiles d'objectifs et un formulaire d'ajout, et fermait sur les victoires.
Deux blocs de bilan, zéro travail — tandis que la page `#fch` du hub, elle,
avait un panneau « À faire ».

Nouvel ordre : ce qui approche · **à faire** · la com · le cap en tuile-porte ·
victoires repliées. **« Ajouter un objectif » a quitté l'écran** : un objectif
de fin d'alternance se décide trois fois par an, le formulaire pesait tous les
jours. Et la coupe par série ramène **25 tâches à 3**.

### 0.5 `#hermitage/club` ET LE TEMPS FORT

L'écran attendait son contenu depuis le 7 août, et c'était juste. Le dossier l'a
donné : les neuf commissions et leurs porteurs, la mission et les six valeurs,
les 16 créneaux d'entraînement, les huit chiffres du club. **En lecture seule.**

Les données vivent dans **`js/club-fch.js`, pas en base** : rien n'y change plus
d'une fois par an, une table aurait demandé une migration et un écran d'édition
pour des lignes que personne ne modifie. Même choix que `js/logos-clubs.js`.
*(`verifier-coquille.js` a attrapé l'oubli du fichier dans le cache — l'outil
sert.)* **Les événements n'y sont pas** : ils sont en base, les redire ferait
deux sources pour une date.

**`evenements.temps_fort` est une DÉCLARATION, et il a fallu le MESURER.** Les
sept événements FCH à venir — trois entraînements, une séance photo, trois temps
forts — étaient **indistinguables en base** : ni série, ni `avec_photos`, ni
présence d'un créneau ne les séparaient. Ne restait que le titre, et deviner sur
un titre libre est ce que le hub refuse. D'où la colonne, sur le motif exact de
`reunion_objet`.

**La pastille passe par un DRAPEAU de l'appelant** (`tempsFort: true`), comme
`reunion` — pas par `espaceInitial`, qui vaut `null` sur un site (un seul
espace, donc pas de choix d'espace). Mesuré : la pastille n'apparaissait jamais.
**C'est le site qui sait qu'il est le club.**

*Au passage : la pastille « Photos » teste `espaceInitial === 'photo'` et
n'apparaît donc pas non plus sur `#hermitage`, alors que le `CLAUDE.md` la dit
offerte au FCH. Défaut préexistant, non corrigé.*

### 0.6 PERSO — LES HABITUDES, REFONDUES EN SIX PASSES

Cette moitié n'est **pas commitée**. Elle s'est faite par corrections
successives de Noé, chacune arrivant pendant que la précédente était en cours.

**L'ÉMOJI** (migration `20260830140000`, 8 caractères au plus — un émoji composé
en occupe plusieurs). Facultatif. Sur le tableau de bord il **remplace** le nom ;
sur la page de gestion il le **précède**, parce qu'on y vient lire une cadence et
un pourquoi.

**LES HABITUDES ONT QUITTÉ L'ACCUEIL** — décision prise le soir même où elles y
étaient arrivées (§ 1 ante ter). Même mouvement que les objectifs la veille :
l'accueil porte ce qui est POSÉ, et **une habitude n'est posée de rien, elle
revient**.

**LA COLONNE DANS PERSO** : une ligne par habitude, le rond en premier tout à
gauche, **32 px par ligne** — la cible chiffrée par Noé est « 10 sans que ce soit
trop long », soit 320 px au lieu de 640. Deux mesures seulement (la semaine en
points, le prochain palier), **et aucun texte** : « le texte n'est pas nécessaire
une fois que je sais à quoi les chiffres correspondent ». Gain non prévu — **tous
les noms tiennent enfin en entier**, y compris sur 375 px.

**LA PAGE DES HABITUDES DEVIENT UN TABLEAU DE BORD** : quatre chiffres globaux,
une courbe de douze semaines, une sparkline par carte. `bilanDesHabitudes` et
`historiqueDeLHabitude` vivent dans `js/orientation.js`, éprouvées hors écran.

**LE COMPTE DEVIENT QUOTIDIEN pour les habitudes quotidiennes.** Une habitude
est quotidienne **quand sa cadence vaut 7** — pas de colonne nouvelle, le
formulaire écrit déjà « Tous les jours » sur cette valeur. La série compte alors
des JOURS, et un jour manqué fait −1. *Vérifié hors écran : 29 jours dont 2
manqués donnent 25, là où un compteur classique dirait 8.*

**« QUAND ÇA VIENT » N'EXISTE PLUS** : sans cadence, ni élan ni série — rien à
tenir, donc rien qui puisse se tenir. La cadence est obligatoire. Les habitudes
qui portent encore `NULL` ne disparaissent pas : elles vont dans un groupe **« À
régler »**, parce que les cacher les rendrait impossibles à corriger.

### 0.7 LES DÉCISIONS QUI ONT FAIT UN ALLER-RETOUR — NE PAS LES « CORRIGER »

C'est la section à lire avant de toucher à quoi que ce soit de ci-dessus.

| Ce qui a bougé | L'état final, et pourquoi |
|---|---|
| **Le dégradé du site FCH** | Passé à la rampe de la charte le matin, **remis à l'ancien** (`#0039a6 → #16337d → #0a102c`) le soir. **C'est la troisième fois qu'on y touche et qu'on le remet.** Cohérent : c'est le seul endroit du site où la couleur ne DÉSIGNE rien — elle éclaire. La charte nomme des aplats, et ce sont eux qui ont bougé. |
| **Les habitudes sur l'accueil** | Arrivées la veille au soir, **parties le lendemain soir**. Ne pas les y remettre. |
| **L'émoji** | Demandé « pour la page d'accueil » — l'accueil a perdu les habitudes entre-temps, l'émoji sert donc dans perso. La demande tient, sa destination a changé. |
| **La taille du rond** | 34 → 26 (matin) → **16** (soir). Le bouton, lui, n'a jamais bougé de 44 de large : le rond est ce qu'on VOIT, le bouton ce qu'on TOUCHE. |
| **Les stats de la colonne** | Phrase complète → « encore 9 avant 10 » → **chiffre nu**. Le sens est déplacé dans `title` et `aria-label`, pas perdu. |
| **Le pli de la page habitudes** | La règle disait *« sans ce pli, cinq habitudes feraient un tableau de bord, et un tableau de bord ne donne envie de rien »*. **Renversée** : Noé demande des stats et des courbes, il VEUT ce tableau de bord. La règle était juste tant que la page ne portait que des chiffres nus. |
| **« Quand ça vient »** | Conçu le 29 comme une cadence légitime, **supprimé le 30**. Ne pas le réintroduire. |

**Un arbitrage assumé, à rouvrir si l'usage le dit** : la cible tactile d'une
ligne d'habitude passe de 44 px de haut à **32**, au profit de la densité
demandée. Ce qui rend le compromis tenable : la largeur reste à 44 et **il n'y a
aucune autre cible sur la ligne**. Si Noé rate des lignes au doigt, c'est cette
décision-là qu'il faut rouvrir, pas la densité.

### 0.8 CE QUI A ÉTÉ VÉRIFIÉ, ET COMMENT

**Tout au navigateur, service worker vidé avant chaque contrôle** — sans ça on
teste la version d'avant, et le piège s'est présenté à chaque itération.

- **Onze vues parcourues** à chaque étape (les six du site FCH, les huit
  sous-vues de perso, l'accueil, `#taches`, `#calendrier`, Yuno, `#chemin`) :
  zéro erreur console **nouvelle**, la page ne déborde jamais horizontalement.
- **Deux tailles** : 375 px et 1100 px.
- **Les calculs éprouvés hors écran**, avec des faits factices — la série
  quotidienne, le bilan, la comparaison des unités.
- **Les gestes éprouvés de bout en bout, puis annulés** : une publication passée
  en « à programmer » et remise ; une habitude cochée puis décochée ; une cadence
  passée de 5 à 4 et **remise à 5**. *Les données de Noé sont exactement dans
  leur état de départ.*
- **Un rendu d'essai en DOM pur** pour juger la forme des graphiques : ses
  données sont à zéro, donc l'écran réel ne montrait que des barres minimales.
  **Rien n'a été écrit en base**, un rechargement l'efface.

### 0.9 LES PIÈGES PAYÉS, ET CEUX QUI SE REPRÉSENTERONT

**`.bloc ul` et `.bloc li` GAGNENT — trois fois de suite.** Ils habillent toutes
les listes d'un bloc et pèsent (0,1,1) ; une classe seule pèse (0,1,0) et **perd
en silence** — la règle s'écrit, se relit sans faute, et n'a aucun effet. Trois
symptômes : une tuile dont tout partait sur une ligne, une grille qui restait en
colonne, un filet collé au texte (0 px mesuré au lieu de 28). **Toute classe
posée sur un `ul` ou un `li` d'un `.bloc` s'écrit `.bloc ul.<classe>`** — la
convention existait (`.bloc ul.chiffres-cles`) mais n'était écrite nulle part.
Consignée dans `fch-spec.md`.

**`.perso-colonne` était un nom PRIS**, et il m'a coûté deux collisions : c'est
la colonne des sous-vues, que le script masque quand elle ne porte aucun
`[data-vue]` — mes colonnes disparaissaient entières ; et leur titre était un
`<h2>`, or le script masque le premier `h2` d'une vue seule. Renommées `.duo-*`,
titre en `<h3>`. **Le grep de trois secondes n'est pas facultatif.**

**Un champ « choix » ne se remplit pas en posant sa valeur** : il porte un input
caché doublé d'un bouton et d'un panneau. Écrire dans l'input laissait l'ancien
libellé à l'écran. On **clique l'option**, comme le ferait un doigt.

**`perso.js` n'appelait `brancherChoix` NULLE PART** — défaut préexistant, révélé
par le rapport de Noé « je ne peux plus modifier une habitude ». Conséquence :
cliquer « 4 fois » laissait la cadence à 3, **et le formulaire s'enregistrait
proprement avec l'ancienne valeur, sans erreur ni signe**. Touchait aussi la
famille d'une habitude et le statut d'un livre.

**Le menu à trois points était à `opacity: 0`** sur les nouvelles cartes : la
liste des conteneurs qui le révèlent au survol ne connaît que les tuiles du cap.
Il répondait au clic, on ne le voyait pas. **Sur la page des habitudes il est
désormais visible en permanence** — ailleurs c'est un geste de second plan, ici
modifier une cadence est la raison de venir.

**Mes propres coupes, deux fois trop larges.** Un remplacement par tranche a
emporté six définitions voisines (`construireBibliotheque`, `porte`,
`pointsDeLaSemaine`…), une regex en a emporté une autre (`fermerLaDuree`). Les
deux fois, le navigateur l'a dit tout de suite et git a permis de récupérer.
**Comparer l'ensemble des définitions avant/après est le contrôle qui manquait.**

**Les accents graves dans un commentaire HTML d'un gabarit — deux fois.**
`verifier-gabarits.js` les a attrapés les deux fois ; `node --check` ne les voit
pas. L'outil sert, il faut le lancer.

**Une leçon d'outillage** : j'ai deux fois failli conclure à tort depuis une
capture d'écran. Les sections des espaces déjà montés restent dans le DOM (il
faut filtrer sur la visibilité), et la fenêtre du navigateur intégré faisait
342 px alors que la capture en montrait 800 — un empilement que je croyais fautif
était correct. **Mesurer, pas regarder.**

### 0.10 UNE ÉTUDE DE MARCHÉ, HORS CODE

Noé a demandé une étude des applications comparables (habitudes, journal,
lecture). Publiée en artefact : **[Le marché du suivi de
soi](https://claude.ai/code/artifact/f43567a1-9ca5-41e2-a02f-431dd16dba0c)**.

**Le résultat qui compte pour la suite** : sur le point le plus délicat, le hub
est **devant le marché**. Tous les concurrents résolvent la série cassée par le
*gel de série* — un stock de jokers, tout ou rien. L'élan qui décroît et la série
qui recule d'un cran sont plus fins, et cette mécanique n'apparaît nulle part
ailleurs. **Ne pas aller chercher chez les autres ce qui est déjà mieux ici.**

Et la **grille annuelle façon GitHub**, forme dominante du marché, confirme le
refus de Noé : elle affiche les manques avec la même précision que les faits.

Quatre pistes en sortent, classées dans l'artefact — la première étant de
**croiser l'humeur et les habitudes** (les trois ingrédients existent déjà, rien
à stocker).

## 0 ante sexies. La session du 29 août (soir) — PERSO DEVIENT UN ESPACE VIVANT

**Quatorze commits, tous poussés et déployés.** Cinq migrations appliquées
(`etapes_projet`, `post_de_match` et son correctif d'index, `habitudes`,
`bibliotheque`, `journees`). `CLAUDE.md`, `docs/yuno-spec.md`,
`docs/orientation-spec.md` et cet état des lieux mis à jour. La coquille est
passée en **v9**.

**La session s'est jouée en deux moitiés.** La première a corrigé le hub là où
il mesurait faux ou se laissait mal prendre en main ; la seconde a construit,
sur demande de Noé, tout ce qui manquait à l'espace perso pour qu'il serve à
autre chose qu'à ranger.

### 0.1 L'AVANCÉE D'UN PROJET NE SE COMPTE PLUS EN TÂCHES

La phrase de Noé : *« l'avancée des projets ne doit pas être complètement liée
aux tâches, ce n'est pas ça qui dit que c'est fini ou non car des tâches
s'ajoutent petit à petit. »*

**Ses données ont réglé la question, et le défaut mentait dans les DEUX sens** :

| Projet | Ce qui s'affichait | Ce qui était vrai |
|---|---|---|
| Deuxième dossier | **100 %** (3 tâches sur 3) | actif, 25 h annoncées — il commençait à peine |
| Album du club | 7 % (1 sur 14) | il **reculait** à chaque tâche écrite |

Un dénominateur qui grandit à l'usage ne mesure rien, et celui-là punissait le
geste même que le hub veut encourager : noter ce qu'on a à faire.

**D'où une CASCADE** (`avanceeDuProjet`, js/orientation.js) : les étapes
franchies, sinon la charge consommée, sinon un pointillé. Les deux premières ont
le même mérite — **leur dénominateur s'écrit une fois, à la création**. Le
dessin dit laquelle on regarde : des marches se franchissent, une barre se
remplit. Les deux écrans qui la montrent (galerie de `#objectifs`, rail de
l'accueil) la lisent pareil.

Trois garde-fous portés par le calcul, pas par l'écran :
- **l'état posé passe devant tout** — un projet `termine` a sa jauge pleine ;
- **un projet « à l'année » ne se mesure pas**, même avec des étapes : il n'a pas
  de ligne d'arrivée ;
- **le silence des durées n'est pas un zéro** — une charge dont aucune tâche
  faite ne porte de durée retombe sur le pointillé et dit « 25 h, aucune durée
  notée ». Afficher « 0 h sur 25 h » prétendrait que rien n'a été fait.

**Table neuve : `projets_etapes`**, aux colonnes de `jalons` — c'est le même
motif un étage plus bas. Sans échéance en revanche : une étape découpe le
TRAVAIL, pas le calendrier. Franchir une étape écrit une victoire.

**Le mouvement vit à côté de l'avancée**, jamais à sa place : « 3 faites cette
semaine », « rien depuis 12 j ». Et **la naissance n'est pas du mouvement** —
« Posé il y a 2 j » ne s'affiche que dans le détail, jamais sur une tuile ni sur
le rail (correction de Noé : six de ses dix projets l'affichaient, et une ligne
identique partout ne dit plus rien).

### 0.2 UN MATCH DE YUNO PROGRAMME SON POST

Demande de Noé : *« après chaque évènement match yuno, il faut programmer un post
sur le match à J+1. »* C'est la troisième chose que le hub pose lui-même à partir
d'un événement — et **la première qui ne soit pas une tâche**.

**La règle du 29 août au matin s'élargit d'un mot** : « ce qu'il a DÉCLARÉ
devient une VRAIE LIGNE » (et non plus « une TÂCHE »), qui prend la forme de ce
qu'elle est. Du travail à cocher devient une tâche, une parution devient une
publication. Le partage ne bouge pas : une déclaration donne une ligne qu'on
manipule, une déduction donne une phrase à laquelle on répond.

`poserLesTachesDEvenement` s'appelle désormais **`poserCeQuUnEvenementFaitNaitre`**
— elle ne pose plus seulement des tâches, et un nom qui ment est un défaut à part
entière. Détail complet dans `yuno-spec.md`.

**Un piège de schéma, à retenir** : l'index unique qui rend le rattrapage
rejouable doit être **COMPLET et non partiel**. Un index partiel semblait plus
propre — les publications manuelles portent toutes un `evenement_id` nul — mais
`ON CONFLICT` ne peut pas s'y appuyer sans en reprendre le prédicat (Postgres
répond 42P10), et il n'y avait rien à protéger : dans un index unique, NULL
n'entre jamais en conflit avec NULL.

### 0.3 L'ORDRE DES MARCHES SE CHANGE — ÉTAPES ET JALONS

Demande de Noé, d'abord pour les étapes puis pour les jalons. « Monter » et
« Descendre » vivent dans le menu discret, **pas dans un glisser-déposer** : le
geste se fait au doigt comme à la souris, s'atteint au clavier, et réordonner
est rare — on le fait quand on pose le découpage.

- **Le menu reste ouvert** après un déplacement : trois rangs = trois appuis, pas
  neuf. Il est attaché à l'identifiant, pas à la position, donc il suit.
- **`reordonnerEtapes` RENUMÉROTE la liste entière** au lieu d'échanger deux
  valeurs : `ordre` naît de la longueur de la liste, donc une suppression laisse
  un trou et deux lignes peuvent porter le même numéro — un échange de deux
  valeurs jumelles n'aurait alors rien changé.
- **Une seule mécanique pour les deux étages** (`deplacerDans`, js/objectifs.js).

### 0.4 LE BALAYAGE ENTRE ONGLETS — quatre passes, et une leçon de méthode

Demande de Noé : *« pouvoir slider, essentiellement sur téléphone, pour passer
d'un onglet à un autre, EN PLUS de la possibilité d'appuyer sur leur boutons. »*
Le geste s'ajoute, il ne remplace rien.

**Il a fallu quatre corrections, et chacune a appris quelque chose** :

1. **« Un slide me fait sauter deux crans. »** Entre le relâchement et la
   navigation s'écoule l'animation ; un second balayage repartait du MÊME onglet.
   Le verrou se lève APRÈS la navigation.
2. **« Le slide n'est pas fluide du tout. »** La page ne suivait pas le doigt —
   et **c'est ça qu'on lit comme « pas fluide », pas la durée de l'animation,
   l'absence de prise.** L'écran suit maintenant à 90 %, plafonné à 26 %, et
   s'estompe à mesure qu'il s'éloigne.
3. **« Que je puisse slider depuis partout, actuellement ce n'est que aux
   extrémités. »** C'était ma propre garde : elle refusait le geste dès qu'un
   défileur horizontal se trouvait sous le doigt, or le rail des projets et la
   grille de la semaine occupent le milieu de l'écran. **La règle juste est celle
   des carrousels imbriqués** : un défileur ne garde le geste que s'il peut
   ENCORE défiler de ce côté-là.
4. **« Ça ne fonctionne pas sur téléphone. »** Il avait raison, et **mes essais
   avaient tort** : ils simulaient les événements en JavaScript, donc le
   navigateur n'y participait pas — or c'est lui qui décidait de tout. Sans
   `touch-action: pan-y`, il annule le pointeur dès qu'il croit à un défilement.

> **LEÇON À NE PAS REPERDRE : un geste tactile ne se vérifie pas en dispatchant
> des PointerEvent.** Neuf cas étaient « au vert » sur une preuve qui n'en était
> pas une.

Deux défauts trouvés en cherchant celui-là :
- le verrou se levait par `requestAnimationFrame`, **qui ne s'exécute pas quand
  la page est masquée** — écran verrouillé, application en arrière-plan : il
  serait resté posé pour toujours. Il se lève par un délai ;
- un `pointercancel` sur un geste déjà franc le mène désormais à son terme.

**Et la barre d'onglets colle enfin.** Elle était `position: sticky` depuis
toujours et ne collait pas : **un élément collant est borné par son PARENT**, et
elle était enfermée dans `.haut`, haut d'une centaine de pixels. Mesuré : à
600 px de défilement, elle se trouvait à −553. Enfant direct de `#app`, elle
colle sur toute la page.

### 0.5 LES HABITUDES — trois mesures dont aucune ne peut s'écrouler

Demande de Noé, en deux temps. D'abord : *« garder une routine et me motiver à la
garder, mais sans être trop strict — il y aura forcément des jours où je ne
pourrai pas. »* Puis, **devant une première maquette qu'il a écartée** (sept
points gris, les sept derniers jours) : *« ça ne me donne pas envie de les
faire… propose-moi des stats comme si j'étais dans un jeu, mais en restant sain
pour que ça ne s'écroule pas à la première fois que j'en saute une. »*

**Les deux moitiés ne se contredisent pas** : ce qui écroule une habitude, ce
n'est pas l'enjeu, c'est le TOUT OU RIEN.

| Mesure | Pourquoi elle ne s'effondre pas |
|---|---|
| **l'élan** (0–100) | monte à chaque pratique, perd 2 par jour : une pratique répare trois jours, une semaine vide coûte 14 points |
| **la série** | compte les SEMAINES tenues, et **recule d'un cran** au lieu de tomber à zéro |
| **le cumul** et ses paliers | ne redescendent jamais, et le prochain est toujours proche |

**Éprouvé hors écran avant tout écran**, sur le cas qui décide de tout : douze
semaines dont une sautée donnent une série de **9** là où une série classique
dirait **3**, et l'élan passe de 98 à 95. Cadences 3 et 5 tenues aussi longtemps
donnent toutes deux 98 — la normalisation tient (le gain vaut 28 / cadence).

- **Une cadence NULLE veut dire « quand ça vient »** : ni élan ni série, seulement
  le cumul.
- **Aucun rouge, aucun taux, aucun jour manqué compté.** Les mots vont de
  « solide » à « en sommeil ».
- **Les cinq amorcées sortent de SES intentions**, pas d'une liste générique.
  « Vivre de la joie, de l'espoir, de la simplicité » n'en est PAS une et ne doit
  pas le devenir : c'est l'intention-mère, celle qui juge les autres.

### 0.6 LA BIBLIOTHÈQUE, LES JOURNÉES

**La bibliothèque** (`livres`, `livres_seances`, `livres_citations`) : *« un
espace qui m'encourage à lire »*. Le mot est ENCOURAGER, pas mesurer — donc **pas
d'objectif annuel, pas de quota**. « 24 livres cette année » transforme la
lecture en course et pousse à choisir des livres courts. Le rythme se compte **par
jour de lecture**, jamais par jour de calendrier. « Reposé » et non
« abandonné ». Les pages lues sont la SOMME des séances, jamais une colonne à
part. **Noter des pages coche l'habitude de lecture**, et l'habitude concernée se
déclare elle-même (`habitudes.automatique`).

**Les journées** (`journees` : jour, mot) : *« un bilan quotidien, avec une page
par jour qui est construite et sur laquelle on peut revenir ».* Elle **se lit
plus qu'elle ne se remplit** — le hub connaît déjà tout ce qu'elle montre. Une
seule chose s'y écrit, « ce qui a compté », et elle s'enregistre quand on quitte
le champ : lui demander un bouton la ferait ne jamais s'écrire. **La relecture**
la ferme — une victoire d'il y a un mois, trois, six ou un an, sinon une
intention ; **elle ne tire pas au sort**, le jour détermine le choix.

### 0.7 PERSO DEVIENT UN TABLEAU DE BORD

Demande de Noé : *« les critères sont un peu les mêmes que pour la page
d'accueil, des données qui évoluent sur lesquelles on a une action à faire. »*

**Ce critère trie dans les deux sens** : restent l'humeur, les habitudes, le
livre en cours, le prochain rendez-vous, le mot du jour. **Partent les
intentions**, la bibliothèque entière, l'historique des journées, la courbe des
30 jours, les victoires — chacune vers sa page. Le menu passe de quatre à **sept
sous-pages**.

C'est le même mouvement que l'accueil la veille, quand les objectifs l'ont
quitté. **Mais une intention revient, RELUE**, une seule, en pied : c'est ce qui
distingue ce tableau de bord d'un second accueil.

### 0.8 LES DERNIÈRES CORRECTIONS DE FORME

- **Les habitudes sortent de la tuile « Aujourd'hui »** (*« elles ne doivent pas
  être dans la tuile des tâches, évènements… et là ça prend trop de place »*).
  Deux défauts en un : **le rangement** — cette tuile porte ce qui est POSÉ au
  calendrier, or une habitude n'est datée de rien, elle revient — et **la
  place**. Elles deviennent des **jetons ronds posés à même le fond**, sans
  carte : rien d'autre dans le hub ne ressemble à ça, et c'est ce qui dit sans un
  mot qu'elles ne sont pas de la même nature. 110 px → 56. Ronds ramenés de 34 à
  26 px à sa demande ; la cible tactile reste portée par le jeton entier.
- **Cinq éléments au plus par jour dans « Ta semaine »**, avec un « +N » qui
  ouvre le jour. **Le jour ouvert seul n'a pas de limite** — et ce n'est PAS
  réglé en JavaScript : ouvrir un jour ne redessine pas la grille, il n'en change
  que les largeurs de colonnes pour que le navigateur anime le passage. Tout est
  dans le DOM, et deux règles CSS décident (`.cal-au-dela`).
- **La semaine raccourcit de 131 px** (332 → 201). Le plancher de 20 rem de
  `.cal-ligne` datait du temps où la grille montrait tout ; il ne produisait plus
  que du vide. Onze rem sur l'accueil, le contenu décide au-delà. **Le calendrier
  plein écran garde ses 20 rem** : il ne plafonne rien, on y va pour voir.

### 0.9 CE QUI A CHANGÉ D'AVIS EN COURS DE ROUTE — à ne pas « corriger »

- **Le lendemain qui va avec** (réserver un temps calme après une sortie) a été
  proposé et **refusé** : *« je ne pense pas que je noterai mes sorties perso,
  j'ai envie que ça reste quelque chose de facile. »* Ne pas le reproposer.
- **Le carnet d'avant-séance** (noter ce qu'on veut aborder au rendez-vous psy) :
  **refusé pour le moment**, sans fermer la porte.
- **La première forme des habitudes** (sept points gris) a été écartée pour une
  raison précise — elle décrivait sans rien mettre en jeu. Ne pas y revenir en
  croyant simplifier.
- **La série classique** a été explicitement rejetée : c'est le tout ou rien qui
  écroule, pas l'enjeu.

### 0.10 CE QUI A ÉTÉ VÉRIFIÉ, ET COMMENT

- **Hors écran** : la cascade d'avancée, l'élan, la série, le cumul, la
  relecture — sur des jeux de données construits, avec les chiffres recalculables
  à la main. L'algorithme de déplacement des marches sur ses six cas.
- **Dans le navigateur, en vrai** : les étapes (poser, franchir, réordonner,
  supprimer), le post de match (né en base, puis refusé une seconde fois par la
  contrainte), les habitudes (cocher depuis les deux surfaces, écriture en base),
  la bibliothèque (livre, +10, citation, rythme), les journées (navigation, mot,
  relecture), les huit vues de perso, le plafond de la semaine (5 puis 10 une
  fois le jour ouvert), la hauteur de la grille.
- **Le balayage** : onze cas, dont les deux sens, les deux bords, le rail au
  début et au bout, le menu ouvert, la tuile de capture. **Mais tous simulés** —
  voir la leçon du § 1 ante quater, point 4.
- **Toutes les données d'essai ont été retirées** : `habitudes_faits`,
  `livres`, `livres_seances`, `livres_citations`, `journees` sont vides, les
  étapes d'essai supprimées, l'ordre des jalons de « Laisser une com » remis
  comme il était (1 à 6, relu en base).

## 0 ante septies. La session du 29 août (jour) — L'ACCUEIL REFONDU

**Un commit, poussé.** Deux migrations appliquées (`accueil_suites`,
`taches_origine`, plus un correctif d'index). `CLAUDE.md`,
`docs/orientation-spec.md` et cet état des lieux mis à jour.

**La session est partie d'une question, pas d'une liste** : *« il faut qu'on
repense la page d'accueil dans son ensemble »*, avec sept défauts nommés et un
objectif. Elle s'est jouée sur **deux pages visuelles publiées et corrigées
quatre fois** avant qu'une ligne de code soit écrite, puis en implémentation
guidée à l'œil — Noé regardait, disait « trop clair », « trop d'espace », « pas
fonctionnel », et la forme se refaisait.

### 0.1 LA RÈGLE, et elle vaut plus que tout le reste

Noé l'a formulée en corrigeant ma proposition de « suites » — un bloc unique qui
mélangeait préparations et bilans :

> **Ce qu'il a DÉCLARÉ devient une TÂCHE. Ce que le hub DÉDUIT devient un MESSAGE.**

Ce n'étaient pas une chose mais deux, qui ne se traitent pas pareil. **Avant**
l'événement, la préparation est du travail — donc une tâche. **Après**, le bilan
est une question — donc un message auquel on répond. Aucun mot ne pouvait
couvrir les deux, et c'est pour ça que « Les suites » ne marchait pas.

Trois conséquences qui ne se défont pas sans la défaire :

- **Un cercle se coche, une porte emmène.** Deux gestes ne portent jamais le
  même signe.
- **La préparation naît à J−2, le tri à J+1**, en VRAIES lignes de `taches` —
  elles se cochent, se reportent, portent une durée, et « Le temps » les compte.
- **L'espace perso n'en produit jamais.** « RDV Psy » est passé sans être marqué
  vécu, exactement comme le match, et il ne doit rien.

### 0.2 Ce que la page porte maintenant

Dans l'ordre : **ligne de tête** (salutation contextuelle + humeur, 126 px → 47)
· **bandeau de l'après** (un seul, le plus récent, trois portes) · **tuile
Aujourd'hui** (à faire · à publier · rendez-vous · ce que je te propose) ·
**Ta semaine** (jours passés estompés, titres sur deux lignes) · **Projets en
cours** en colonne de droite, en tuiles qu'on fait glisser.

Le détail de chaque bloc est dans `CLAUDE.md`, § « L'accueil ». Ce qui suit ne
garde que ce qui ne s'y lit pas.

### 0.3 LES DÉCISIONS QUI ONT FAIT UN ALLER-RETOUR

**Ces sept-là ont été posées puis renversées dans la journée.** Une session
future qui les « corrigerait » referait un chemin déjà parcouru.

**1. « Réduire le nombre de pages » — mon erreur, inversée par Noé.** Ma
première proposition compressait le hub. Il a retourné le raisonnement : *« je
veux continuer d'être riche en page… mais ces pages-là doivent être plus
difficiles d'accès car elles sont le fruit d'une envie »*. C'est la règle des
deux rangs, née la veille et confirmée ici.

**2. La ligne de capture « Noter une tâche » : ajoutée, retirée.** Noé : *« il
n'est pas fonctionnel selon moi »*. **J'ai diagnostiqué faux** — j'ai affirmé
qu'un formulaire à un seul champ ne se soumet pas à Entrée, alors que la règle
HTML dit l'inverse (elle ne s'annule qu'à partir de DEUX champs sans bouton
d'envoi). Noé : *« si entrée marche mais ça ne me servira pas »*. Elle part donc
pour son inutilité, pas pour un défaut. **Ne pas la remettre.**

**3. Les propositions : à droite, puis sous la journée.** Elles gênaient en tête
de page, je les ai passées en colonne de droite le matin ; Noé les a ramenées
dans le fil, *« à la suite des tâches à faire, à publier, évènements »*. C'est
leur vraie place : une candidate se lit une fois qu'on a vu ce qui est déjà posé.

**4. Le fond de la tuile : trois valeurs.** `#121415` (plus sombre que la page —
elle s'enfonçait), `#1c1f20` (trop clair), enfin **`#191c1d`**. La borne à ne
jamais franchir : *elle reste plus claire que la page*.

**5. Les deux colonnes de la journée : supprimées, rendues.** Elles débordaient
à 1000 px ; j'ai repoussé le point de rupture, ce qui les faisait fusionner. Noé
a refusé — **je réglais l'étroitesse en supprimant le vis-à-vis, or c'est le
vis-à-vis qu'on voulait.** La bonne variable était la largeur de la colonne des
projets (300 → 220 px entre 960 et 1200), pas le moment où elle apparaît.

**6. Le nom de l'espace sur une tuile de projet : réduit trois fois**, jusqu'à
0,5 rem avec l'écartement monté à 0,14 em. C'est le plancher : en dessous, la
bonne réponse sera de retirer le mot et de garder la pastille.

**7. « Ce que je te proposerais » → « Ce que je te propose ».** Le hub propose.

### 0.4 LE FCH EST BLEU — l'exception devenue règle

Noé : *« la couleur du fch doit être le bleu, non le rouge »*. C'était la
**quatrième** demande : le calendrier et « Ta semaine » le 25 août, `#objectifs`
le 27, ici le 29 — toujours pour la même raison, *posé en aplat, le rouge du
club se lit comme une alerte, or le hub n'en a pas*. J'ai retourné la
déclaration de base et supprimé les trois surcharges.

**Ce que ça coûte** : le rouge était la seule couleur de ce nom dans la palette.
En bleu, la paire la plus proche devient FCH (212°) et perso (256°) — 44°
d'écart. `--club-fch-rouge` reste défini **sans aucun emploi**, comme seconde
couleur du club.

### 0.5 Ce qui a été vérifié, et comment

- **Les deux tâches automatiques**, sur trois événements créés puis supprimés :
  « Préparer » à J−2, « Trier les photos » à J+1, et **rien pour le perso** bien
  qu'il ait « photos » coché. **Trois ouvertures d'affilée : toujours une seule
  de chaque** — le rattrapage est rejouable.
- **Le bandeau** : « Clermont – Sochaux » puis, après « pas maintenant »,
  « Réunion CA » avec sa propre phrase et sa propre porte. Le lien suivi jusqu'à
  la fiche.
- **Le report et le menu**, sur une tâche créée pour ça : échéance au lendemain
  en base, priorité passée à 1, puis suppression.
- **La pastille « Photos »** sur les quatre espaces : visible au FCH et chez
  Yuno, cachée pour la formation et le perso.
- **Le glissement du rail** : la tuile centrée passe de la première à la
  troisième, le point actif suit.
- **`projetsEnCours` hors écran**, sur des projets fictifs : actif avec tâches,
  actif sans tâche, à l'année, idée, terminé — seuls les actifs sortent, et un
  projet créé le 1er juillet remonte en tête à 59 j.
- **Les largeurs**, à 375, 1000 et 1466 px, à chaque changement de mise en page.

### 0.6 Les défauts trouvés en chemin

- **`.barre` était déjà pris** par la barre de progression de la formation :
  la barre d'onglets héritait de `height: 6px` et `.barre span` peignait les
  trois traits du menu en un bloc. Deux défauts pour une collision de nom.
- **`min-width: auto` sur un élément de grille — TROIS FOIS** : la bande
  d'onglets, la colonne des projets (580 px dans un parent de 343), les deux
  colonnes de la journée (83 px hors de la tuile). Consigné en convention.
- **`ON CONFLICT` ne vise pas un index partiel** : PostgREST ne sait pas répéter
  le prédicat. L'index est passé en complet — deux NULL ne se heurtent jamais.
- **Une case à cocher ne peut pas être la source d'une pastille** : elle vaut
  « oui » cochée ou non, et le libellé affichait « oui » en permanence.
- **`data-si-espace` ne comprenait qu'une valeur** ; « Photos » en vaut deux.
- **Retirer `.bloc` d'un conteneur casse les listes de tâches** : elles sont
  habillées par `.bloc .liste-taches-pleine`. La tuile de la journée le garde.
- **Les deux portes du bandeau ne marchaient pas telles quelles** : le FCH
  attendait l'id d'une fiche, Yuno envoyait l'id vers `feuilleOuverte`. Les deux
  sites résolvent maintenant un id d'événement.

### 0.7 Ce qui a été écrit dans SES données

**Une seule chose reste** : l'humeur du jour (niveau 4), posée en vérifiant le
repli de la ligne de tête. Tout le reste a été nettoyé — trois événements
d'essai, deux tâches d'essai, un refus de bandeau. **90 tâches au départ,
90 à l'arrivée.**


## 0 ante octies. La session du 28 août (soir) — la navigation à DEUX RANGS

**Rien n'était commité en arrivant** : l'état des lieux du matin et
`yuno-spec.md` attendaient encore. Ils partent avec cette session.

**Le point de départ n'était pas une demande de forme, c'était une question de
structure** : « beaucoup d'informations en lien, beaucoup de données — comment
faciliter le lien entre les choses sans surcharger les pages ». La réponse a été
cherchée à trois, sur une page visuelle publiée et corrigée quatre fois avant
qu'une ligne de code soit écrite.

### 0.1 LA RÈGLE, et elle vaut plus que tout le reste de la session

C'est Noé qui l'a formulée, en corrigeant une première proposition qui
réduisait le nombre de pages :

> *« L'objectif n'est pas de réduire au maximum le nombre de pages, au
> contraire. Je veux continuer d'être riche en page, avec beaucoup de détails.
> Mais ces pages-là doivent être plus difficiles d'accès car elles sont le fruit
> d'une envie, d'un besoin ressenti, tandis que ce qui doit se voir tout de
> suite est le fruit de rien. »*

**Le coût d'accès d'une page est proportionnel à l'intention qu'il faut pour la
vouloir.** Quatre rangs :

| Coût | Ce qu'on y met |
|---|---|
| 0 geste | l'accueil — la journée, les pistes, la semaine, le cap gravé |
| 1 geste | les onglets — accueil, perso, calendrier |
| 2 gestes | le menu — six grands titres |
| 3 gestes | la flèche — les sous-pages, en accès direct |

**Ce que ça débloque, et c'est le point que la première proposition avait
manqué** : ce n'est pas une économie, c'est de la place. L'accueil portait tout
parce qu'il n'y avait nulle part où poser le reste. Dès qu'un second rang
existe, les pages du dessus peuvent maigrir **et** les pages du dessous peuvent
être aussi denses qu'on veut.

**Une chose que le menu ne fait PAS, et qu'il ne faut pas lui ajouter.** La
première version perçait les deux sites — « Le vivier » de Yuno à deux clics au
lieu de quatre. Noé l'a retirée :

> *« C'est normal qu'il soit long à accéder depuis le hub car ce n'est pas
> l'objectif, c'est indépendant. Si je clique sur le hub ce n'est pas pour
> atteindre le site Yuno et tout ce qu'il contient. »*

Chaque espace n'offre donc que **sa porte**, jamais les écrans qu'il y a
derrière. C'est aussi ce qui a fait sortir « son éditorial » du menu : les
38 idées du FCH et les 18 de Yuno vivent sur leurs sites.

### 0.2 La barre — trois onglets centrés, le menu à gauche

`Accueil · Perso · ▦` au milieu, les **trois barres horizontales** tout à
gauche. Les trois bilans d'espace et « Le cap » ont quitté la barre : les
ouvrir, c'est déjà avoir décidé quelque chose.

**Perso reste, et il est aussi dans le menu.** C'est voulu : on l'ouvre sans y
avoir pensé, mais ses quatre pages doivent s'atteindre comme celles des autres
espaces. Le hub existe pour servir Noé — la vie hors espaces ne passe pas après
les espaces.

**La barre est une GRILLE À TROIS COLONNES**, pas un rang. La troisième est vide
et fait exactement la largeur de la première : sans ce contrepoids, les onglets
seraient centrés dans la place qui *reste*, donc décalés vers la droite de la
largeur du bouton. C'est un centrage optique, il se paie en grille. Mesuré :
422 contre 423 à 845 px, 188 contre 188 à 375 px.

**Le bouton vit HORS de la bande qui défile.** C'est la leçon de la pastille
famille, apprise le 28 au matin : une chose en queue de bande n'existe pas.

### 0.3 LE DÉFAUT QUI EXPLIQUAIT « elle est pas belle » — une collision de nom

Noé : *« refais-moi la barre d'onglets, là elle est pas belle, trop petite, et
mets bien 3 barres horizontales »*. Il ne réagissait pas à un choix de forme,
**il voyait un bug** :

`.barre` était **déjà pris** — c'est la barre de PROGRESSION de la formation
(`js/formation.js`), déclarée plus bas dans la feuille, donc gagnante. La barre
d'onglets héritait de `height: 6px`, du fond `--accent-doux` et d'un
`overflow: hidden` ; et `.barre span` peignait les trois traits du menu en un
seul bloc d'accent haut de 100 %. **Deux défauts pour une seule collision.**

Elle s'appelle `.barre-onglets`, et le commentaire de `.bouton-menu span` garde
la trace pour qu'on ne refasse pas le chemin.

**Un second piège du même genre, trouvé en mesurant** : `aspect-ratio: 1` sur
l'onglet du calendrier déduisait sa hauteur de sa LARGEUR, donc du rembourrage
horizontal des onglets. Passé celui-ci à 24 px, l'icône a pris 66 px de côté et
a poussé toute la rangée avec elle. Elle a maintenant une largeur fixe, et le
sélecteur est **scopé à `.navigation`** — donc au hub seul : `ongletCalendrier`
sert aussi aux barres de Yuno et du FCH, qui ont leurs propres règles.

### 0.4 Les onglets — quatre signes pour dire lequel est actif

Réglé en quatre allers-retours avec Noé, chacun corrigeant le précédent :

1. plus grands (24 px de rembourrage) → **trop d'espace entre les onglets**
2. écart de la bande 8 → 4 px → **toujours trop**
3. le vrai coupable était le rembourrage resté à 24 px sur grand écran → 12 px
4. la graisse : 500 au repos → **« un peu plus gras »** → 600

État final : **Gilroy**, actif 17 px / 700, repos 14 px / 600, plus le fond
plein et l'encre inversée. **Quatre signes à la fois**, et ils glissent ensemble
en 180 ms.

**Pourquoi Gilroy et pas Instrument Sans** : celle-ci est déclarée de 400 à 600,
demander 700 la faisait clamper — l'écart plafonnait à 500/600 et ne se voyait
pas. Gilroy porte un vrai 700, et ses deux fichiers sont déjà déclarés
(`css/yuno.css`) et en cache : aucun fichier de plus.

**LE CENTRAGE VERTICAL — un réglage optique, pas une erreur.** Noé : *« le texte
bien centré au milieu de la pastille, actuellement il paraît un peu plus vers le
haut »*. La cause est réelle : `align-items: center` centre la LIGNE, or une
ligne réserve sous elle la place des jambages — et aucun de ces mots n'en a.
D'où `padding: 0.24em … 0` : le contenu descend de la moitié, soit 0,12 em.
**En em et non en pixels**, pour que la correction grandisse avec l'onglet
actif. Vérifié en agrandissant la pastille cinq fois avec son axe tracé en
rouge ; l'axe passait dans le tiers supérieur du mot, il passe maintenant au
milieu de l'encre.

Deux pièges écartés là aussi : la règle du grand écran utilisait le raccourci
`padding`, qui remettait le haut à zéro — elle est passée en `padding-inline`,
sinon le mot serait remonté **sur ordinateur seulement**, le genre de défaut
qu'on ne voit jamais en testant sur téléphone. Et l'onglet du calendrier garde
0 : une icône n'a ni ligne de base ni jambage.

### 0.5 Le menu — une colonne, six grands titres

Forme arrêtée par Noé après une première version en deux colonnes avec des
sous-textes : *« enlève les sous-textes, garde juste le titre, tout doit être
sur la même colonne »*. Le mot mène à la page, **la flèche** déplie ses
sous-pages. Une rubrique sans sous-page n'a pas de flèche — une flèche qui ne
s'ouvrirait sur rien serait un mensonge de forme.

Il **vole au-dessus d'un fond assombri**, avec `--rayon-tuile` : c'est la
grammaire de la tuile de capture, donc le même geste pour le refermer (le
bouton, le fond, Échap). Il tombe **à gauche, sous son bouton** — il s'ouvrait à
droite au début, ce qui obligeait l'œil à retraverser la barre.

Son bord haut se cale sur la hauteur **réelle** de la barre, posée par
`monterLeMenu` dans `--sous-la-barre` : le nombre en dur écrit d'abord a vieilli
dès le premier changement de taille d'onglet. La mesure est stable parce que le
fond est figé au haut de la page à l'ouverture (`figerLeFond`, dont le sélecteur
a été élargi au menu).

La rubrique de l'espace où l'on est **se déplie d'elle-même** : ouvrir le menu
depuis Yuno doit montrer les pages de Yuno, pas les faire chercher.

**Le nom des catégories, choisi par Noé.** La première proposition les rangeait
par question — « Ce qu'il y a à faire », « Où je vais », « Ce qui vient », « Ce
qui est fait ». Il a préféré **un grand titre transverse plus un par espace**,
et l'a nommé **« Général »** :

| Général | Objectifs · Projets · Tâches · Périodes · Le chemin |
| FC Hermitage | Ses objectifs · Ses projets · Ses tâches · Le site |
| Formation | Ses objectifs · Ses projets · Ses tâches |
| Yuno | Ses objectifs · Ses projets · Ses tâches · Le site |
| Perso | Les intentions · Les rendez-vous · L'humeur · Les victoires |
| Le temps | *(pas de sous-page)* |

**Perso n'a ni objectifs ni projets, et n'en aura pas** : l'espace perso ne
mesure rien, jamais. Ses tâches se lisent dans l'espace Tâches comme les autres.

**« Ce qui revient » a quitté le menu à la demande de Noé** — *« ce qui revient
doit être dans la page tâches »* — et il avait raison : 40 des 60 tâches à faire
sont des occurrences de séries. Les séries ne sont pas un sujet à part, c'est
**l'explication de la liste**. Les mettre ailleurs, c'était séparer les effets
de leur cause.

### 0.6 « Ses objectifs », « ses tâches » — la même page, son filtre posé

Ce ne sont **pas** de nouveaux écrans : c'est la page transverse avec son filtre
porté par l'adresse — `#objectifs/projets/fch`, `#taches/photo`. Un seul écran à
tenir, plusieurs portes pour y entrer ; cinq listes de tâches finiraient par ne
plus dire la même chose.

- **`#objectifs` se coupe en trois vues** (`caps`, `projets`, `periodes`), plus
  un espace en troisième niveau. Sans ce découpage, « Objectifs », « Projets » et
  « Périodes » auraient été trois liens vers le même écran.
- **La page s'appelle « Général »**, `<h1>` et titre du navigateur compris. Elle
  disait « Le cap » dans son `<h1>`, « Objectifs » dans l'onglet et « Général »
  dans le menu : trois noms pour une page, c'est un défaut, pas un choix. **« Le
  cap » reste le nom de l'ÉTAGE des objectifs**, qui a maintenant sa page.
- **`#taches/<espace>`** repose le filtre existant ; **`#perso/<vue>`** cache
  trois blocs sur quatre sans rien recharger ni rebrancher.

### 0.7 Deux pages neuves

**`#chemin` — Le chemin.** Le miroir de ce qui a été accompli, groupé par mois :
**47 victoires depuis décembre 2025** (Yuno 31, FCH 9, formation 4, perso 3). La
philosophie n° 1 dit que le hub est d'abord ce miroir ; il avait quitté
l'accueil le 13 août et n'existait plus nulle part. Au second rang, il est à sa
place : on l'ouvre quand on en a besoin, pas tous les matins.

**La source est UNIQUE — la table `victoires`.** Recompter les tâches faites à
côté donnerait deux chiffres pour un seul fait. *(À savoir : 30 tâches sont
faites mais 23 seulement ont une victoire, et 24 victoires viennent d'une source
`moment` que `CLAUDE.md` ne documente pas — le CHECK a été élargi sans que la
doc suive.)*

**`#temps` — Le temps.** Où partent les heures. **Il ne calcule rien lui-même** :
tout vient de `js/orientation.js`, qui reste éprouvable hors écran. Ce qu'il
affichait ce soir :

| FC Hermitage | 16 h 10 — sur place 7 h · traitement 3 h · rythmes 4 h 30 · ligne à ligne 1 h 40 · attendu 26 h · 8 sans durée |
| Formation | 0 h chiffré · attendu 15 h · 3 sans durée |
| Yuno | 4 h · 5 sans durée · **Perso** 1 h · 3 sans durée |

**Sa raison d'être tient dans sa première ligne : « 3 des 35 choses terminées
portent une durée ».** La fenêtre « combien de temps ça a pris ? » existe depuis
le 27 août et **rien n'a jamais rien fait de la réponse**. Une question dont la
réponse ne sert à rien finit par ne plus recevoir de réponse ; cette page est ce
à quoi elle sert. Sans ce chiffre en tête, un total bas se lirait comme une
semaine légère alors qu'il ne dit que le silence des durées.

**Aucun rouge, aucun seuil, aucun « trop ».** Le hub a retiré le 28 au matin la
question du dépassement d'une période — *« c'est LE BUT d'une période
d'intensité »* — et cette page ne la remet pas par la fenêtre. Elle montre la
mesure ; c'est le reproche qui était parti, pas le calcul.

> **`CLAUDE.md` disait « plus aucun écran ne l'affiche aujourd'hui ». Ce n'est
> plus vrai depuis ce soir**, et la phrase a été corrigée.

### 0.8 Ce qui a été vérifié, et comment

Le volet du navigateur a passé la moitié de la session à 41 px de haut : les
captures ne servaient à rien, **tout a été mesuré**.

- **Les 26 entrées du menu**, une par une, deux fois — après le menu, puis après
  la refonte de la barre. Toutes mènent quelque part, le titre du navigateur
  suit, aucun écran vide ni message d'erreur.
- **Les quatre routes de `#objectifs`** : 6 caps / 12 projets / 1 période,
  séparément et ensemble. **Les filtres** : `#taches/fch` → 50 tâches toutes
  FCH, `#taches/photo` → 24, `#objectifs/projets/formation` → 6, `/fch` → 6,
  `/photo` → **0**.
- **Le glissement des onglets joue vraiment** : à mi-course les deux mots sont à
  13,95 et 15,11 px — entre leur départ (15,94 / 13,13) et leur arrivée. Une
  bascule sèche aurait déjà donné l'arrivée.
- **Les cibles tactiles** : 2,75 rem partout. Les sous-pages du menu étaient à
  2,5 rem, soit 40 px — sous la règle des 44.
- **À 375 px** : aucun débordement, aucun défilement de travers, centrage exact,
  et ce sur les **trois** onglets actifs (l'actif étant le plus large, c'est le
  pire cas).
- **La barre de progression de la formation** a retrouvé ses 6 px et son fond
  teal après le renommage.

**Un piège d'outillage, à retenir** : `[data-projet]` compte quatre boutons par
tuile. Une première mesure a fait croire que le filtre des projets ne marchait
pas — il marchait. *Compter les tuiles, pas les éléments qui portent l'attribut.*

### 0.9 Un écran vide qui manquait

`#objectifs/projets/photo` n'affichait que « Poser un projet », sans un mot —
alors que c'est le vide le plus parlant du hub. Il dit maintenant : *« Aucun
projet pour Yuno. Un projet dit COMMENT on atteint un cap — et il peut n'en
servir aucun : de l'intendance, ça existe. »*

### 0.10 Ce qui a été retiré

Les **pochoirs** FCH et Yuno quittent `js/app.js` et `css/styles.css` : plus
d'onglet à habiller. Le mécanisme reste décrit dans `CLAUDE.md`, et git en garde
la trace — dans le menu, chaque espace porte sa pastille ronde, celle du FCH
coupée en deux comme partout ailleurs dans le hub.


## 0 ante nonies. La session du 28 août (jour) — « Le cap », la barre en signes, le hub sombre

**Deux commits, tous deux poussés** — `00303b2` et `1854b55`. **Une migration**
appliquée : `projet_annuel`. `CLAUDE.md`, `docs/orientation-spec.md` et
`docs/yuno-spec.md` mis à jour. L'arbre est propre, `main` est au même point
qu'`origin/main`.

**La session a été conduite par l'œil de Noé, pas par une liste.** Une seule
demande a été posée au départ (la pastille famille) ; tout le reste est né d'un
échange serré — il regardait, il disait « trop gros », « trop de place », « plus
discret », et la forme se refaisait. D'où beaucoup d'allers-retours, et une § 1 ante quater, point 1
plus longue que d'habitude : ce sont eux qui portent le sens.

### 0.1 Les décisions qui ont fait un ALLER-RETOUR

**Ces six-là ont été posées puis renversées dans la même journée.** Une session
future qui les « corrigerait » en croyant bien faire referait un chemin déjà
parcouru.

**1. La question de la période : posée le 27, retirée le 28.** Déclarer deux
espaces *intenses* sur un mois faisait 45 h par semaine, et le hub demandait
« lequel des deux cède ? » — au moment où on l'écrivait, trois semaines avant le
mur. Le raisonnement tenait ; la prémisse, non. Noé : *« ça ne me sert à rien,
c'est LE BUT d'une période d'intensité, j'en fais plus que d'habitude ».* Une
troisième porte (« C'est voulu ») a été essayée pour permettre de l'assumer,
puis retirée avec le reste : **si la réponse est toujours la même, la question
ne valait pas d'être posée.** Elle a quitté ses DEUX écrans — `#objectifs` et le
rendez-vous du dimanche — parce que la laisser à l'un des deux, c'eût été la
déplacer et non la retirer. `tensionDeLaPeriode` reste entière dans
`js/orientation.js` : c'est la mesure qu'on garde, c'est le reproche qui part.

**2. Les périodes : en tête, puis en pied ; en tuiles, puis en deux lignes.**
Elles ouvraient `#objectifs` en cartes. Noé : « l'affichage de la période doit
être plus discret », puis « tout doit être sur 2 lignes max », puis « met la
période en dessous des objectifs ». Elles ferment donc la page, en encre
discrète, sans carte ni bordure — comme « Le cap » du tableau de bord est passé
sous la journée le 13 août, et pour la même raison : **on relit ce qui cadre
quand on lève la tête, pas en ouvrant l'application.**

**3. Les pistes du matin : trois formes en une heure.** Cartes à barre de
couleur (la grammaire que `.bloc li` pose sur toute liste), puis tuiles de la
galerie du cap, puis **une ligne chacune**. Les tuiles disaient juste mais
coûtaient trois cents pixels : *« on met trop de temps à arriver au
calendrier »*. Une piste n'est pas un cap — c'est une suggestion qu'on prend ou
qu'on écarte en un geste. Les mots des boutons sont devenus des signes (« + »,
calendrier, croix), leur phrase vivant dans `title` et `aria-label`.

**4. L'état d'un projet : trois places, deux jeux de couleurs.** D'abord une
étiquette pleine dans le pied de la tuile, puis en haut à droite, enfin **à côté
du nom de l'espace** — les deux signes qui CLASSENT un projet se lisent d'un même
regard, et le titre garde sa ligne. Les couleurs ont suivi le même chemin : le
rouge → ambre → vert d'une publication d'abord, puis **gris, bleu, vert** à la
demande de Noé. La raison vaut d'être gardée : une publication traverse un cycle
de fabrication où le rouge dit « rien n'est encore fait » ; **un projet pas
commencé n'est pas en défaut, il attend son tour.**

**5. La teinte de fond des tuiles : 11 %, 7 %, puis 5 %.** Noé a regardé les
trois. À 5 % la teinte ne se nomme pas, elle se sent — deux tuiles voisines ne se
ressemblent plus tout à fait, et rien n'a l'air coloré. **Ne pas la remonter en
la croyant timide.**

**6. Le filtre par espace de la galerie : ajouté, puis retiré une heure plus
tard.** Il remplaçait le groupement de l'ancienne page. Dès que le tri par espace
est arrivé (FCH → formation → Yuno), il ne cachait plus rien qu'on ne voyait
déjà : six tuiles s'embrassent du regard.

### 0.2 La pastille famille — le premier trou de l'orientation, bouché

C'était le point 9 de la reprise précédente, et le plus urgent : la colonne
`famille` existait depuis le 27 et **rien ne l'écrivait**, donc le plancher perso
comptait zéro partout et le rendez-vous disait « Rien pour toi cette semaine »
même quand c'était faux.

La pastille n'apparaît que lorsque l'espace choisi est perso, et **juste derrière
la pastille d'espace** — la bande défile, une pastille en queue n'existe pas
(c'est la leçon de la durée d'une tâche, apprise le 27). Quatre valeurs : *le
corps · le calme · le lien · l'intendance*, la quatrième étant la plus
importante — sans elle les planchers se rempliraient de corvées.

**Quatre portes l'écrivent**, toutes essayées et relues en SQL : la tuile de
l'espace Tâches (création et réouverture), la tuile du calendrier et du « + » de
l'accueil (tâche **et** événement), le formulaire « Ajouter un rendez-vous » de
`#perso`, et le formulaire de modification du calendrier. Les propositions du
dimanche arrivent déjà rangées (`creer: { famille: 'corps' }` existait depuis le
27, sans destinataire). Hors perso, l'écriture l'efface — même règle que le type
de moment chez Yuno.

**Un défaut trouvé en passant** : dans « Aujourd'hui », rouvrir une tâche et
l'enregistrer **perdait le projet choisi** — `projet_id` était absent de la liste
des champs modifiés, alors que la tuile offrait la pastille. Choisi à l'écran,
jeté à l'écriture.

### 0.3 La barre passe aux signes, et le hub devient sombre

**Trois mots, puis des signes.** Accueil, Tâches et Perso gardent leur mot — ce
sont les vues du quotidien, et un mot se vise mieux qu'un signe à reconnaître.
Les cinq autres sont des signes : boussole (Le cap), calendrier, chapeau
(formation), et **les deux marques en POCHOIR** — `fch-logo-pochoir.png` et
`yuno-signature.png` posés en `mask`, l'encre venant de `currentColor`. Un logo
prend donc la couleur de son onglet, discret au repos et inversé quand il est
actif, au lieu de traîner un fond de sticker. C'est la mécanique que le site FCH
utilisait déjà pour son onglet d'accueil.

**Le hub n'a plus de thème clair** (décision de Noé). Les six blocs
`prefers-color-scheme` ont été fondus dans les valeurs de base : il n'en reste
aucun dans `css/styles.css`. Une seule palette à tenir au lieu de deux, celle du
soir — qui est l'heure où le hub s'ouvre. Deux corrections que ça imposait :
l'accent par défaut était resté celui du jour, et « Se connecter » écrivait en
blanc sur un accent devenu clair.

**Trois écritures de forme, notées parce qu'elles se reperdent :** un `color-mix`
qui reçoit un dégradé jette la déclaration entière (d'où
`--couleur-espace-pleine` et non `--couleur-espace` pour la teinte des tuiles —
le piège avait déjà coûté une soirée au calendrier le 21 août) ; `.choix-champ`
traîne la marge basse des formulaires, qui décalait l'état d'une tuile de douze
pixels ; et `.cap-tuile` porte `display: flex` en fin de feuille, donc toute
règle de même spécificité écrite plus haut perd.

### 0.4 « Le cap » — l'espace Objectifs remplacé par deux galeries

Né d'un **échantillon** monté sur deux caps réels (`Atteindre 1 000 abonnés`,
`Être accrédité à la CAN 2027`), validé, puis **retiré une fois généralisé** :
deux copies de la même forme finissent par diverger, et git garde la trace.
L'adresse n'a pas bougé — `#objectifs` — parce qu'un favori se casse et pas un
nom. Le titre de la page, lui, dit « Le cap ».

Ce que la page tient, en trois niveaux jamais quatre :

- **La galerie ne dit que ce qui se compare** : espace, titre, une rangée de
  marches (un segment par jalon), les comptes, l'échéance. Le titre porte seul le
  poids (Clash 700) ; l'espace passe en encre discrète, et sa couleur se dit par
  la pastille et par le fond teinté. Tri **FCH → formation → Yuno**, l'ordre des
  journées de Noé, puis le plus proche d'abord.
- **On n'ouvre pas une autre page** : la tuile pressée prend toute la largeur et
  se déplie sur place, comme un jour de « Ta semaine » s'ouvre en grand.
- **Les séries se replient** : les 8 occurrences d'« Anniversaires du mois » font
  UNE ligne — *toutes les deux semaines · 8 fois à venir · demain*.
- **Une seconde galerie dessous : les projets.** Elle montre ce que le dépliage
  d'un cap ne montrait pas — ceux qui ne servent aucun cap (« Album du club »,
  « Suivi de l'alternance »), invisibles depuis leur création donc oubliés. Leur
  détail le dit sans reproche : *« Aucun cap déclaré — c'est de l'intendance, et
  c'est légitime. »*
- **Ajouter et modifier ouvrent la tuile volante du hub**, avec tous les détails
  (`construireFormulaire`) ; ce qui est irréversible demande confirmation **sur
  place**, dans le menu à trois points.

**L'avancée n'a pas la même forme aux deux étages, et c'est voulu** : un cap
franchit des MARCHES (un segment par jalon, on les compte du regard) ; un projet
avance tâche après tâche, d'où une barre unique — quinze segments seraient du
bruit. Un projet **à l'année** ou **terminé** échappe aux deux : le premier n'a
pas de ligne d'arrivée (trait pointillé), le second a sa barre pleine même s'il
reste des tâches — c'est l'état posé qui dit la vérité, pas le décompte.

**Quatre états de projet**, dont un nouveau : *Pas commencé* (`idee`) · *En
cours* (`actif`) · **À l'année** (`annuel`, migration du jour) · *Terminé*
(`termine`). « À l'année » est un **second état d'en cours** : certains projets
ne finissent pas — « Programmation de la semaine », « Anniversaires du mois »
sont des rythmes, et la table le savait déjà (`charge_hebdo` et non
`charge_minutes`) ; il leur manquait le mot. Même rang au tri, même bleu, seul le
mot change. `en_pause` et `abandonne` restent acceptés par le CHECK mais ne sont
plus offerts.

**Ce qui a été porté sans rien perdre de l'ancienne page** : les périodes (avec
leur modification, qui n'existait pas), les projets et leurs trois chemins de
rattachement, l'argent de « Rembourser mon matériel » (prestations + matériel),
et tous les gestes de jalon. **Un geste a été ajouté et a demandé une fonction
d'API** : `supprimerVictoireDuJalon` — la galerie permet de **revenir** sur un
jalon, ce que l'ancienne page ne savait pas faire, et une victoire pour une
marche non franchie serait fausse.

### 0.5 Ce qui a été vérifié, et comment

Tout a été essayé dans le navigateur **et relu en SQL** — la base est celle de
Noé, il n'y a pas de bac à sable :

- la **famille** écrite et corrigée sur les quatre chemins (tâche `calme` puis
  `lien` ; événement `corps` puis `calme`), puis les lignes d'essai supprimées ;
- un **jalon** coché puis décoché : `atteint`/`date_atteint` posés puis remis à
  nul, victoire créée puis retirée ;
- un **projet** posé depuis la galerie **sans cap** (`cibles: 0`), puis supprimé ;
- les **états** changés depuis la tuile, y compris « à l'année » ;
- la **barre** vérifiée sur les trois entrées, en 390, 800 et 1160 px.

**Les données de Noé sont revenues à leur état d'origine** partout où j'avais
écrit pour essayer. Deux exceptions, et ce sont ses gestes à lui, faits pendant
la session : un arbitrage « c'est voulu » sur « La rentrée » (avant que la
question ne disparaisse — la trace reste sans effet), et « Équipe com avec Lina »
passé en *pas commencé*.

**`tools/verifier-coquille.js` a trouvé cinq oublis** : `img/fch-logo-pochoir.png`
(que la nouvelle barre exige) et quatre modules absents depuis la veille —
`objectifs.js`, `objectifs-commun.js`, `orientation.js`, `rendez-vous.js`. La
coquille est passée en **v3**.

## 0 ante decies. La session du 27 août (après-midi et soir) — l'orientation, de bout en bout

**Onze commits, tous poussés** — de `a98a9c2` à `df51a4f`. **Huit migrations**
appliquées : `renommage_projet_espace`, `series_occurrences`, `projets`,
`periodes`, `famille_perso`, `semaines`, `refus_propositions`, `arbitrages`
(plus `publications_duree`, appliquée sans fichier puis reprise dans
`taches_duree`). `CLAUDE.md` mis à jour, **`docs/orientation-spec.md` créé** —
il fait désormais autorité sur la façon dont le hub oriente Noé, comme les deux
cahiers des charges sur leurs sites. L'arbre est propre, `main` est au même
point qu'`origin/main`.

**La session a commencé par une conversation, pas par du code.** Noé voulait
que le hub l'oriente chaque jour et chaque semaine vers ce qui sert ses
objectifs, en équilibrant le professionnel et le personnel, et en disant si un
objectif est trop ambitieux — **sans le transformer en exécutant** : « le piège
serait que l'IA me fasse tout mon programme de tâches et que je sois un simple
exécutant, j'en perdrais le plaisir ». Trois tours de questions ont produit la
spec ; les huit étapes de son § 12 ont ensuite été faites dans l'ordre.

| # | Étape | Ce qu'elle a donné |
|---|---|---|
| 0 | Renommer `projet` → `espace` | 477 lignes, 6 tables, `js/espace-projet.js` devient `js/gabarits.js` |
| 1 | Occurrences réelles des récurrences | table `series`, `serie_id`, curseur `genere_jusqu_au`, 67 occurrences posées |
| 2 | La durée au moment de cocher | fenêtre à confirmer, `publications.duree` |
| 3 | La table `projets` | `projets`, `projets_cibles`, `projet_id` sur trois tables |
| 4 | Les périodes | `periodes`, régimes, et l'arbitrage **au moment où on déclare** |
| 5 | Le calcul, sans écran | `js/orientation.js` — ne touche ni au réseau, ni à la session, ni au DOM |
| 6 | Le rendez-vous du dimanche | `js/rendez-vous.js`, table `semaines` |
| 7 | Le vivier et les trois propositions | `propositionsDuMatin`, `refusee_le` |
| 8 | L'arbitrage et sa trace | table `arbitrages`, portée, « Revenir dessus » |

Plus, en fin de session : le calendrier qui **cesse de dessiner les durées**, et
les **trois chemins de rattachement** d'une tâche à un projet.

### 0.1 Les décisions qui ont fait un ALLER-RETOUR

**Ces trois-là ont été posées puis renversées dans la même journée.** Une
session future qui les « corrigerait » en croyant bien faire referait un chemin
déjà parcouru.

**1. La répétition : la ligne qui avance est morte.** Le matin même, une tâche
répétée était *une ligne unique* dont la coche faisait glisser l'échéance — et
c'était juste dans son modèle, sinon « Courir » aurait été fait à jamais après
une seule course. Noé a demandé l'inverse l'après-midi : « il faut qu'ils soient
indépendants les uns des autres, pas avancé lorsque l'une est faite, je dois
pouvoir en supprimer un sans que ça supprime les autres ». **Chaque occurrence
est maintenant une vraie ligne.** Ne pas remettre l'avancement : ce n'était pas
la règle qui était fausse, c'était le modèle — rien ne gardait la trace de ce
qui avait été fait, donc aucun rythme n'était mesurable.

**2. La durée : de l'incrustation discrète à la fenêtre à confirmer.** Première
version : une bande sans fond, sans bouton, qui s'effaçait au bout de dix
secondes. Noé : « la tuile doit avoir le même mécanisme que lorsque l'on ouvre
une tuile en appuyant sur le plus. Le fond s'assombrit et on doit confirmer pour
que la tâche soit considérée comme faite ». **Cocher est devenu une intention**,
pas un fait acquis. Puis, dans le même mouvement : « on doit garder l'option
passer quand même, ne pas avoir l'obligation d'ajouter une durée » — d'où trois
issues et non deux. Ne pas revenir à l'incrustation, ne pas retirer « Passer ».

**3. Le calendrier ne dessine plus les durées.** La hauteur proportionnelle des
barres avait été posée le matin même (« la barre de la tâche prend la hauteur de
sa durée »). Le soir : « supprime l'affichage de la durée dans le calendrier, il
faut pas qu'il y ait trop d'info ». C'était **la seule façon** dont le calendrier
montrait un temps — pas un texte, une hauteur — et en vue semaine un
entraînement de quatre heures mangeait la colonne. **Ne pas la remettre.** La
durée reste sur la ligne et alimente le compte des heures.

### 0.2 Les décisions qui posent une règle

- **Le mot « projet » a changé de sens.** Les quatre domaines s'appellent des
  **espaces** ; « projet » nomme l'étage entre le jalon et la tâche. La raison
  est un fait mesuré : **une tâche sur trente-six** était rattachée à un
  objectif — on demandait un lien impossible à faire, « trier les photos U15 »
  ne sert pas *directement* « 1 000 abonnés ».
- **Une seule colonne de durée**, prévue et réalisée confondues, ajustée après
  coup (« j'ajuste en fonction du temps réel que ça m'a pris si j'avais déjà
  noté un temps prévu »). **Ne pas en ajouter une seconde.** Contrepartie
  assumée : sans trace de l'estimation d'origine, le hub ne saura jamais que
  Noé sous-estime.
- **L'humeur reste seulement observée.** Elle ne module aucune charge — Noé l'a
  choisi contre trois autres options. **Ne pas la brancher sur le calcul** : le
  jour où répondre « 2 » allège la journée, la réponse cesse d'être honnête.
  Conséquence : le seul signal qui reste sur l'état du jour est **le refus**,
  d'où « Pas aujourd'hui » et la colonne `refusee_le`.
- **Il pose la question, Noé tranche.** Choisi contre « il peut décaler », « il
  signale sans proposer » et « il peut mettre en pause ». Le hub propose **deux
  portes**, jamais une décision.
- **Quotas + vivier à piocher**, contre une semaine pré-remplie : « le hub
  décide des proportions, Noé décide du contenu ». C'est la parade au piège de
  l'exécutant, et elle explique la forme de tout le reste.
- **Le suivi de l'alternance est en espace FCH**, pas formation : ses heures
  pèsent donc sur le quota de 20 h du club, pas sur la courbe des dossiers.
- **Le terrain est PÉRISSABLE, pas contraint** (correction de Noé : « le terrain
  FCH est modifiable également, je n'ai pas d'obligations »). Un visuel non fait
  mardi se fait mercredi ; un entraînement non couvert mardi n'existera jamais.
- **Et le terrain FABRIQUE l'atelier.** Sa précision sur septembre a démoli une
  règle que j'avais posée à l'envers : une soirée d'entraînement, ce sont des
  photos à trier et des gens à relancer. **Le terrain se paie deux fois**, la
  seconde avec quelques jours de décalage. C'est la règle la plus prédictive du
  système.
- **La charge du club se SOMME PAR PROJET**, pas par une formule. Sa remarque
  — « je n'aime pas la vision trop simpliste du FCH » — a montré que « terrain +
  traitement + tâches » traitait tout ce qui n'est pas du terrain comme sa
  conséquence. Faux : la programmation, les présentations, les appels ont leur
  propre moteur.
- **Ajouter du contenu ouvre une tuile volante** — les dix-sept formulaires du
  site d'un coup, écrit dans `construireFormulaire`.

### 0.3 Les chiffres de Noé

Tous donnés par lui, tous inscrits dans `js/orientation.js` ou en base. **Ce ne
sont pas des estimations à recalculer.**

| Ce que c'est | Valeur |
|---|---|
| Quota FCH | **20 h/semaine**, avec compte courant (le surplus se rend, pas forcément la semaine d'après) |
| Quota formation | **~15 h/semaine** — pour remplir les 35 h d'alternance |
| Capacité d'alternance | **35 h** — la seule enveloppe fermée : club et formation y jouent à somme nulle |
| Yuno | **aucun quota** — « surtout du bonus », mais « quelque chose qui me fait du bien » |
| Perso | **3 séances de corps**, 1 de calme, 1 de lien par semaine — un **plancher**, jamais un quota |
| Traitement d'une séance terrain | **1 h 30, par séance** et non au prorata des heures — le tri dépend du volume de photos |
| Dossier de formation | **25 h** (×4) · vidéo **6 h** · QCM **6 h** — soit 112 h sur 14 semaines |
| Programmation de la semaine (FCH) | **4 h/semaine** |
| Anniversaires du mois (FCH) | **1 h par quinzaine** (stocké 30 min/semaine, moyenne hebdomadaire) |
| Présentation d'une catégorie | **2 h** (×7 = 14 h) |
| Tri d'une séance | **1 h 30, en une fois** — « tout dépend du volume » |

**Ce que ces chiffres disent**, et que le hub sait maintenant dire tout seul :
le volume de la formation ne fait pas peur — **112 h sur 14 semaines, soit 8 h
par semaine**. C'est la *forme* du calendrier qui coince : deux dossiers dos à
dos du 15 octobre au 15 novembre. **Toute heure de formation non faite en
septembre se retrouve à la mi-novembre.**

### 0.4 Les six projets du FCH, arrêtés avec Noé

Inventaire fait avec lui, à partir d'une liste déduite des données qu'il a
corrigée : **Présentation des catégories · Programmation de la semaine**
(regroupe la programmation foot à 5/8/entente **et** les visuels de la semaine)
**· Anniversaires du mois · Album du club · Équipe com avec Lina · Suivi de
l'alternance.**

Deux décisions moins évidentes qu'elles n'en ont l'air :
- **pas de projet « couverture des entraînements »** — le terrain est une
  *source*, pas un travail : chaque séance se rattache au projet qu'elle sert ;
- **les réunions ne forment pas un projet** — elles se dispersent dans ceux
  qu'elles servent. Seul le suivi de l'alternance en fait un, parce que là les
  réunions **sont** le travail.

*Partenariats et autres réunions : à définir plus tard, décision de Noé.*

### 0.5 Ce qui a été vérifié, et comment

**Hors ligne, sur ses vraies données** — c'est la règle posée pour tout ce qui
oriente : un diagnostic qu'on ne peut pas éprouver hors écran est un diagnostic
qu'on croit sur parole.

- `node tools/essai-diagnostic.mjs <fixture.json> [date]` fait tourner le
  diagnostic d'une semaine sur un instantané. **Pour la semaine du 31 août il
  sort 17 h de club et 11 h 42 de formation — exactement les chiffres établis à
  la main avec Noé en début de session.** C'était le seul test qui comptait.
- la génération des séries (cadences, aucun doublon sur le jour de départ), la
  traduction d'une occurrence en colonnes, la tension d'une période sur cinq
  régimes, la trace d'arbitrage sur quatre cas (avant, dans la portée, hors
  portée, autre question), la coupe du vivier, la séparation des séries dans
  « À faire ».

**À l'écran, dans son hub**, et à chaque fois remis en état après :
- cocher l'occurrence du 14 décembre laisse les quinze autres intactes ;
- annuler la fenêtre de durée n'écrit rien, confirmer écrit statut + durée +
  victoire, **passer termine en laissant la durée déjà notée** ;
- déclarer une période intense fait apparaître la question, prendre la porte
  fait redescendre le régime **et écrit la trace**, « Revenir dessus » rend la
  question posable ;
- le rendez-vous du dimanche (soir simulé) : sept lignes, sept gestes,
  « Caler une séance » ouvre la tuile remplie, « C'est ma semaine » le referme ;
- « Pas aujourd'hui » écarte la proposition et la suivante prend sa place.

### 0.6 Les défauts trouvés et réparés en passant

- **La substitution `projet → espace` a mordu à l'intérieur d'un mot** : la
  règle « ce projet → cet espace » transformait « espa**ce projet** » en
  « espacet espace ». Sept commentaires, tous corrigés.
- **Deux inférences fausses** : le hub annonçait « 850 abonnés » comme un
  maillon à l'abandon alors que **trois projets le servaient** — il ne regardait
  que les projets visant le *jalon*, pas ceux visant l'*objectif*. Une
  inférence fausse coûte plus cher qu'une inférence manquante.
- **Le filtre du refus s'était posé dans la mauvaise boucle** — celle des
  inférences au lieu du vivier, deux boucles identiques dans le même fichier.
  Le refus n'avait aucun effet, et ça ne se voyait qu'en cliquant.
- **Les menus dessinés de l'espace Objectifs n'étaient branchés nulle part** :
  `brancherChoix` n'y était pas appelé, les boutons d'intensité existaient et
  n'écoutaient rien. Même défaut que les ronds de publication en août, même
  cause : un composant qui se dessine sans demander s'il sera écouté.
- **`.bloc li` a repris la main sur trois grilles** (projets, rendez-vous,
  périodes) : à spécificité égale c'est elle qui gagne, et les gestes se
  retrouvaient à droite de leur texte. Parade : préfixer par la liste.
- **L'instantané d'orientation restait périmé après un refus**, ce qui faisait
  revenir la proposition écartée.

### 0.7 Ce qui a été écrit dans SES données

Tout ce qui suit est réel, pas du test. Ce qui était du test a été retiré
(périodes d'essai, arbitrages d'essai, semaine validée d'essai, refus d'essai,
durées d'essai, tâche « ESSAI »).

- **67 occurrences de séries** posées par la conversion des cinq séries qui
  existaient. L'espace Tâches est passé de 36 à 72 lignes — c'est le coût
  visible du modèle, et il a fallu la coupe de « À faire » pour le rendre
  supportable.
- **Six projets FCH**, quatre cibles (les trois éditoriaux vers « 1 000
  abonnés », l'équipe com vers « une com qui tourne sans moi ») et **62 lignes
  rattachées par correspondance de nom**. Ce sont des **propositions**, pas des
  faits : *Album du club* et *Suivi de l'alternance* ne servent aucun cap
  déclaré, faute d'avoir voulu deviner.
- **Six projets formation** chiffrés (25 h par dossier, 6 h la vidéo, 6 h le
  QCM), chacun relié à son jalon. Sans charge, la courbe d'atterrissage n'avait
  rien à calculer.
- **Un rattachement laissé en démonstration** : « Trier les photos U15 et
  seniors » → **Album du club**. Il est juste, mais il vient de moi.

**Un fait non attribué, à lui demander** : la tâche « Contacter l'entreprise de
Cedric Facebook » porte une **durée de 5 minutes**, statut actif, sans heure.
Elle n'a pas été écrite volontairement et Noé pilotait le hub en parallèle —
il a d'ailleurs terminé « Terminer résumé 4 et faire mind-map » en cours de
session, ce qui a un moment fait croire à un défaut.


## 0 ante undecies. La session du 27 août (matin) — la répétition partout, la journée entière, un geste unique

**Quatre commits, tous poussés** : `d069884` (publications répétées + durée des
tâches), `bde6e7a` (`graphify-out` ignoré), `3c4591d` (« Aujourd'hui » porte la
journée + la durée sous l'heure), `c821aad` (Gilroy dans la grille). **Deux
migrations** appliquées : `publications_recurrentes`, `taches_duree`.
`CLAUDE.md`, `yuno-spec.md` et `fch-spec.md` mis à jour en fin de session.
L'arbre est propre, `main` est au même point qu'`origin/main`.

La session a commencé sur une demande simple — « la répétition pour les
publications aussi » — et **sept demandes de plus** l'ont conduite ailleurs,
chacune venue après avoir vu la précédente à l'écran. C'est son mode de travail :
il regarde, il essaie, il change d'avis. Ce qui suit dit où l'on est arrivé,
**et par où l'on est passé** — trois formes de « Aujourd'hui » ont été proposées
avant la bonne, et une session future qui reproposerait les deux premières
referait un chemin déjà fait.

**Les huit demandes, dans l'ordre où elles sont venues** — l'écart entre la
première et la dernière dit tout de la méthode :

| # | Demande | Ce qu'elle a donné |
|---|---|---|
| 1 | « la répétition pour les publications » | § 3 |
| 2 | « et la durée pour les tâches » | § 3 |
| 3 | « la durée à la main en minutes, propositions de 1 h à 3 h » | § 3 |
| 4 | « pour les événements : pas de 30 min, 1 h à 4 h, ou toute la journée » | § 3 |
| 5 | « Aujourd'hui : aussi les événements et les publications » | § 4 |
| 6 | « la durée doit être disponible partout » | § 5 |
| 7 | « l'état d'une publication : pareil sur les trois calendriers » | § 6 |
| 8 | « les titres des barres en Gilroy » | § 7 |

### 1. Les publications se répètent, et les tâches ont une durée

Quatre demandes enchaînées (1 à 4 du tableau), la troisième et la quatrième
venues APRÈS avoir vu les deux premières à l'écran.

**La répétition des publications.** Mêmes colonnes que la tâche et l'événement,
même dépliage. La règle importante est celle qui vient de la tâche, et elle vaut
qu'on ne la « corrige » pas : une publication porte **un seul** `statut`, donc
**une publication répétée ne se termine pas** — la faire partir avance sa
`date_prevue` d'une occurrence et la ramène au **premier état de son cycle**
(« à préparer » au club, « idée » chez Yuno). La rubrique du lundi suivant
attend déjà sur son jour. Écrite **une seule fois**, dans `passageDePublication`
(`js/calendrier-commun.js`) : quatre écrans font avancer une publication, et
quatre copies de la règle se seraient contredites.

*Conséquence assumée* : une publication récurrente ne reste jamais en « publié »,
donc **le compteur « publications sorties » du bilan FCH ne la voit pas passer**.
Le hub ne garde pas la trace des parutions d'une série, comme il ne garde pas
celle des occurrences d'une tâche répétée. Si Noé veut ce compte un jour, il
faudra une trace — pas un changement de la règle.

**La durée d'une tâche.** Colonne `duree` en **minutes**, facultative, et qui ne
vaut qu'avec une heure. Noé a explicitement demandé de **la taper à la main** :
les propositions (1 h → 3 h) ne sont qu'un raccourci, pas la liste des valeurs
possibles. Le champ est bâti **une fois**, dans `champDuree` (`js/gabarits.js`),
et les deux tuiles qui le posent — l'espace Tâches et le calendrier — s'en
servent telles quelles. Ce qu'elle change à l'écran : en vue semaine, la barre
d'une tâche prend la hauteur de sa durée, comme celle d'un événement.

**Les durées d'un événement ont changé** (demande de Noé) : plus de 30 minutes,
de **1 h à 4 h**, plus **« Toute la journée » qui vaut 9 h**. Neuf heures parce
qu'il faut un nombre — c'est la hauteur de la barre. À ne pas confondre avec un
événement **sans heure**, qui tient le jour sans occuper de créneau : celui-là ne
passe pas par les durées.

Les défauts trouvés en chemin sont rassemblés en fin de section.

### 2. « Aujourd'hui » porte la journée entière

Le bloc ne montrait que les tâches ; il montre aussi ce qui doit **partir** et
les **rendez-vous** (demande de Noé). Trois allers-retours pour trouver la
forme, et c'est la troisième qui tient — les deux premières sont écrites ici
pour qu'on ne les repropose pas :

1. une seule liste dans l'ordre des heures → écartée ;
2. trois groupes empilés → écartée ;
3. **deux colonnes** : les tâches à gauche, seules ; **à publier** puis
   **rendez-vous** à droite. Sur téléphone tout s'empile dans le même ordre.

Ce que chaque groupe retient, et pourquoi les bornes diffèrent : une
**publication** compte si elle est prévue aujourd'hui **ou l'était déjà** et
n'est pas partie — c'est la règle des tâches, mot pour mot. Un **rendez-vous**
ne compte que s'il **couvre** aujourd'hui : un événement passé n'est pas en
attente, il a eu lieu, et le traîner en tête de page serait le reproche que ce
hub ne fait jamais.

Les gestes suivent la nature : le rond d'une publication **avance d'un cran**
(le même attribut qu'au calendrier, donc rien à rebrancher), un rendez-vous
porte son **heure** à la place de la marque et **ne se coche pas**. Un groupe
vide disparaît en entier, titre compris ; une colonne vide aussi, et l'autre
prend toute la largeur.

**Le recoupement avec « Ta semaine » est volontaire** : la journée en cours
figure aux deux endroits. Le bloc dit *ce qu'on fait* et porte les gestes ; la
grille dit *la forme de la semaine* et se glisse. Ce n'est pas un doublon à
corriger.

Un détail qui a demandé un second endroit : une publication **en retard** est
dans le bloc du jour mais **pas** dans la grille de la semaine — l'ouverture de
sa tuile cherche donc dans les deux listes, sinon elle ne s'ouvrait pas.

### 3. La durée d'une tâche, là où on la cherche

Noé ne la trouvait que dans l'espace Tâches. Elle était pourtant offerte
partout — mais **sixième pastille sur six**, dans une bande qui DÉFILE : hors
de l'écran, donc inexistante. Elle est descendue dans le panneau « Quand », sous
l'heure, comme dans l'espace Tâches : même question, même endroit, et la
dépendance devient évidente puisqu'une durée ne vaut qu'avec une heure. La
pastille dit désormais le créneau entier — « aujourd'hui, 14:30 · 1 h 30 ».

Leçon générale, pour la prochaine pastille : **une bande qui défile n'est pas
une liste, c'est une file d'attente.** Ce qui compte se met dans un panneau
qu'on ouvre déjà, pas au bout de la bande.

### 4. L'état d'une publication : le même geste sur les trois calendriers

Le rond et la pastille d'état ne marchaient que sur le hub. Sur les deux
**sites**, le rond était pourtant DESSINÉ — la barre est commune, et
`signeEnHtml` ne demande à personne s'il sera écouté — mais rien ne l'écoutait :
l'appui traversait jusqu'à la barre et ouvrait la tuile. Un bouton mort qui
avait l'air vivant. La pastille d'état, elle, n'était même pas offerte
(`statutModifiable` restait à faux).

Le geste est désormais écrit **une seule fois**, dans `brancherEtatPublication`
(js/calendrier-commun.js), et les quatre écrans l'empruntent : accueil, espace
Calendrier, site Yuno, site du club. Deux copies ont disparu au passage.

**En phase de CAPTURE, et c'est la condition pour que ça tienne.** Le rond vit
dans la barre, qui porte `data-element` et ouvre le détail. En bulle, lequel des
deux gagne dépend de qui a posé son écouteur en premier — c'est exactement
l'erreur qui avait laissé le rond inerte dans l'espace Calendrier du hub. En
capture, celui-ci passe d'abord partout, quel que soit l'ordre de montage.

Au passage : l'espace Calendrier n'avait **aucun moyen de dire qu'une écriture
avait échoué** — le retour en arrière se faisait en silence, ce qui fait de
l'affichage optimiste un mensonge (js/ecriture.js). Il a maintenant sa ligne,
distincte de celle de l'échec de chargement : l'une annonce une page vide,
l'autre un geste revenu en arrière.

### 5. Gilroy dans la grille du calendrier

Le **titre d'une barre** — et lui seul — est en Gilroy 700, dans les trois
calendriers. Ce qui a décidé de la portée exacte : **les signes** (○ ◐ ◉ ▲ △ ▸
↗) vivent dans le même conteneur que le titre, et **Gilroy ne les dessine pas**.
Les y faire passer aurait fait retomber chaque glyphe, un par un, sur une police
de secours choisie par le navigateur — avec sa taille et son aplomb : le rond
d'une tâche aurait changé de forme selon la machine. La règle est donc posée sur
`.cal-barre-titre`, jamais sur `.cal-barre-element`. **Ne pas la remonter.**
L'heure reste en Geist Mono ; elle situe, elle ne se lit pas comme un texte.

Aucun fichier de plus : Gilroy est déclarée dans `css/yuno.css` — chargée par
les trois pages d'entrée — et son Bold est déjà dans la liste du service worker.
Mesuré : seul le poids 700 se charge, les quatre autres restent `unloaded`.

**Le site du club suit, et c'est voulu** : `css/fch.css` dit explicitement qu'il
« reprend les polices du hub ». Il change donc par sa propre règle, pas par
débordement. Yuno ne bouge pas — son corps de texte est déjà Gilroy, ses barres
l'étaient par héritage ; la règle ne fait que l'écrire.

### Ce qui a été vérifié, et comment

**Tout au navigateur, sur les vraies données** — il n'y a pas de base de bac à
sable. Chaque écriture d'essai a été relue en SQL puis supprimée, et la base
recomptée à zéro à la fin (`taches`, `publications`, `victoires`). Aucune ligne
de Noé n'a été touchée cette session.

Vérifiés de bout en bout :

- **La série d'une publication** : posée hebdomadaire depuis la tuile, dépliée
  cinq fois au mois suivant, avancée d'un cran par son rond, puis publiée — sa
  date a glissé du 26 août au 2 puis au 9 septembre, et son état est revenu à
  « à préparer » à chaque fois.
- **La durée d'une tâche** par ses deux chemins : la proposition (2 h) et la
  saisie libre (105 min, qui éteint la proposition allumée), relue en base, dans
  la pastille, dans la ligne de service, et en hauteur de barre en vue semaine
  (`--duree: 3.75rem` pour 1 h 30, à côté d'un événement de 2 h à 5 rem).
- **La durée offerte partout** : accueil, espace Calendrier (ouvert au pointeur,
  la case ne répond pas à un `.click()`), pages FCH / Yuno / formation, et les
  deux sites. Tous montrent le champ dans le panneau « Quand ».
- **L'état d'une publication sur les quatre écrans**, en vue mois ET semaine :
  le rond avance sans ouvrir la tuile, la pastille sait revenir en arrière, le
  menu se referme à chaque choix.
- **« Aujourd'hui »** avec une publication du jour et une en retard : les deux
  colonnes, l'ordre des groupes, la disparition d'un groupe vide, l'ouverture de
  la tuile d'une publication en retard (celle qui n'est PAS dans la semaine), et
  l'empilement sur 375 px.
- Les huit espaces du hub et les deux sites montent sans erreur console.

**Le piège d'outillage de la session, à connaître** : le service worker et le
cache de session servent l'**ancien JavaScript** après une modification. On
accuse alors le code d'un défaut qui n'existe plus — c'est arrivé deux fois,
dont une qui a coûté de longues minutes à chercher un bug inexistant dans
l'ordre des branches d'un écouteur. Avant de conclure qu'un geste ne marche
pas : désinscrire les service workers, vider `caches` et `sessionStorage`, puis
recharger **avec une adresse différente** (`index.html?v=…`) — sans la query, le
module reste en mémoire malgré tout le reste.

### Quatre défauts trouvés en chemin, tous antérieurs à la session

Aucun n'a été introduit ici ; tous dormaient depuis un ou deux jours.

1. **Le rond d'une publication n'avançait pas dans l'espace Calendrier.** Sa
   branche était écrite **après** celle qui ouvre le détail, et le rond est
   *dans* la barre : `[data-element]` l'attrapait le premier. Corrigé d'abord
   par un déplacement de branche, puis proprement par la phase de capture (§ 6).
2. **La tuile ne pré-remplissait pas le champ « Heure ».** Rouvrir une tâche de
   18 h et l'enregistrer sans y toucher lui **retirait son heure**.
3. **La répétition d'une tâche disparaissait à la réouverture**, dans l'espace
   Tâches comme sur l'accueil : la tuile revenait vide, et enregistrer effaçait
   la série.
4. **Le site Yuno n'écrivait pas la répétition d'une tâche** créée depuis sa
   propre tuile : la pastille était offerte, la colonne restait nulle. C'est
   exactement la copie oubliée dont `poserAuCalendrier` met en garde — Yuno est
   le seul espace qui garde sa propre version de la création.

**Un cinquième, non corrigé et laissé à Noé** : le titre d'une tâche sort en
graisse **400** alors que le corps du hub est en **500**. `.tache-corps` est un
`<button>` : il reprend `font-family: inherit` mais pas la graisse, et le
navigateur lui remet son 400 par défaut. Les titres de tâches sont donc
légèrement plus maigres que le reste de la page, partout. Une ligne de CSS suffit
— Noé n'a pas dit s'il le voulait.

---

## 0 ante duodecies. La session du 26 août — les objectifs posés, et les pages espace refaites

**Neuf commits, tous poussés** : `e4bcca3` (forme des objectifs), `850a637`
(cap gravé + espace `#objectifs`), `e8aca73` (page Yuno), `0fffce4` (page FCH),
`d11dca7` (page formation + tâches cochables), `c0fb4f5` (densité), `a5e1340`
(tâches répétées), `b5fe4bc` (frais de déplacement), `ca1fe94` (fiche de sortie
Yuno). **Trois migrations** appliquées : `materiel`, `taches_recurrentes`,
`commandes_frais`.

La journée a commencé par une **conversation**, pas par du code : Noé voulait
clarifier ses objectifs. Elle s'est terminée par une refonte des trois pages
espace. Entre les deux, **une quinzaine de redirections** — c'est son mode de
travail : il regarde, il essaie, il change d'avis. Ce qui suit dit où l'on est
arrivé, et surtout **ce qui a été essayé puis abandonné**, pour qu'une session
future ne le remette pas en croyant améliorer.

### 1. Les objectifs, enfin posés — et ce qu'ils disent de Noé

**Dix objectifs, trente jalons, deux tâches** écrits en base après une longue
conversation. La table `objectifs` était vide depuis la création du hub ; c'était
la priorité n° 11 du dernier état des lieux, elle est close.

| Espace | Objectif | Échéance |
|---|---|---|
| formation | Valider le Bac+3 | 8 déc. |
| fch | Laisser une com qui tourne sans moi | 15 déc. |
| fch | Atteindre 1 000 abonnés sur l'Instagram du FCH | 31 déc. |
| fch | Participer à ramener un nouveau partenaire | 31 déc. |
| photo | Être accrédité à la CAN 2027 | 30 juin 2027 *(provisoire)* |
| photo | Rembourser mon matériel | 30 juin 2027 *(provisoire)* |
| perso | 4 intentions, sans cible ni date | — |

**Ce qui a été écarté, et pourquoi — à ne pas « rajouter » plus tard.** Noé
avait d'abord énoncé quatre chantiers au FCH. Deux ont été **supprimés** en
cours de conversation, à sa demande et pour une raison qui tient :

- **« l'outillage partenariats »** — il existe déjà (dossier, tableur de suivi) ;
- **« le socle documentaire »** — il existe aussi, et n'est pas utilisé.

Le problème du FCH n'est pas la production, c'est l'adoption. Or Noé refuse
explicitement d'en être responsable : il part fin décembre, il a porté l'espace
club seul l'an dernier et en est sorti éprouvé. Un objectif « accompagner la
mise en place » aurait affiché une barre de progression sur quelque chose dont
il refuse d'être le moteur — et la lui aurait redonnée chaque matin.
**Trois objectifs au FCH, pas quatre. Ce n'est pas un oubli.**

Deuxième principe posé ce jour-là : **mesurer ce qu'il livre, pas ce que le club
en fait**. Les 26 000 € de revenus partenaires sont l'objectif du club ; celui
de Noé est « participer à ramener un nouveau partenaire ». Même logique pour le
sentiment d'appartenance, qui est le *pourquoi* des 1 000 abonnés et non leur
cible.

Deux décisions tranchées dans la conversation, à connaître :
- **Canva, pas Photoshop**, pour la passation à Lina — l'objectif est son
  autonomie *après* le départ, pas la qualité maximale pendant la présence.
- **Les échéances Yuno au 30 juin 2027 sont PROVISOIRES** : les dates de la CAN
  ne sont pas connues. À ajuster le jour où elles le seront.

### 2. Le cap est GRAVÉ, et il ne se règle qu'à un endroit

Trois demandes successives de Noé, dans cet ordre — et c'est la troisième qui
compte :

1. « Les objectifs, ce ne doit pas être des tuiles » → forme gravée : du texte
   posé, ni carte ni bordure, une colonne par objectif, les jalons réduits à des
   points.
2. « On doit y accéder en cliquant » → chaque titre devint un lien.
3. **« C'est la TUILE qui doit mener au détail, pas les titres, et les titres ne
   doivent pas être soulignés »** → un seul lien, étendu à tout le panneau par
   un calque invisible ; au survol, **seul le contour prend l'encre de l'espace**.

**Conséquence structurelle, à ne pas défaire** : une tuile-bouton ne peut
contenir aucun autre contrôle — il passerait sous le calque. C'est pour ça que
le compteur d'euros a été sorti du panneau « Le cap ». Le calque est délibéré
plutôt qu'un `<a>` autour de la section : un lien enveloppant interdirait d'y
remettre un jour le moindre bouton.

**L'espace `#objectifs` est né** : tous les objectifs groupés par espace, avec
pourquoi, cible, jalons **et la gestion complète** — dont le *retrait d'un
jalon*, qui n'existait nulle part. Pas d'entrée dans la barre de navigation
(demande de Noé) : on y vient par la tuile.

### 3. Les trois pages espace, refaites

Noé a ouvert le sujet ainsi : « elles ne me sont pas utiles, je n'y vais
jamais ». Le diagnostic était simple — **elles étaient une copie maigre du
site**, sans rien que le site n'ait déjà, et elles ne montraient même pas les
tâches de l'espace.

Le principe posé : **le site est l'atelier, la page du hub est le bilan.**
Détail de chaque page dans les deux cahiers des charges ; ce qui compte ici,
c'est ce qui a été **écarté volontairement** :

- **Pas de bande d'images au FCH ni en formation** : ils n'ont pas de photos, et
  on ne leur en invente pas une.
- **Pas de bloc partenaires au FCH** : aucun partenaire en base, ils vivent dans
  le tableur du club. Un panneau vide en permanence vaut moins que pas de
  panneau.
- **Pas d'histogramme au FCH ni en formation** : trois publications sorties ne
  font pas une courbe de douze mois.
- **Pas de bloc « À venir » en formation** : elle n'a aucun événement en base,
  ses échéances sont ses jalons et ils vivent dans le cap.

**`js/gabarits.js` n'est plus une fabrique** : `creerEspaceEspace` a été
supprimée (350 lignes) — la formation était sa dernière utilisatrice. Il ne
reste que les gabarits partagés.

**Quatre allers-retours sur la forme**, dans l'ordre, pour qu'aucun ne soit
défait par erreur :

1. *« Ce n'est pas assez propre, la séparation entre les blocs n'est pas
   évidente, ce ne sont que des lignes »* → passage en **grille à deux colonnes
   de panneaux**. Ce n'est pas un retour aux tuiles : la tuile était la forme du
   *contenu*, ici c'est le contenant d'une section, et ce qu'elle porte reste
   varié — chiffres nus, histogramme, texte gravé, lignes, barre d'entonnoir.
2. *« Un seul bloc avec tous les boutons, et le rythme ne doit pas sortir en
   premier »* → ordre final : **Le cap | À faire**, puis la matière propre |
   le bilan.
3. *« Les boutons n'ont pas besoin d'être dans une tuile, mets-les en bas »* →
   pied de page, hors panneau.
4. *« Des pastilles plus arrondies, et de couleur »* → et **c'était le fond, pas
   la couleur** : dans un panneau, une pastille teintée se fondait dans la
   carte ; sur le fond nu de la page, l'encre de l'espace la détache.

Puis **une passe de densité** (« j'ai une bonne vision, je préfère plus
d'informations sur moins d'espace ») : textes d'un ou deux crans plus petits,
panneaux resserrés de 24 à 16 px, et **les cibles tactiles scindées — 44 px sur
téléphone, 32 px sur grand écran avec un pointeur fin**. La règle des 44 px
protège un doigt ; sous une souris elle ne fait que pousser le reste vers le
bas. Le nom de l'espace a aussi quitté les lignes de tâches **des pages espace
seulement** : ailleurs les espaces se mêlent, il y reste indispensable.

### 4. L'argent de Yuno

L'objectif « Rembourser mon matériel » avait une cible écrite en dur — 5 000 € —
que rien ne mesurait. Il se calcule maintenant :

> **cible** = somme des prix du matériel **+** somme des frais de déplacement
> **progression** = somme des montants encaissés

**Table `materiel` créée** ; Noé y a saisi ses dix pièces — **4 612 €** — pendant
la session. Les **trois jalons chiffrés** de l'objectif (1 000 / 2 500 / 5 000 €)
ont été **supprimés** : la cible bougeant à chaque achat, un palier fixe cessait
d'être l'arrivée. Les trois jalons qualitatifs restent, et disent le chemin.

**Les frais s'ajoutent à la cible, ils ne se retranchent pas des revenus** —
Noé a demandé les deux formes, dans cet ordre, et c'est la seconde qui reste.
Même arithmétique, meilleure lecture : ce qu'on a gagné reste ce qu'on a gagné,
c'est la dette qui grossit de l'essence.

**Une prestation se saisit depuis deux écrans mais n'existe qu'une fois** : la
fiche d'une sortie sur le site Yuno (reliée par `commandes.evenement_id`) et le
détail de l'objectif dans `#objectifs`. Deux tables en feraient deux comptes.
Vider les deux champs d'argent sur une sortie **retire** la prestation — sans
quoi une saisie erronée resterait à zéro dans le compte, sans moyen de la
reprendre.

**La fiche d'une sortie Yuno a trois états** désormais : l'aperçu (qui raconte —
photo, nom, rencontres), **les détails** (qui récapitulent champ par champ, y
compris l'heure, les clubs et l'argent), et l'édition (48 rem, deux colonnes,
trois groupes).

### 5. Les tâches se répètent

Mêmes colonnes, mêmes mots, même pastille que pour un événement. L'arithmétique
des dates est descendue dans `js/format.js` — `js/api.js` en a besoin, et
`js/calendrier-commun.js` aussi, or celui-ci importe l'API : l'inverse aurait
fait un cycle.

**La règle qui n'a pas d'équivalent chez l'événement, et qu'il ne faut pas
« corriger »** : une tâche porte **un seul** `statut`. La cocher marquerait toute
la série faite pour toujours. **Une tâche répétée ne se termine donc pas : elle
glisse à l'occurrence suivante** et écrit sa victoire au passage. Passé la fin
déclarée, la série s'arrête et la tâche se termine pour de bon. L'annulation la
ramène à l'occurrence d'avant.

Conséquence assumée : dans l'espace Tâches, une tâche répétée n'apparaît jamais
comme faite, donc son cercle ne la « décoche » pas — il avance encore d'un cran.
L'annulation vit sur l'accueil, avec sa ligne de six secondes.

### 6. Le calendrier, en vue semaine

Deux réglages demandés en cours de route :

- **Le titre commence à la suite du rond** et repasse **sous lui** au retour à
  la ligne. La solution évidente — faire flotter le rond — ne marche pas : un
  titre coupé à trois lignes est un bloc `-webkit-box`, et un tel bloc établit
  son propre contexte et **refuse de contourner un flottant** (mesuré : il se
  rangeait à droite). Le rond est donc **sorti du flux** et le titre indenté sur
  sa première ligne. C'est la seule façon de garder les deux.
- **Les événements gardent leur heure au-dessus du titre** — Noé l'a redemandée
  après coup. Le partage se fait tout seul : une barre à heure ou à durée reste
  en colonne, les autres passent en ligne. Utile à savoir : **le calendrier ne
  donne un rond qu'aux tâches et aux publications**, jamais aux événements.
- Sur téléphone, la semaine à sept colonnes rend sa ligne au rond : à 40 px de
  large, une première ligne amputée ne tiendrait que deux lettres. Le **jour
  ouvert en grand** garde la lecture en ligne.

### 7. La préparation Yuno n'apparaît qu'à 48 h

Sur l'accueil du site Yuno, une sortie ne monte plus qu'à **deux jours** de son
début. Sans cette borne, un match posé trois semaines plus tôt occupait le haut
de l'écran pendant trois semaines — et une préparation qu'on ne peut pas encore
faire n'est pas un rappel, c'est du décor. **La feuille, elle, n'attend pas** :
elle se crée et se remplit quand on veut. C'est l'accueil qui se tait. Une
sortie en cours ou qui vient de finir n'est pas soumise à la borne.

### Ce qui a été vérifié, et comment

**Tout au navigateur, sur les vraies données** — il n'y a pas de base de bac à
sable. Chaque écriture d'essai a été relue puis supprimée, et la base recomptée.
Deux fois une ligne de Noé a été touchée (une prestation inventée sur un vrai
match) ; les deux fois elle a été retirée dans la minute.

Vérifiés : les huit espaces du hub montent sans erreur, dans les deux thèmes et
en mobile ; l'aller-retour complet de chaque écriture (objectif, jalon,
matériel, prestation, tâche répétée cochée puis annulée, réunion FCH) ; les
sept cas de la borne des 48 h ; les trois états de la fiche de sortie.

**Cinq défauts que seul le navigateur a révélés**, tous corrigés :

1. **La table `materiel` n'avait pas ses privilèges.** Une politique RLS ne
   suffit pas : une table créée en SQL n'hérite pas des `GRANT` que le tableau
   de bord Supabase pose tout seul, et PostgREST répond « permission denied »
   avant même de lire la politique. Le `GRANT` est dans la migration.
2. **Les cercles des tâches étaient des boutons morts** sur les pages Yuno et
   FCH — le gabarit produit le cercle, aucune page ne traitait le clic. Le geste
   est maintenant posé **une seule fois** dans `js/taches.js`.
3. **Au-delà de 60 rem, `.bloc ul:not(.liste-jalons)` passe toute liste en
   grille de colonnes de 21 rem.** Dans un panneau de 440 px elle n'en trouvait
   qu'une, et `flex` n'avait plus prise. Trois listes en sortent explicitement.
4. **Une règle CSS écrite 60 lignes trop haut** : à spécificité égale c'est la
   dernière qui gagne, et la densité était ignorée en silence.
5. **Le cap se hachait en trois colonnes de 130 px** dans un panneau de 490 :
   sa bascule regarde la largeur de la *fenêtre*, pas celle de son contenant.

**Un défaut d'usage, aussi** : presser « + Une réunion » au FCH créait un
événement sans objet — donc pas une réunion — qui disparaissait sitôt noté.
L'objet est posé d'avance, et le filtre compare désormais à la **fin** de la
réunion (une réunion notée aujourd'hui sans heure tombe à minuit et se croyait
passée).

---

## 0 ante terdecies. La session du 24–25 août — la journée dans la semaine, et le FCH à trois états

**Deux commits, poussés** : `03c8a9a` (la journée, les icônes de la tuile, le
bleu du FCH au calendrier, les trois états des publications) et `cf4db78` (le
trait sous le champ de la tuile, retiré). Plus une **migration de données**,
`20260825090000_trois_etats_publications_fch.sql`, appliquée en base.
`fch-spec.md` et `CLAUDE.md` ont été tenus à jour au fil de l'eau.

La session a commencé sur une demande d'une ligne — « supprime la phrase sous
le calendrier de la semaine » — et **chaque réponse en a appelé une autre**.
Sept demandes, dont quatre corrigent la précédente. C'est le mode de travail de
Noé : il regarde, il essaie, il redirige. Ce qui suit dit **où l'on est
arrivé**, et surtout **ce qui a été essayé puis abandonné**, pour qu'une
session future ne le remette pas en croyant améliorer.

### 1. La journée s'ouvre DANS la semaine (accueil)

Presser le titre d'un jour de « Ta semaine » (« mar. 25 ») lui donne toute la
largeur ; represser ce même titre rouvre la semaine. Deux flèches passent au
jour voisin, éteintes aux deux bouts — au-delà du dimanche il faudrait changer
de semaine, et « Ta semaine » ne serait plus la semaine.

**Ce n'est PAS un autre écran, et c'est le cœur de la chose.** C'est la même
grille dont les sept colonnes changent de largeur : les traits entre les jours
glissent jusqu'aux bords, puis s'effacent. D'où trois contraintes, à ne pas
défaire :

- `--cal-colonnes` porte **sept valeurs écrites une à une**, jamais
  `repeat(7, 1fr)` : entre les deux formes, le navigateur n'a rien à
  interpoler et le mouvement redevient un saut.
- **Ouvrir ou fermer ne redessine rien** : `viserLeJour` (js/dashboard.js) ne
  touche qu'au style de la grille. Un `innerHTML` couperait l'animation net,
  faute d'un état de départ.
- Une colonne à zéro garde son contenu (il rétrécit avec elle, c'est ce qui
  rend le mouvement lisible), mais ses titres passent en `nowrap` : à 0 px de
  large, un texte qui se replie ferait grandir la ligne pendant qu'on la
  resserre.

L'animation demande un navigateur qui interpole `grid-template-columns`
(Chrome 107+, Safari 16+). Ailleurs le passage se fait d'un coup — c'est-à-dire
comme avant, jamais cassé.

**Trois formes essayées avant celle-là**, dans l'ordre : (a) une fenêtre-liste
par jour, (b) une grille d'un seul jour rendue à part, (c) celle qui reste.
La (b) a échoué sur un détail qui vaut d'être connu : `segmentsDeLaSemaine`
lisait `jours[6]` pour son bord droit, ce qui valait `undefined` pour une ligne
d'un seul jour — donc, par le défaut de `versDateISO`, **aujourd'hui**. Une
journée ouverte sur demain se dessinait vide. La fonction lit maintenant le
dernier jour de la ligne, quelle qu'en soit la longueur.

**Et l'entrée a changé une fois** : d'abord le fond du jour (« clique sur un
jour »), puis **le titre du jour** — la case reste le fond qu'on glisse et sur
lequel on dépose une barre, elle ne pouvait pas porter les deux gestes.

**La phrase d'aide sous la grille ne se dit plus sur l'accueil**
(`aide: false`) : les gestes s'apprennent une fois, dans l'espace Calendrier,
où elle reste.

### 2. Les publications du FCH ont TROIS états

`à préparer → à programmer → publié`. « Brouillon » et « prêt » disaient deux
fois la même chose pour le club, et aucun des deux ne disait ce qu'il restait à
faire.

**Aucun changement de schéma, et c'est délibéré** : les trois réutilisent des
valeurs que le CHECK accepte déjà — `idee`, `pret`, `publie` —, ce sont les
**mots** qui changent (`nomDuStatut`, js/calendrier-commun.js). Les cycles
vivent dans `CYCLES_PUBLICATION`, à côté des réseaux et des formats, **et pas
dans publications.js** : la tuile du calendrier en a besoin, et c'est
publications.js qui importe calendrier-commun, jamais l'inverse. Yuno garde ses
cinq étapes. La seule ligne du club qui portait `brouillon` est passée en « à
préparer » (migration ci-dessus).

**Deux gestes pour changer d'état, et ils ne font pas la même chose :**

- **le rond de la barre avance d'un cran** (`data-avancer-pub`) — le geste
  rapide, sans quitter la grille, arrêté au dernier état ;
- **la pastille de la tuile ouvre un menu** — le geste complet : n'importe quel
  état, y compris en arrière.

**Une case à cocher a été proposée et écartée** (Noé demandait un avis) : elle
ne dit que fait/pas fait, et ferait sauter « à programmer » — le seul état qui
distingue un visuel qui attend sa date d'un visuel qui n'existe pas encore, et
c'est justement ce qu'on vient voir le matin.

**La forme de ce réglage a bougé trois fois dans la tuile** : trois boutons
alignés, puis un menu déroulant à droite de la ligne des gestes, puis **une
pastille dans l'en-tête**, à la suite de la nature et de l'espace — les trois
disent ce qu'EST la publication, elles se lisent ensemble. Le menu est dessiné,
jamais le `<select>` du système (règle du 14 août), **et sans chevron** : à
cette taille il pesait autant que le mot.

**La couleur change de TEINTE, pas d'intensité** (deuxième demande de Noé,
après un premier essai en dégradé d'accent) : rouge → ambre → vert
(`TEINTES_ETAPE`, interpolées si le cycle compte plus de trois pas). Seule la
teinte part du JS ; saturation et clarté sont réglées dans le CSS, une fois par
thème — la même pastille doit se lire sur fond clair comme sur fond sombre.
**Ce rouge et ce vert ne rouvrent pas la porte aux couleurs d'alerte** : ils ne
jugent aucune échéance, ne bougent jamais seuls, et disent une étape de
fabrication que Noé a posée lui-même. C'est écrit à côté de la règle, § 5.

**Une publication se lit désormais comme une TÂCHE au calendrier** : plus
d'aplat de couleur (l'aplat reste aux choses qui *arrivent*), un trait à gauche,
et **un rond, pas un losange** — creux « à préparer », à moitié plein « à
programmer », coché « publié », titre barré.

**Conséquence assumée : le calendrier du hub garde les publiées.**
`api.publicationsDatees()` ne les écarte plus. Sans ça le troisième état était
invisible et irréversible depuis la tuile, et une publication partie aurait
disparu du planning là où une tâche faite y reste, barrée. Les deux sites, eux,
continuent de ranger les publiées sous leur pli.

### 3. La tuile de détail, et le bleu du FCH

- **« Modifier » et « Supprimer » sont devenus un crayon et une corbeille**,
  puis **réduits à 32 px** (ils restent au-dessus du seuil d'une cible isolée,
  24 px), **la corbeille en rouge**. Le mot survit dans `title` et
  `aria-label`. `.bouton-icone` a quitté yuno.css pour styles.css à cette
  occasion : la fenêtre de détail est commune au hub et aux deux sites.
- **Le FCH est BLEU dans le calendrier du hub**, et là seulement. La demande a
  été resserrée deux fois par Noé : « tout ce qui concerne le FCH », puis
  « uniquement dans le calendrier », puis « le calendrier du hub ». Ailleurs
  (espace Tâches, pastilles, fiches, les deux sites), la couleur double du club
  et son rouge ne bougent pas. La mesure du 21 août qui avait fait choisir le
  rouge reste vraie et reste écrite : le bleu du club est la couleur d'espace
  la plus proche du perso. Dans une grille, la colonne et l'étiquette disent le
  espace avant la couleur.
- **Le champ de la tuile de capture n'a plus AUCUNE décoration de focus**
  (demande en deux temps : d'abord la couleur, puis le trait lui-même). C'est
  la seule exception du hub à « le focus clavier jamais supprimé », et elle est
  écrite au-dessus de la règle dans styles.css : la tuile n'existe que pour ce
  champ, elle s'ouvre avec le curseur dedans et le clavier levé. Les pastilles
  gardent le leur.

### Ce qui a été vérifié, et comment

Tout au navigateur, sur les vraies données — il n'y a pas de bac à sable :

- la journée s'ouvre, les flèches avancent et s'éteignent aux deux bouts, le
  titre referme ; les colonnes interpolent (mesuré à mi-course :
  `44px … 166px … 44px`) ;
- l'espace Calendrier garde sa phrase d'aide, ses titres non ouvrants et ses
  sept colonnes égales — la journée est un ajout de l'accueil, pas une
  modification du calendrier ;
- le rond avance d'un cran **sans ouvrir la tuile** (`stopPropagation`), la
  pastille pose n'importe quel état, le menu se referme même quand on choisit
  l'état déjà posé ;
- l'écriture arrive bien en base (relue en SQL), et **tout ce que les essais
  ont changé a été rendu à l'identique** — sauf une ligne, ci-dessous ;
- les neuf espaces montent sans erreur console après tous ces changements.

**Un point d'honnêteté** : « Résultat CDF » (24 août) est resté en **publié**
en fin de session. Mes essais l'avaient remis en « à préparer » ; il est
repassé en publié après cette remise à zéro, très probablement sous les doigts
de Noé, qui suivait l'aperçu en direct. Une pastille suffit à le corriger.

**Un artefact d'outillage, pas du site** : dans l'onglet d'aperçu, le service
worker a fini par refuser de se réenregistrer, après une dizaine de vidages de
cache forcés. `sw.js` n'a pas été touché et se sert correctement (200,
`text/javascript`) ; un onglet neuf le réenregistre.

---

## 0 ante quaterdecies. La session du 24 août — les réunions trouvent leur forme

**Cinq commits, tous poussés** : `d99062e` (tuiles de préparation), `bac89a8`
(habillage FCH), `0e3fdf3` (modèle depuis la feuille Yuno), `b15af2b` (fiche
selon le rôle, modèles, logo dans l'onglet), `d990410` (modèles échangeables,
idées FCH modifiables). Plus `087bd4f`, qui écarte `.claude/` et `PRODUCT.md`
du dépôt — un skill tiers installé ce jour-là pesait des centaines de fichiers
qui seraient partis sur GitHub Pages avec le site.

`fch-spec.md` fait autorité sur le détail des réunions ; il a été tenu à jour
au fil de l'eau, y compris pour les revirements.

### L'aller-retour de la journée — à lire avant de toucher aux réunions

**La préparation des réunions a changé de forme quatre fois dans la journée.**
L'ordre compte, parce que chaque étape a une raison, et qu'une session future
risquerait de « réparer » ce qui a été retiré exprès :

1. **Le matin — la fiche s'adapte au RÔLE.** Quand Noé anime, le contrat
   complet du guide (type, objectif collectif, participants, envois, ordre du
   jour, présentation, kit). Quand il **y assiste**, la fiche se réduit à ce
   qui lui appartient : *son* objectif, les participants, **ses questions et
   points à aborder** — « sans que ce soit moi qui décide du type de réunion,
   des docs à envoyer, de l'ordre du jour, la présentation ». Plus le
   compte-rendu, entier dans les deux cas. Garde-fou posé au passage :
   l'enregistrement n'écrit que les champs que le formulaire portait, donc une
   fiche de participant n'efface pas un type déjà en base.
2. **Puis les six modèles semés reviennent** en checklist Avant · Pendant ·
   Après sur la fiche (« le modèle par défaut peut ne pas être le bon »).
3. **Puis un modèle par TYPE** dans la liste : « CA · j'anime » et « CA · j'y
   assiste » sont deux **versions** du même modèle, pas deux entrées — et une
   **case « J'anime la réunion »**, sous la date de la fiche, décide de la
   version. Elle écrit `reunion_animee` sur l'ÉVÉNEMENT : la cocher bascule la
   fiche entière.
4. **Le soir — les checklists partent.** D'abord l'avant et l'après (doublons
   de « Ta préparation » et de « Conclure »), puis le pendant, puis « ce
   principe » entier. **Les feuilles de réunion ont été supprimées de la
   base** ; les feuilles à cases restent l'outil des SORTIES Yuno.
5. **Mais les modèles survivent** sous une autre forme (« on a perdu la
   possibilité de changer de modèle ») : un **menu dépliant « Modèles » en
   haut à droite de la fiche**. Choisir un modèle **verse ses lignes en TEXTE**
   dans « Les questions et points / Tes notes » — de la matière à
   retravailler, pas des cases. Et **changer de modèle ÉCHANGE ces lignes** :
   toute ligne correspondant mot pour mot à une ligne d'un des modèles cède la
   place ; une ligne écrite ou retouchée par Noé n'y correspond plus, elle
   reste, en tête. Rien ne se redessine — une frappe en cours n'est jamais
   perdue.

**Ne pas ramener les checklists de réunion sans une demande explicite.**

### Le reste de la journée

| Chantier | Où |
|---|---|
| **Le logo EST l'onglet Accueil** — plus de logo en tête de page, un pochoir teinté par `currentColor` : blanc plein quand actif, bleu-gris sinon | `hermitage.js`, `fch.css`, `img/fch-logo-pochoir.png` |
| **Une idée de « Créer » s'ouvre au clic et se modifie** — fenêtre volante : titre, réseau, format, rubrique, date, notes ; vider la date la renvoie à la banque | `#hermitage/creer` |
| **Le modèle se change depuis la feuille** — un pli sur la feuille Yuno : les lignes manquantes s'ajoutent, rien de coché ne bouge | `#yuno/preparations/<id>` |
| **Les feuilles en tuiles compactes**, plus hautes que larges, côte à côte | `#yuno/preparations` |
| **Le fond du site FCH en dégradé radial** depuis le coin haut droit, l'onglet actif en blanc | `fch.css` |

**Le pochoir du logo** est un fichier à part : le PNG d'origine porte un épais
contour blanc de sticker qui, en masque direct, rendait une tache pleine. Il a
été fabriqué depuis le logo **sans Pillow** (absent de la machine), en
réutilisant le lecteur PNG maison de `tools/generer-icones.py` — 37 Ko.

**Le dégradé du FCH a demandé six essais** (linéaire haut→bas, inversé, deux
couches, radial, plus large, moins large). Valeur finale : radial depuis le
coin haut droit, `#0039a6 → #16337d (58 %) → #0a102c`, avec
`min-height: 100vh` sur le body — sans quoi une page courte arrêtait la pente
et laissait une bande unie dessous. **Le 58 % a été réglé à l'œil** (50 trop
serré, 65 trop large) : ne pas « arrondir ».

### Ce qui a été corrigé en passant

- **Une idée de la banque du FCH ne s'ouvrait pas** — ouvert depuis le 13 août,
  clos aujourd'hui : les tuiles portaient `data-ouvrir-pub` sans que
  `hermitage.js` n'écoute jamais l'attribut. Le clic ouvre désormais une
  fenêtre d'édition (et « À venir » a gagné la même porte).
- **La lisibilité du logo sur le bleu** — question ouverte depuis le 7 août,
  close par le pochoir : le logo est monochrome dans l'onglet, il ne peut plus
  se perdre dans le fond.

### Vérifié comment

Au navigateur à chaque étape, et en base pour tout ce qui écrit. Deux
précautions qui ont servi :

- **la fiche du CA était en cours de remplissage par Noé pendant la session** —
  le champ a été sauvegardé avant tout test de versement, l'échange de modèles
  éprouvé (45 lignes → CA → Autre → CA), puis l'état voulu remis ;
- **la déduplication a été prouvée en base** : appliquer à une feuille son
  propre modèle n'ajoute rien (11 lignes → 11).

## 0 ante quindecies. La session du 21 août — l'egress, la semaine, et les réunions du FCH

**Cinq commits, tous poussés** (`ee372bf` et `c1dc1ad` ferment la soirée du
15 ; `1dd9bda`, `60f17d6` et `8762577` sont du 21). Les cahiers des charges
font autorité sur le détail : `yuno-spec.md` et `fch-spec.md`, mis à jour au
fil de l'eau.

### La fin de soirée du 15 (après le dernier état des lieux)

| Chantier | Où |
|---|---|
| La vue Week-end filtrée **par compétition**, tuiles élargies | `#yuno/calendrier` |
| La fiche d'un club : **« Matchs couverts »** à droite, **3 matchs proposés** en tuiles | `#yuno/vivier` |
| **Relier un événement à ses clubs** — partout : tuile, modification, les deux formulaires du Carnet | `calendrier-commun`, `yuno.js` |
| La carte de la fournée refaite : tout à gauche, croix au coin, bouton bleu, **4 de front** | `#yuno/passerelle` |
| **Les écussons des 97 clubs**, partout où un club se nomme | `img/clubs/`, `js/logos-clubs.js` |
| Le « + » flottant **se retire** quand une fenêtre est ouverte ; croix pour écarter la préparation de l'accueil | `yuno.js` |

Les écussons sont **dans le dépôt** (804 Ko, 64 px), rapatriés par
`tools/telecharger-logos.py` — ESPN pour 79 clubs, TheSportsDB pour les 18 du
National ; la table nom → fichier est ÉCRITE dans l'outil, jamais rejouée. La
coquille précharge la table, pas les images.

### Le 21 août, premier chantier : la bande passante (mail de Supabase)

Supabase a écrit : le **cached egress** dépassait les 5 Go du plan gratuit.
Diagnostic vérifié : 26 photos quasi pleine taille (43 Mo), servies par des
liens signés UNE HEURE refabriqués à chaque visite — des adresses toujours
neuves, donc un navigateur qui retéléchargeait ce qu'il avait déjà.

Deux réponses (commit `1dd9bda`) :

- **la réduction à l'envoi resserrée** : 1600 px / JPEG 0,82 (au lieu de
  2400/0,85), et une image déjà petite mais au-dessus de 500 Ko est ré-encodée
  quand même — c'était le trou. Les 26 photos en ligne ont été repassées au
  même moulin, chacune vérifiée décodable et plus légère avant d'écraser :
  **43 Mo → 8,6 Mo** ;
- **les liens signés durent UN MOIS et se réutilisent 25 jours** depuis un
  garde-manger `localStorage` (`yuno-photos-signees`, dans `api.urlsDesPhotos`).
  `SIGNATURE_UTILE` (yuno.js) pointe sur la même constante.

Attendu : l'egress mensuel divisé par ~80. **À vérifier dans quelques jours**
sur le tableau de bord Supabase (Settings → Usage).

### Le 21 août, deuxième chantier : la semaine qui tourne, et la loupe

- **La fournée est hebdomadaire pour de vrai** (migration
  `20260821120000_fournee_semaine.sql`) : la spec le promettait, rien ne le
  faisait — le commentaire SQL de `en_fournee` disait même l'inverse.
  `fournee_semaine` garde le lundi du choix, posé dans le même geste ; au
  chargement des pistes, les fournées d'une semaine passée retournent au
  vivier (le site n'a pas de minuit à lui — c'est la première visite de la
  semaine qui fait le ménage). Les propositions tournaient déjà (graine =
  lundi, « passer » effacé avec la semaine).
- **Une loupe sur Réseau, Passerelle et vivier** : la barre se déploie à
  gauche de la loupe, sur la ligne du titre — la loupe ne bouge pas d'un
  pixel, pas d'anneau doré ; rien ne s'affiche tant que rien n'est tapé ; les
  résultats sont des lignes à filets (la ligne du vivier, sans le prochain
  match) ; le « + » ajoute à la fournée sans changer de page, sans perdre le
  curseur.

### Le 21 août, troisième chantier : les réunions du FC Hermitage

Le gros morceau (commit `60f17d6`), spécifié avec Noé avant d'être construit.
`fch-spec.md` fait autorité ; en bref :

- **une réunion est une FACE de l'événement** : `reunion_objet` (CHECK ca ·
  alternance · communication · partenariat · autre — libellé « CA » tel quel,
  demande de Noé) en est le marqueur, plus `reunion_animee`. Pastille
  « Réunion » sur la tuile : toujours offerte sur le site FCH, révélée au hub
  quand l'espace choisi est fch — le motif exact de `type_moment`/photo ;
- **le site FCH a gagné le « + » flottant** (tuile commune, nature Événement
  d'abord) et un onglet **Réunions** ; son accueil ouvre sur **la réunion du
  moment** (phase + 3 lignes cochables) ;
- **la feuille de préparation est un module commun** désormais
  (`js/preparations-commun.js`, CSS déménagé dans `styles.css`) — la leçon du
  calendrier : un deuxième site, un module, jamais une copie. Yuno vérifié
  intact ;
- **six modèles semés** en migration (`20260821150000_reunions_fch.sql`), du
  vrai savoir-faire de conduite de réunion : CA en deux versions (« CA ·
  j'anime » / « CA · j'y assiste » — animer et assister sont deux métiers),
  point alternance, réunion communication, rendez-vous partenaire, les
  essentiels. **Le bon modèle se propose d'office** (objet + rôle) ;
- **le bilan n'est pas le compte-rendu officiel** : deux questions pour soi,
  une troisième pour l'animateur seulement (`bilan_animation`), et **chaque
  ligne « à faire » devient une tâche fch** à la première écriture — jamais
  aux suivantes.

Testé de bout en bout sur le vrai site (création → préparation → coche →
bilan → tâche), puis nettoyé. Deux bugs attrapés en route : la **liste
blanche** de `creerEvenement` qui jetait les colonnes nouvelles en silence, et
le **double branchement** `brancherChoix` + `brancherCapture` qui refermait
les menus de formulaire du FCH sitôt ouverts (commit `8762577`).

### Le 21 août au soir : le calendrier du FCH, puis la refonte des réunions

**Pas encore commité en fin de session.** Trois chantiers, dans cet ordre :

1. **Le calendrier du site FCH a ses trois vues** — mois (par défaut),
   semaine, agenda, avec la barre de période. Tout vient de
   `calendrier-commun.js` ; seul `hermitage.js` a changé. Sont venues avec :
   la fenêtre de détail (modifier, supprimer), le glissement pour poser, le
   report d'une barre, le « +N », le cercle d'une tâche cochable, Échap. Les
   **grilles montrent le passé**, l'agenda garde sa règle (ce qui vient).
   Réparé au passage : la **pastille de nature de la tuile ne faisait rien**
   sur ce site — aucun gestionnaire pour `data-nature-creation`, on ne pouvait
   donc y noter qu'un événement.
2. **La case « Relances/Commandes » a quitté ses filtres** (demande de Noé) :
   le site n'assemble ni l'une ni l'autre. `construireFiltres` accepte une
   option `offertes` ; le hub et Yuno gardent leurs cinq cases.
3. **Les réunions, entièrement refaites** (demande de Noé, avec le guide
   « Réunions efficaces » du club en pièce jointe) : la feuille à cases
   listait des gestes, le guide demande une **structure**. Voir `fch-spec.md`,
   qui fait autorité — en bref : trois tables neuves
   (`20260821200000_fiches_reunion.sql`, **appliquée**), une fiche en six
   blocs (contrat, ordre du jour orienté action, présentation, suivi, kit
   d'animation si j'anime, conclure), et un **tableau des actions** qui
   survit aux fiches et jumelle une action « pour moi » avec une tâche fch.
   Les **portes vers le Drive** en font le point d'entrée unique : « créer »
   copie le dernier document (le thème du club suit), un bouton copie le nom
   attendu par la convention du dossier, et le lien se colle sur la fiche.

Testé sur le vrai site (fiche → point → traité → action → tâche jumelle),
vérifié en base, puis nettoyé. **Une fiche vide subsiste volontairement** :
celle de la « Réunion CA » du 24 août — la prochaine, autant qu'elle attende
déjà. Les six modèles de préparation du matin restent en base sans servir.

4. **Le FCH n'avait aucune couleur dans le calendrier du hub** — signalé par
   Noé, et c'était un vrai bug, pas un oubli de goût. Le FCH est le seul
   espace dont `--couleur-espace` est un **dégradé** (ses deux couleurs) ; or
   le calendrier s'en servait pour des **bordures** et des `color-mix()`, qui
   exigent une couleur. CSS jette la déclaration entière sans un mot : les
   barres du club sortaient sans fond ET sans bordure (`border-left-width: 0`,
   vérifié au navigateur), seules de tous les espaces.

   Deux corrections. La variable de couleur pleine s'appelait
   `--couleur-espace-texte` — **un nom qui mentait**, et c'est lui qui a piégé
   le calendrier : elle est renommée **`--couleur-espace-pleine`**, avec la
   vraie règle écrite au-dessus des définitions (dégradé = `background` et
   rien d'autre ; pleine = partout où une couleur est exigée). Les trois
   règles fautives (`.cal-barre-element`, `.cal-type-tache`,
   `.cal-journee-ligne`) l'utilisent désormais.

   **La couleur pleine du FCH est le ROUGE, pas le bleu** (choix de Noé, qui a
   demandé de trancher selon la ressemblance — mesuré plutôt qu'estimé à
   l'œil). Écart perceptuel du bleu du club au perso : **26 en clair, 18 en
   sombre**, quand les deux espaces les plus proches du hub sont déjà à 55 et
   53 — le bleu était deux à trois fois trop près. Le rouge se pose à 53 et
   54, l'écart de tout le monde, et rien d'autre n'est rouge dans la palette.

   **Ce rouge n'est pas une couleur d'alerte, et le hub n'en a toujours pas.**
   Il est posé sur *tout* ce qui vient du club, quel que soit l'état de la
   ligne : une couleur qui ne bouge jamais ne peut rien signaler. Ne pas la
   « corriger » plus tard en croyant appliquer la règle du § philosophie.
   Le dégradé, lui, reste partout où un fond l'accepte (pastilles, trait de
   l'agenda) : les deux couleurs du club continuent de s'y voir.

   **AMENDÉ le 25 août 2026 : dans le calendrier du hub, le FCH est BLEU**
   (demande de Noé, en trois temps — « tout ce qui concerne le FCH en bleu »,
   puis « uniquement dans le calendrier », puis « le calendrier du hub »). La
   règle vit dans `#bloc-semaine [data-espace="fch"]` et
   `#espace-calendrier [data-espace="fch"]` : là, et là seulement, les deux
   variables prennent `--club-fch-bleu`. Partout ailleurs — l'espace Tâches,
   les pastilles, les fiches, les deux sites — la couleur double et son rouge
   ne bougent pas. La mesure ci-dessus reste vraie (le bleu du club est la
   couleur la plus proche du perso) ; dans une grille, la colonne et
   l'étiquette disent l'espace avant la couleur.

5. **La refonte du Réseau chez Yuno**, en deux passes le même soir : proposée
   dans le chat, validée, construite avec une sous-navigation en pastilles —
   puis **corrigée sur les retours de Noé** (« pas trop fan des pastilles »).
   `yuno-spec.md` fait autorité ; l'état final :

   - **le palier `#yuno/reseau` est mort** — l'onglet Réseau ouvre la
     Passerelle (bandeau + fournée), `#yuno/passerelle` reste un alias, les
     relances du lundi se lèvent aussi sur `reseau` ;
   - **pas de sous-navigation** : la famille se relie par des **tuiles de fin
     de page** (CRM et Le vivier côte à côte sous la Passerelle) et par le
     **bandeau cliquable** — « clubs contactés » ouvre le vivier, « entrés au
     réseau » ouvre le CRM. Le bandeau est **centré**, le titre « La
     Passerelle » a disparu (la loupe reste au bord droit), et « Propositions
     de la semaine » fait **la même largeur** que la tuile du club proposé ;
   - **nouvel onglet MISSIONS** (⚠ nom provisoire, choisi par moi — à valider
     par Noé) entre Créer et Réseau : il ouvre `#yuno/preparations` et
     regroupe préparations, leurs modèles et les **commandes**
     (`#yuno/commandes`, leur page) — tuiles croisées Préparations ↔
     Commandes. « Nouvelle commande » depuis une fiche du CRM pré-remplit le
     client (`etat.prefillCommande`, effacé en quittant la page). Pas de
     total encaissé — tranché, « pas pour le moment » ;
   - **les modèles de messages sont une arrière-boutique** : plus d'entrée de
     navigation, un lien discret en bas de la Passerelle et du CRM ;
   - **les feuilles et modèles du FCH n'entrent plus dans Yuno** (demande de
     Noé) : `preparationsToutes` embarque l'espace de l'événement lié, Yuno
     filtre photo (une feuille sans événement est à lui), et les modèles sur
     `espace = 'photo'`.

   Vérifié au navigateur : arrivée par l'onglet, alias, chiffres-portes,
   Missions (liste sans le FCH), Commandes, fiche → Nouvelle commande ; rien
   créé en base.

6. **La loupe est montée dans la barre d'onglets** (demande de Noé, dernier
   geste de la session) : visible sur TOUTES les pages du site, tout à droite
   — sa marge automatique centre les onglets en pendant de celle du premier —
   et **sticky au bord droit sur téléphone**, où la barre déborde et défile.
   Ouverte, la barre de recherche prend la ligne des onglets (ils s'effacent,
   Échap les ramène) et les résultats se posent dessous ; les pages qui ne
   lisent pas le vivier le **chargent au premier clic**. Elle ne cherche que
   les clubs du vivier — extension à d'autres fonds envisageable plus tard.
   `enTete(vue, etat)` porte tout ; `squelette` la montre fermée. La liste
   `.recherche-clubs` vit hors `.bloc` et porte son propre habit. À savoir :
   sur 375 px, **l'icône calendrier passe hors écran** (5 onglets + 2 icônes) —
   la barre défile pour l'atteindre ; si ça gêne Noé, resserrer les onglets ou
   rendre le calendrier sticky aussi.

7. **Les Missions réorganisées — l'événement pivot** (option A, proposée à
   l'écrit et validée par Noé, nom « Missions » confirmé). `yuno-spec.md`
   fait autorité ; en bref : `commandes.evenement_id` en base (migration
   `20260821220000`, **appliquée**) ; l'onglet ouvre **`#yuno/missions`**, un
   tableau de bord — « À préparer » (les événements des 30 prochains jours,
   commandes puis sorties, avec l'état de leur feuille), « Les commandes »
   (pipeline, l'événement visé affiché), tuile → Préparations (page à part
   entière avec les modèles, `#yuno/commandes` restant un alias). La
   **commande s'ajoute en fenêtre volante** (le « + » des pages Missions ; le
   formulaire plié a disparu), l'événement se relie par son titre exact
   (datalist des événements à venir). « Nouvelle commande » d'une fiche CRM
   ouvre cette fenêtre sur Missions, client pré-rempli. **La porte
   Préparations du Journal est partie.** Tout vérifié au navigateur, rien
   créé en base.

8. **Deux retouches de forme pour finir** : les feuilles de préparation en
   **tuiles compactes** (plus hautes que larges, côte à côte — titre en tête,
   date en pied, « Bilan écrit » quand il l'est ; les modèles restent en
   lignes), et **l'habillage du site FCH** — un dégradé **radial depuis le
   coin haut droit** (bleu vif `#0039a6` → bleu nuit `#0a102c`, médian à
   58 % réglé à l'œil par Noé après plusieurs allers-retours : ne pas
   « arrondir »), `min-height: 100vh` contre la bande unie des pages
   courtes, et **l'onglet actif écrit en blanc** (la pastille jaune est
   partie). `fch-spec.md` porte le détail.

## 0 ante sexdecies. La session du 15 août — Yuno passe au réseau

**Vingt-trois commits, tous poussés.** Toute la session a porté sur **la
Passerelle et ce qu'elle a fait naître** : un vivier de clubs, leurs
calendriers, et les liens entre clubs, contacts et événements. Le hub n'a pas
été touché ; `calendrier-commun.js`, partagé avec lui, l'a été une fois (voir
plus bas). Le cahier des charges fait autorité sur le détail :
`yuno-spec.md`, §§ `#yuno/passerelle`, `#yuno/vivier`, `#yuno/messages`.

### Ce qui a été construit

| Chantier | Où |
|---|---|
| **La Passerelle v2** — le rituel hebdomadaire, à la place de la file par niveaux | `#yuno/passerelle` |
| **Le vivier** — 97 clubs, filtrés par compétition, avec la fiche de chacun | `#yuno/vivier` |
| **Les modèles de messages**, sortis de la Passerelle | `#yuno/messages` |
| **Les calendriers** — 3 314 lignes, les 97 clubs ont leur prochain match | `matchs_pistes` |
| **La vue « Week-end »** — les rencontres à couvrir, 3 colonnes colorées | `#yuno/calendrier` |
| **« À relancer »** — un message sans suite revient le lundi | `contacts.statut` |
| **Les liens** — fiche ↔ club (« rattaché à »), événement ↔ clubs (un match) | `pistes`, `evenements` |

**Six migrations, toutes appliquées** : `20260815160000` (le vivier, données
incluses), `20260815200000` (matchs, Ligue 1 incluse), `20260815210000`
(journal des chargements web), `20260815220000` (Ligue 3 et Belgique, données
incluses), `20260815230000` (statut `a_relancer`), `20260815240000`
(`evenements.club_recevant` / `club_visiteur`).

### Trois règles posées cette session, qui ne se défont pas sans la défaire

1. **Le titre d'un match est COPIÉ, jamais dérivé.** Il naît de l'affiche du
   calendrier officiel, puis vit sa vie — le réécrire ne touche pas aux liens,
   et corriger un lien ne le réécrit jamais. Un match posé se reconnaît **à sa
   date et à son club, pas à son texte**. C'est la règle des préparations,
   étendue ; elle a été vérifiée en renommant un événement en base.
2. **On n'invente pas une heure.** Le calendrier publié donne la journée et
   l'affiche à coup sûr, jamais l'horaire : « Poser au calendrier… » **ouvre la
   tuile pré-remplie** au lieu d'écrire, et Noé corrige avant de valider.
3. **« À relancer » est le seul état qui change avec le temps** dans ce dépôt.
   Il ne prétend rien de ce que Noé aurait fait — il lève un rappel — et ne
   bascule jamais sans date d'envoi connue.

### L'état de la base, au soir du 15 août

| | |
|---|---|
| Vivier | **97 clubs** · 1 contacté (Sochaux) · 1 en fournée |
| Calendriers | **3 314 lignes**, les 97 clubs ont leur prochain match |
| Envois | **1** — le premier vrai de Noé |
| Réseau | **50 fiches** (35 contact établi, 7 bon contact, 7 pas de contact, 1 message envoyé) |
| Événements | **16**, dont **1 relié à des clubs** (Torino – Milan, posé par Noé) |
| Objectifs · commandes | **0** — toujours jamais exercés |

### Ce qui reste ouvert

- **Les objectifs sont à zéro**, et c'est le point le plus important de cette
  liste. Le bas du dashboard existe pour eux, décembre approche (4 dossiers
  Studi + la vidéo, fin de l'alternance FCH) et rien n'est posé. Le cap long
  terme est la priorité n° 2 du produit ; il est vide.
- **La Suisse s'arrête à la J22** — seules journées publiées à la mi-août. Les
  douze dernières restent à charger ; en profiter pour re-vérifier les dates
  des autres championnats si des reports se sont accumulés.
- **Les mentions Léopard sont figées au 15 août**, mercato encore ouvert :
  Stroeykens (Anderlecht) et M.-A. Balikwisha (Antwerp) n'ont pas été inscrits
  faute de certitude. À revérifier après la fermeture.
- **Les trois autres chantiers** discutés avec Noé — concerts/événements,
  accréditation Vélodrome, médias congolais tous les mois — attendent que la
  forme Clubs soit éprouvée à l'usage. Le premier à faire serait **les médias
  congolais** : c'est le seul qui a un rythme (mensuel), donc le seul qui ait
  besoin d'un outil qui s'en souvienne.
- **La Passerelle n'a servi qu'une fois.** Noé a fait son premier envoi le
  15 août. Avant d'ajouter quoi que ce soit, la laisser tourner une semaine ou
  deux : c'est la méthode de l'espace, et elle vaut ici plus qu'ailleurs.

### Pièges rencontrés cette session

- **`node --check` ne voit pas tout.** Un backtick de trop dans un gabarit de
  `calendrier-commun.js` est passé : le fichier restait valide, la barre aurait
  affiché du code. `node tools/verifier-gabarits.js` **et l'écran** sont les
  seuls juges.
- **Un import manquant ne dit rien à l'écran.** `dateLongue` absent des imports
  de `yuno.js` dessinait un bloc vide, compteur et titre corrects — seule la
  console parlait.
- **Un élément de grille ne rétrécit pas tout seul** : sans `min-width: 0`, les
  tuiles du week-end débordaient sur la colonne voisine.
- **Une règle CSS écrite pour un bouton disparu peut survivre à sa cible** : le
  fond bleu du « + » venait d'un sélecteur par attribut resté en place.
- **Noé pilote l'aperçu en même temps.** Un état qui change sous les tests n'est
  pas forcément un bug — vérifier la base avant de conclure, et préférer les
  `ref` de `read_page` aux clics par coordonnées.
- **`calendrier-commun.js` a été touché une fois**, pour `vuesEnPlus` (la vue
  Week-end). Même contrat que `naturesEnPlus` : le hub ne voit rien de nouveau.
  Le calendrier éditorial partage `vueCal` et retombe sur le mois.

---

## 0 ante septdecies. La session des 14–15 août, en un coup d'œil

**Vingt-quatre commits, tous poussés.** Le site Yuno a été refondu en
profondeur ; le hub n'a été touché qu'aux endroits qu'il partage.

### Ce qui a été construit

| Chantier | Où le lire |
|---|---|
| **Les Préparations** — feuilles avant/pendant/après, modèles éditables, bilan | § 2 bis |
| **La fusion moments ↔ événements** : une sortie, deux faces (prévue, vécue) | § 2 ter |
| **Créer refondue** : le pipeline d'une idée, et sa forme | § 2 quater |
| **L'identité de Yuno** : trois couleurs, Gilroy Heavy, titres réduits | § 2 quinquies |
| **Ce qui a été retiré** : rendez-vous stats, « Œuvre finie », doublons | § 2 sexies |

### Cinq choses à savoir avant de continuer

1. **`node tools/verifier-gabarits.js` avant de pousser du HTML dans un
   gabarit.** Un accent grave nu dans un commentaire HTML ferme la chaîne :
   `node --check` passe, le module casse au chargement. Le piège s'est produit
   **quatre fois** en trois jours ; l'outil le voit, rien d'autre ne le voyait.
2. **La coquille en cache sert l'ancienne version un rechargement durant.**
   Mesurer ou juger APRÈS deux rechargements, sinon on regarde la version
   d'avant — piège rencontré plusieurs fois par jour.
3. **Une graisse ou une couleur se vérifie en MESURANT.** Une police absente ne
   se signale pas (le navigateur retombe sur la plus proche), deux attributs
   `class` sur un élément et le second est ignoré en silence. Trois défauts
   invisibles à l'œil ont été trouvés ainsi cette session.
4. **L'écran passe devant le réseau** partout où le geste tient en un clic
   (`js/ecriture.js` — ne pas la recopier). Les formulaires font exception.
5. **Le FCH reste mis de côté** par Noé — ne pas l'entamer par petites touches
   (§ 5). Yuno, lui, a occupé toute la session du 15 (§ 1 ante duodecies).

### L'état de la base, au soir du 15 août

| | |
|---|---|
| Événements | **15**, dont **13 vécus** (le Carnet de terrain) |
| Publications | **18 idées**, aucune datée, aucune publiée |
| Réseau | **47 fiches**, 7 rencontres (3 sans fiche) |
| Préparations | **1 feuille** (Red Star - Sochaux), **1 modèle** (« Match », 9 lignes) |
| Tâches · victoires · humeurs | 8 · 21 · 3 |
| Objectifs · commandes | **0** — jamais exercés avec de la matière |

**Toutes les migrations sont appliquées**, y compris
`20260815100000_publications_post_unique` (passée en fin de session : la
conversion des données avait été faite par l'API, le commentaire de colonne
attendait).

### Ce qui reste ouvert

- **« En chantier » est vide, et c'est le point à observer.** Les statuts
  intermédiaires (à développer, brouillon, prêt) n'ont jamais servi ; le bloc
  existe maintenant pour leur donner un lieu. Si dans une semaine il est encore
  vide, c'est le pipeline qui ne correspond pas à la façon de travailler de
  Noé — pas le bloc.
- **Aucune publication programmée.** Le plancher de 2/semaine n'est pas exercé.
- **Le FCH perd « Post »** : `FORMATS` est commun aux deux sites, et le format
  a fusionné avec « Carrousel ». Sans effet aujourd'hui (aucune publication
  FCH), à trancher le jour où il en aura.
- **Un décalage d'horloge** fait apparaître par intermittence
  `JWT issued at future` (PGRST303) au chargement : l'horloge de la machine
  contre celle de Supabase. Sans rapport avec le code, jamais reproduit sur le
  téléphone.

---

## 0 bis. Les Préparations (14–15 août)

Préparer une sortie — match, concert, commande — avec des modèles. Le cahier des
charges est dans `yuno-spec.md` (§4, `#yuno/preparations`) ; ici, l'état.

- **Quatre tables** (migration `20260814100000_preparations`) : modèles et leurs
  items, feuilles et les leurs. **Créer une feuille COPIE le modèle** — le bilan
  d'octobre doit refléter ce qui était prévu en octobre.
- **Trois phases** (avant · pendant · après), cases cochables à la forme des
  tâches, ajout d'une ligne en cours de route avec l'option « aussi au modèle »
  (la boucle d'apprentissage). **Un item non coché n'est jamais un raté** :
  aucun compteur de manqués nulle part.
- **Les modèles s'éditent depuis le site** (`#yuno/modeles/<id>`) : nom et items
  se corrigent en place, comme les modèles de messages.
- **Le bilan inscrit le moment au carnet** : deux questions, plus la photo et
  les rencontres, et une case « Noter ce moment au carnet » cochée d'avance —
  Noé reste l'auteur. Le moment naît lié à l'événement, son **type hérité** de
  la pastille posée à la création.
- **L'accueil montre la sortie du moment** et la phase courante de sa feuille
  (avant / pendant / après jusqu'à 24 h), avec les trois lignes qui restent —
  **cochables depuis l'accueil**.

**Vérifié en réel** sur le match du 14 août : feuille créée, items cochés et
décochés, bilan écrit puis effacé, moment lié généré avec sa victoire, tout
défait. **Reste à faire** : un seul modèle existe (« Match ») ; le choix entre
modèles est écrit mais n'a jamais servi en usage réel.

---

## 0 ter. La fusion des moments et des événements (14 août)

**La table `moments` a disparu** (migration `20260814125118`). Un événement
porte désormais **deux faces** : ce qui est *prévu* (date, lieu, `type_moment`,
sa préparation) et ce qui a été *vécu* (`vecu`, `photo_chemin`, `note`,
`oeuvre_finie`, ses rencontres). Le vocabulaire n'a pas bougé : l'interface dit
toujours « Moments vécus » et « Carnet de terrain ».

- **`vecu` se pose par un GESTE, jamais par le temps qui passe** : un match où
  Noé n'est pas allé ne doit pas compter.
- **« Retirer du carnet » efface la face vécue** — l'événement reste au
  calendrier. Le geste vit **sur la ligne du carnet**, plus dans la fiche.
- **Le carnet est passé en lignes** : 13 sorties tiennent en 548 px. Date en
  toutes lettres pour l'année en cours, en chiffres pour les précédentes.
- **Le « + » d'une rencontre ouvre la fiche complète** du réseau, pré-remplie
  (nom, « contact établi », dernier échange au jour de la sortie).

---

## 0 quater. Créer, refondue (15 août)

**Le constat qui a tout commandé** : 18 idées, toutes en statut « idée », zéro
programmée, zéro publiée. La page savait collecter, rien n'y faisait avancer.

**Elle raconte maintenant le chemin d'une idée** : `01` la carte du jour (avec
le geste de programmer dans son coin) → `02` Cette semaine → `03` En chantier →
les deux portes → les piliers repliés. Détail complet dans `yuno-spec.md`.

- **Trois familles de formes** : la carte pour le contenu, la **ligne** pour le
  flux, la tuile pour les portes.
- **Les vides montrent leur lieu** (l'icône du bloc, grande et pâle).
- **Le « + » de Créer et de la banque s'ouvre sans date** : une idée est une
  publication sans date.
- **La tuile de capture a gagné pilier et notes** — elle est le seul endroit où
  une idée s'écrit depuis que « Noter une idée » a disparu.

---

## 0 quinquies. L'identité visuelle (15 août)

- **Trois couleurs, trois rôles** : le gris foncé (le fond), l'**or** (l'état
  actif, les chiffres, l'action qui part), le **bleu** `#7198f4` (la matière
  créative). Le bleu vit **chez Yuno seulement**.
- **Les quatre piliers sont les quatre dernières nuances de la même échelle
  bleue** — identité et classement dans la même famille. Encre blanche mesurée
  à 7,21 · 9,26 · 11,97 · 14,99. Le coût est connu et accepté par Noé : en barre
  de 3 px sur une carte, les rangs 3 et 4 tombent à 1,29 et 1,03.
- **Les chiffres sont en Gilroy Heavy** — plus lourd que le Black, ce que les
  métadonnées ne disaient pas : trouvé en comptant les pixels encrés.
- **Les titres du site ont baissé d'un cran**, l'en-tête à signature a disparu,
  et **les liens nus prennent l'accent de leur espace** (il n'existait aucune
  règle : c'était le bleu du navigateur).
- **Plus aucun menu natif** dans le CRM (filtres, relation) ni dans la banque —
  sauf les 47 « Niveau ».

---

## 0 sexies. Ce qui a été retiré (15 août)

Toujours sur décision de Noé, et **jamais en détruisant des données** :

- **Le rendez-vous stats** : ~5 400 caractères de JS et 2 000 de CSS. La table
  `stats_hebdo` reste en base. Conséquence heureuse : « aucune métrique sociale
  nulle part » devient vrai sans exception.
- **« Œuvre finie »** : masquée par le drapeau `OEUVRE_VISIBLE` (cinq points
  d'un coup), la colonne garde ses valeurs. Elle était à 0 sur 13 sorties —
  c'était la seule mesure qui demandait de revenir cocher des jours après.
- **Le tirage « Je ne sais pas quoi poster »**, le formulaire « Noter une
  idée », le pli « Ajouter au réseau » du CRM : trois doublons de gestes qui
  existaient ailleurs, mieux placés.
- **Du code mort emporté avec eux** : `carteMoment`, `construireAVenir` chez
  Yuno, `boutonCapture`, `--pilier-N-fond` (déclaré depuis le 12 août, jamais
  lu), les deux fonctions d'API des stats.

---

## 1. Ce qui existe

> **Mis à jour le 27 août 2026 (seconde session).** Ce qui a changé ce jour-là
> et qui touche la structure : la colonne `projet` s'appelle **`espace`** dans
> les six tables qui la portaient, et **`js/espace-projet.js` est devenu
> `js/gabarits.js`** ; six tables sont nées — **`series`** (la répétition
> fabrique de vraies lignes), **`projets`** et **`projets_cibles`** (l'étage
> entre le jalon et la tâche), **`periodes`**, **`semaines`**, **`arbitrages`** ;
> et trois modules purs sont apparus — **`js/orientation.js`** (le calcul, qui
> ne touche ni au réseau ni au DOM) et **`js/rendez-vous.js`**.
>
> *Rappel du 26 août :* l'espace `#objectifs` est né, les trois pages espace
> sont des bilans à deux colonnes, la table `materiel` et la colonne
> `commandes.frais` sont apparues. **Le 28 août, `#objectifs` est devenu
> « Le cap »** — deux galeries de tuiles, les périodes en pied de page — et il a
> pris son onglet dans la barre (§ 1 ante quater, point 4).
>
> **Le 29 août au soir, six tables sont nées** — `projets_etapes` (le découpage
> déclaré d'un projet), `habitudes` et `habitudes_faits`, `livres`,
> `livres_seances` et `livres_citations`, plus `journees` (la ligne libre d'un
> jour). Deux colonnes se sont ajoutées à `publications` (`evenement_id`,
> `origine`) et une à `habitudes` (`automatique`). `victoires.source` accepte
> désormais `etape` et `habitude`.
>
> **Le 1er septembre au soir, deux ajouts au schéma** : la table
> **`semaines_blocs`** (l'arrangement des blocs d'une semaine, gardé d'une visite
> à l'autre) et la colonne **`journees.gratitude`**. Aucune table renommée,
> aucune colonne retirée.
>
> `CLAUDE.md` porte le détail à jour, et `docs/orientation-spec.md` la règle du
> jeu de l'orientation. **Les deux cahiers des charges des sites
> (`yuno-spec.md`, `fch-spec.md`) sont à jour** : ils ont reçu la nouvelle
> grammaire des barres du calendrier — Google Sans, la nature dite par la
> graisse — au matin du 1er septembre, et **rien de la session du soir ne touche
> à Yuno ni au FC Hermitage**. Ils restent l'autorité sur le détail de leurs
> écrans ; ce document n'en recopie rien.

Le hub est **déployé et fonctionnel** :
https://noedelahaye-sketch.github.io/hub/

| Surface | Adresse | État |
|---|---|---|
| Tableau de bord | `#dashboard` | complet |
| Tâches | `#taches` | toutes les tâches, datées ou non, faites ou non — priorité 1 à 4 |
| **Le cap** | `#objectifs` | deux galeries — les objectifs, puis les projets —, **les tuiles ouvrent leur page**, les périodes ferment l'écran |
| **La page d'un cap** | `#objectif/<id>` | ses jalons, son calendrier (semaine · mois · 3 mois · année), le rail de ses projets |
| **La page d'un projet** | `#projet/<id>` | trois colonnes : ses étapes, son calendrier, ses tâches filtrables |
| **Perso** | `#perso` | **tableau de bord** : humeur, habitudes du jour (les deux séries en couleur, la flamme), livre en cours, mot du jour, une intention relue |
| Ses habitudes | `#perso/habitudes` | quatre chiffres, la courbe des douze semaines, une carte par habitude |
| **La page d'une habitude** | `#habitude/<id>` | cinq chiffres, ses paliers, son calendrier mois / 3 mois où l'on coche un jour passé |
| Sa bibliothèque | `#perso/bibliotheque` | **étagère de couvertures ou tableau**, recherche, filtres et tri derrière deux icônes ; les livres en cours en tête |
| **La fiche d'un livre** | `#livre/<id>` | état et note réglés sur place, journal de lecture, phrases gardées |
| **Mes journées** | `#perso/journee` | **un calendrier mois/semaine** pour choisir un jour ; le détail s'ouvre en tuile volante — note du jour, habitudes cochables, relevé repliable, gratitude, journal |
| Calendrier global | `#calendrier` | grille mois/semaine + agenda ; on y pose, modifie et supprime |
| Formation | `#formation` | complet, avec la progression lue dans le gist Bac-3 |
| Page Yuno du hub | `#photo` | complète |
| **Site Yuno** | `#yuno` | Accueil · Journal · Créer · Calendrier · Réseau — plus les **Préparations** (`#yuno/preparations`, `#yuno/modeles`), sous l'onglet Journal |
| Page FCH du hub | `#fch` | complète |
| **Site FC Hermitage** | `#hermitage` | Accueil · Créer · Calendrier · Partenaires — « Club » attend son contenu |
| Perso | `#perso` | complet |

Trois applications installables (`index.html`, `yuno.html`, `hermitage.html`),
chacune avec son icône et son ouverture directe.

**Le site Yuno a été refondu les 11 et 12 août** selon le système « Terrain »
(voir `docs/yuno-spec.md`, réécrit) : l'accueil montre le vécu et non le
social, le Journal a remplacé le mur des victoires, la Passerelle muscle
l'aller-vers, les commandes ont rejoint Réseau, et les stats des réseaux
n'existent plus qu'un jour par semaine.

**Cinq entrées dans la barre, plus de sous-pages.** La navigation ne grandit
pas à chaque écran ajouté : la banque d'idées (`#yuno/banque`) garde l'onglet
Créer allumé, la Passerelle (`#yuno/passerelle`) et le carnet (`#yuno/carnet`)
gardent celui de Réseau. `ONGLET_DE_LA_VUE`, dans `js/yuno.js`, dit quel onglet
allumer pour quelle vue.

**Le calendrier est devenu une grille** (12 août) : mois, semaine, agenda. Un
événement de plusieurs jours est une barre continue, titrée une fois, placée en
couloirs. Glisser sur des jours ouvre une fenêtre volante pour y poser un
événement, une tâche, une publication ou un objectif ; cliquer une barre ouvre
son détail, d'où elle se modifie et se supprime ; la glisser la reporte. Les
filtres se cochent, et le « +N » déplie la journée.

**Les événements peuvent se répéter** (chaque semaine, quinzaine, mois).
*Depuis le 27 août, les occurrences sont de VRAIES LIGNES* reliées par
`serie_id` — elles ne se déduisent plus à la lecture, et chacune se termine,
se modifie et se supprime seule (§ 1 ante quinquies.1, point 1).

**La grille de 24 h a été retirée de la vue semaine** (13 août, demande de Noé).
Elle datait du 12 août et coûtait cher : vingt-quatre cases par jour, une
gouttière d'heures à aligner au pixel, un cadre commun pour rattraper le
décalage, et il fallait faire défiler pour trouver ce qu'on cherchait — une
semaine à trois rendez-vous, c'était vingt-et-une cases vides pour trois pleines.

**Ce qui la remplace**, et qui dit la même chose en une ligne :

- **La semaine est un mois d'une seule ligne** : sept cases, tout dedans, plus de
  bandeau séparé pour ce qui n'a pas d'heure.
- **L'heure s'écrit devant le titre** (`.cal-barre-heure`, en Geist Mono et plus
  pâle), dans les DEUX vues — mois compris. En semaine elle passe au-dessus du
  titre : quand, puis quoi.
- **L'ordre est chronologique.** `segmentsDeLaSemaine` trie sur trois clés dans
  cet ordre : le jour de départ, puis la longueur décroissante, puis l'heure.
  La deuxième garde la règle d'avant — une barre de trois jours mérite le
  couloir du haut, et son heure de départ ne veut rien dire ; la troisième range
  les éléments d'un même jour, 9 h au-dessus de 15 h.
- **La hauteur d'une barre est sa durée**, en semaine seulement : 2,5 rem par
  heure (`HAUTEUR_PAR_HEURE`). C'est tout ce qui reste de la grille horaire —
  non plus une échelle où tout se place, une simple proportion. En `min-height`
  et non `height` : un titre qui passe à la ligne peut dépasser, une barre ne
  coupe jamais son texte pour tenir dans sa durée. Pas en vue mois, où une case
  fait 7 rem : un match de deux heures y écraserait sa journée.
- **Le titre passe en 700.** À 11 px sur fond teinté, le poids normal se devinait
  plus qu'il ne se lisait, et le 600 restait timide. L'heure devant lui reste en
  400 et plus pâle.

**Et pour cela, Gilroy a reçu son Bold** (`fonts/Gilroy-Bold.woff2`, 43 Ko, tiré
des ressources FCH de Noé où la famille est complète, converti par
`tools/convertir-polices.py`). Le dépôt ne portait que 400, 500 et 600 — et
c'est un piège à connaître : **demander 700 ne faisait strictement rien**. Le
navigateur retombait sur le SemiBold en silence. Mesuré avant : « Red Star -
Sochaux » en 40 px faisait 358,92 px en 600 comme en 700. Après : 358,92 contre
359,48 — deux dessins différents, donc un vrai fichier. C'est le même piège que
les italiques de Canela en juin, en plus discret : là le navigateur inventait
une pente, ici il ignorait la demande sans rien signaler. **Vérifier une graisse
en mesurant, pas en la regardant.**

**Un piège de mise en page, mesuré.** Une barre haute comme sa durée doit écrire
son texte EN HAUT. Un `<button>` centre son contenu, et **ni `display: block`,
ni `flow-root`, ni `align-content: start` ne le défont** — les trois laissent le
texte à 58 px du haut d'une barre de 150. Seul un flex explicite
(`display: flex; flex-direction: column; justify-content: flex-start`) reprend
la main.

**Les tâches et les publications portent une heure** (12 août, migrations
`taches_heure` et `publications_heure`). Colonne `heure time` nullable dans les
deux tables. La convention à connaître : **minuit veut dire « pas d'heure »**
(`heureDe` ne regarde que ça), parce qu'une tâche sans heure part de
`depuisDateISO`. Le champ est offert dans le formulaire de tâche, dans celui
d'idée, et dans la fenêtre « Poser au calendrier ».
**« Quand » remplace « Échéance »** pour une tâche — une échéance est une date
qu'on subit, c'est le mot des objectifs et des commandes.

**Tâches est le deuxième onglet du hub**, entre Accueil et Perso (13 août,
demande de Noé) : c'est l'écran où l'on va le plus souvent après le check-in, il
n'avait pas à se gagner au bout de la rangée. Il fermait la rangée avec le
calendrier au titre des « vues transverses » — un raisonnement juste sur le
papier, démenti par l'usage. Le calendrier, lui, n'a pas bougé.

**L'onglet Calendrier est une icône, en dernière place** (13 août, demande de
Noé), dans les trois barres — le hub, Yuno et le FCH. Il ne nomme pas un lieu,
il ouvre la vue qui les traverse tous. **Dernier, mais DANS la rangée** : une
première version le poussait au bord opposé, Noé l'a fait revenir — une barre
avec un élément à part se lit comme deux barres. Le lien tout fait est
`ongletCalendrier`, dans `calendrier-commun.js`.

**« Poser au calendrier » est devenu la même tuile que la capture des Tâches**
(13 août, demande de Noé), et c'est la seule façon d'ajouter au calendrier —
hub, site Yuno et calendrier éditorial compris.

**Les pastilles s'adaptent à la nature**, c'est tout l'objet :

| Nature | Pastilles |
|---|---|
| Événement | Nature · Quand (heure, jusqu'au) · Espace · Durée · Répétition · Lieu et notes |
| Tâche | Nature · Quand (heure) · Espace · **Priorité** |
| Publication | Nature · Quand (heure) · Espace · Réseau · Format |
| Objectif | Nature · Quand (échéance seule) · Espace · Le pourquoi |

**Un choix se fait dans une LISTE, jamais dans un `<select>` natif.** C'était
l'erreur de la première version, et Noé l'a dite sans détour : « le rectangle
bleu avec un menu déroulant, c'est très laid et pas agréable ». Un menu du
système, avec son cadre bleu et son chevron, au milieu d'une tuile dessinée — et
surtout pénible au doigt : viser un contrôle de 30 px, puis une ligne dans une
roue. Chaque option est maintenant une ligne pleine largeur, avec son drapeau de
priorité ou sa pastille d'espace, **exactement comme dans l'espace Tâches**.
La valeur voyage dans un champ caché : les espaces lisent toujours le formulaire
avec `FormData`, ils n'ont pas à savoir comment on l'a saisie. Vérifié en posant
une tâche dont l'espace et la priorité viennent des listes : les deux sont en
base.

Conséquence sur le découpage : la **durée** sort du panneau « Quand » et le
**format** du panneau « Réseau ». Une liste de six durées ou neuf lignes
réseau+format empilées dépasseraient l'écran — et « où je poste » n'est pas
« sous quelle forme », ce sont deux décisions. Seules les dates et les heures
restent des champs natifs : là, le sélecteur du téléphone est ce qui se fait de
mieux.

Le titre change d'invite avec elle : « Nom de l'événement », « L'idée, en une
phrase », « L'objectif, formulé de façon mesurable ». « Quoi » convenait à tout
et ne disait rien.

**Le contrat avec les espaces n'a pas bougé** : les champs gardent leurs `name`,
le formulaire son `data-action`, les natures leur `data-nature-creation`. Ni
`calendrier.js` ni `yuno.js` n'ont eu à changer leur façon de LIRE ce qui est
posé — c'est la présentation qui a été refaite, pas les données. Ils gagnent
seulement deux lignes : `brancherCapture(section)` au montage, et un appel après
chaque rendu.

**Les panneaux sont tous dans le DOM, masqués.** Les valeurs vivent donc dans
leurs champs et non dans un état à part : ouvrir une pastille ne redessine rien,
rien de saisi ne se perd, et `fenetreCreation` reste la fonction pure que les
espaces appellent au rendu. Ils sont rendus **hors de la bande qui défile** —
son débordement masqué les découperait net.

**Le calendrier éditorial pose une publication par défaut**, plus un événement :
cette page ne montre QUE des publications, elle ne saurait même pas afficher ce
qu'on venait d'y créer.

**Deux bugs corrigés au passage :**

- **Le calendrier du hub jetait l'heure et la priorité d'une tâche.** Le
  formulaire demandait « à quelle heure », et `poser()` ne la transmettait pas —
  même chose pour la publication. Yuno, lui, les faisait suivre. Vérifié en
  posant une tâche à 18:30 en priorité 1 : les deux sont en base.
- **Toutes les fenêtres volantes du site Yuno étaient mal placées.**
  `.vue-entre` porte `animation: … both` sur `transform`, et un élément dont la
  transformation est animée devient le **repère** de ses descendants en
  `position: fixed` — le `fill-mode: both` faisant durer l'effet indéfiniment.
  Mesuré : une tuile censée être centrée à 391 px se calait à 496, et le fond
  assombri ne couvrait que la section au lieu de l'écran. La classe est
  maintenant retirée à `animationend`. Ça valait pour la fiche d'un moment,
  celle d'un contact, la note d'idée — pas seulement pour la tuile.

**Une tâche faite reste au calendrier**, barrée et en retrait, avec son cercle
coché (`◉`). `tachesDatees` ne filtre plus les faites : ce site ne fait pas
disparaître ce qui a été accompli, et c'est aussi ce qui permet de revenir sur
une case cochée par erreur.

**Le cercle d'une tâche se coche depuis le calendrier**, sans ouvrir son détail.
Impossible d'y mettre un vrai `<button>` — la barre en est déjà un, et deux
boutons ne s'imbriquent pas : c'est le gestionnaire de clics qui reconnaît la
cible, et il passe AVANT l'ouverture du détail. Au clavier, la fenêtre de détail
reste le chemin.

**Le calendrier se tient au clavier** : une tabulation pour y entrer, les
flèches pour s'y déplacer, Entrée pour poser. La grille est un groupe nommé, pas
un `role="grid"` — les barres sont des sœurs des cases, pas des cellules, et un
faux tableau vaut moins qu'un groupe honnête. Voir
[docs/calendriers-etude-ux.md](calendriers-etude-ux.md) pour le raisonnement
complet et ce qui reste ouvert.

**La forme du site Yuno a été reprise le 12 août**, sur quatre points :

- **Les portes** (`.lien-externe`) perdent leur barre d'accent à gauche et leur
  flèche à droite — dans le hub elles disaient « tu quittes le hub », à
  l'intérieur du site elles ne disaient plus rien. Elles font 15 rem de large,
  hautes et étroites, plus jamais toute la ligne.
- **L'accueil montre un mur de photos** à la place des trois dernières fiches :
  une frise sur **une seule ligne** sous les compteurs, tirée au sort une fois
  par jour (la date sert de graine — stable dans la journée, change à minuit,
  rien n'est stocké). Dix photos au-delà de 1080 px, cinq en dessous.
  Emplacements en 3:4 (le format des photos de Noé), sans cadre ni coins
  arrondis, et `cover` : une autre proportion est recadrée, jamais déformée ni
  posée entre deux bandes. Plus de titre « Derniers moments ». Un moment sans
  photo n'y figure pas.
- **Le carnet de terrain ne porte plus que des moments** (13 août, demande de
  Noé). Il mêlait aussi les victoires nées ailleurs — une tâche terminée, une
  commande livrée, un jalon atteint : « Publier trois reels » au milieu des
  matchs couverts, ce n'est pas du terrain. Ce qui se coche à l'écran continue
  de créer sa victoire en base et remonte au dashboard du hub ; c'est de là
  qu'elle se retire, le Journal n'offre plus ce geste. `etat.victoires` et le
  bouton `×` sont partis avec — Yuno ne lisait plus cette table que pour ça,
  d'où **une requête de moins** au Journal.
- **Le Journal porte le même mur, entier** : rien de tiré au sort, rien de
  caché, toutes les photos du plus récent au plus ancien, sur autant de lignes
  qu'il en faut. Les fiches complètes restent en dessous.
- **Une vignette ouvre son moment en fenêtre volante** (type, date, lieu,
  rencontres, note, photo en grand), et non plus l'image nue dans un onglet.
  Même fenêtre depuis les deux murs. La fiche du carnet ne répète plus la
  photo — la frise est juste au-dessus.
- **Un moment se corrige** depuis sa fenêtre : un bouton crayon retourne la
  fenêtre en formulaire (date, type, lieu, note, œuvre finie, **et la photo,
  qui se remplace**). Pas les rencontres — elles vivent dans leur propre table
  et demanderont leur geste. `api.modifierMoment` met à jour le titre de la
  victoire au passage, sinon le dashboard du hub garderait l'ancien nom. La
  nouvelle photo part avant l'écriture, l'ancienne n'est effacée du stockage
  qu'après : une suppression ne se rattrape pas.
- **Nouvelle page `#yuno/editorial`** : la grille du calendrier réduite aux
  seules publications, la banque d'idées en colonne à droite, et **glisser une
  idée sur un jour la programme** (souris seulement). Une porte à icône, en bas
  de Créer, y mène.
- **Créer perd deux titres de section et son formulaire déplié** : deux grandes
  portes à icône côte à côte (calendrier éditorial, banque d'idées), et « Noter
  une idée » devient un bouton à côté de « Je ne sais pas quoi poster », qui
  ouvre une fenêtre volante.
- **Le CRM ouvre ses fiches**, en tuile comme en ligne de tableau : une fenêtre
  volante avec structure, moyens de contact, dernier échange, objectif,
  prochaine action et notes, et un crayon qui la retourne en formulaire (nom,
  type, structure, statut, Instagram, e-mail, téléphone, notes). Le clic ouvre
  la fiche **sauf** sur un lien, un bouton, une liste ou un champ — sinon
  changer un statut dans le tableau ouvrirait une fenêtre par-dessus.
- **L'accueil ne porte plus aucune porte** : ni vers le Journal, ni vers Créer,
  et la banque d'idées n'y déborde plus. Ces lieux sont dans la barre.
- **La typographie a un système de rôles** : la police dit la nature, la posture
  dit qui parle, la graisse dit l'importance. Le tableau complet est dans
  `yuno-spec.md` — c'est lui qui fait autorité.
- **Les deux italiques de Canela Deck ont été installés.** Sans fichier
  italique, le navigateur simulait la pente et cassait l'espacement après chaque
  accent. Règle retenue : ne jamais demander une graisse ou une posture dont le
  fichier n'existe pas.

**Données réelles en base, au soir du 14 août** : 45 fiches au réseau (dont
trois portent un niveau de Passerelle), 15 idées avec leur pilier, 4 modèles de
messages, 1 moment avec sa photo, 2 événements, 3 humeurs, et **8 tâches
saisies par Noé lui-même**. Aucun objectif, aucune commande : ces deux-là n'ont
toujours jamais été exercés avec de la matière.

**Noé s'en sert pour de bon.** Il a coché une tâche depuis son téléphone, noté
son humeur (« Fatigué mais excité, content de ce qui m'attend — match ce soir »)
et posé quatre tâches pour aujourd'hui. Les écrans ne se jugent plus à vide, et
c'est ce qui a fait remonter la plupart des demandes de ces deux jours.

---

## 2. Ce qui a été vérifié, et comment

**Le 28 août** : la famille écrite et corrigée sur ses quatre chemins, un jalon
coché puis décoché (victoire créée puis retirée), un projet posé sans cap puis
supprimé, les quatre états changés depuis la tuile — chaque fois relu en SQL, et
chaque ligne d'essai retirée ensuite. Le détail est en § 1 ante quater, point 5.

**Les chemins d'écriture de Yuno l'ont été, en conditions réelles** (12 août) :
une session était ouverte dans le navigateur de travail. Ont été exercés puis
défaits, avec vérification en SQL que la base revenait à son état exact :
loguer et retirer un moment (avec ses rencontres et sa victoire), donner un
niveau à un contact, « Envoyé ✓ », les champs vifs de la Passerelle, le cycle
complet d'une commande, la création et l'édition d'un modèle, une idée menée
jusqu'à publiée, un rendez-vous stats, et l'invite du calendrier jusqu'au
moment inscrit.

La méthode reste la même pour l'affichage, et elle vaut d'être reprise :

- Les fonctions `construire*` ne fabriquent que du HTML à partir de données
  déjà chargées. Elles s'importent et s'appellent seules dans le navigateur,
  avec des données factices.
- La logique pure se teste de la même façon : tri, filtres, recherche, ordre
  des colonnes, calculs du gist, et depuis « Terrain » — le tirage de la
  semaine, le décompte des jours avant le rendez-vous, la fenêtre de l'invite,
  la progression d'une relation après un envoi, l'ordre de la file.
- **Ce qui reste non vérifié** : le glisser-déposer des colonnes, et les chemins
  d'écriture de `formation` et `perso`. (Le 13 août a levé le reste : le cochage
  d'une tâche a été exercé pour de vrai — créée, cochée, décochée, supprimée,
  base relue en SQL à chaque étape — et le calendrier du FCH aussi, ce qui a
  d'ailleurs révélé qu'il ne s'affichait pas du tout, cf. § 4 bis bis.)

**Les deux murs de photos ont été vérifiés ainsi** (12 août), avec de faux
moments et des images SVG en 3:4 comme en 3:2, sans rien écrire en base :

- **L'accueil** (`construireMurPhotos`) : dix vignettes montées, les moments
  sans photo écartés, tirage identique pour le 12 août et différent pour le 13,
  et **une seule ligne à toutes les largeurs** — cinq vues en 375 px (65 × 87),
  dix en 1280 (114 × 152). La photo réelle du carnet (2160 × 2880, du 3:4 pile)
  remplit son emplacement au pixel près ; une image en 3:2 s'y recadre.
- **Le Journal** (`construireMurComplet`) : 24 faux moments, **24 visibles**,
  aucun caché, ordre du plus récent au plus ancien vérifié un par un, cinq par
  ligne en 375 px et dix en 1280. Pas de débordement horizontal.

**Deux chemins d'écriture ont été exercés sur les vraies données** (12 août),
avec relecture en base avant et après :

- **Corriger un moment** : le formulaire renvoyé **sans rien changer**. La ligne
  est identique champ par champ après coup, rencontres comprises. Le chemin est
  donc éprouvé sans que la donnée bouge.
- **Corriger un contact** : même méthode, sur la fiche d'Aaron Wan Bissaka.
  Identique champ par champ après coup.
- **Programmer une idée au glissement** : deux idées déposées sur des jours,
  `date_prevue` vérifiée en base, puis **remises à `null`**. État final relu :
  quinze idées, aucune datée — exactement l'état de départ.

**Un piège de forme, trouvé là.** `.bouton-retirer` est en `opacity: 0` et ne se
révèle qu'au survol d'un `.bloc li` (styles.css). Déplacé dans une fenêtre
volante, cet ancêtre n'existe plus : le bouton y était **invisible pour de
bon**, sans que rien ne le signale — ni erreur, ni boîte vide, il occupait sa
place. Mesurer `getBoundingClientRect` ne suffit pas : il faut lire l'opacité
calculée.

**La tuile sautait à chaque pastille touchée, sur téléphone** (13 août, signalé
par Noé : « ça donne mal au cœur »). Il avait le bon diagnostic — « il faut
garder le texte constamment ouvert même quand je choisis les paramètres ».

**La chaîne, du symptôme à la cause** : toucher une pastille redessinait la
tuile → le champ du titre était détruit → **le clavier se refermait** → la
fenêtre visuelle redevenait grande → `--bas-clavier` retombait à zéro → la tuile
se replaçait au milieu d'un écran plus grand → elle sautait, puis re-sautait
quand le clavier revenait. Un déplacement par pastille.

**Trois corrections, dans cet ordre d'importance :**

1. **Les panneaux ne redessinent plus rien.** Les trois vivent en permanence
   dans le DOM, masqués ; ouvrir une pastille ne fait que basculer un `hidden`,
   et choisir une valeur réécrit l'étiquette en place. Le champ du titre n'est
   jamais détruit. (La tuile du calendrier fonctionnait déjà ainsi — c'est celle
   des Tâches qui a été alignée dessus.) L'envoi aussi se vide en place : entre
   deux notes enchaînées, le clavier ne cligne plus.
2. **Une pastille ne prend jamais le focus.** `pointerdown` annulé sur les
   pastilles, les choix et la flèche d'envoi : c'est le moment où le navigateur
   décide de déplacer le curseur, l'annuler suffit et le clic suit son cours.
   Les champs de date et d'heure ne sont pas dans la liste — eux en ont besoin.
3. **La page derrière ne défile plus** (`body:has(.capture) { overflow: hidden }`).
   Un fond qui glisse sous une tuile fixe donne le tournis. En `:has()` plutôt
   qu'une classe posée en JS : la tuile s'ouvre depuis quatre endroits, et
   quatre endroits où penser à poser ET retirer une classe, c'est trois oublis
   en puissance.

**Il reste UN déplacement, et il est voulu** : à l'ouverture, quand le clavier
monte. Il est passé en transition (`transition: top 220ms`) — la tuile **monte**
au lieu de sauter, ce que Noé demandait. `prefers-reduced-motion` l'annule avec
le reste.

**Mesuré, clavier simulé à 336 px** : cinq allers-retours dans les pastilles,
**0 px de déplacement** ; le champ est le même objet du début à la fin, le focus
ne le quitte jamais, le titre est conservé. Idem sur la tuile du calendrier
ouverte depuis le « + » de l'accueil.

**Un piège que `node --check` ne voit pas** (13 août, rencontré deux fois dans
la même session). Un accent grave dans un commentaire HTML, à l'intérieur d'un
gabarit JS, **ferme la chaîne** : `pas un \`<li>\` qui écoute` devient
`"…" < li > "…"`, une comparaison. C'est du JavaScript **valide** — la
vérification syntaxique passe, et l'erreur ne tombe qu'à l'exécution
(`li is not defined`), en cassant tout l'écran. Ne pas écrire de nom de balise
entre accents graves dans un commentaire de gabarit ; et se rappeler que
`node --check` ne remplace pas un chargement dans le navigateur.

**Un piège de vérification, rencontré deux fois.** Les outils de navigation ne
rechargent pas le document quand seul le fragment (`#…`) change : le module JS
et l'état en mémoire restent ceux d'avant l'édition. Deux fausses alertes en
sont venues. Forcer un vrai `location.reload()` avant de conclure.

Pour vérifier localement : `node tools/static-server.js` puis
http://localhost:4173 (`file://` ne marche pas, les modules ES sont bloqués).

---

## 2 bis. Le poids des photos — le vrai frein

**Une photo de moment pèse 5,3 Mo.** Mesuré le 12 août sur la première du
carnet (2160 × 2880). Le mur de l'accueil en monte dix : **environ 53 Mo par
visite**, largement devant tout le reste — les 11 requêtes Supabase du démarrage
ne pèsent rien à côté.

**Les transformations d'image de Supabase ne sont pas disponibles** sur ce
espace (fonction payante). Piège vérifié : `createSignedUrls(..., { transform:
{ width: 400 } })` **ne renvoie aucune erreur** — le SDK accepte l'option, rend
une URL `/object/sign/` ordinaire au lieu de `/render/image/sign/`, et sert
l'original. Poids mesuré avec et sans : identique, 5 452 Ko. Ne pas conclure
d'un appel qui réussit que la transformation a eu lieu ; vérifier la forme de
l'URL, ou peser la réponse.

**C'est réglé pour les photos à venir** (choix de Noé, 12 août 2026) :
`reduirePourLeCarnet` ramène toute photo à **2400 px de côté long, qualité 85**
avant l'envoi. Mesuré sur la sienne : 5 452 Ko → **819 Ko, ÷7**, en 1800 × 2400.
Invisible à l'usage — la photo n'est jamais affichée à plus de 1158 × 900, même
sur un écran à trois pixels par point ; la comparaison à l'écran, y compris
agrandie 3×, ne montre rien. **L'original n'est pas conservé** : le hub n'est pas
l'archive de Noé.

Trois précautions dans la fonction, chacune vérifiée : la rotation EXIF est
appliquée (`imageOrientation: 'from-image'`, sans quoi un portrait de téléphone
repartirait couché) ; une image déjà sous la barre ressort **intacte**, sans
ré-encodage ; un décodage impossible (un HEIC que le navigateur ne lit pas)
renvoie le fichier d'origine plutôt que de perdre la photo.

**Les trois photos déjà envoyées restent lourdes.** Pour elles, il faudrait soit
les renvoyer à la main, soit **activer les transformations Supabase** (plan
payant).

En attendant, les vignettes portent `loading="lazy"` et `decoding="async"`, et
l'`aspect-ratio: 3/4` du CSS empêche déjà tout saut de mise en page. **Ne pas
ajouter d'attributs `width`/`height`** : essayé, ils cassent la mise en page —
le `height` l'emporte sur l'`aspect-ratio` et la vignette part à 113 × 400 au
lieu de 113 × 150.

**L'espace Tâches est né le 13 août**, à la demande de Noé, sur la forme de
Todoist (capture à l'appui) : `#taches`, migration `taches_priorite`.

- **Il ne cache rien** — datées ou non, faites ou non, tous espaces. C'est sa
  raison d'être : ailleurs le hub trie (le dashboard ne montre que les actives,
  un espace replie son backlog), ici on vient voir l'ensemble et ranger.
- **`priorite` int 1–4, défaut 4.** Convention de Todoist : 1 le plus urgent, 4
  le cas ordinaire. Le défaut n'est pas 1, et c'est le point — une tâche n'est
  pas prioritaire parce qu'elle existe, et une liste où tout est en 1 ne classe
  plus rien. Entier borné par un CHECK plutôt qu'un texte : une priorité se
  trie, et l'ordre alphabétique de « haute » et « basse » ne veut rien dire.
- **`priorite` ne remplace pas `statut`** : l'un dit combien la tâche compte,
  l'autre où elle en est. La règle des 3 actives par espace reste entière, et
  `api.changerStatutTache` la tient toujours.
- **Le tri** : priorité, puis date, puis ancienneté — et **à priorité égale, une
  tâche datée passe avant une tâche sans date**. C'est le seul endroit du hub où
  l'absence de date fait reculer quelque chose ; assumé, cette page sert à
  choisir quoi faire.
- **Décocher une tâche retire sa victoire** (`api.supprimerVictoireDeLaTache`).
  Le dashboard le faisait déjà, mais il gardait l'identifiant sous la main — il
  venait de la créer. Ici on rouvre des tâches terminées il y a des jours, il
  faut la retrouver par sa source.
- **Ce qui NE vient pas de Todoist : la date passée n'est pas rouge.** Todoist
  écrit « Hier » en rouge ; le hub n'a pas de couleur d'alerte et n'en aura pas.
  Une échéance dépassée se dit du même gris que les autres, et le cercle ne
  change pas de couleur avec le temps qui passe. Les quatre couleurs de priorité
  disent une **intensité choisie par Noé**, pas un jugement de l'application —
  d'où une rampe chaude qui descend jusqu'au gris, et une terre cuite (`--prio-1`)
  volontairement distincte de `--erreur`.
- **Le refus des 3 actives se dit en ligne**, pas dans une boîte native : c'est
  la règle qui parle et propose une sortie, pas une panne. Il s'efface au geste
  suivant — le laisser traîner en ferait un reproche permanent — et **il n'est
  pas journalisé en `console.error`** : ce qui s'y trouve doit mériter d'être
  regardé.
- **La croix de retrait ne se cache pas derrière le survol** ici. Ailleurs elle
  est en `opacity: 0` et se révèle à la souris ; sur un téléphone il n'y a pas
  de survol, et supprimer une tâche deviendrait impossible.
- **Une liste, pas des tuiles.** `.bloc li` est annulé pour cette liste, barre de
  espace comprise : vingt tâches en vingt cartes feraient un mur, et la barre
  ferait double emploi avec le nom de l'espace.
- **Une ligne s'ouvre pour se corriger** (13 août, demande de Noé) : appuyer sur
  la tâche rouvre la tuile, remplie de ce qu'elle contient, et la flèche
  enregistre au lieu de créer. C'est un vrai `<button>`, pas une ligne qui écoute
  les clics — au clavier comme au lecteur d'écran, une tâche s'ouvre. Après une
  correction la tuile se referme : on n'enchaîne pas des corrections comme on
  enchaîne des notes.
- **La ligne de service ne dit plus la priorité**, seulement la date **et le
  espace, juste à côté d'elle** : le cercle dit déjà la priorité par sa couleur,
  et les deux autres disent où et quand se situe la tâche — ils vont ensemble.
  Les sélecteurs en ligne ont disparu avec elle : tout se corrige dans la tuile.
- **Le bouton « nouvelle tâche » flotte en bas à droite**, dans un rond plein.
  Il est là où le pouce arrive et ne bouge pas quand la liste défile. Pas de
  `z-index` : le fond assombri de la tuile est à 40, il passe donc devant dès
  qu'on ouvre — ce qui est juste, on n'ajoute pas une tâche pendant qu'on en
  écrit une. L'espace gagne 5,5 rem de marge basse pour que la dernière ligne
  reste lisible dessous.

**La capture a été refaite le même jour**, sur un deuxième puis un troisième jeu
de captures de Noé : un « + » ouvre une **tuile volante**, on écrit le nom
directement, et **une rangée de pastilles** — date, espace, priorité — ouvre
chacune son choix en menu flottant. Le formulaire à six champs empilés a
disparu.

- **La tuile flotte au-dessus de la page assombrie**, et pas au même endroit
  selon l'écran (état arrêté le 13 août, après trois formulations de Noé) :
  **collée au clavier sur téléphone** — en bas au repos, elle remonte
  exactement de sa hauteur quand il apparaît — et **au milieu sur ordinateur**,
  où il n'y a pas de clavier auquel se coller et où une tuile posée en bas
  laisserait un vide au-dessus d'elle. Elle réutilise `.fenetre-fond`, le fond
  des autres fenêtres.
  Une tuile posée sur le clavier, c'est la place d'un champ qu'on remplit : le
  pouce n'a pas à traverser l'écran entre le mot et la touche.
- **Connaître la hauteur du clavier**, c'est `visualViewport` et rien d'autre :
  `innerHeight` ne bouge pas quand il monte, seule la fenêtre visuelle
  rétrécit, et la différence entre les deux EST sa hauteur. Le résultat sort en
  variable CSS (`--bas-clavier`) plutôt qu'en style direct — c'est la feuille de
  style qui décide quoi en faire, et sur grand écran elle n'en fait rien.
  **Vérifié** avec un clavier simulé à 336 px : la tuile passe de 16 px à
  352 px du bas, soit **336 px de montée au pixel près**, et le panneau de date
  tient entier au-dessus (haut à 92 px). Sur ordinateur, centrée à 0 px près.
- **Attention à l'ordre dans la feuille** : le `@media` qui centre sur grand
  écran doit venir APRÈS `.capture` et `.capture-popover`. À spécificité égale
  c'est la position qui tranche, et placé avant, il ne s'appliquait pas.
- **Le fond ne bouge plus d'un pixel** (13 août, captures de Noé à l'appui : la
  page descendait à chaque appui sur « + »). La cause : sur iPhone, ouvrir le
  clavier fait défiler **le document** pour « amener le champ à la vue » — même
  quand ce champ vit dans un élément `position: fixed` déjà visible. Safari ne
  regarde pas où le champ est réellement affiché.
  **`overflow: hidden` sur le corps ne suffit pas sur iOS** : il faut sortir le
  document du flux. On retient la position, on fixe le corps décalé d'autant
  (`body.fond-fige`, `top: -Ypx`) — l'écran ne bronche pas au moment de la
  bascule — et on rend la position en refermant.
  **Le déclenchement est dans `app.js`**, par un `MutationObserver` qui regarde
  `.capture` apparaître, et non dans les quatre espaces qui ouvrent une tuile :
  quatre endroits où penser à figer ET à libérer, c'est trois oublis en
  puissance.
  **Vérifié**, page en haut et page défilée à 300 px : le titre reste au même
  pixel avant, pendant et après ; la position est rendue exactement ; le bouton
  flottant ne bouge pas malgré le corps devenu fixe ; et la navigation entre
  espaces ne laisse jamais le corps figé derrière elle.
- **Ni `overflow`, ni `max-height` sur la tuile** : les menus se posent au-dessus
  d'elle, donc hors de sa boîte, et un conteneur de défilement les découperait.
  Piège rencontré en écrivant la règle.
- **Plus arrondie que les cartes** (demande de Noé, 13 août) : `--rayon-tuile`,
  26 px contre 16. C'est un quatrième rôle et non une exception — une carte se
  pose dans la page, la tuile vole au-dessus d'un fond assombri. Ses panneaux
  partagent le rayon : c'est le même objet, ce sont les mêmes coins. Un seul
  jeton, donc partout où elle apparaît d'un coup — l'accueil, les Tâches, les
  deux calendriers, les deux sites ; rien dans `yuno.css` ni `fch.css` ne
  redéfinit `.capture`.
- **Sans contour**, à la demande de Noé : sur un fond obscurci, l'ombre suffit à
  la détacher, un trait de plus ne dirait rien de nouveau.
- **Le fond de cette fenêtre-là est à 65 %, pas 45 %.** Le réglage commun
  suffit pour une fiche qu'on consulte ; ici l'onglet actif et le filtre choisi
  sont des aplats d'accent clair sur thème sombre, et ils **traversaient** —
  constaté sur capture, corrigé, revérifié. Le sélecteur est
  `.fenetre-fond.capture-fond` et pas `.capture-fond` seul : à égalité de
  spécificité c'est l'ordre du fichier qui tranche, et `.fenetre-fond` est
  déclarée plus bas. Une demi-heure perdue à regarder une règle appliquée qui
  ne s'applique pas.
- **Le « + » reste en place** quand la tuile s'ouvre : sans lui, la liste
  remonterait d'un cran à l'ouverture et redescendrait à la fermeture.
- **Les menus flottent AU-DESSUS de la tuile**, jamais en dessous : elle est
  collée au bas de l'écran, un panneau déplié vers le bas sortirait de la vue.
- **Le menu de priorité suit le modèle de près** : un drapeau plein et coloré de
  1 à 3, vide pour la 4, le libellé en toutes lettres, et un filet entre les
  lignes qui **commence après l'icône**. La couleur est sur le drapeau, pas sur
  le libellé — quatre lignes de texte coloré se liraient comme quatre états
  actifs, alors qu'un seul est choisi.
- **La rangée ne passe jamais à la ligne, et l'envoi prime** (demande de Noé) :
  les pastilles vivent dans une bande qui **défile latéralement**, le bouton
  garde sa taille et sa place quoi qu'il arrive. Une tuile dont la hauteur
  change selon le nombre de pastilles se déplacerait sous les doigts.
  La ligne qui fait tout est **`min-width: 0` sur la bande** : sans elle, un
  conteneur flex refuse de rétrécir sous la largeur de son contenu
  (`min-width: auto` par défaut) et les pastilles pousseraient le bouton hors de
  la tuile au lieu de défiler. **Vérifié** en gonflant les libellés et en
  ajoutant une pastille : 421 px de débordement, et le bouton n'a pas bougé d'un
  pixel — même position, même taille, rangée toujours à 34 px de haut.
  Un fondu marque le côté vers lequel il reste à défiler, posé en JS et
  recalculé au redimensionnement : une pastille estompée alors que tout tient
  serait un mensonge.
- **L'envoi est une flèche dans un rond plein**, en bout de rangée (demande de
  Noé, sur le modèle) : la tuile n'a qu'une action, la nommer était redondant, et
  le mot « Ajouter » prenait la place d'une pastille. **Éteinte tant qu'il n'y a
  pas de titre** — c'est la seule chose que la tâche exige, et un bouton qui
  refuse en silence vaut moins qu'un bouton éteint. Elle s'allume sur `input`,
  pas au redessin : redessiner à chaque lettre ferait perdre le curseur.
- **Il n'y a plus de bouton « Annuler ».** On quitte en appuyant hors de la
  tuile, et **une question s'affiche alors dans la tuile** : « Abandonner cette
  tâche ? · Continuer · Abandonner ». Elle vit là, pas dans une boîte native :
  c'est le hub qui parle, du même ton que partout.
  **Elle ne se pose que s'il y a quelque chose à perdre** — un titre commencé,
  une date, une priorité. Sur une tuile intacte, l'appui dehors ferme tout de
  suite : confirmer l'abandon de rien serait une question pour rien. L'espace
  ne compte pas dans ce calcul : il a un défaut, le laisser tel quel n'est pas
  un travail commencé.
- **Échap referme en trois temps** : d'abord le menu ouvert, puis — s'il y a de
  quoi — la question, et Échap sur la question vaut « non ». Le geste
  d'annulation ne peut pas être celui qui détruit. Le fond déclenche la même
  question ; un clic dans la tuile hors menu ne referme que le menu. Les six
  chemins sont vérifiés.

- **Le nom suffit à créer.** Le reste se pose quand on en a envie, et se voit
  d'un coup d'œil : une pastille renseignée affiche sa valeur au lieu de son
  libellé, et celle de priorité prend sa couleur.
- **La date offre les raccourcis de la capture** : aujourd'hui, demain, ce
  week-end, la semaine prochaine, chacun avec son jour à droite — puis un champ
  libre et une heure. « Ce week-end » veut dire samedi, **sauf le samedi et le
  dimanche où c'est aujourd'hui** : un samedi, personne n'entend « samedi
  prochain ».
- **Ce panneau a dû maigrir** : à 365 px, clavier ouvert, il sortait par le haut
  et « Aujourd'hui » — le raccourci le plus utile — devenait invisible, donc
  intouchable. Ramené à **253 px** : lignes à 2,5 rem au lieu de 2,75, et les
  champs jour et heure **côte à côte** au lieu d'empilés (70 px gagnés). Il est
  en plus borné à la place réellement disponible au-dessus de la tuile, clavier
  déduit — `calc(100vh - var(--bas-clavier) - 13rem)` sur téléphone,
  `calc(50vh - 6rem)` sur ordinateur où la tuile est centrée. **Vérifié avec un
  clavier simulé à 336 px** : le panneau commence à 33 px du haut, « Aujourd'hui »
  est entier à l'écran, et rien n'a besoin de défiler.
- **Le réglage backlog / active est masqué, et toute tâche naît active**
  (13 août 2026, décision de Noé — « pour le moment »). La pastille de statut a
  disparu des lignes, et le « ↓ » qui renvoyait au backlog a disparu des espaces
  espace. Les quatre endroits qui créent une tâche posent `statut: 'actif'` :
  la capture des Tâches, les deux calendriers, les pages d'espace.

  **Ce que ça coûte, et c'est assumé** : le plafond de **3 actives par espace**
  n'est plus jamais exercé — rien n'appelle `changerStatutTache`, et `creerTache`
  ne l'a jamais vérifié. Le bloc « Aujourd'hui » du dashboard ne filtre donc
  plus : il montre les 9 premières tâches, plus « les 3 chantiers de chaque
  espace ». C'était le mécanisme central de la règle « réduire la charge
  mentale » de `CLAUDE.md` ; il est en sommeil, pas supprimé.

  **Rien n'a été jeté** : la colonne, `MAX_TACHES_ACTIVES`, `changerStatutTache`
  et son message de refus sont tous en place. Réafficher la pastille suffit à
  tout rallumer. Le backlog reste lisible dans les espaces s'il contient
  encore quelque chose d'ancien — il se replie tout seul quand il est vide,
  c'est-à-dire toujours désormais.
- **La capture reste ouverte après l'envoi**, vidée, espace et priorité gardés :
  on en note rarement une seule.
- **Trois pièges de redessin, tous rencontrés :**
  1. Le titre vit dans le champ, pas dans l'état, tant qu'on tape. `rendreCapture`
     le relit avant de réécrire — sinon ouvrir la pastille de date effacerait ce
     qu'on vient d'écrire.
  2. Conséquence directe : après un envoi, **vider l'état ne suffit pas**, il
     faut vider le champ AVANT de redessiner, sans quoi la relecture réécrit
     l'ancien titre. Vu à l'essai, le champ gardait le titre de la tâche créée.
  3. Les champs date et heure du panneau **ne redessinent pas le panneau** :
     recréer un `<input type="date">` pendant qu'on s'en sert referme le
     sélecteur natif du téléphone. Seule l'étiquette de la pastille est réécrite.
- **Deux règles de forme rattrapées à la mesure**, pas à l'œil : le champ du nom
  est en **17 px en dur** — `1,0625rem` tombait à 15,94 px avec la racine à
  15 px, juste sous la barre des 16 en dessous de laquelle Safari iOS zoome au
  focus ; et les pastilles font 2,25 rem, la hauteur des filtres. Pas 2,75 :
  trois pastilles à 44 px feraient de la capture un formulaire, alors qu'elle
  doit rester une ligne qu'on remplit debout.

**Vérifié en conditions réelles** (13 août), la table `taches` étant vide au
départ : le dessin d'abord avec six tâches factices (ordre du tri, section
« Faites » repliée et à l'envers, filtre par espace, couleur des cercles), puis
**le vrai chemin d'écriture** — créer, changer la priorité en ligne, renvoyer au
backlog, cocher (victoire créée en base, relue en SQL), décocher (victoire
retirée), supprimer. Puis quatre tâches pour éprouver le refus des 3 actives.
Puis la capture refaite : ouverture, saisie, les trois pastilles une à une, deux
tâches créées d'affilée. Tout a été défait à chaque fois : la base est revenue à
**0 tâche et 1 victoire**, son état exact de départ. Zéro erreur en console, pas
de débordement horizontal à 375 px, cercles à 43 px de cible tactile.

**Le dashboard a été refondu sur trois points** (13 août, demande de Noé) :

- **« Ta semaine » est devenu un aperçu du calendrier hebdomadaire**, à la place
  de sa liste : la vraie grille, tous espaces ET toutes natures confondus —
  événements, tâches, publications, objectifs, jalons, commandes, relances.
  C'est `construireGrille` en vue semaine, la même fonction que l'espace
  Calendrier : **une seule façon de dessiner une semaine dans tout le hub**.
  `assemblerSemaine`, qui fusionnait trois sources à la main pour ce seul bloc,
  a disparu — la grille assemble elle-même.
- **« Aujourd'hui » a pris la forme exacte de l'espace Tâches** : cercle coloré
  par priorité, titre, date et espace. `ligneTache` est devenue empruntable
  (`construireLignesTaches`), avec deux réglages en moins ici — pas de tuile
  pour corriger sur cette page, et supprimer une tâche n'a rien à faire dans un
  check-in du matin. Le cercle est un bouton et non plus une case : le
  gestionnaire du dashboard a suivi.
  Ce qu'il montre : les tâches **à faire aujourd'hui ou qui l'étaient déjà**
  (`tachesEcheanceJusqua(aujourd'hui)`, sans borne basse — le hub ne compte pas
  les retards, il ne les efface pas non plus).
- **Les deux blocs ont été inversés** : « Aujourd'hui » passe avant « Ta
  semaine ». Ce qui se fait dans la journée vient avant ce qui se prépare, et
  « Aujourd'hui » n'est plus le bloc discret du bas. `CLAUDE.md` a été mis à
  jour — c'était son ordre 4/5.

- **Le « + » du dashboard** (13 août, demande de Noé) : le même bouton flottant
  que l'espace Tâches, au même endroit, mais il ouvre **la tuile du calendrier**
  — donc tout ce qui a une date, pas seulement une tâche. Il s'ouvre **sur une
  tâche** : depuis l'accueil, neuf fois sur dix ce qu'on note est une chose à
  faire, et les autres natures restent à une pastille. Ce qui vient d'être posé
  se relit aussitôt : la semaine et « Aujourd'hui » se rechargent, sinon on
  écrirait dans le vide.

**Les espaces se relisent quand on y revient** (13 août, demande de Noé). Un
espace n'était monté qu'une fois : une tâche posée depuis le calendrier restait
invisible sur l'accueil jusqu'au prochain rechargement de la page.

Chaque espace pose maintenant un **`rafraichir()` facultatif**, comme il pose
déjà `naviguer()`, et le routeur l'appelle quand on revient dessus. Les sept en
sont équipés : accueil, tâches, calendrier, formation, perso, la page Yuno et
la page FCH, plus les deux sites.

**Il ne fallait surtout pas remonter l'espace.** Ses écouteurs sont posés sur la
section, qui survit à `innerHTML` : un second `monter()` les aurait tous
doublés, et chaque clic aurait compté double. `rafraichir` ne relit que les
données et redessine.

Cas particulier de Yuno : « relire » y veut dire **oublier**. `fraiches` est ce
qui empêche de redemander deux fois la même table pendant une visite, c'est donc
lui qu'on vide ; `affichables` n'est pas touché, l'écran ne clignote pas et se
met à jour quand les données reviennent.

**Vérifié dans les deux sens** : une tâche créée dans l'espace Tâches apparaît
sur l'accueil au retour (« Aujourd'hui » et la grille de la semaine), et une
tâche cochée sur l'accueil se retrouve dans « Faites » au retour sur les Tâches.
Les six espaces parcourus deux fois de suite, sans une erreur.

**`poserAuCalendrier` est passé en commun** à cette occasion. La fonction qui
écrit ce que la tuile a saisi vivait dans l'espace Calendrier, et une troisième
copie allait naître avec ce « + » — trois endroits où oublier de faire suivre un
champ. **C'est exactement ce qui s'était produit** avec l'heure et la priorité
d'une tâche : offertes à l'écran, jetées à l'écriture, dans une copie seulement.

**Mesuré** : le dashboard fait 922 px sur un écran de 812, soit 1,1 écran — la
règle des « 5 minutes sans scroll excessif » tient. **Vérifié** de bout en bout
avec une tâche d'essai datée du jour : cochée depuis le dashboard, elle quitte
« Aujourd'hui », arrive en tête des victoires, la ligne d'annulation s'affiche ;
« Annuler » la fait revenir et retire la victoire. Puis supprimée.

---

## 2 bis bis. Cinq bugs antérieurs, trouvés en passant et réparés

Aucun ne venait des chantiers du jour : tous dormaient depuis des jours, et
tous étaient invisibles **faute d'avoir été exercés**. C'est la leçon de la
session — le code qui a l'air juste ne l'est pas toujours, et seul un clic
réel le dit.

**Le calendrier du site FCH n'avait jamais pu s'afficher.** `vueCalendrier` de
`hermitage.js` passait `etat.filtre` — la chaîne `'tout'`, qui est le filtre des
publications — là où le calendrier attend un `Set` de natures. L'écran levait
`natures.has is not a function`, et comme `rendre()` affecte `section.innerHTML`
en une seule expression, **la page gardait simplement le contenu précédent** :
on cliquait « Calendrier » et l'accueil restait, sans rien qui signale l'erreur
ailleurs que dans la console. La régression datait de la refonte du calendrier
du 12 août, où `construireFiltres` et `construireCalendrier` ont pris un Set en
paramètre sans que le FCH suive. Corrigé : `etat.natures = toutesLesNatures()`,
et les cases se cochent maintenant comme dans l'espace Calendrier du hub.
Leçon : `§ 3` notait que les chemins du FCH n'avaient pas été vérifiés — c'était
exact, et voilà ce qui s'y cachait.

**La barre d'onglets du hub ne défilait pas.** `overflow-x: auto` et
`scrollbar-width: none` étaient écrits **dans le `@media (min-width: 45rem)` mais
hors de tout sélecteur** : deux déclarations orphelines, donc appliquées à rien.
Conséquence sur téléphone : ce n'était pas la barre qui glissait mais **la page
entière**, de travers, alors que le commentaire juste au-dessus annonçait
l'inverse. Les deux lignes sont remontées sur `.navigation`, hors du `@media` —
c'est à 375 px qu'on en a besoin, pas au-delà. Vérifié : la page ne déborde
plus, la barre glisse.

**Toutes les fenêtres volantes du site Yuno étaient mal placées.** `.vue-entre`
porte `animation: … both` sur `transform`, et un élément dont la transformation
est animée devient le **repère** de ses descendants en `position: fixed` — le
`fill-mode: both` faisant durer l'effet indéfiniment. Mesuré : une tuile censée
être centrée à 391 px se calait à 496, et le fond assombri ne couvrait que la
section au lieu de l'écran. La classe est retirée à `animationend`. Ça valait
pour la fiche d'un moment, celle d'un contact, la note d'idée — pas seulement
pour la tuile de création.

**Le calendrier du hub jetait l'heure et la priorité d'une tâche.** Le
formulaire demandait « à quelle heure », `poser()` ne la transmettait pas ;
même chose pour la publication. Yuno, lui, les faisait suivre — la fonction
était recopiée dans deux espaces, et une seule copie avait été tenue à jour.
C'est ce qui a décidé de mettre `poserAuCalendrier` en commun (§ 4 quater).

**La flèche d'envoi se rallumait sur un champ vide**, juste après une création :
un `disabled = false` sec dans un `finally`, qui défaisait l'extinction voulue.
Trouvé en vérifiant autre chose.

---

## 2 ter. Le démarrage — les trois chantiers, faits sur Yuno

Faits le 13 août, **sur le site Yuno seulement**, en échantillon : c'est lui qui
partait avec onze requêtes. Les autres espaces n'ont pas bougé. Le mécanisme est
écrit pour se reprendre ailleurs — voir « ce qu'il reste à faire », plus bas.

**1. Le cache de session** (`js/cache-session.js`, nouveau fichier). Le dernier
état de l'espace est gardé en `sessionStorage` et affiché immédiatement à la
réouverture, pendant que les données fraîches arrivent.

- **C'est du papier peint, jamais une source.** Rien n'est lu pour décider quoi
  que ce soit ; tout est réécrit dès la première réponse du serveur. **Vérifié** :
  cache chaud + réseau branché, l'accueil redemande quand même ses cinq tables.
  Un cache qui « épargnerait » une requête deviendrait une source de vérité, et
  Noé verrait un jour des données d'hier sans le savoir.
- **`sessionStorage` et non `localStorage`**, en connaissance de cause : ce sont
  les contacts de Noé, avec leurs numéros. Fermer l'onglet les efface, et
  `viderLesCaches()` part aussi à la déconnexion (appelé depuis `app.js`, à côté
  du vidage des espaces).
- **Les photos ont leur propre horloge.** Leurs adresses sont signées une heure
  (`api.urlsDesPhotos`). Le cache retient l'instant de la signature
  (`photosLe`) : au-delà de 45 minutes, **les moments partent avec leurs
  photos**. Des moments sans adresses valides, ce serait le mur vide affiché à
  tort — pire que le squelette. C'est le seul piège non évident de ce chantier.
- Écrit après chaque chargement, **et à l'effacement de la page**
  (`pagehide`/`visibilitychange`) : l'état bouge entre deux chargements, et sur
  iOS une app ajoutée à l'écran d'accueil n'est jamais fermée, seulement mise de
  côté.
- **Mesuré** : 30 Ko pour les 13 clés (45 contacts, 15 idées, 7 envois). Le
  module refuse au-delà de 1 Mo et oublie un cache de plus de 6 h, sans jamais
  lever — quota plein ou navigation privée ne cassent rien, on repasse par le
  squelette.

**2. Le chargement par vue.** `SOURCES` dit où chaque morceau se cherche,
`BESOINS` ce que chaque vue demande. Une clé n'est demandée qu'une fois par
visite ; deux vues qui la partagent ne la redemandent pas.

Compté au `fetch` intercepté, en parcourant les neuf vues à la suite :

| Vue | Requêtes |
|---|---|
| Accueil (ouverture) | **6** — moments, événements, objectifs, publications, contacts, + signature des photos |
| Journal | **0** — depuis que le carnet ne montre plus les victoires |
| Créer | 1 (stats) |
| Banque · Éditorial | **0** |
| Calendrier | 2 (tâches, commandes) |
| Réseau | 1 (envois) |
| Passerelle | 1 (modèles) |
| Carnet | 0 |
| Retour à l'accueil | **0** |

**11 requêtes pour tout visiter** (12 au relevé, moins celle des victoires
retirée depuis), contre 11 à la seule ouverture avant. Une vue
qui gagne un bloc doit relire sa ligne dans `BESOINS` : une clé oubliée, c'est un
écran vide affiché à la place de données qui existent. Le filet est que toutes
les clés de l'état partent d'un tableau vide — un oubli affiche trop peu, il ne
casse rien.

**3. Le chrome avant les données.** `monter()` dessine la signature, la barre,
le pied et deux blocs en attente, puis charge. **Mesuré : 2,5 ms**, réseau
coupé, avant qu'une seule requête soit partie. Le squelette suit la convention
du reste du hub (`dashboard.js`, `perso.js`) : `<p class="vide">…</p>`.

Trois conséquences de ce chantier, toutes voulues :

- **Le premier rendu est passé à la fin de `monter()`**, après le branchement
  des écouteurs — sinon un clic pendant le chargement tomberait dans le vide.
- **Le fondu d'entrée attend le vrai contenu.** L'animer sur le squelette puis
  le refuser au contenu ferait entrer une page vide et apparaître l'autre d'un
  coup, exactement l'inverse de ce qu'on cherche.
- **L'écran d'échec est devenu une ligne sous la barre**, avec « Réessayer », au
  lieu d'une page qui remplace tout. Le chrome reste, et ce qui était déjà
  affiché reste affiché. **Vérifié** : réseau coupé sur le carnet → chrome
  intact + la ligne ; réseau rendu, clic → les 45 fiches, la ligne disparaît.

**Comment tout cela a été vérifié** (navigateur, session ouverte, sans rien
écrire en base) : les cinq chemins du cache un par un (relecture, péremption,
cache illisible, cache trop gros, vidage sélectif), le premier jet lu **avant le
moindre `await`**, le comptage des requêtes au `fetch` intercepté, le parcours
des neuf vues avec relevé des écrans vides et des repères (45 contacts, 15
idées, 42 cases de calendrier, 5 lignes de carnet), et zéro erreur en console.

**Ce qu'il reste à faire** : `perso.js`, `gabarits.js`, `fch.js`,
`photo.js` font le chrome d'abord, mais **n'ont ni cache ni chargement par
morceaux**. `hermitage.js` et `calendrier.js` n'ont même pas le squelette. Ce
sont les moins pressés : ce ne sont pas eux qu'on ouvre le matin.

---

## 2 ter bis. Le même démarrage, porté au hub

Fait le 13 août, à la demande de Noé, sur `dashboard.js` — l'ouverture du hub,
la page du check-in. La mécanique de Yuno s'y transpose telle quelle ; ce qui
change, c'est le découpage, parce qu'un tableau de bord n'a qu'une vue.

**Le découpage se fait par BLOC, pas par vue.** `SOURCES` dit où chacun va
chercher, `DONNEES` ce que chacun pose dans l'état, et **un bloc se dessine dès
que les siennes arrivent** — l'humeur et les victoires sont là pendant que la
semaine interroge encore ses quatre tables. Mesuré, réseau ralenti d'une seconde
et demie et cache vidé : humeur à 1581 ms, tâches 1598, objectifs 1610, semaine
1618, victoires 1625. Cinq apparitions distinctes, plus un seul bloc à la fin.

**Le cache de session met la page entière à 20 ms.** Même mesure, cache chaud :
les cinq blocs sont remplis **à 23 ms — six millisecondes avant que la première
requête ne parte**, et le réseau peut prendre son temps. C'est du papier peint
comme dans Yuno : les huit requêtes partent quand même, tout est réécrit dès la
première réponse.

**Le piège de ce cache-là, c'est l'humeur.** Elle est datée du jour : un cache
écrit hier soir, relu ce matin (moins de six heures, donc valide) afficherait
« Noté, merci » pour une question qui n'a pas encore été posée — et la question
du matin serait perdue pour de bon. Le cache porte donc son `jour`, et l'humeur
seule repart du serveur quand il a changé. **Vérifié** en datant le cache de la
veille : les quatre autres blocs sortent du cache à 18 ms, l'humeur attend la
réponse à 1612 ms. C'est l'équivalent exact des photos signées de Yuno — une
donnée qui périme plus vite que le reste ne voyage pas avec lui.

**Neuf requêtes sont devenues huit.** Le dashboard demandait à la fois toutes
les tâches datées (pour la semaine) et les tâches d'échéance passée (pour
« Aujourd'hui ») — la seconde étant un sous-ensemble de la première. Elle se
déduit maintenant côté client. **Conséquence visible, et c'était le but
secondaire** : cocher une tâche sur l'accueil la barre aussi dans la semaine,
deux blocs plus bas, ce qui n'arrivait pas avant — les deux listes viennent de
la même.

**« Aujourd'hui » a gagné un tri.** Il affichait les tâches dans l'ordre de la
base — indécis entre deux tâches du même jour, donc changeant d'un chargement à
l'autre. Il reprend `trierTaches` de l'espace Tâches (priorité, date,
ancienneté) : cette liste en avait déjà la forme, elle en a maintenant l'ordre.

**L'échec de chargement est devenu une ligne** sous l'en-tête, avec
« Réessayer », au lieu d'une page qui remplaçait tout — le contenu du cache
reste donc affiché quand le réseau tombe. **Vérifié** réseau coupé, cache
chaud : la page est entière et la ligne apparaît. Elle met **sept secondes** à
venir, et ce n'est pas nous : supabase-js réessaie tout seul à 1 s, 2 s puis
4 s. Ce délai existait avant, il était simplement invisible — la page restait
blanche pendant ce temps.

**Les écouteurs se branchent avant le premier rendu**, comme dans Yuno : ils
étaient posés après le chargement, donc un clic pendant celui-ci tombait dans le
vide. Avec un cache chaud, la page est complète en 20 ms : c'est devenu un vrai
risque, pas une hypothèse.

**Le chemin d'écriture a été exercé en entier**, sur une tâche créée pour
l'occasion puis supprimée : posée depuis le « + » (elle apparaît dans les deux
blocs), cochée (elle quitte « Aujourd'hui », se barre dans la semaine, la
victoire monte en tête, la ligne d'annulation s'affiche), annulée (tout revient,
la victoire part), puis supprimée depuis l'espace Tâches — et au retour sur
l'accueil, elle a disparu des deux blocs. Base relue en SQL au départ et à
l'arrivée : **4 tâches, 2 victoires**, son état exact.

**Un piège de vérification, à retenir** : vider `sessionStorage` depuis la
console PUIS recharger ne vide rien. En quittant la page, `pagehide` réécrit le
cache avec l'état encore vivant. Il faut vider au chargement de la page
suivante, avant que les modules ne tournent.

---

## 2 ter ter. La fluidité — l'écran avant le réseau, la coquille avant tout

Deux chantiers du 13 août, après une analyse demandée par Noé sur « la fluidité
réelle et visuelle », surtout sur téléphone. Ce sont les deux qui changent la
*nature* de la sensation ; le reste de l'analyse (fondu de navigation, squelette
du calendrier, insertion locale après création) attend son tour — voir § 6 bis.

### 1. Cocher une tâche ne passe plus par le réseau

**Le geste du matin attendait deux requêtes en séquence** : l'update de la
tâche, puis l'insertion de la victoire. Sur téléphone, 300 à 800 ms de cercle
grisé avant que rien ne bouge. C'était le motif de TOUTES les écritures du hub —
désactiver le bouton, attendre, redessiner.

**L'écran change maintenant au moment du doigt** ; l'écriture part derrière. Sur
l'accueil comme dans l'espace Tâches. Mesuré : **3 et 4 ms** entre le clic et la
liste redessinée, réseau volontairement ralenti d'1,5 s — la tâche quitte
« Aujourd'hui », se barre dans la semaine, la victoire monte en tête et la ligne
d'annulation s'affiche, tout cela avant que la première requête ne réponde.

**Ce qui rend la chose tenable, c'est le retour en arrière.** Si l'écriture
échoue, l'état d'avant est remis et une ligne le dit — « Ça n'a pas pu être
enregistré ». Sans ce filet, l'affichage optimiste est un mensonge.

Cinq points de conception, chacun payé par un cas de figure :

- **`avant` et pas l'objet mis à jour.** `api.terminerTache` relit le statut
  pour décider quoi faire : lui passer l'état que l'écran a pris de l'avance,
  c'est lui faire terminer une tâche déjà « faite ».
- **Une écriture à la fois par tâche** (`ecrituresEnVol`). Deux appuis pendant
  le vol enverraient deux ordres contraires sur la même ligne, et c'est le
  dernier arrivé qui gagnerait — pas forcément le dernier voulu.
- **La victoire a un identifiant provisoire** (`provisoire-<id>`), remplacé par
  le vrai quand l'écriture répond. Sa croix « retirer » refuse de partir tant
  qu'elle le porte : supprimer une victoire qui n'existe pas encore côté serveur
  n'a pas de sens. L'attente est d'une seconde au plus.
- **Annuler attend l'écriture, sans jamais faire attendre l'écran.**
  `annulation.ecriture` est la promesse de la coche ; annuler la rejoue à
  l'envers seulement si elle a abouti (`confirmee`). Annuler pendant le vol ne
  fait donc rien de plus : il n'y a rien à défaire.
- **Une coche annulée puis échouée ne dit rien.** Si l'écriture échoue APRÈS que
  Noé a annulé, l'écran montre exactement ce qu'il voulait — une tâche active —
  et un message d'erreur serait du bruit. `annulation.annulee` sert à ça.

**Vérifié, réseau simulé lent puis coupé** : le cas nominal (l'identifiant
provisoire devient réel), le double appui (ignoré), l'annulation en plein vol
(rien ne se défait, la tâche reste active — relu en SQL), l'échec pur (tout
revient : liste, semaine, victoires, et la ligne le dit), et le décochage depuis
l'espace Tâches. Base relue en SQL à la fin : **4 tâches, 2 victoires**, son
état de départ.

**Ce qui n'est PAS encore optimiste**, et pourrait l'être si ça se ressent :
poser une tâche depuis la tuile, l'humeur du matin, retirer une victoire,
supprimer une tâche. La coche était le geste le plus fréquent — c'est
l'échantillon, comme le veut la méthode.

### 2. La coquille en cache — un service worker

`sw.js`, à la racine, enregistré par `app.js` après le démarrage. HTML, CSS, JS,
polices et icônes sont servis depuis l'appareil ; l'ouverture ne dépend plus du
réseau, et les trois applications se lancent hors ligne.

- **Les données ne passent jamais par lui.** Tout ce qui va vers Supabase
  (tables, auth, photos signées) et vers l'API GitHub est laissé au réseau, par
  un simple test d'origine. Un service worker qui garderait des données
  deviendrait une seconde source de vérité — exactement ce que le cache de
  session s'interdit déjà (§ 4 ter).
- **La stratégie s'inverse en local.** En production : le cache d'abord, la
  version fraîche en arrière-plan pour l'ouverture suivante. Sur `localhost` :
  le réseau d'abord, le cache en secours. Sans cette inversion, chaque session
  de travail verrait une fois ses modifications ignorées — le piège classique.
- **La coquille se vérifie maintenant toute seule** : `node tools/verifier-coquille.js`
suit ce qui est réellement référencé — les trois entrées, ce qu'elles chargent,
ce que les modules importent de proche en proche, les polices du CSS — et
compare à la liste de `sw.js`. Écrit le 13 août après avoir constaté que
`ecriture.js` et `mouvements.js`, nés dans la journée, n'y avaient jamais été
ajoutés. **Mesuré** : l'application démarrait hors ligne quand même, les deux
modules étant entrés au cache par la revalidation dès la première visite en
ligne — la liste n'est donc pas la seule garantie, mais c'est la seule qui ne
dépende de rien. L'outil est prouvé : en retirant un module de la liste, il le
nomme et sort en erreur.

**Le prix, assumé** : après un déploiement, le téléphone peut montrer UNE FOIS
  la version précédente. La fraîche se télécharge pendant ce temps et sera là à
  l'ouverture d'après. C'est le même marché que le cache de session, à l'échelle
  du code. En cas de doute sur un déploiement, fermer et rouvrir deux fois.
- **Le cache porte un numéro** (`hub-coquille-v1`) : le changer jette l'ancien à
  l'activation. À incrémenter si un jour le contenu de la coquille change de
  nature.
- **Le chemin est calculé, pas écrit** : `new URL('../sw.js', import.meta.url)`.
  Depuis un module, `'sw.js'` chercherait `js/sw.js` — et sur GitHub Pages le
  site vit sous `/hub/`, donc rien ne peut être écrit en absolu.

**Vérifié en pilotant un vrai Chrome** (CDP par le WebSocket natif de Node, sans
dépendance — les outils du navigateur intégré ne savent pas enregistrer un
service worker) : profil neuf, `index.html` ouvert une fois → enregistré,
**activé, 54 entrées en cache** (49 avant que supabase-js entre au dépôt), dont
les six fichiers de `js/vendor/` et **aucun CDN**. Puis réseau coupé :
`index.html` s'ouvre entier — titre, écran de connexion, les 7 onglets, et
Instrument Sans (donc les polices viennent bien du cache) —, `yuno.html` et
`hermitage.html` aussi, chacune avec son titre et son `data-entree`.

Le script de pilotage vit dans le bac à sable de la session, pas dans le dépôt.
Il tient en cinquante lignes : lancer Chrome avec `--remote-debugging-port`,
ouvrir son WebSocket, `Page.navigate`, `Runtime.evaluate`. À refaire au besoin —
c'est le seul moyen de vérifier un service worker ici.

### 3. Le reste des écritures, et ce qui les entoure

Suite de la même analyse, dans la foulée. Cinq chantiers, du plus sensible au
plus discret.

**Toutes les écritures fréquentes sont passées optimistes.** Le motif est celui
du cochage (plus haut) : l'écran change, l'écriture part derrière, l'échec
remet l'état d'avant et le dit.

| Geste | Ce qui change à l'écran | Mesuré |
|---|---|---|
| Poser une tâche (tuile de l'accueil) | la tuile se referme | **65 ms** |
| Poser une tâche (espace Tâches) | la ligne apparaît, le champ se vide, le curseur reste | **55 ms** |
| Corriger une tâche | la ligne change, la tuile se referme | immédiat |
| Supprimer une tâche | la ligne part | **1 ms** |
| Répondre à l'humeur | « Noté, merci » | **1 ms** |
| Retirer une victoire | la tuile part | immédiat |

Réseau ralenti d'1,5 s à chaque mesure : c'est bien l'écran qui part devant.

**Deux mécaniques nouvelles, et leurs raisons :**

- **La ligne d'une tâche créée existe avant d'exister en base.** Elle porte un
  identifiant provisoire, et `trouver()` — la fonction par laquelle passent
  cocher, ouvrir et supprimer — **ignore les tâches en vol**. Sans ça, on
  pourrait cocher une tâche que le serveur ne connaît pas encore, et l'écriture
  partirait sur un identifiant inventé. L'attente dure un aller-retour.
- **Ce qui revient après un échec revient à SA place**, pas en tête : une tâche
  supprimée par erreur reprend son rang, une victoire son ordre chronologique.
  Une ligne qui réapparaît ailleurs ferait douter de ce qui a été défait.

**Une création depuis l'accueil coûte une requête, contre neuf.** Elle en
lançait huit de relecture après l'écriture — alors qu'on connaît la réponse,
c'est ce qu'on vient d'écrire. `rangerLaCreation` range la ligne rendue par
`poserAuCalendrier` dans la liste dont elle vient, et les blocs se redessinent
de là. **Mesuré : 1 requête**, la tâche est dans « Aujourd'hui » et dans la
semaine.

**Le calendrier a enfin son squelette et son cache.** C'est le deuxième écran le
plus visité et il attendait ses six requêtes avant d'afficher quoi que ce soit,
alors que sa moitié fixe — titre, barre de période, filtres, les 42 cases — ne
dépend d'aucune donnée. Le découpage qui rend le cache possible : `etat.sources`
garde les six tables **telles qu'elles arrivent**, `etat.elements` la grille
qu'on en tire. Seules les premières se rangent en cache — les secondes portent
des objets `Date` et des barres calculées, que `JSON.stringify` aplatirait.
19 Ko, et l'échec s'y dit désormais sur une ligne sous le titre, la grille
restant affichée.

**Le hub a son fondu de navigation.** Changer d'onglet était un `hidden` qui
bascule : l'écran claquait d'un état à l'autre, et c'est ce que l'œil lit comme
« pas fluide ». 130 ms, 4 px, seulement au changement d'ESPACE — `afficherEspace`
est aussi appelé quand on navigue à l'intérieur d'un espace, et faire respirer
la page entière à chaque écran ouvert serait pire que rien. La classe est
retirée à la fin de l'animation, jamais laissée en `both` : un élément dont la
transformation est animée devient le repère de ses descendants en
`position: fixed`, et c'est le bug qui décalait toutes les fenêtres de Yuno.

**Et les lignes qui arrivent respirent** (`js/mouvements.js`) : une tâche créée,
une victoire qui monte. Les listes se redessinant en entier, rien ne distingue
la ligne neuve des autres — d'où une mémoire des identifiants déjà vus, et
l'animation sur la seule différence. **Seule l'arrivée est animée, pas le
départ** : un élément retiré n'existe plus au moment où il faudrait l'animer, et
le garder pour le voir partir demanderait de tenir les nœuds un à un.

**supabase-js est rentré dans le dépôt** (`js/vendor/`, 280 Ko, six fichiers,
rapatriés par `tools/telecharger-supabase.py`). Deux raisons, pas une seule :
c'était le seul morceau que le service worker ne pouvait pas garantir hors
ligne, et le « @2 » d'avant suivait la dernière version publiée — donc pouvait
casser l'application un matin sans que personne n'ait rien poussé. La version
est **figée à 2.112.3**, écrite dans `js/vendor/VERSION`. Le hub n'appelle plus
aucun CDN, comme pour les polices.

**Un piège, tout de suite rencontré** : les fichiers rapatriés étaient en
`.mjs`, et `tools/static-server.js` ne connaissait pas l'extension — il répondait
`application/octet-stream`, qu'un navigateur **refuse** de charger comme module.
Ils sont donc en `.js`, où aucun serveur ne se trompe ; et le serveur local a
appris `.mjs` au passage, pour le prochain.

**Les deux polices du premier écran sont préchargées** dans les trois entrées —
Instrument Sans et Clash Display pour le hub, Gilroy pour les sites. Sans ça, le
navigateur ne les découvre qu'après avoir lu le CSS, et le texte s'affiche un
instant dans la police du système. `crossorigin` est obligatoire même pour nos
propres fichiers : une police est toujours demandée en mode anonyme, et sans lui
le préchargement est jeté puis refait.

**Vérifié** : les six fichiers `vendor` chargés et **aucune requête hors de
`localhost` et de Supabase** ; le fondu posé puis retiré sur chaque changement
d'espace, et jamais à l'intérieur d'un espace ; les neuf espaces parcourus sans
un écran en échec ni un pixel de débordement à 375 px ; le cycle complet d'une
tâche d'essai (créée, identifiant provisoire remplacé, supprimée) avec la base
relue en SQL avant et après — **4 tâches, 3 victoires**, son état exact.

### 4. Les écritures des deux sites

Dernier morceau de l'analyse, et le plus étendu : Yuno et le FC Hermitage
attendaient encore le réseau à chaque geste. **La mécanique est passée dans un
module commun** — `js/ecriture.js` — plutôt que d'être recopiée une vingt-et-
unième fois.

**Trois fonctions, une par forme de geste**, et rien d'autre :

| | Ce qu'elle fait | Le retour en arrière |
|---|---|---|
| `modifierAussitot` | change une ligne déjà en base | la photographie d'avant, clés supprimées comprises |
| `retirerAussitot` | sort une ligne d'une liste | elle revient **à son rang**, jamais en tête |
| `ajouterAussitot` | pose une ligne qui n'existe pas encore | elle disparaît, et rien n'a été écrit |

**Les listes sont modifiées SUR PLACE** (`splice`, `unshift`) et jamais
remplacées. C'est ce qui rend le retour en arrière sûr : l'état garde la même
référence pendant tout l'aller-retour, et une autre écriture qui passerait
entre-temps ne laisse pas un tableau orphelin derrière elle.

**Converti — trente-cinq gestes**, tous ceux qui se font en un clic : cocher une
tâche du calendrier Yuno, avancer une publication, la déprogrammer, la
programmer (au sélecteur comme au glissement), la supprimer ; le statut et le
niveau d'un contact, les champs vifs de la Passerelle, « Envoyé ✓ », faire
avancer une commande, cocher un jalon, marquer un objectif atteint, retirer une
victoire, supprimer un contact, un modèle, une commande, un objectif, un moment,
un partenaire ; plus, côté hub, la création et la suppression d'une tâche,
reprises sur le module commun.

**Non converti, et c'est un choix : les formulaires.** Créer un contact, une
commande, un modèle, une idée, loguer un moment — ces écritures-là passent par
une fenêtre à plusieurs champs. Un formulaire a un endroit où dire « ça n'a pas
marché », juste sous ce qu'on vient de taper, et il garde la saisie ; un geste
optimiste effacerait le tout pour n'afficher qu'une ligne d'excuse. **Le geste
d'un clic gagne à devancer le réseau, la saisie d'un formulaire non.**

**Deux compteurs demandaient un soin particulier**, parce qu'ils ne peuvent que
monter (§ 7) : « Envoyé ✓ » et les victoires d'un jalon. L'envoi et la victoire
s'affichent tout de suite, avec un identifiant provisoire — et **partent si
l'écriture échoue**. Sans ça, un réseau coupé laisserait un message envoyé qui
ne l'a pas été, ou un accomplissement qui n'a pas eu lieu.

**Un piège d'ordre, évité de justesse.** « Envoyé ✓ » fait avancer le statut du
contact ; `modifierAussitot` ayant DÉJÀ changé la fiche quand la requête part,
relire `contact.statut` à l'intérieur ferait avancer d'un cran de trop —
« message envoyé » deviendrait « relance » sans qu'on ait relancé. Le statut
suivant se calcule donc avant. Même précaution partout où l'API relit la ligne
pour décider (`terminerTache`, `atteindreJalon`, `avancerCommande`) : c'est
`avant` qu'on leur passe, pas la ligne que l'écran a devancée.

**Chaque site dit ses échecs au même endroit** : une ligne sous la barre de
navigation, comme l'échec de chargement, effacée au bout de six secondes. Elle
vit dans l'état (`etat.souci`), donc les fonctions de vue n'ont rien à en
savoir.

**Vérifié en conditions réelles**, sur des lignes créées pour l'occasion (une
idée Yuno, une idée FCH, un contact) puis supprimées :

- réseau ralenti d'1,5 s — avancer une publication Yuno **65 ms**, le statut
  d'un contact **82 ms**, « Envoyé ✓ » **64 ms** (compteur 7 → 8 dans l'instant),
  avancer une publication FCH **68 ms** ;
- base relue en SQL après chaque geste : le statut est bien passé à
  `a_developper`, l'envoi bien inscrit, la date du dernier échange posée ;
- réseau coupé — le statut revient à sa valeur d'avant et la ligne d'excuse
  s'affiche ; le compteur d'envois remonte à 8 puis **redescend à 8** en
  retirant l'envoi fantôme ; une publication supprimée revient à sa place ;
- les 18 vues des deux sites et du hub parcourues sans un écran en échec, sans
  débordement horizontal ;
- base relue à la fin : **45 contacts, 7 envois, 15 publications, 4 tâches,
  3 victoires, 4 modèles, 1 moment** — son état exact de départ.

**Une trouvaille au passage, non corrigée** : sur le site du FCH, **une idée de
la banque ne s'ouvre pas**. Les tuiles portent bien `data-ouvrir-pub` et se
présentent comme des boutons, mais `hermitage.js` n'écoute jamais cet attribut —
Yuno, si. Conséquence : sur le FCH, une idée sans date n'a aucun moyen d'être
avancée ou supprimée. Ça ne vient pas de cette session, et ça touche la forme de
l'écran « Créer » du FCH : à voir avec Noé plutôt qu'à trancher seul.

---

## 2 undecies. Une tâche de l'accueil se corrige en la touchant

Demandé par Noé le 14 août 2026. Dans l'espace Tâches, appuyer sur une ligne la
rouvre depuis le 13 ; sur l'accueil, elle ne répondait pas — `construireLignesTaches`
y était appelée avec `ouvrable: false`, faute de tuile pour corriger.

**C'est la tuile du « + » qui sert**, pré-remplie. `fenetreCreation` a gagné un
paramètre `valeurs` — le titre dans le champ, l'espace et la priorité sur leurs
pastilles. La tuile ne sait toujours pas si elle crée ou si elle corrige : c'est
l'espace qui le sait, à l'envoi, en regardant si `etat.creation` porte un `id`.

**L'écriture est optimiste**, comme le reste : la ligne change à l'écran, et
revient si le serveur refuse. Mesuré : **89 ms** entre l'envoi et la tuile
refermée, liste à jour.

**Ce qui n'a pas changé, et c'est voulu** : une tâche ne se SUPPRIME toujours
pas depuis l'accueil. Effacer n'a rien à faire dans un check-in du matin, et le
geste existe deux onglets plus loin.

**Vérifié** : la tuile s'ouvre remplie (titre, date, espace, priorité) ; un
titre et une priorité changés, relus en base, le reste intact ; le « + » crée
toujours (il s'ouvre vide) ; le cercle coche toujours sans ouvrir la tuile ;
réseau coupé, la correction ne reste pas à l'écran et la ligne d'excuse
s'affiche ; l'espace Tâches n'a pas bougé. Tâche d'essai supprimée — **8 tâches
en base**, celles de Noé.

---

## 2 decies. Glisser une barre depuis l'accueil, et voir ce qu'on tient

Deux demandes de Noé, le 14 août 2026.

### Le geste marche depuis la semaine de l'accueil

La grille de « Ta semaine » est **la même fonction** que celle de l'espace
Calendrier ; seul le brancheur manquait. `brancherDeplacement` est maintenant
posé sur le tableau de bord aussi, et l'écriture y est **optimiste** comme le
reste : la barre change de jour tout de suite, et revient si le serveur refuse.

**`appliquerAuCalendrier` est passée en commun** à cette occasion. Elle était
recopiée à l'identique dans l'espace Calendrier et dans le site Yuno, et une
troisième copie allait naître pour l'accueil — exactement l'histoire de
`poserAuCalendrier`, et la même leçon : c'est dans la copie oubliée qu'un champ
finit par manquer.

### On voit ce qu'on a dans la main

Avant, un déplacement n'était qu'une barre pâlie et une case teintée : on
devinait qu'il se passait quelque chose, on ne voyait pas QUOI on déplaçait.

**Une copie de la barre suit le pointeur** (`.cal-fantome`), en `position:
fixed`, dans le `body`. Une copie et non l'originale : l'originale occupe une
colonne et une ligne de la grille, la sortir du flux ferait sauter tout le
reste. Elle garde le décalage de la prise — la barre reste sous le doigt là où
on l'a saisie, pas centrée dessus — et c'est ce détail qui donne l'impression de
tenir l'objet.

**`pointer-events: none` sur la copie est vital** : sans lui, elle serait
toujours sous le doigt, et `elementsFromPoint` ne verrait jamais le jour
survolé — donc plus aucune cible, et aucun report.

### Le glissement marche au doigt, ce qui n'était pas le cas

`brancherDeplacement` commençait par `if (evenement.pointerType === 'touch')
return` : **le déplacement n'existait pas sur téléphone**, c'est-à-dire là où
Noé s'en sert. Il fallait le lever pour que la demande ait un sens.

La règle qui rend ça possible sans casser le défilement : `touch-action: pan-y`
sur les barres, et la même règle dans le code — **au doigt, seul un mouvement
franchement horizontal saisit la barre**. Le vertical appartient à la page. En
vue semaine, où les sept jours sont côte à côte, tout déplacement est
horizontal ; **en vue mois, changer de semaine au doigt ne se fait donc pas au
glissement**, et c'est assumé.

**Un piège trouvé en exerçant** : `setPointerCapture` et surtout
`releasePointerCapture` **lèvent** quand le pointeur n'est plus valide. La
seconde était la première ligne du relâchement : quand elle levait, le report
lui-même ne se faisait pas, **et rien ne le disait**. Les deux sont sous `try`.

**Vérifié** : un vrai glissement à la souris depuis l'accueil (jeudi → samedi),
relu en base ; la copie visible en cours de geste, avec la barre d'origine pâlie
et le jour d'arrivée allumé (capture à l'appui) ; l'annulation qui ne laisse ni
copie ni surbrillance ni écriture ; au doigt, un mouvement vertical qui ne
saisit rien et un mouvement horizontal qui reporte (relu en base) ; et le même
geste, inchangé, dans l'espace Calendrier et sur le site Yuno. Le détail ne
s'ouvre pas derrière un glissement — l'avalement du clic tient toujours.

**Un piège de vérification, coûteux** : le serveur local du port 4173
appartenait à une autre session de travail et servait des fichiers **périmés**.
Trois essais ont conclu « le glissement ne marche pas » alors que le code était
juste — la page ne l'avait jamais reçu. `curl` sur le fichier servi l'a montré
en une seconde. **Quand un comportement neuf ne se produit pas, vérifier
d'abord que le serveur sert bien le fichier qu'on vient d'écrire.**

---

## 2 nonies. Deux points en attente, tranchés

Les deux seuls du § 5 qui demandaient du travail plutôt qu'une réponse.

### Le mot « carnet » ne désigne plus qu'une chose

Il en désignait deux : le **Carnet de terrain** (les moments) et le **carnet
réseau** (les contacts). Décision de Noé : la base de contacts s'appelle
désormais **le réseau**, tout court.

Ce qui a changé de mot : le titre de la page (« Le carnet » → « Le réseau »), la
recherche, le formulaire et sa fenêtre (« Ajouter au réseau »), la croix de
retrait, l'écran vide (« Ton réseau démarre ici »), le renvoi depuis la
Passerelle, et le « + » posé sur une rencontre.

Ce qui garde « carnet » : tout ce qui parle des moments — « Le carnet de
terrain », « Inscrire au carnet », « Retirer du carnet », l'invite après un
match, et les noms de code (`construireCarnet`, `.liste-carnet`).

**L'adresse `#yuno/carnet` n'a pas bougé.** Renommer une adresse casse un favori
et le bouton retour ; celle-ci ne se lit pas, et le mot n'y trompe personne.

**Vérifié** en parcourant les quatre pages du réseau et le Journal : plus une
occurrence de « carnet » hors du Carnet de terrain.

### Le formulaire de modification n'a plus de menu déroulant

L'ajout était passé en listes de choix le matin même — « le rectangle bleu avec
un menu déroulant, c'est très laid et pas agréable » —, la modification les
avait gardés. Quatre champs restaient : la durée et la récurrence d'un
événement, le réseau et le format d'une publication.

**Un type de champ de plus, `choix`**, dans `construireFormulaire` : la valeur
voyage dans un champ caché, le formulaire se lit toujours avec `FormData` — il
n'a pas à savoir comment on a saisi. C'est la même mécanique que la tuile, et le
même principe qu'ailleurs : **un seul endroit qui sait le faire**.

**Un menu déroulant DESSINÉ, pas une rangée d'options.** Première version
refusée par Noé (14 août) : elle alignait toutes les options en pastilles
visibles. « Il faut que ce soit un menu déroulant mais pas natif, comme pour les
priorités dans la tuile nouvelle tâche ». Il a raison — un formulaire de dix
champs serait devenu un mur d'options, alors qu'on ne change qu'un réglage à la
fois.

La forme est donc exactement celle de la pastille « Priorité » : un contrôle qui
montre la valeur choisie, de la hauteur et du cadre des autres champs, et qui
ouvre au toucher un panneau de lignes pleine largeur. Le panneau se pose
PAR-DESSUS ce qui suit plutôt que de pousser le formulaire — un menu qui déplace
les champs sous le doigt fait perdre ce qu'on visait. Choisir referme et réécrit
le libellé du contrôle : on relit tout le formulaire sans ouvrir un seul menu.

**Un détail qui aurait mordu** : `brancherCapture` écoutait déjà `[data-choix]`
pour la tuile, et allait chercher le champ caché dans `.capture`. Les choix d'un
formulaire vivent ailleurs et portent le leur dans leur propre groupe : sans la
distinction, ils auraient marqué le bon bouton **sans changer la valeur** — le
formulaire aurait enregistré l'ancienne, en silence.

**Vérifié en écriture réelle** : sur l'événement « Red Star - Sochaux », durée
passée de 4 h à 2 h par la nouvelle liste — `date_fin` relue en base à 19:00 au
lieu de 21:00, tout le reste identique — puis remise à 4 h par le même chemin,
base revenue à l'exact. Et sur une publication d'essai, réseau et format changés
(instagram/post → tiktok/reel), relus en base, puis la ligne supprimée.

### Et les quatre autres formulaires (demande de Noé, dans la foulée)

**Il ne reste plus un seul `<select>` dans le hub.** Onze champs convertis : le
type d'un moment (création et correction), le type / la relation / le niveau
d'une fiche du réseau (création et correction), le statut d'une commande, le
réseau / le format / le pilier d'une idée.

**Trois pièges, tous rencontrés, tous mesurés :**

1. **Le site du FCH n'a pas de tuile de capture** — donc personne ne branchait
   ses menus. La mécanique (`poserLeChoix`, `basculerChoixDeFormulaire`,
   `fermerLesChoix`) vit dans `gabarits.js`, à côté du constructeur de
   formulaires qui produit ces menus, et `brancherChoix(section)` s'appelle une
   fois par espace qui en a besoin. `brancherCapture` s'en charge pour les
   autres — c'est le même écouteur de clics qui reçoit les deux sortes.
2. **Un `<select>` sans valeur préselectionne sa première option ; mes pastilles
   ne préselectionnaient rien.** « Noter une idée » repartait donc avec un
   réseau vide, et la base refusait la ligne. Le champ prend maintenant la
   première option à défaut de valeur — avec un `??` et non un `||` : une valeur
   explicitement vide (« Sans pilier ») est un choix, pas une absence.
3. **JavaScript énumère les clés numériques avant les autres**, quel que soit
   l'ordre d'écriture : `{ '': 'Sans pilier', 1: … }` ressortait « 1, 2, 3, 4,
   Sans pilier », la valeur par défaut en queue. Invisible dans un menu
   déroulant, voyant dès que les options s'alignent. Le choix vide repasse
   devant.

**Et un piège de méthode, pas de code** : le remplacement qui a posé l'appel à
`brancherChoix` dans `hermitage.js` a réussi, celui qui devait poser son import
a échoué **en silence** — le motif ne correspondait pas, et rien ne l'a dit.
L'espace FCH s'est monté vide, et c'est le parcours en navigateur qui l'a
attrapé (`brancherChoix is not defined`). Toute substitution doit lever quand
son motif est absent ; celle-là ne le faisait pas.

**Vérifié** : les vingt vues du hub et des deux sites parcourues — aucune vide,
aucun échec, **zéro `<select>` dans tout le document** ; un contact d'essai
modifié par les pastilles (type et relation), relu en base, puis supprimé ; une
idée créée avec réseau, format et pilier choisis aux pastilles, relue en base
(tiktok / reel / pilier 2), puis supprimée. Base revenue à son état exact.

---

## 2 octies. La barre d'une tâche au calendrier

Trois réglages demandés par Noé le 13 août 2026, tous dans la même phrase.

**Un trait à gauche, plus de cadre.** Une tâche portait un cadre complet et un
bord gauche épais ; il ne reste que le trait de couleur. L'événement garde son
aplat — c'est ce qui distingue une chose qui arrive d'une chose à faire, et le
cadre en faisait une étiquette de plus dans une grille déjà pleine de traits.

**Le rond est plus gros** : 1,3 em au lieu de 0,9. C'est la seule chose de la
barre sur laquelle on appuie, et un rond de 9 px se vise mal au doigt. La cible
passe à **29 × 33 px**.

**Piège d'ordre, le quatrième de la journée** : la règle du rond, écrite AVANT
`.cal-signe`, ne s'appliquait pas — même spécificité, c'est l'ordre du fichier
qui tranche. Mesuré à 9,28 px alors qu'on demandait 13. Déplacée après, elle
vaut. *Quand une règle « devrait » marcher et ne marche pas, regarder où elle
est écrite avant de douter de ce qu'elle dit.*

### La hauteur d'une barre ne dépend plus des autres jours

C'est le vrai morceau. Noé : « ma 1ʳᵉ tâche fait la même taille que l'événement
du lendemain alors qu'il n'y a aucun lien ». Il avait exactement raison, et la
cause est une propriété par défaut de CSS : **les barres sont posées dans une
grille, et un élément de grille s'étire à la hauteur de sa ligne**. Une tâche du
jeudi placée dans le même couloir qu'un match de deux heures du vendredi prenait
donc 150 px de haut. Deux choses sans aucun rapport, rendues jumelles par la
mise en page.

**Deux corrections, et il fallait les deux :**

1. `align-self: start` sur les barres : la hauteur d'une barre est la sienne.
   Seul, ce réglage laissait un TROU — la tâche gardait sa taille mais restait
   posée sur une ligne haute de 150 px, et les tâches suivantes commençaient
   sous le vide.
2. **Chaque jour empile ce qui lui appartient.** Les barres d'un seul jour
   sortent de la grille et vont dans une pile par jour (`.cal-pile`), l'une sous
   l'autre. Restent en couloirs celles qui traversent plusieurs jours : elles
   n'ont pas le choix, il leur faut des colonnes. Les couloirs sont recalculés
   entre ces seules barres, sans quoi les piles démarreraient après des rangs
   vides.

**Deux détails qui se paient sinon :**

- **La pile ne reçoit aucun clic** (`pointer-events: none`, rendus aux barres).
  Le vide entre deux barres appartient au jour, et c'est le fond du jour qu'on
  glisse pour poser quelque chose.
- **Dans une pile, une barre reprend `align-self: stretch`.** En colonne, l'axe
  transversal est l'horizontale : sans ça, chaque barre se rétractait à la
  largeur de son texte.

**Vérifié** : en semaine, la tâche du jeudi mesure 42 px et l'événement du
vendredi 150, dans le même couloir de départ (avant : 150 pour les deux) ; les
quatre tâches du jeudi s'enchaînent sans trou ; la vue mois est inchangée (aucune
pile, cinq barres de 19 px) ; le détail d'une barre s'ouvre toujours au clic, le
glissement sur un jour vide ouvre toujours la tuile, et le rond reste cochable
dans sa pile. Même vérification sur la semaine de l'accueil et sur les
calendriers des deux sites.

---

## 2 septies. Le « + » de Yuno, et l'accueil réordonné

Deux demandes de Noé, le 13 août 2026.

### Le « + » flottant du site Yuno

Yuno a **le même « + » que le hub**, sur ses neuf vues, et il ouvre **la même
tuile** : événement, tâche, publication, objectif. Première version corrigée par
Noé dans la foulée — elle n'ouvrait que la fenêtre du moment : « il faut garder
le même système de tuile que pour le hub […] pas que les moments ».

**Le moment est la cinquième nature**, et il ne se comporte pas comme les
quatre autres : le choisir **ferme la tuile et ouvre la fenêtre du carnet**, qui
demande une photo, des rencontres et une note — rien qui tienne dans une rangée
de pastilles. C'est une porte dans la liste, pas une ligne de plus à écrire. Ce
qui a déjà été saisi la traverse : le titre devient le lieu, la date suit.

`fenetreCreation` a gagné pour cela un paramètre `naturesEnPlus`, propre à
l'appelant. Le moment n'a rien à faire dans le calendrier du hub — ce n'est pas
une date qu'on pose, c'est un vécu qu'on raconte — et tout à faire dans le « + »
de Yuno.

**Le bouton, la tuile et la fenêtre du moment sont posés une seule fois, dans
`rendre()`**, et non dans les neuf gabarits de vue. La tuile était écrite par
les deux vues du calendrier, la fenêtre du moment par deux autres : neuf
endroits à tenir à jour, c'est huit oublis en puissance. **Jamais sur le
squelette** : un bouton qui ouvrirait une fenêtre sur des données absentes ne
mènerait à rien.

**Une création ne relit plus six tables.** Le site rechargeait tout le
calendrier après chaque envoi ; la ligne rendue par le serveur prend maintenant
sa place dans l'état — les listes sont modifiées sur place, comme partout depuis
`js/ecriture.js`. **Mesuré : 1 requête** pour poser un événement, 1 pour une
tâche, contre 7 avant.

**Vérifié de bout en bout** : le « + » sur les neuf vues ; les cinq natures dans
la liste ; la porte « Moment » qui emporte le titre et la date ; un événement et
une tâche posés depuis l'accueil, retrouvés au calendrier **sans rechargement**,
relus en base puis supprimés. Et, avant la correction, la fenêtre du moment
elle-même exercée depuis la vue Réseau — celle qui ne montre aucun moment — avec
une vraie photo fabriquée sur place (900 × 1200, du 3:4), une note, une
rencontre et l'œuvre finie : ligne, `photo_chemin` et rencontre relus en base,
puis tout retiré depuis le Journal, **photo du stockage comprise**.

**Le « + » ne propose pas la même chose selon la page** (deuxième précision de
Noé). Le bouton est au même endroit partout ; ce qu'il ouvre, non — sur une page
on vient poster, sur une autre on vient noter un nom :

| Page | Ce que le « + » ouvre |
|---|---|
| Accueil, Journal | la tuile, sur **Tâche** |
| Créer, banque, éditorial | la tuile, sur **Publication**, la pastille de nature **en dernier** |
| Calendrier | la tuile, sur **Événement** |
| Réseau, Passerelle, carnet | la **fiche du carnet**, seule — « toutes les autres possibilités sont cachées » |

`PLUS_PAR_VUE` dit tout cela en dix lignes. **Les sous-pages suivent leur
onglet**, comme la barre le fait déjà : la banque et l'éditorial appartiennent à
Créer, la Passerelle et le carnet à Réseau.

**La nature en dernier**, sur Créer : on y vient pour poster, et le réglage
qu'on change le moins n'a pas à occuper la première place — ce sont la date, le
réseau et le format qui comptent. `fenetreCreation` a gagné `natureEnDernier`
pour ça.

**La fiche du carnet est la même** que le pli du bas de la page — un seul jeu de
champs (`CHAMPS_CONTACT`), deux façons de l'afficher. Les identifiants des
champs diffèrent (`contact-` et `contact-nouveau-`) : deux mêmes `id` sur une
page, ce sont des étiquettes qui désignent le mauvais champ.

**Un piège au passage** : créer une fiche ne redessinait que la LISTE des
contacts (`rendreContacts`), ce qui suffisait au pli mais laissait la fenêtre
affichée par-dessus. Elle ne se referme que si la vue entière est redessinée.

**Vérifié** : les neuf vues ouvertes une à une, avec le relevé de ce que le
« + » propose et de l'ordre des pastilles ; une fiche créée depuis le « + » du
carnet — fenêtre refermée, contact dans la liste, pli du bas intact — puis
supprimée. Base relue : **45 contacts**, son état exact.

**L'ancien bouton « + Ajouter un moment » reste** à sa place sur l'Accueil et le
Journal. Il double maintenant la porte « Moment » de la tuile — c'est une
question posée à Noé, pas un oubli : retirer ce qu'il a validé demande son avis.

### L'accueil : victoires masquées, objectifs en bas

**Les victoires quittent l'accueil** (« pour le moment »), et **les objectifs
passent après la semaine**. L'ordre affiché devient : en-tête et humeur,
« Aujourd'hui », « Ta semaine », « Tes objectifs ».

**Un seul drapeau commande le masquage** : `VICTOIRES_VISIBLES`, dans
`dashboard.js`. Il retire le bloc du squelette, la source de la liste des
requêtes, et fait taire le rendu. Le repasser à `true` rallume tout — c'est la
même façon de faire que le réglage backlog/actif mis en sommeil le matin même
(§ 4 quater).

**Ce qui continue de vivre sans lui, et qu'il fallait vérifier** : cocher une
tâche crée toujours sa victoire en base, l'espace perso et le site du FCH les
affichent, et la ligne « Annuler » sait toujours la retirer — tout ce chemin
touche `etat.victoires` alors que le bloc n'existe plus. **Exercé** : une tâche
cochée depuis l'accueil puis annulée, sans une erreur en console, la base
revenue à son état (aucune victoire de trop).

**L'accueil est passé à sept requêtes** au lieu de huit : le bloc masqué ne
demande plus rien.

---

## 2 sexies. Trois mouvements de plus, et le fond qui montre sa tête

Demandés par Noé le 13 août 2026, après l'analyse de fluidité.

**Un éclair sous le doigt, sur tous les boutons.** Le `scale(0.97)` disait déjà
« c'est pressé » ; celui-ci dit « c'est parti », et se voit là où l'enfoncement
passe inaperçu. Posé une seule fois, dans `app.js`, sur `pointerdown` en
capture — tous les boutons du hub ET des deux sites vivent dans ce document.

**Il passe par `background-image`, et c'est tout le truc** : une image se pose
PAR-DESSUS la couleur du bouton au lieu de la remplacer. Un bouton plein garde
son aplat, un transparent reste transparent, une ligne de liste s'éclaire sans
changer de nature. Les deux autres voies ont été écartées pour de bonnes
raisons : `box-shadow` aurait effacé l'ombre portée du « + » flottant pendant
l'animation, et un pseudo-élément serait entré en collision avec ceux qui
existent déjà — à commencer par le cercle d'une tâche, qui en a deux.

Le cercle d'une tâche en est exclu : il a désormais mieux à montrer.

**La coche se dessine.** Le disque se remplit (260 ms) pendant qu'un « v » se
pose dedans (200 ms, à partir de 70 ms), avec un très court rebond à l'arrivée.
Le « v » est **dessiné, pas écrit** : deux bords d'une boîte vide tournés d'un
huitième de tour, qui gardent leur épaisseur quelle que soit la police. Disque
et coche occupent la **même case de grille** — ils se superposent sans qu'on ait
à positionner quoi que ce soit en absolu, et la cible tactile de 44 px reste
intacte.

**Et la ligne attend d'être vue avant de partir.** Une tâche cochée quitte sa
liste dans l'instant : sans pause, l'animation ne serait jamais vue. La pause
est de **600 ms**, mesurée et non choisie — le dessin prend 270 ms, restent
330 ms où la coche est simplement là. À 300 ms (le premier réglage), la ligne
partait à l'instant précis où le « v » finissait : on voyait la coche se FAIRE,
jamais posée. **Relevé toutes les 100 ms** : coche à 0,56 puis 1,00, disque
plein à 300 ms, ligne partie à 700 ms. L'écriture, elle, n'attend pas — elle
part pendant que l'œil finit.

`prefers-reduced-motion` supprime la pause entièrement : qui a demandé moins de
mouvement ne doit pas attendre pour rien.

**Le fond montre maintenant le haut de la page** (demande de Noé) : ouvrir la
tuile fige la page **au sommet** et non plus là où l'on était. Derrière le
voile, on continue de voir « Hub » et les onglets — c'est ce qui dit où l'on est
en train d'écrire. La première version gardait la position pour que rien ne
bouge d'un pixel ; mais l'en-tête n'est pas collant, et depuis le milieu d'une
liste on ne voyait qu'un morceau de liste sombre : l'application semblait vidée
de sa tête le temps qu'on écrive. Refermer rend sa place à Noé. **Vérifié**
depuis un défilement de 400 px : en-tête à 0, onglets à 47, et retour à 400 en
refermant.

---

## 2 quinquies. La tâche perso — une entorse, bornée

Demandé par Noé le 13 août 2026. Jusque-là, `taches.espace` n'acceptait que les
trois espaces professionnels — au niveau de la BASE, pas seulement de l'écran :
la contrainte CHECK les listait un par un. Migration
`20260813010000_taches_perso.sql`.

**Ce qui change** : `perso` apparaît dans le filtre de l'espace Tâches, dans la
pastille d'espace de la tuile, et pour la nature « tâche » de la tuile du
calendrier. Une tâche perso porte la couleur mauve de l'espace, comme partout
ailleurs — `[data-espace="perso"]` existait déjà en CSS.

**Ce qui ne change pas, et il faut le savoir avant d'y toucher** :

- **`#perso` n'affiche toujours aucune tâche.** Il garde ses intentions, ses
  rendez-vous et ses victoires. Une tâche perso se lit dans l'espace Tâches, au
  calendrier et dans « Aujourd'hui ». C'était la lecture la plus fidèle de la
  demande — Noé a demandé de pouvoir ASSIGNER une tâche à perso, pas de faire de
  son espace un tableau de bord. À rouvrir avec lui si l'usage le contredit.
- **Un jalon reste sans perso** : un jalon mesure une progression, et l'espace
  perso n'en affiche aucune. Une publication non plus : perso ne publie pas, et
  sa table refuse la valeur.
- **La tuile du calendrier offre perso pour un événement ET une tâche**, jamais
  pour une publication ni un objectif — un objectif perso est une INTENTION,
  sans mesure ni date, donc rien qu'on pose sur un calendrier. La règle est
  écrite une fois, dans `NATURES_PERSO`.

**Vérifié** : les quatre choix dans le filtre et dans la pastille ; une tâche
perso créée depuis l'espace Tâches (relue en base : `espace = 'perso'`), une
autre depuis le « + » de l'accueil — elle arrive dans « Aujourd'hui » et dans la
semaine, en mauve ; les listes d'espaces relevées pour les quatre natures de la
tuile (perso présent pour tâche et événement, absent pour publication et
objectif). Les deux tâches d'essai supprimées, base relue : son état exact.

**Un bug trouvé en passant, et réparé.** La capture des Tâches **reste ouverte
après un envoi** — c'est voulu, on en note rarement une seule. Son élément
survivait donc dans le DOM en changeant d'onglet, et l'observateur d'`app.js`,
qui cherchait `.capture` n'importe où, gardait **la page entière figée sur tous
les autres espaces** : plus moyen de faire défiler l'accueil après avoir noté
une tâche. Deux lignes : le sélecteur devient `.espace:not([hidden]) .capture`,
et l'observateur regarde aussi l'attribut `hidden` — changer d'espace ne crée ni
ne détruit de tuile, ça bascule un `hidden`, et c'est justement ce qui doit
libérer le fond. **Vérifié** dans les quatre états : au départ, tuile ouverte,
sur l'accueil tuile restée ouverte, et au retour.

---

## 2 quater. L'espace Tâches et la tuile de capture — la session du 13 août

Le morceau le plus lourd de la journée, et celui qui a le plus bougé : six
formulations successives de Noé, chacune corrigeant la précédente à l'usage.
Ce qui suit est l'état d'arrivée.

**L'espace `#taches` ne cache rien** : datées ou non, faites ou non, tous
espaces. C'est sa raison d'être — ailleurs le hub trie, ici on vient voir
l'ensemble et ranger. Le détail (priorité, tri, couleurs, victoires) est plus
haut, dans la section qui l'a vu naître.

**La tuile de capture est devenue le seul geste de création daté du hub.** Un
« + » flottant en bas à droite l'ouvre, sur l'accueil comme dans les Tâches ;
le calendrier l'ouvre en touchant un jour. Elle sert aussi à CORRIGER une tâche
qu'on rouvre depuis la liste.

**Ce qu'il faut savoir avant d'y toucher** — elle est partagée par quatre
écrans, et chacune de ces règles a été payée par un aller-retour :

- **Les panneaux vivent en permanence dans le DOM, masqués.** On ne redessine
  jamais la tuile pour ouvrir une pastille : cela détruirait le champ du titre,
  ce qui referme le clavier, ce qui replace la tuile. C'est LA règle.
- **Un bouton qui ne doit pas voler le focus annule son `pointerdown`.**
  Pastilles, choix, flèche d'envoi. Les champs de date et d'heure en sont
  exclus : eux en ont besoin.
- **La position dépend de l'écran** : collée au clavier sur téléphone (en bas
  au repos, elle remonte de sa hauteur exacte), centrée sur ordinateur.
  `--bas-clavier` est mesurée sur `visualViewport` — la fenêtre de mise en page
  ne bougeant pas, c'est le seul moyen de connaître la hauteur du clavier.
- **Le fond est figé** pendant qu'elle est ouverte (`body.fond-fige`), déclenché
  par un observateur dans `app.js` et non par les quatre appelants.
- **Les valeurs voyagent dans des champs cachés** pour la tuile du calendrier :
  les espaces lisent toujours le formulaire avec `FormData` et n'ont pas à
  savoir comment la saisie s'est faite. C'est ce qui a permis de tout refaire
  sans toucher à leur code de lecture.
- **`poserAuCalendrier` écrit, en un seul endroit.** Elle était recopiée, et
  c'est ce qui avait fait perdre l'heure et la priorité d'une tâche dans une
  copie sur deux.

**Les espaces se relisent quand on y revient**, par un `rafraichir()` facultatif
que le routeur appelle. **Ne jamais remonter un espace** pour le rafraîchir :
ses écouteurs sont sur la section, qui survit à `innerHTML`, et un second
montage les doublerait tous.

**Vérifié** : chaque chemin d'écriture exercé pour de vrai sur la base réelle
(créer, corriger, cocher, décocher, supprimer, refuser), puis **défait**, avec
relecture SQL à chaque fois. Aucune trace d'essai ne subsiste, et les tâches que
Noé a ajoutées pendant la session n'ont jamais été touchées : chaque suppression
a visé un titre exact plutôt qu'une ligne repérée à l'écran.

Il n'y a **pas de base de bac à sable** : tout essai touche les vraies données.
La méthode qui a tenu toute la journée — exercer, relire en SQL, défaire, relire
à nouveau — est la seule qui rende cela acceptable.

---

## 3. Ce qui attend une réponse de Noé

**Ce que la session du 7 septembre a CLOS ici** — ne plus le reposer :
- **Le bilan du dimanche ne comptait pas le terrain** — il pesait les durées
  déclarées et jamais les événements, alors que `chargeDeLaSemaine` les compte
  depuis le 27 août. Deux comptes pour une même semaine (§ 1.4).
- **L'humeur était demandée à trois endroits** — l'accueil, la tête de `#perso`,
  la tuile d'une journée. Elle ne se note plus qu'au bilan du jour (§ 1.5).
- **Le menu portait vingt-quatre liens sous six titres** — quatre grands titres,
  un seul groupe dépliant (§ 1.3).
- **Une page pouvait porter deux noms** — celui du menu et celui de son `<h1>`.
  Les treize adresses renommées disent partout la même chose (§ 1.3).
- **La bibliothèque ne rangeait que des livres** (§ 1.1).

**Ce que la session du 30–31 août (soir) a CLOS ici** — ne plus le reposer :
- **« Le rendez-vous du dimanche dit la semaine et ne permet d'y rien poser »** —
  c'était le trou le plus visible de l'orientation, il est bouché : « Ma
  semaine » (§ 1.1).
- **Le rendez-vous validait la MAUVAISE semaine** — il écrivait le lundi passé
  et revenait le lendemain matin. Corrigé par `pivotDeLaSemaine`.
- **« La porte du dimanche passe devant »** — la règle était écrite depuis le
  29 août et le code ne la tenait pas. Il la tient.
- **Un projet créé depuis la galerie ne pouvait plus JAMAIS être rattaché à un
  cap** — la pastille « Objectifs servis » le fait (§ 4.6). Six des dix projets
  de Noé n'en servent aucun : c'est maintenant réparable.
- **L'heure d'une tâche ou d'une publication ne se corrigeait nulle part** —
  elle se posait à la capture et ne se rattrapait pas (§ 1.3).
- **`corriger` et `effacer` vivaient en double** dans l'accueil et le
  calendrier — ils vivent dans `calendrier-commun.js`.
- **Le plafond de largeur de 1240 px** — retiré sur décision de Noé (§ 1.4). La
  règle « la mise en page prend toute la largeur, le texte jamais » reste, et
  c'est elle qui rend la suppression possible.
- **Ce qu'on pose depuis un calendrier** — c'est une **tâche** par défaut, plus
  un événement (§ 1.3).
- **L'échéance d'un objectif** — **obligatoire** au formulaire. Le jalon garde
  la sienne facultative.

**Ce que la session du 28 août a CLOS ici** — ne plus le reposer :
- **La colonne `famille` était vide et rien ne l'écrivait** — c'était le premier
  trou de l'orientation, il est bouché (§ 1 ante quater, point 2). Le plancher perso peut compter.
- **La question de la période** (« 45 h pour 35, qu'est-ce qui cède ? ») —
  **retirée des deux écrans**, sur décision de Noé (§ 1 ante quater, point 1, point 1). Ne pas la
  remettre : elle a été posée, essayée avec une troisième porte, puis retirée.
- **L'espace Objectifs empilé** — remplacé par « Le cap » et ses deux galeries.
- **Un projet ne se modifiait pas une fois créé**, et **une période non plus** :
  les deux se corrigent maintenant. C'était la moitié du point 20 de la reprise
  précédente.
- **Les cinq oublis de la coquille** (`verifier-coquille.js`).

**Ce que la seconde session du 27 août avait CLOS**, toujours valable : la
demande de fond « le hub doit m'orienter » ; le fil tâche → objectif rompu ; la
règle « une tâche répétée ne se termine pas » ; le compteur « publications
sorties » aveugle aux séries ; les menus déroulants morts de l'espace Objectifs.

**Ce que la session du 30 août a CLOS ici** — ne plus le reposer :
- **Les rubriques éditoriales du club** (question n° 1 de `fch-spec.md` § 9) —
  **répondue** par l'arborescence du dossier FCH, puis corrigée par Noé. Ne pas
  réinventer « avant-match, portrait, coulisses ».
- **La cible de revenus partenaires** — c'est **26 000 €**, donnée par Noé. Le
  document « Objectifs et planification Alternance FCH 2025/2026 » du Drive est
  celui de l'AN DERNIER : **obsolète, ne pas s'en servir.**
- **La place des partenaires dans le travail de Noé** — tranchée : ce n'est PAS
  sa mission principale (§ 1.1). Le hub n'est qu'un **affichage** du Google
  Sheet, rien ne s'y modifie, et une porte mène au fichier.
- **« L'organisation club attend son contenu »** — `#hermitage/club` est rempli
  (§ 1.5). La ligne correspondante a été retirée de `fch-spec.md` § 6.
- **Le hub ne savait pas reconnaître un temps fort du club** — il ne le devine
  toujours pas, et c'est voulu : `temps_fort` est une déclaration.
- **« Quand ça vient » comme cadence d'habitude** — supprimé, sur décision de
  Noé. Ne pas le réintroduire (§ 1 ante quater, 0.7).
- **« Je ne peux plus modifier une habitude »** — deux causes, les deux
  corrigées : le menu invisible, et surtout `brancherChoix` absent de `perso.js`
  (§ 1.9). Ce second défaut **préexistait** et touchait aussi la famille d'une
  habitude et le statut d'un livre.

**Ce que la session du 29 août au soir a CLOS ici** — ne plus le reposer :
- **« Deux projets sont des candidats évidents à à l'année »** — tranché : Noé
  les a passés lui-même, et le rail les écarte (un rythme ne se classe pas par
  dormance).
- **« Deux projets qui ne devraient plus être en cours »** (Deuxième dossier à
  3 sur 3, Présentation des catégories sans tâche) — la question ne se pose plus
  dans ces termes : **c'était la mesure qui mentait**, pas le classement. La
  cascade l'a corrigée (§ 1 ante quater, point 1).
- **« Un projet ne se mesurait que par ses tâches »** — remplacé par la cascade.
- **L'ordre des jalons et des étapes** ne pouvait pas se changer ; il se change.
- **Perso n'avait ni habitudes, ni lecture, ni bilan quotidien** — les trois
  existent.

**Nées du 28 août, et sans réponse** :
- **Plus aucun écran n'écrit d'arbitrage.** La table `arbitrages`, son API et
  `tensionDeLaPeriode` sont intactes, mais la seule question qui s'en servait a
  été retirée. Les garder pour le jour où une autre question mérite une trace,
  ou les retirer ? *(Posé à Noé, sans réponse.)*
- **Deux projets sont des candidats évidents à « à l'année »** — ce sont les
  seuls qui portent une charge hebdomadaire plutôt qu'un total, la signature d'un
  rythme : « Programmation de la semaine » (4 h/sem) et « Anniversaires du mois »
  (30 min/sem). Laissés *en cours* : c'est son classement, pas le mien.
- **Sur une tuile du FCH, la pastille de l'espace et le point de l'état sont
  tous deux bleus.** Le bleu « en cours » a été pris plus saturé que celui du
  club pour les séparer ; à l'usage, ça peut ne pas suffire. Deux sorties
  possibles : un autre bleu, ou pas de point quand l'état est le cas ordinaire.

**Nées du 27 août, et toujours sans réponse** :
- **D'où vient la durée de 5 minutes** sur « Contacter l'entreprise de Cedric
  Facebook » ? Elle n'a pas été écrite volontairement (§ 1 ante quinquies.7).
- **Les trois lots écrits dans ses données** sont-ils justes : les cibles des
  projets FCH, les 62 rattachements par nom, les six livrables formation
  chiffrés 25/6/6 h ? Ce sont des propositions.
- **Les projets de Yuno** — trois ont été nommés en conversation (tester un
  événement de basket, lancer les presets, publier l'offre) mais aucun n'existe
  en base. Sans eux, l'orientation ne peut jamais proposer Yuno. **La galerie des
  projets rend le manque visible** : la colonne Yuno y est vide.
- **L'horizon de seize semaines** des séries convient-il, maintenant que
  l'espace Tâches porte 72 lignes ?

**Un point né le 15 août, encore ouvert :**
- **Les 47 menus « Niveau » du CRM** restent les derniers `select` natifs du
  site. Noé ne les a pas demandés — à proposer s'il repasse par le réseau.

*(Le format « Post » du FCH, ouvert le 15 août, est clos : le club publie
depuis, et carrousel, réel et story ont suffi. Le CHECK accepte toujours
`post`, plus rien ne l'écrit.)*

**Le cycle éditorial du club est tranché** (25 août) : trois états — à
préparer, à programmer, publié — sur les valeurs que la base connaissait déjà.
Ce qui reste à observer n'est pas une question ouverte mais un usage à
regarder : l'étape du milieu sert-elle ? Voir § 6 bis, « Ensuite, écouter
l'usage ».


**FC Hermitage — le chantier s'est rouvert** les 21, 24, 25 et 26 août
(réunions, calendrier, habillage, idées modifiables, trois états éditoriaux,
page du hub refaite) ; « mis de côté » n'est plus vrai.
Deux des quatre questions du 13 août restent sans réponse, et aucune ne gêne le
reste du hub :
1. Les rubriques éditoriales proposées (avant-match, résultats, portrait,
   coulisses, partenaire, vie du club) correspondent-elles à ce qu'il publie ?
2. Le contenu de l'écran « Club » — toujours volontairement vide, il dit ce
   qu'il attend.

*(La question des **4 objectifs de fin d'alternance** est close depuis le
26 août — et la réponse a été **trois**, pas quatre : voir § 1 ante quinquies, point 1, pour
la raison. Ne pas en « rajouter » un quatrième.)*

(La quatrième, les statuts de relation des partenaires, s'est réglée d'
elle-même : les partenaires sont des contacts, ils ont l'échelle du CRM.)

**Yuno** — deux lectures de captures, **confirmées justes par Noé le 13 août** :
le type des deux agences (« Agence ») et la fiche de « Nouhou Tolo »
(`@salvadorebanouh`, club « Sounders »). Rien à corriger.

**Yuno / la Passerelle** : la refonte annoncée le 13 août **a eu lieu** — le
vivier de 97 clubs le 15, le Réseau réorganisé le 21 (l'onglet ouvre le
rituel, tuiles de fin de page, bandeau cliquable). Restent sans réponse les
deux cartes qui manquaient déjà : les **salles de concert** visées (objectif :
une première accréditation) et les **clubs à cibler à froid**. Elles
attendent des noms réels, pas du code.

**Le mot « carnet » ne désigne plus qu'une chose** (tranché le 13 août) : le
Carnet de terrain. La base de contacts s'appelle **le réseau** (§ 4 nonies).

**Le bouton « + Ajouter un moment » de Yuno reste** (décision de Noé, 13 août
2026). Il double la porte « Moment » de la tuile sur l'Accueil et le Journal,
et c'est assumé : sur les deux pages du carnet, le geste le plus fréquent
mérite d'être nommé en toutes lettres plutôt que caché derrière une pastille.

**Ouvertes par la session du 13 août** — aucune ne bloque, toutes attendent
l'usage :

9. **Le plafond de 3 tâches actives dort, et il continue** (Noé, 13 août :
    « laisse tel quel »). Le réglage backlog/active est masqué, donc rien
    n'exerce plus le plafond, et « Aujourd'hui » ne filtre plus — il montre les
    9 premières tâches. Le jour où ce bloc devient une liste qu'on subit, c'est
    le signe qu'il faut rallumer la pastille : tout le code est en place.
10. **« Aujourd'hui » ignore les tâches sans date — confirmé** (Noé, 13 août :
    « laisse tel quel »). Une tâche notée sans échéance n'y apparaît jamais, et
    c'est voulu : sinon le bloc du matin se remplirait de tout ce qui traîne.
    **Depuis le 27 août, ces tâches-là ont trouvé leur porte ailleurs** : ce sont
    elles que « Ce que je te propose » va chercher, précisément parce que ce
    qui n'est jamais daté n'est jamais fait. La règle ne bouge pas ; ce qu'elle
    laissait dehors n'est plus perdu.
11. **Plus un seul menu déroulant natif dans le hub** (13 août, § 4 nonies) :
    le formulaire de modification du calendrier d'abord, puis les quatre autres
    à la demande de Noé — le moment, la fiche réseau, la commande et l'idée.

---

## 4. Ce qui manque encore

Rien d'ouvert dans les deux cahiers des charges des sites. **`orientation-spec.md`
a ses huit étapes faites** ; ce qui lui manque est de la matière, pas du code —
voir § 6 bis, « Les quatre manques ». Restent des conforts :

- **Le site FCH grandira** : Noé annonce « beaucoup d'usages » et ne sait pas
  encore ce que contiendront marketing et organisation club. Ne rien inventer
  à sa place — chaque écran est une sous-adresse indépendante, on en ajoute un
  quand le besoin est constaté.
- **Les outils d'aide à la création du FCH** attendent, comme ceux de Yuno
  attendaient : ceux de Yuno existent maintenant (piliers, tirage, checklist),
  et pourraient servir de modèle si le club en veut l'équivalent.
- **La base et ses affichages** n'existent que pour le carnet réseau — qui a
  gagné une troisième vue, la Passerelle, sans rien changer aux deux autres :
  la preuve que le mécanisme tient. Le même s'appliquerait aux commandes, aux
  publications et aux partenaires : c'est du branchement, pas de la
  construction.
- **L'assistant IA de « Créer »** (hooks, bases de légende) est la v2 annoncée
  du système Terrain. Règle posée d'avance : il propose, Noé choisit et
  retravaille — jamais générer à sa place.
- **Suivi automatique des abonnés Instagram** : possible mais coûteux en
  tuyauterie (app Meta, jeton à renouveler tous les 60 jours, fonction
  serveur). Différé.
- ~~**Modifier une tâche, un événement, une publication**~~ — **plus rien à
  faire ici** : tout se modifie désormais. Les tâches par leur tuile (rouvertes
  depuis l'espace Tâches, « Aujourd'hui » ou « Le cap »), les événements et les
  publications par le formulaire du calendrier, les objectifs, jalons, projets
  et périodes par « Le cap », les moments et les contacts chez Yuno. La règle
  « on supprime et on recrée » n'a plus cours.

---

## 4 bis. Par où reprendre (fin de la session du 15 septembre 2026)

Dans cet ordre, du plus pressé au moins pressé.

### 0. L'ÉTAT DU DÉPÔT ET DE LA BASE

**Tout est poussé, l'arbre de travail est propre.** Sept commits sur `main` —
`f495fb1`, `b91e8e5`, `731ead0`, `dc30cf1`, `e39f078`, `3141e54`, `246bfd6` — et
GitHub Pages les sert.

**AUCUNE MIGRATION cette session.** Les quatre appliquées restent en place, et
leurs fichiers sont dans le dépôt pour la trace — **ne pas les rejouer en croyant
qu'elles manquent** :

    20260902090000_echeance_etape.sql    projets_etapes.echeance
    20260902140000_couverture_livre.sql  livres.couverture + le bucket « livres »
    20260902160000_themes_livre.sql      livres.themes (text[]) + index GIN
    20260907120000_films_series.sql      films, films_seances, films_citations
                                         + le bucket « affiches »

**TROIS BUCKETS PRIVÉS** : `moments` (le Carnet de Yuno), `livres` (19
couvertures), `affiches` (28 affiches, 2,7 Mo).

**EN BASE** : 20 livres, 31 films, 3 séances de lecture, 0 séance de films,
**4 modèles de messages** (les quatre nouveaux, § 1.1), 3 feuilles de
préparation. **Les huit écritures de test de la session ont toutes été
défaites** — voir § 1.8, avec le détail de ce qui a été remis en état.

**`sw.js` est en `v23`.** Deux versions franchies dans la session. **À BUMPER À
CHAQUE DÉPLOIEMENT QUI TOUCHE LA COQUILLE** : sans ça, un appareil installé sert
l'ancien JS une fois.

**`.impeccable/config.json`** porte une exception de plus : `side-tab` sur
`css/yuno.css` (§ 1.9). Une phrase de Noé suffit à la retirer.

**SEPT PIÈGES D'OUTILLAGE, tous payés au moins une fois** — les quatre premiers
sont anciens, les trois derniers datent de cette session :

1. **le tampon de la console** (`read_console_messages`) garde les erreurs des
   chargements précédents, même après un rechargement. **Un onglet NEUF
   tranche** ;
2. **le service worker** sert l'ancien JS : devant un écran qui n'a pas bougé
   alors que le code a changé, vider cache et SW AVANT d'accuser le calcul ;
3. **`node tools/verifier-gabarits.js`** voit ce que `node --check` ne voit pas —
   un accent grave dans un commentaire HTML referme le gabarit ;
4. **la date du jour est dans le contexte de session** : la lire, pas la déduire
   du dernier commit ;
5. **les modules ES restent en mémoire** : changer un fichier puis naviguer par
   `location.hash` n'exécute PAS le nouveau code. Un vrai rechargement, sinon on
   accuse le code d'un défaut qui n'existe plus ;
6. **une capture réduite ne montre pas un filet de 1 px** : pour une bordure, une
   couleur, une spécificité, c'est `getComputedStyle` qui tranche — pas l'œil ;
7. **toute substitution de texte mérite son assertion** : un `replace` dont le
   motif ne correspond plus échoue en SILENCE (le rendu de la fenêtre d'objectif
   n'a jamais été branché à cause de ça).

### Ce qui est périssable

**Les quatre premiers points datent d'aujourd'hui** : rien de ce qui a été
construit dans la session n'a encore servi un vrai soir.

1. **LE PREMIER SOIR AVEC `#perso` EN HALL.** Quatre questions, et la première
   est la plus importante : **les habitudes ne s'y cochent plus du tout**
   (§ 1.4) — Noé les coche-t-il vraiment dans le bilan du jour, ou cesse-t-il de
   les cocher faute de les avoir sous les yeux ? *Si elles cessent d'être
   cochées, c'est la décision d'aujourd'hui qu'il faut rouvrir, pas l'écran.*
   Ensuite : **l'aperçu des séries en barres** donne-t-il envie (il a déjà été
   refusé une fois sous forme de courbe) ; **la bande de la semaine** se lit-elle
   d'un regard ; et **quatre tuiles suffisent-elles**, ou manque-t-il une porte.

2. **LE MENU DE YUNO, AU DOIGT, ET SES CINQ VITRINES.** Le menu a été vérifié à
   375 px, pas vécu — et il vit sous un bouton **collant à gauche**, donc à
   portée de pouce en théorie seulement. Les vitrines (vivier, réseau, banque,
   éditorial, préparations) montrent ce qu'il y a derrière une porte : **est-ce
   que ça décide vraiment de la porte qu'on ouvre**, ou n'est-ce qu'un habillage
   qui rallonge l'accueil ?

3. **LES ÉCRANS DU CAP DANS LE SITE — `#yuno/cap`.** C'est le morceau le plus
   risqué de la session : 4 400 lignes du hub s'affichent désormais dans le
   site, tenues par trois pièces seulement (le module d'adresses, la garde
   d'habillage, la peau CSS). Ce qu'il faut regarder à l'usage : **la DA tient-
   elle** sur ces écrans empruntés, ou sent-on le hub derrière ; et **les tâches
   groupées** (choix de Noé) sont-elles lisibles sans les filtres d'espace, qui
   sont masqués dans le site.

4. **LE PREMIER LUNDI DE PASSERELLE avec le nouveau « Message envoyé ».** Le
   bouton revient chaque semaine pour TOUS les contacts, y compris ceux en
   contact établi (§ 1.3). Deux questions : **le bouton qui n'avance rien** (sur
   un contact établi) se comprend-il, ou faut-il qu'il le dise ; et **quatre
   modèles au lieu de trois** — celui du club à domicile est neuf.

5. **LE RENDEZ-VOUS DU DIMANCHE, LE 20 SEPTEMBRE AU SOIR.** C'est la seule
   échéance DATÉE de cette liste, et le premier depuis que **le bilan compte le
   terrain** (35 h 15 au lieu de 20 h 45 sur la semaine du 31 août) — le chiffre
   lui paraît-il juste ? L'arrangement des blocs, lui, se garde d'une visite à
   l'autre.

6. **LA BIBLIOTHÈQUE À DEUX RAYONS, À L'USAGE.** Née le 7 septembre, elle n'a
   jamais servi un soir. Quatre questions : **le hall est-il le bon écran** — on
   l'ouvre pour noter ses pages, l'inventaire est à un geste ; **une série se
   compte-t-elle vraiment en épisodes**, ou Noé la marquera-t-il « vue » d'un
   coup comme un film ; **les répliques servent-elles** (aucune n'a été gardée) ;
   et **les trois films sans affiche** le gênent-ils assez pour qu'il les pose à
   la main.

7. **LE PREMIER BILAN DU SOIR AVEC L'HUMEUR DEDANS.** Elle ne se note plus
   qu'ici depuis le 7 septembre. Deux questions : **la trouve-t-il** dans la
   tuile d'une journée, alors qu'elle l'attendait sur l'accueil pendant trois
   semaines ; et **répond-il encore**, ou l'humeur cesse-t-elle d'être notée
   faute d'être sous les yeux.

8. **LE « BONJOUR » UNE FOIS PAR JOUR ET PAR APPAREIL.** Le signal vit dans
   `localStorage`. À vérifier sur un vrai matin : le salut arrive-t-il à la
   première ouverture du téléphone, et le texte dynamique ensuite ? *Le cas qui
   n'a pas été vu : ouvrir sur l'ordinateur après le téléphone — le hub saluera
   deux fois, et c'est assumé.*

9. **LE MENU DU HUB À TROIS RANGS, au doigt.** Vérifié à 375 px, pas vécu. La
   question : **quatre gestes pour atteindre « Mes objectifs »**, est-ce trop ?
   Si oui, c'est le pli de « Mon cap » qu'on rouvre — pas la structure. *Le site
   Yuno a maintenant son propre menu, à DEUX rangs : la comparaison entre les
   deux dira si le troisième rang du hub se justifie.*

10. **LA GRILLE AU DOIGT, toujours pas éprouvée.** Deux points à surveiller :
    **un bloc court n'est plus une cible de 24 px** (sa hauteur vaut sa durée,
    décision assumée du § 1 ante ter, 0.5), et le chemin tactile de la
    programmation (choisir la tâche, puis toucher le jour) n'a jamais été
    essayé. **Un geste tactile ne se vérifie pas en simulant des événements** —
    la leçon du 29 août tient.

11. **LE CLAVIER D'UNE TUILE D'AJOUT sur iPhone**, jamais vérifié : un `focus()`
    programmé hors d'un geste ne lève pas le clavier sur iOS, et c'est pour ça
    que la tuile l'appelle depuis le clic sur son sommaire.

12. **UN VRAI MATIN AVEC LES HABITUDES — sur LEUR page, désormais.** *Le point a
    changé de terrain aujourd'hui : elles ne se cochent plus dans `#perso`
    (§ 1.4), donc la question « la ligne de 32 px se coche-t-elle au pouce » ne
    vaut plus que pour `#perso/habitudes`.* Restent : **les deux séries en
    couleur** se lisent-elles sans qu'on ait appris le code (vert, bleu, jaune,
    or), et **la flamme récompense-t-elle** ou fait-elle du bruit à côté du
    chiffre.

13. **DONNER UNE CADENCE À « Prendre des nouvelles de quelqu'un »**, si elle
    porte encore `NULL` — c'est le seul cas qui atterrit dans le groupe « À
    régler », et tant qu'il y est il n'a pas de série. *Noé a réglé plusieurs
    habitudes lui-même depuis.*

14. **LE PREMIER PALIER FRANCHI**, toujours jamais vu. Personne n'a encore
    regardé une victoire « Bouger — 10 fois » arriver dans « Le chemin ».

15. **LES GRAPHIQUES AVEC DE VRAIES DONNÉES.** La courbe des douze semaines vit
    sur la page des habitudes ; les sparklines ont quitté les cartes le
    2 septembre et ne restent que sur la page d'une habitude. **Et il y en a une
    de plus depuis aujourd'hui** — les barres de séries du hall (§ 1.4). Même
    question pour les deux : est-ce que ça **donne envie**, ou est-ce la maquette
    en points gris que Noé a déjà rejetée une fois ?

16. **LA BIBLIOTHÈQUE À L'USAGE — vingt livres et trente et un films.**
    **L'étagère donne-t-elle envie d'y revenir** ou n'est-elle qu'un inventaire ;
    **la recherche et les filtres servent-ils** avec cinquante titres ; **le
    tableau se corrige-t-il d'un doigt sur téléphone** ; et **le fondu à 20 %
    mange-t-il trop les couvertures**.

17. **LE SITE FCH SUR LE TÉLÉPHONE, en Gilroy et à la charte.** Le service worker
    sert la version précédente au premier lancement — **il faudra sans doute
    ouvrir deux fois** pour voir la bascule. *La barre d'onglets du hub n'y
    apparaît plus depuis aujourd'hui (§ 1.2) : c'est la première chose à
    regarder.*

18. **LE GOÛTER DE NOËL A ÉTÉ POSÉ SANS HEURE ET SANS « PHOTOS ».** L'heure
    n'était pas connue ; la case « Photos » est une déclaration qui appartient à
    Noé — or « présentation des équipes » est manifestement un moment photo.

19. **LES HUIT AUTRES DATES DE LA SAISON FCH ne sont pas en base**
    (§ 1 ante quater, 0.1). Deux d'entre elles portent un « ou » (loto 13 **ou**
    20 février, matinée saucisses 11 **ou** 18 avril) : ce sont des décisions du
    club, pas des dates à recopier.

### Ce que la session du 15 septembre a TRANCHÉ — retiré de cette liste

Pour qu'une session future ne rouvre pas ce qui vient d'être fermé :

- **~~« Cocher ses habitudes depuis `#perso` »~~** — retiré sur décision de Noé
  (*« finalement pas besoin de cocher les habitudes depuis cette page »*). Ce
  n'est pas un oubli de la refonte : c'est la refonte. Les habitudes se cochent
  au bilan du jour, et sur leur page.
- **~~« Une tuile "ce qui vient" »~~**, **~~« ce qui a compté »~~**,
  **~~« Mon chemin » sur `#perso`~~** — écartés dans la même phrase. `#perso`
  est un HALL : il montre et il ouvre, il ne gère rien.
- **~~« Les objectifs de Yuno en fenêtre »~~** — **essayé, écrit, puis RETIRÉ le
  jour même** (§ 4.6). Noé : *« c'est pas du tout ça le fonctionnement des
  objectifs sur le hub »*. Ils ont une PAGE. **C'est l'aller-retour le plus
  coûteux de la session : ne pas le refaire.**
- **~~« La barre d'onglets du hub sur les deux sites »~~** — elle n'aurait jamais
  dû y être : la règle date du premier jour des sites, seul le sélecteur avait
  vieilli (§ 1.2).
- **~~« Le bouton "Message envoyé" ne s'affiche pas pour tous les contacts »~~**
  — tranché deux fois, et la seconde renverse la première (§ 1.3) : il revient
  **chaque semaine, pour tout le monde**, quel que soit l'état du contact.
- **~~« Les tuiles de Yuno gardent leur contour »~~** — retirés, comme dans le
  hub le 30 août. Une tuile se distingue par sa SURFACE.

**RESTENT OUVERTES**, et elles attendent une phrase de lui :

- **les émojis de sa table Notion** — un par film. L'argument a faibli depuis que
  les affiches sont là : il ne servirait plus qu'aux trois films sans affiche ;
- **la suite de sa table de films**, si les deux captures ne l'épuisaient pas ;
- **les trois affiches manquantes** (Fatal, Golo et Ritchie, Nous les Leroy) : à
  poser à la main, ou à laisser en pointillé ;
- **l'humeur retirée de `#perso`** (§ 1 ante zero, 0.5) : c'est une lecture de sa
  phrase qui va un cran plus loin que le mot « accueil ». Une phrase suffit à la
  remettre ;
- **les périodes et les tâches du cap dans le site Yuno** : la galerie `#yuno/cap`
  les porte comme le hub. Si elles n'y servent à rien, elles se masquent d'une
  règle, comme les filtres d'espace.

### Ce qui n'a pas bougé, et qu'il ne faut pas rouvrir

- **Les deux cahiers des charges font autorité sur leurs sites** :
  [yuno-spec.md](yuno-spec.md) et [fch-spec.md](fch-spec.md). Ne pas les
  recopier ici : les relire là-bas.
  - **`yuno-spec.md` A ÉTÉ MIS À JOUR AUJOURD'HUI**, avec le commit qui portait
    le code : quatre sections neuves — « LE MENU DU SITE », « LES VITRINES DES
    PORTES », « LES TUILES N'ONT PLUS DE CONTOUR », et « LES ÉCRANS DU CAP,
    EMPRUNTÉS AU HUB ». **Cette dernière REMPLACE une section fausse**, « LES
    CAPS S'OUVRENT EN FENÊTRE », écrite deux heures plus tôt pour une forme que
    Noé a refusée (§ 4.6). Une spec qui décrit du code retiré est pire qu'une
    spec muette.
  - **`fch-spec.md` n'a pas été touché, et il reste exact.** Relu ce jour : il
    dit déjà, depuis le premier jour des sites, que sur `#hermitage`
    « l'habillage du hub disparaît : ni "Hub", ni onglets ». **C'était le CODE
    qui avait vieilli, pas la spec** (§ 1.2) — le sélecteur visait `.haut`, et la
    barre d'onglets en est sortie le 29 août.
- **`orientation-spec.md` reste exacte elle aussi.** Elle dit que l'humeur est
  « observée, jamais un levier » (§ 10) : le fait qu'elle ait changé d'ÉCRAN le
  7 septembre ne touche pas cette règle.
- **`CLAUDE.md` a été tenu à jour au fil de la session**, règle par règle avec sa
  raison. Il dit ce que le hub DOIT être ; ce document-ci dit où il en est.

### Ce qui attend une action de Noé

10. **LE COMPTE DE SERVICE GOOGLE**, pour `#hermitage/partenaires`. C'est la
   seule étape du plan FCH qui ne peut pas avancer sans lui : créer un compte de
   service (gratuit), partager le Sheet en lecture avec son adresse, et poser sa
   clé en variable d'environnement Supabase — **jamais dans le dépôt**, qui est
   public.
   *Le choix technique est arrêté et documenté : une Edge Function Supabase, pas
   une publication du Sheet sur le web ni un Apps Script — parce que le dépôt
   est public et que le Sheet porte 288 contacts d'entreprises.*
11. **« Résultats du week-end » reste à poser.** C'est la seule rubrique
    hebdomadaire qui ne tourne pas. Le bouton « Poser ce rythme » ouvre le
    formulaire déjà rempli ; il manque le titre et le jour de départ, qui sont
    des décisions.
12. **LES CONTREPARTIES DES PACKS**, quand les partenaires seront branchés.
    C'est la part de Noé dans les partenariats (§ 1 ante quater, 0.1), et elle se déduit du
    pack. Chaîne à tenir : les vignettes et encarts partent dans le dossier de
    l'album, qui se boucle **six semaines avant la livraison**.

### Ensuite

13. **La piste n° 1 de l'étude de marché** : croiser l'humeur et les habitudes.
    Les trois ingrédients existent (humeur du jour, habitudes cochées, famille de
    chacune), rien à stocker, et personne ne les croise. § 1 ante quater, 0.10.
14. ~~**La régression de la barre d'onglets sur les deux sites.**~~ →
    **RÉGLÉE le 15 septembre** (§ 1.2), en une ligne : le sélecteur visait
    `.haut`, dont la barre est sortie le 29 août. Ne pas rouvrir — mais **le
    point 17 des périssables reste** : personne ne l'a encore vue disparaître sur
    le téléphone, où le service worker sert une fois l'ancienne version.
15. **La pastille « Photos » ne s'affiche pas sur les sites** (§ 1 ante quater, 0.5), défaut
    préexistant repéré en posant celle du temps fort. Une ligne, même motif.
16. **`#hermitage/club` à l'usage.** Il ne sert à rien tant que Noé n'a pas
    besoin d'y chercher quelque chose — mais il sert l'objectif du 15 décembre.
17. **LES TROIS CHOSES QUE LE HUB POSE LUI-MÊME, sur de vrais événements** :
    préparation à J−2, tri à J+1, post d'un match. *(Inchangé.)*
18. **Une vraie semaine avec la pastille famille**, **le balayage sur le
    téléphone**, **le rendez-vous du dimanche un vrai dimanche soir**,
    **l'horizon de seize semaines**, **la tuile volante sur téléphone**, **« Le
    chemin » et « Le temps » après une vraie semaine** — tous inchangés, tous en
    attente d'un vrai usage.

19. **CE QUE LA SESSION DU 31 A LAISSÉ OUVERT.** Trois points, tous petits :
    - **la nature par défaut sur les DEUX SITES.** « Une tâche par défaut »
      (§ 1 ante quater, 0.3) vaut maintenant aussi pour le calendrier du FCH et pour Yuno hors
      vue éditoriale. Chez Yuno, les sorties sont la matière du site : si
      « Événement » y était le bon défaut, c'est une ligne dans le seul appel de
      `js/yuno.js`.
    - **les tuiles d'ajout des deux sites n'ont pas été ouvertes une à une.**
      Elles passent par le même `construireFormulaire` que le hub, et le
      balayage d'erreurs est propre — mais leur mise en page n'a pas été
      regardée depuis la refonte en pastilles.
    - **le vivier ne montre que les tâches.** Une publication sans date est une
      idée de la banque, et elle ne se programme donc pas depuis cette page. Ça
      se défend ; à rouvrir si l'éditorial se programme aussi le dimanche.

20. **CE QUE LE 1er SEPTEMBRE AU MATIN A LAISSÉ OUVERT — deux points sur cinq
    ont été TRANCHÉS l'après-midi**, et il faut le savoir avant de les rouvrir :
    - ~~l'arbitrage entre « un bloc par jour » et « les quotas tenus »~~ →
      **RÉGLÉ.** Il n'y avait pas d'arbitrage à faire : c'étaient **trois
      défauts** de l'algorithme, pas une contradiction entre deux règles de Noé
      (§ 1.1). Mesuré après correction : **club 26 h / 26, formation 15 h / 15**,
      six jours entre 6 h 30 et 7 h 30. **Ne pas rouvrir cette question comme un
      arbitrage.**
    - ~~les blocs ne s'enregistrent pas~~ → **RENVERSÉ par Noé** le soir même.
      L'arrangement se garde dans `semaines_blocs` (§ 1.2). Le motif d'origine
      (« rien à maintenir ») tenait ; c'est son prix que l'usage a révélé.
    - **l'algorithme ne connaît que le club et la formation.** Yuno et perso
      n'ont pas de blocs proposés (décision de Noé) : leurs tâches se rangent
      dans les vides — et depuis le 1er septembre au soir, **celles qui portent
      une heure se dessinent à leur heure**. À l'usage, vérifier que ça se lit.
    - **le jour de repos est choisi par l'algorithme**, jamais par Noé. Personne
      n'a encore regardé si le jour qu'il retient est celui qu'on aurait choisi.
    - **le second tri des barres est celui de `ORDRE_ESPACES`** — FCH,
      formation, Yuno, perso — après l'heure. C'est l'ordre des journées de Noé,
      pris de `js/format.js` et désormais partagé par quatre écrans. Rien ne dit
      qu'il soit le bon dans une colonne de calendrier ; c'est le seul qui
      existait.

21. **CE QUE LA SESSION DU 1er SEPTEMBRE (SOIR) LAISSE OUVERT.** Six points,
    aucun bloquant :
    - **LE REPLI DU RELEVÉ NE SE GARDE PAS d'un jour à l'autre.** La tuile est
      redessinée à chaque ouverture, avec le tiroir ouvert. C'est assumé — « le
      repli est un geste rare, il n'a pas besoin d'un état à tenir » — mais si
      Noé le referme tous les soirs, c'est cette décision qu'il faut rouvrir.
    - ~~**LA NOTE DU JOUR EST DEMANDÉE À DEUX ENDROITS.**~~ → **TRANCHÉ par Noé
      le 7 septembre** (§ 1 ante zero, 0.5) : elle ne se note plus QUE dans le
      bilan du jour — ni sur l'accueil, ni en tête de `#perso`. La salutation,
      qui s'appuyait sur « humeur non notée », a pris un autre signal
      (`localStorage`). **Ne pas la remettre sur l'accueil** ; le point 7 des
      périssables dit ce qu'il reste à vérifier.
    - **LA GRATITUDE NE SE RELIT NULLE PART.** La colonne existe et se remplit ;
      aucun écran ne la ressort. C'est pourtant l'argument qui a justifié d'en
      faire une colonne à part — remonter une année de gratitudes. Le candidat
      naturel est la relecture qui ferme la journée (`relecture`,
      js/orientation.js), qui ne connaît aujourd'hui que les victoires et les
      intentions.
    - **LE POINT DU CALENDRIER NE DIT PAS LES PUBLICATIONS.** `resumeDesJournees`
      lit les tâches faites, les événements, les habitudes et les mots — pas les
      parutions. Un jour où seule une publication est partie n'a donc aucun
      point. À voir à l'usage : ça peut être juste (une parution n'est pas du
      temps passé) comme ce peut être un oubli.
    - **LES PROJETS TRAITÉS COMPTENT LES ÉVÉNEMENTS RATTACHÉS**, pas les
      publications. Même question, même arbitrage.
    - **LA PORTE DU SOIR ET CELLE DU DIMANCHE COEXISTENT** le dimanche à partir
      de 20 h. Elles ne se distinguent que par leur libellé et leur couleur —
      violet pour le perso, accent pour la semaine. Personne ne les a encore vues
      côte à côte.

### Sans urgence

21. **Vérifier sur le vrai iPhone** ce qui ne l'a jamais été : la tuile avec un
    clavier réel, le service worker en application d'écran d'accueil, le poids
    d'une visite du Journal.
22. **Le FCH en bleu, à l'usage.** La paire la plus proche est FCH (212°) et
    perso (256°). Si les deux se confondent, c'est le perso qu'il faudra
    déplacer, pas le club.
23. **Une incohérence de données**, relevée le 28 et toujours là : 30 tâches
    faites pour 23 victoires `tache`.
24. **Une classe CSS morte** : `.liste-projets .projet-nom` n'a plus aucun usage
    en JS.
25. **Les chantiers de fond inchangés** : conversion des espaces à
    `js/ecriture.js`, démarrage par morceaux à porter aux petits espaces, le
    geste « détacher » une tâche de son projet, les inférences une par une.
26. **Le thème clair est parti, et avec lui une vérification** : plus personne ne
    regarde ce que donnent les écrans en plein jour.

### CE QUE LA SESSION DU 1er SEPTEMBRE A REFERMÉ

Retiré de cette liste, et dit explicitement pour qu'une session future ne le
rouvre pas en croyant bien faire :

- **« La forme d'une barre de calendrier »**, qui attendait depuis l'étude UX
  des calendriers. Tranchée : trois natures, trois dessins, une seule police
  (§ 1.2). Ne pas y remettre d'italique pour les publications — Noé l'a demandé
  puis retiré le même soir.
- **« Quelle police pour les barres »**. Instrument Sans avait été essayée,
  Gilroy régnait : c'est **Google Sans** qui l'emporte, sur les titres, les
  heures et le décompte (§ 1.3). *La question « Gilroy sur le site du club »
  était déjà close (§ 1 ante quater, 0.2) et ne bouge pas : Gilroy garde les
  onglets, Google Sans prend les barres.*
- **« Comment le hub propose-t-il une organisation de la semaine ? »**, posée
  depuis la naissance de « Ma semaine » et jamais traitée. Elle a maintenant une
  réponse entière : `blocsDeLaSemaine` (§ 1.5). Ce qui reste ouvert n'est plus
  la question mais son réglage — voir le point 20.
- **« Les cartes de "Ce que je vois" prennent trop de place »** : refondues en
  cartes de deux lignes, en colonnes, remontées entre le bilan et la grille
  (§ 1.4).
- **La graisse du titre d'une tâche** (400 contre 500), qui traînait « en
  attente d'une décision de Noé ». La question n'a plus d'objet : le titre d'une
  barre est en Google Sans 400, celui d'une tuile du vivier dans la même police,
  et les deux se ressemblent enfin. Si quelque chose gêne encore, ce sera une
  nouvelle question, pas celle-là.

## 5. Décisions à ne pas défaire sans raison

Celles qui ne sont pas déjà dans `CLAUDE.md` ou les cahiers des charges :

**Ce que la session du 29 août au soir a posé, et qui se défera facilement par
mégarde** :

- **Une habitude ne se mesure JAMAIS par une série classique.** Le tout ou rien
  est ce qui écroule, pas l'enjeu. La série compte les semaines et **recule d'un
  cran** ; l'élan descend de 2 par jour, jamais d'un coup ; le cumul ne descend
  pas. Une session qui « simplifierait » en remettant un compteur de jours
  d'affilée referait le défaut que Noé a rejeté nommément.
- **L'avancée d'un projet ne se déduit jamais de ses tâches.** Le dénominateur
  doit être DÉCLARÉ (étapes, ou charge). Le remettre sur les tâches ferait
  revenir les deux mensonges mesurés : 100 % sur un projet qui commence, et une
  barre qui recule quand on note du travail.
- **La lecture n'a pas de quota.** Ni objectif annuel, ni nombre de livres. Le
  rythme se compte par jour de lecture, jamais par jour de calendrier.
- **« Vivre de la joie, de l'espoir, de la simplicité » n'est pas une
  habitude** et ne doit pas le devenir : c'est l'intention-mère, celle qui juge
  les autres.
- **Le tableau de bord perso ne porte que ce qui évolue et se coche.** Les
  intentions en sont sorties comme les objectifs sont sortis de l'accueil — sauf
  UNE, relue, qui est ce qui empêche la page d'être un second accueil.

**Les données personnelles n'entrent pas dans le dépôt.** Le dépôt est public.
Les contacts (numéros, comptes Instagram) sont allés directement dans
Supabase via SQL, jamais dans un fichier versionné. Seul le schéma l'est. Toute
reprise d'un tableau Notion suit cette règle.

**La règle s'est élargie le 12 août : la stratégie non plus n'entre pas.** Les
deux documents fondateurs de « Terrain » vivent dans `Yuno/`, qui est dans le
`.gitignore` — le brief porte les cibles et la ligne éditoriale, le « pourquoi »
une analyse personnelle. Les 15 idées et les 4 modèles de messages ont suivi le
même chemin que les contacts : chargés en SQL, absents du dépôt.

**Les compteurs ne sont stockés nulle part**, et c'est un choix de fond, pas
une optimisation : les trois du Carnet et les deux de la Passerelle se déduisent
de faits accumulés, donc ils ne peuvent que monter. Les stocker ouvrirait la
porte à un compteur qui redescend.

**`journal_envois` n'a pas de colonne « répondu ».** Ne pas en ajouter une.
Toute la Passerelle tient sur ce point : on mesure ce que Noé envoie, jamais ce
qu'on lui répond. Un taux de réponse ferait de chaque silence un rejet mesuré.

**Les chiffres des réseaux ne s'affichent qu'au rendez-vous stats.** Nulle part
ailleurs, à aucune condition — c'est la règle la plus facile à franchir par
inadvertance en ajoutant « juste un petit indicateur » sur l'accueil.

**Le bucket `moments` est privé, et doit le rester.** Ce sont les photos de
Noé ; le site et le dépôt sont publics. Les images ne s'affichent que par des
URL signées d'une heure, refabriquées à chaque visite. Rendre le bucket public
« pour simplifier » donnerait des liens recopiables par n'importe qui.

**Les occurrences d'un événement récurrent ne sont pas stockées.** Une ligne en
base, autant de dates que le calendrier en montre — c'est ce qui permet de
changer l'heure d'un entraînement hebdomadaire d'un seul geste. Conséquence
assumée : on ne peut pas décaler une seule occurrence. Le glissement est donc
refusé sur une barre récurrente. Y toucher demandera une table d'exceptions.

**La taille du texte se règle en un seul endroit** : `html { font-size }` dans
`css/styles.css`. Tout le site est en rem et suit. Deux exceptions à ne pas
« harmoniser » — l'espacement reste en px, et les champs de saisie sont tenus à
16 px, faute de quoi Safari sur iPhone zoome à chaque fois qu'on entre dans un
champ.

**Aucune dépendance n'est appelée à distance.** Les polices ET supabase-js
vivent dans le dépôt. Ce n'est plus seulement une question de sobriété : depuis
le service worker, un fichier distant est le seul morceau que l'ouverture hors
ligne ne peut pas garantir. Et une version qui « suit la dernière publiée » est
une panne qui attend son jour. Rapatrier, figer, noter le numéro.

**Les polices commerciales sont dans le dépôt public**, en connaissance de
cause : Canela Deck et Gilroy (versions d'essai), décision explicite de Noé du
7 août. À ne pas « corriger » sans le lui redemander.

**L'ordre des colonnes vit dans le navigateur** (`localStorage`), pas en base :
c'est une préférence d'affichage. Conséquence connue — il ne suit pas d'un
appareil à l'autre. Le passer en base est un choix ouvert, pas un oubli.

**Les deux sites imposent leur fond** quel que soit le réglage du téléphone
(Yuno sombre, FCH bleu), avec `color-scheme: dark` — sans quoi les contrôles
natifs se dessinent en clair.

**Le hub n'a pas de couleur d'alerte et n'en aura pas.** Le rouge du FCH, le
doré de Yuno, les statuts du carnet sont des couleurs d'identité ou d'état,
jamais des signaux de retard. C'est la ligne la plus facile à franchir par
inadvertance.

**Une publication se lit comme une TÂCHE au calendrier, pas comme un
événement** (demande de Noé, 25 août 2026) : plus d'aplat de couleur, un trait
à gauche et c'est tout — l'aplat reste aux seules choses qui *arrivent*. Elle a
même le ROND d'une tâche, et il dit où elle en est : creux tant qu'elle est à
préparer, à moitié plein quand elle est prête à partir, coché une fois publiée
— et le titre barré, comme une tâche faite. C'est la seule chose que la grille
dit sans qu'on ouvre la tuile.

**Et le rond s'appuie : il avance d'un cran** (`data-avancer-pub`). Les deux
gestes cohabitent pour la même raison que chez les tâches : le rond fait le pas
suivant sans quitter la grille, la tuile fait tout le reste — sauter un état,
revenir en arrière. Au dernier état, le rond ne bouge plus. Écouté par
l'accueil et par l'espace Calendrier ; ailleurs (les deux sites), l'appui ouvre
la tuile, comme avant.

**Dans la tuile, l'état est une PASTILLE**, à la suite de celles de la nature
et de l'espace, et elle ouvre un menu déroulant dessiné (`reglageStatut`,
js/calendrier-commun.js). La forme a bougé trois fois le 25 août avant de se
poser là : trois boutons alignés, puis un menu déroulant à droite de la ligne
des gestes, puis cette pastille — c'est celle qui se lit avec les deux autres
mentions plutôt que de peser comme un contrôle.

**Sa couleur change de TEINTE, pas d'intensité** : rouge → ambre → vert
(`TEINTES_ETAPE`, interpolées si le cycle compte plus de trois pas — Yuno en a
cinq). Seule la teinte part du JS ; saturation et clarté sont réglées dans le
CSS, une fois par thème. Ce rouge et ce vert ne contredisent pas la règle
ci-dessus : ils ne jugent aucune échéance et ne bougent pas tout seuls, ils
disent une étape de fabrication que Noé a posée.

Conséquence assumée : **le calendrier du hub garde les publiées** —
`api.publicationsDatees()` ne les écarte plus. Sans ça, le troisième état
n'aurait été ni lisible ni réversible depuis la tuile, et une publication
partie aurait disparu du planning là où une tâche faite y reste barrée. Les
deux sites, eux, continuent de ranger les publiées sous leur pli.

*Une seule exception, posée le 25 août 2026 :* la **corbeille** de la fenêtre
de détail est rouge (`--erreur`), à la demande de Noé. Elle ne dit pas un
retard ni un jugement — elle dit ce que fait le bouton : il efface, et ça ne
se défait pas. Aucune date, aucun compteur, aucune ligne de liste ne prend
cette couleur.

**Le champ de la tuile de capture n'a AUCUNE décoration de focus** (demande de
Noé, 25 août 2026, en deux temps : d'abord la couleur du trait, puis le trait
lui-même). C'est la seule entorse du hub à « le focus clavier jamais
supprimé », et elle est bornée à ce champ : la tuile n'existe que pour lui,
elle s'ouvre avec le curseur dedans et le clavier levé, et le curseur qui
clignote dit où l'on écrit. Les pastilles de la tuile gardent le leur — on y
arrive au clavier, et rien d'autre ne dirait laquelle a la main. Ne pas
« réparer » : la raison est écrite au-dessus de la règle dans `css/styles.css`,
et `outline: none` y est nécessaire, sinon `input:focus-visible` redessine le
cadre que cette règle retire.

---

## 6. Les pièges rencontrés, pour ne pas les revivre

**UN GESTE TACTILE NE SE VÉRIFIE PAS EN DISPATCHANT DES PointerEvent** (29 août
au soir). Onze cas « au vert » et le balayage ne marchait pas sur le téléphone de
Noé : mes essais simulaient les événements, donc le navigateur n'y participait
pas — or c'est lui qui décide de tout. Sans `touch-action: pan-y`, il annule le
pointeur dès qu'il croit à un défilement, et `pointerup` n'arrive jamais. **Le
seul juge d'un geste tactile est un doigt sur un vrai écran.**

**Un élément `position: sticky` est borné par son PARENT.** La barre d'onglets
était collante depuis toujours et ne collait pas : enfermée dans `.haut`, haut
d'une centaine de pixels, elle ne pouvait coller que sur cette hauteur. Mesuré :
à 600 px de défilement, elle se trouvait à −553.

**`requestAnimationFrame` ne s'exécute pas quand la page est masquée.** Un verrou
levé par rAF reste posé pour toujours si l'écran se verrouille au mauvais moment.
Pour lever un verrou, un `setTimeout`.

**`ON CONFLICT` ne peut pas s'appuyer sur un index PARTIEL** sans en reprendre le
prédicat (Postgres répond 42P10). Et il n'y a le plus souvent rien à protéger :
dans un index unique, NULL n'entre jamais en conflit avec NULL.

**Une assertion qui échoue en fin de script d'édition annule TOUT ce que ce
script avait modifié avant.** Deux fois dans la même session : un champ caché
disparu sans que je m'en aperçoive, et quatre remplacements perdus d'un coup.
Après une édition en lot, relire ce qu'on croit avoir écrit.

**Les accents graves dans un commentaire HTML d'un gabarit, encore** — deux fois
en deux jours. `node --check` ne les voit pas ; `node tools/verifier-gabarits.js`
les pointe à la ligne, et `node --input-type=module --check` aussi.

**Les listes blanches d'`api.js` jettent les colonnes nouvelles en silence.**
Deuxième morsure le 21 août : `creerEvenement` insère des colonnes NOMMÉES, et
`reunion_objet` offert à l'écran arrivait `null` en base — le piège exact de
l'heure et de la priorité des tâches, déjà documenté. Toute colonne ajoutée à
une table doit être ajoutée À LA MAIN dans le `creer…`/`modifier…` d'api.js
concerné ; le test de bout en bout (écrire puis RELIRE la base) est le seul
filet qui l'attrape.

**`brancherChoix` et `brancherCapture` ne cohabitent jamais** dans un même
espace : le second branche AUSSI les menus déroulants des formulaires. Les
deux ensemble traitent chaque clic deux fois — et un panneau basculé deux fois
reste fermé (les menus du FCH, 21 août). La règle : un espace avec tuile de
capture appelle `brancherCapture` seul ; sans tuile, `brancherChoix` seul.

**`document.querySelector` attrape aussi les sections MASQUÉES du hub.** Les
espaces montés restent dans le DOM ; « le premier `.ouvrir-capture` du
document » peut être celui d'un autre espace, invisible. Dans les tests
navigateur comme dans le code : viser depuis la section de l'espace, jamais
depuis `document`.

**Un accent grave nu dans un commentaire de gabarit ferme la chaîne.** QUATRE
fois entre le 13 et le 15 août — c'est le piège le plus coûteux du dépôt. Le
fichier reste du JavaScript valide (`node --check` passe), et le module casse
au **chargement** : l'écran garde la page précédente, ou les trois écrans de
l'application s'affichent ensemble. Symptôme énorme, cause d'un caractère.
**`node tools/verifier-gabarits.js` le voit maintenant** — le lancer avant de
pousser du HTML dans un gabarit.

**Une graisse absente ne se signale jamais** : le navigateur retombe sur la
plus proche, en silence. Vérifier en MESURANT la largeur d'une même chaîne dans
les deux graisses — deux valeurs identiques veulent dire que le fichier
n'existe pas. (Vaut aussi pour les italiques, piège rencontré en juin.)

**Deux attributs `class` sur un même élément : le second est ignoré.** Les
couleurs de statut du CRM se sont éteintes comme ça en passant du `<select>` à
la liste — aucune erreur, juste une couleur qui disparaît. Fusionner les
classes dans l'attribut qu'on écrit, jamais en ajouter un second.

**Une variable CSS peut exister sans que rien ne l'allume.** La palette des
piliers était complète depuis le 12 août ; les pastilles restaient grises parce
que le HTML n'écrivait pas `data-pilier`. Un système de couleurs a un
interrupteur — vérifier qu'on l'appuie.

**`gap` vaut pour les DEUX axes.** Un `gap: 0` posé pour coller des filets
verticalement a supprimé l'espace entre les colonnes quand la liste est passée
en trois colonnes sur grand écran. Utiliser `row-gap` quand on ne parle que du
vertical.

**`flex-wrap: wrap` hérité fait descendre ce qu'on croyait à côté.** Une croix
posée à côté d'une ligne se retrouvait dessous : 83 px de haut au lieu de 44.

**Un rendu optimiste masque l'erreur qui le suit.** Un import manquant faisait
lever `rendre()` **après** que l'état ait été posé et **avant** l'appel réseau :
l'écran semblait ignorer le geste, la base restait intacte, et rien n'apparaissait
sur le moment. Trouvé en relisant la base après le geste, pas en relisant le code.

**Mes propres tests produisent des faux positifs.** Une fenêtre restée ouverte
d'un essai précédent faisait croire qu'une croix ouvrait une fiche ; un nœud
détaché par `rendre()` donnait une hauteur de 0. Repartir d'un état propre avant
de conclure — et se méfier d'une mesure qui contredit ce que le code dit.

**Un tirage se vérifie par sa DISTRIBUTION, pas en le regardant une fois.** La
graine du mur de photos donnait des jours voisins très corrélés : sur quinze
jours et cinq idées, deux ne sortaient jamais. À l'œil, « ça change bien d'un
jour à l'autre » était vrai et masquait tout. Compté sur 100 tirages, corrigé
par un brassage à vide du générateur.

**Une substitution automatique qui ne trouve pas son motif ne dit rien.** Le
script qui a posé l'appel à `brancherChoix` dans `hermitage.js` a réussi ; celui
qui devait poser son import a échoué en silence, et l'espace FCH s'est monté
vide. Toute substitution doit LEVER quand son motif est absent — et ce qui a
attrapé la panne, ce n'est pas `node --check`, c'est le parcours en navigateur.

**Un `<select>` sans valeur préselectionne sa première option.** Des formulaires
comptaient dessus sans le dire : en les remplaçant par des pastilles qui ne
préselectionnaient rien, « Noter une idée » repartait avec un réseau vide, et la
base refusait la ligne. Remplacer un contrôle natif, c'est hériter de ses
défauts implicites.

**JavaScript énumère les clés numériques avant les autres**, quel que soit
l'ordre d'écriture : `{ '': 'Sans pilier', 1: … }` ressort « 1, 2, 3, 4, Sans
pilier ». Invisible dans un menu déroulant, voyant dès que les options
s'alignent.

**`setPointerCapture` et `releasePointerCapture` lèvent** quand le pointeur
n'est plus valide. La seconde était la première ligne du relâchement d'un
glissement : quand elle levait, le report ne se faisait pas, sans un mot.

**Un élément de grille s'étire à la hauteur de sa ligne.** Une tâche du jeudi
placée dans le même couloir qu'un match de deux heures du vendredi prenait sa
hauteur — deux choses sans rapport, rendues jumelles par la mise en page.
`align-self: start` coupe le lien, mais il faut ALORS empiler chaque jour à
part, sinon la tâche garde sa taille et laisse un trou.

**Le serveur local peut servir des fichiers périmés.** Celui du port 4173
appartenait à une autre session de travail : trois essais ont conclu « le
glissement ne marche pas » alors que la page n'avait jamais reçu le code. Un
`curl` sur le fichier servi le dit en une seconde.

**L'ordre dans la feuille de style décide, trois fois dans la même journée.** À
spécificité égale, c'est la dernière règle écrite qui gagne — et trois bugs de
la session n'avaient pas d'autre cause : `.capture-fond` déclarée avant
`.fenetre-fond` ne s'appliquait pas ; le `@media` qui centre la tuile sur grand
écran, placé avant `.capture`, non plus ; et deux déclarations orphelines dans
un `@media` (`overflow-x` sans sélecteur) ne s'appliquaient à rien du tout,
faisant défiler la page entière au lieu de la barre d'onglets. **Quand une règle
« devrait » marcher et ne marche pas, regarder où elle est écrite avant de
douter de ce qu'elle dit.**

**Un accent grave dans un commentaire HTML, à l'intérieur d'un gabarit JS,
ferme la chaîne.** `pas un \`<li>\` qui écoute` devient `"…" < li > "…"` — une
comparaison. C'est du JavaScript **valide** : `node --check` passe, et l'erreur
ne tombe qu'à l'exécution (`li is not defined`), en cassant tout l'écran.
Rencontré deux fois. **La vérification syntaxique ne remplace pas un chargement
dans le navigateur.**

**Un élément dont la transformation est animée devient le repère de ses
descendants en `position: fixed`.** Dans Yuno, `.vue-entre` porte
`animation: … both` sur `transform` : le `fill-mode` faisait durer l'effet
indéfiniment, et TOUTES les fenêtres volantes du site étaient mal placées — une
tuile censée être centrée à 391 px se calait à 496, et le fond assombri ne
couvrait que la section. La classe est retirée à `animationend`.

**Sur iPhone, ouvrir le clavier fait défiler le document**, même quand le champ
vit dans un élément fixe déjà visible : Safari ne regarde pas où il est
réellement affiché. `overflow: hidden` sur le corps **ne suffit pas** — il faut
sortir le document du flux (`position: fixed` + décalage compensatoire).

**Redessiner un formulaire referme le clavier**, ce qui change la hauteur
visible, ce qui replace tout ce qui en dépend. C'est ce qui faisait sauter la
tuile à chaque pastille touchée. Deux règles en découlent : les panneaux
restent dans le DOM et se bornent à basculer un `hidden`, et un bouton qui ne
doit pas voler le focus annule son `pointerdown`.

**GitHub Pages.** Un déploiement relancé à la main pendant qu'un autre était en

**GitHub Pages.** Un déploiement relancé à la main pendant qu'un autre était en
file a bloqué toute la chaîne une nuit entière : le run fantôme gardait le
verrou, et chaque déploiement suivant s'annulait (« Deployment cancelled »).
**Ne pas relancer un run Pages à la main.** En cas de blocage, un build peut
être demandé hors workflow :
`gh api -X POST repos/noedelahaye-sketch/hub/pages/builds`.

**Les identifiants de section.** Les `<section>` des espaces portent des `id`
préfixés (`espace-photo`) parce que `#photo` dans la barre d'adresse faisait
défiler le navigateur jusqu'à l'élément homonyme, écrasant la position
restaurée par le routeur. Ne pas « simplifier » ces id.

---

## 7. Où regarder dans le code

| Fichier | Rôle |
|---|---|
| `js/app.js` | Routeur, session, coquille commune des trois entrées, **fond figé sous une tuile** |
| `js/taches.js` | L'espace Tâches : la liste, la tuile de capture, la ligne de tâche empruntée par le dashboard |
| `js/dashboard.js` | L'accueil : humeur, les tâches du jour (cochables, ouvrables), la semaine du calendrier (déplaçable), les objectifs. Victoires masquées |
| `js/cache-session.js` | Le dernier état d'un espace, gardé le temps de l'onglet (§ 4 ter) |
| `js/mouvements.js` | Ce qui vient d'apparaître dans une liste, et rien d'autre (§ 4 ter ter) |
| `js/ecriture.js` | L'écran d'abord, le réseau ensuite — les trois formes de geste, et leur retour en arrière |
| `sw.js` | La coquille en cache — HTML, CSS, JS, polices. **Jamais les données** : Supabase et GitHub lui échappent par un test d'origine (§ 4 ter ter) |
| `js/vendor/` | supabase-js figé, rapatrié par `tools/telecharger-supabase.py`. Aucun CDN |
| `tools/verifier-coquille.js` | La liste de `sw.js` contient-elle tout ce qui est référencé ? |
| `js/api.js` | **Tous** les appels Supabase, une fonction par usage |
| `js/gabarits.js` | Les gabarits partagés (fut la fabrique des pages d'espace) — dont `construireFormulaire`, la tuile volante des dix-sept formulaires |
| `js/objectifs.js` | **« Le cap »** : la galerie des objectifs, celle des projets, les périodes en pied. Tout ce qui se règle du cap passe par là |
| `js/orientation.js` | Le calcul de l'orientation — ni réseau, ni session, ni DOM. **`tensionDeLaPeriode` n'est plus affichée nulle part** (§ 1 ante quater, point 1), elle reste vraie |
| `js/publications.js` | Le calendrier éditorial, partagé Yuno/FCH — ce qui diffère passe en paramètre (cycle, checklist, piliers) |
| `js/calendrier-commun.js` | L'assemblage de tout ce qui porte une date, les trois vues, le glissement et le clavier — **et la tuile « Poser au calendrier » avec `poserAuCalendrier` / `brancherCapture`, partagées par le hub, l'accueil et les deux sites** |
| `js/yuno.js` | Le site Yuno : le Carnet de terrain, le réseau, la Passerelle, le rendez-vous stats |
| `js/hermitage.js` | Le site FC Hermitage |
| `js/revisions.js` | Lecture du gist Bac-3 — chaque calcul cite sa source |
| `tools/generer-icones.py` | Les icônes des trois applications |

## Ajout — navigation FCH, 16 septembre 2026

Menu partagé monté dans `js/hermitage.js`, en-tête avec titre, six onglets
dans un dock flottant utilisant les règles communes de `css/yuno.css`.
Adaptations FCH dans `css/fch.css` (six cases, écusson, capture au-dessus).
Vérifiés : syntaxe JS, gabarits, six routes avec un seul onglet actif, rubrique
de réunion ouverte pour une fiche, diff sans erreur d'espacement.
Pas de validation visuelle en navigateur pendant cette intervention.
Le vérificateur de coquille signale un faux chemin de SVG data URI préexistant.
Modifications locales, non publiées. Les changements déjà présents dans ce
fichier ont été conservés.

## Ajout — découpage FCH, 16 septembre 2026

Dix pages supplémentaires issues des contenus existants : saison, éditorial,
banque, publications, actions, archives, commissions, projet-club, entraînements,
chiffres. Créer et Club deviennent des points d’entrée ; Réunions garde la
préparation et donne accès au suivi et aux archives. Dock réduit à cinq onglets.

Validation : les 16 routes ont été parcourues dans le navigateur local avec
titre présent et un seul onglet actif ; menu automatiquement déplié sur
Entraînements, données de Saison et Éditorial présentes, rendu Club inspecté.
Syntaxe JavaScript, vérification des gabarits et diff passent. Aucune écriture
en base effectuée ; modifications locales non publiées.

### Entraînements — présentation inspirée des affiches, 16 septembre 2026

La page utilise désormais un titre blanc sur bande rouge, des colonnes par jour
avec bandeaux bleu nuit et des cartes de catégories à liseré bleu, rouge ou jaune.
Lieu et horaire sont accompagnés de pictogrammes. Cinq colonnes sur grand écran,
trois sur tablette et deux sur mobile. Les 16 créneaux existants sont conservés ;
la demande porte sur la forme, pas sur la mise à jour des horaires depuis l’affiche.
Rendu vérifié dans le navigateur ; à 375 px, aucun débordement horizontal et
16 cartes présentes. Syntaxe JS et gabarits validés. Modifications non publiées.

### Planning compact et lundi — 16 septembre 2026

Ajout du lundi : Mam’s, Beaumont-Monteux, 19h30–21h, selon l’affiche fournie.
Le planning comporte désormais 17 créneaux du lundi au samedi. Titre, catégories,
cartes et espacements fortement réduits ; six colonnes sur grand écran, trois
sous 900 px et deux sous 560 px. Vérification navigateur : six jours, 17 cartes,
hauteur de carte mesurée à 71 px. Syntaxe et diff validés ; non publié.

Titres de page FCH : Gilroy Heavy (900), approche resserrée à −0,04 em,
appliqués à l’en-tête partagé de toutes les pages (16 septembre 2026).

Les titres de page FCH portent désormais un rectangle rouge ajusté au texte,
comme « Programmation », avec encre blanche et Gilroy Heavy conservé.

### Accueil FCH — tuiles du Hub, 16 septembre 2026

Les tâches, la communication, le cap et les victoires sont regroupés dans des
tuiles sans contour extérieur, avec titres au-dessus. Réunions et temps forts
restent en tête sur toute la largeur. Deux colonnes dès 960 px, une sur mobile.
Les liens de pied de tuile deviennent sobres, sans bande latérale colorée.
Contenus et gestes existants conservés. Vérifié : gabarits, syntaxe, rendu
navigateur, deux colonnes à 1200 px et aucun débordement à 375 px. Non publié.

### Tuiles sur les autres pages FCH — 16 septembre 2026

Le style partagé `.fch-tuile` habille les sections de Créer, Réunions, Club
et leurs sous-pages, dont Partenaires et les fiches de réunion. Les titres
restent au-dessus ; les portes perdent leur bande latérale et leur contour.
Le calendrier et le planning des entraînements conservent leurs grilles dédiées.
Les nœuds sont déplacés dans les surfaces après rendu, sans changer les champs
ou les attributs des actions. Les 16 routes ont été parcourues dans le navigateur :
titres présents et aucun identifiant dupliqué. Gabarits et syntaxe validés.
Modifications locales, non commitées et non poussées à ce stade.

### Les organigrammes interactifs, 16 septembre 2026

La liste des neuf commissions est remplacée par trois vues : Bureau et référents,
Commissions, Équipes sportives. Recherche transversale par nom, rôle ou mission.
45 fiches individuelles réunissent les appartenances et missions documentées.
Portraits repris des exports 2026–2027 ; Lina retrouvée ; Emma Liconnet unifiée
après confirmation de Noé. Sources et arbitrages : `docs/fch-organigramme-sources.md`.

Données et rendu dans `js/organigramme-fch-data.js` et `js/organigramme-fch.js`.
Les documents n’attribuant pas de missions individuelles détaillées à tous les
éducateurs, leurs fiches restent limitées aux rôles attestés. Vérification des
45 fiches et 23 groupes via `tools/verifier-organigramme-fch.js`, gabarits sains,
recherche et fiches vérifiées dans le navigateur, pas de débordement à 375 px.
Le vérificateur de coquille conserve son faux positif préexistant sur un SVG
data URI ; les nouveaux modules et portraits sont bien dans la coquille.
Modifications locales, non commitées et non poussées. Aucune écriture en base.
