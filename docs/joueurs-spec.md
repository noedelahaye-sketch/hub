# Les joueurs de la semaine (site Yuno)

Cahier des charges à poser dans `docs/joueurs-spec.md` du hub, puis à donner à Claude Code. Écrit le 28 décembre 2026 d'après le code en ligne au 22 décembre. **État au 29 décembre 2026 : étapes 0 à 4 faites, puis l'écran refait en trois étapes** — voir « Où on en est », en fin de page.

## Le besoin

Chaque lundi, Noé ouvre son site, choisit un ou plusieurs matchs, et voit tous les joueurs des deux équipes qui ont joué au moins une minute sur les 5 derniers matchs, avec leur temps de jeu à jour et leur Instagram. Il choisit qui contacter et envoie lui-même ses messages. Tout se fait depuis le site : il lance Claude en arrière-plan, et les résultats reviennent tout seuls. Aucun fichier à importer, aucune API de stats payante.

## Ce qui existe déjà et qu'il faut réutiliser

- `pistes` : les clubs du vivier. `matchs_pistes` : leur calendrier. Monaco-Nice et Brest-Marseille du 2 janvier 2027 y sont déjà.
- `api.matchsEntre(debut, fin)` : les affiches d'une période, une ligne par match.
- `contacts` : le type `joueur` et le champ `instagram` existent, les statuts de relation aussi.
- `journal_envois`, `enregistrerEnvoi()` et `statutApresEnvoi()` : le bouton « Message envoyé ».
- `modeles_messages` : les modèles.
- `cloudflare/photos/src/worker.js` : `verifierSession()` et `entetesCors()`, à reprendre pour le nouveau Worker.

## Le parcours

1. **Choisir les matchs.** Dans Réseau, un bloc « Joueurs de la semaine » liste les affiches du week-end. Une case par match.
2. **Chercher.** Un bouton « Chercher les joueurs » lance Claude. L'écran affiche « recherche en cours », puis les joueurs, avec « à jour le … ». On peut fermer le site pendant ce temps.
3. **Parcourir.** Un tableau par équipe : joueur, Instagram, minutes du dernier match, total sur 5 matchs, détail par match, remarque. Tri par total, filtre par équipe, recherche. Sur téléphone, des fiches, avec les minutes du dernier match et le total toujours visibles.
4. **Choisir.** Une case « Je le contacte ».
5. **Écrire.** Pour chaque joueur choisi : « Copier le message » (le modèle, avec l'adversaire rempli), « Ouvrir Instagram », « Message envoyé ». Ce dernier crée la fiche dans `contacts` si besoin, puis passe par `enregistrerEnvoi()`.

Modèle de départ, à créer dans `modeles_messages` :

> Salut boss, ça va ?
>
> Ça t'intéresse d'avoir un photographe pour ton match contre {adversaire} {jour} ?

## Les données

**`joueurs`** : `id`, `piste_id`, `nom`, `poste`, `date_naissance`, `instagram`, `instagram_etat` (`confirme`, `a_verifier`, `introuvable`), `instagram_source`, `contact_id`, `maj_le`. Un joueur se reconnaît à son nom sans accents ni majuscules et à sa date de naissance, ou à son club si elle manque.

**`temps_de_jeu`** : `joueur_id`, `date`, `adversaire`, `competition`, `minutes`, `source`. Unique sur (`joueur_id`, `date`).

**`joueurs_choisis`** : `joueur_id`, `match_id` (vers `matchs_pistes`), `choisi_le`, `envoye_le`.

**`recherches_joueurs`** : `id`, `match_id`, `etat` (`en_cours`, `terminee`, `echouee`), `lancee_le`, `terminee_le`, `session_url`, `message`.

RLS et droits comme les autres tables : tout à `authenticated`, rien à `anon`.

**Le dépôt est public.** Aucun compte Instagram, aucune date de naissance dans une migration ou dans le code : ces données ne vivent que dans Supabase.

## La recherche par Claude

Le site lance une tâche Claude Code (« routine ») par son déclencheur API. Documentation : https://code.claude.com/docs/en/routines et https://platform.claude.com/docs/en/api/claude-code/routines-fire. Elle utilise l'abonnement Claude de Noé. La fonction est en aperçu : relire la documentation avant de coder.

1. **Le site** crée une ligne `recherches_joueurs` et appelle le Worker avec la session de Noé.
2. **Le Worker** (`cloudflare/joueurs/`) vérifie la session, puis appelle l'adresse `/fire` de la routine. Dans `text`, il met seulement l'identifiant de la recherche, les deux clubs et la date du match, après les avoir contrôlés. Le jeton de la routine est un secret du Worker, jamais dans le dépôt ni dans le navigateur.
3. **Claude** cherche les joueurs, les minutes et les Instagram manquants, puis envoie un JSON à `POST /resultats/<id>` du Worker.
4. **Le Worker** contrôle le format et garde le résultat dans une réserve KV, 7 jours.
5. **Le site**, ouvert ou rouvert, demande au Worker si c'est prêt et enregistre dans Supabase avec la session de Noé.

**Claude n'a pas accès à Supabase.** Le hub contient des données personnelles. Claude ne reçoit qu'un secret qui permet de déposer un résultat, rangé dans les secrets réseau de l'environnement de la routine. Retirer tous les connecteurs de la routine.

Protections :

- une seule recherche à la fois par match, et bouton inactif pendant ce temps : chaque appel ouvre une nouvelle session ;
- au bout de 30 minutes sans résultat, passer en `echouee`, avec un bouton pour relancer et le lien vers la session ;
- un résultat n'est accepté qu'une fois, pour un identifiant réellement en cours ;
- tout texte reçu est échappé à l'affichage, et un lien Instagram doit être une adresse instagram.com ;
- garder les anciennes données si une recherche échoue ;
- une minute inconnue vaut `null`, affichée « ? », jamais 0.

### Consigne de la routine

La consigne complète vit dans `docs/consigne-routine-joueurs.md`. C'est la seule version de référence : elle fixe les étapes, le calcul des minutes, la recherche des Instagram et le format du résultat. La routine en contient la copie exacte.

Dans `text`, le Worker envoie toujours les mêmes champs, dans le même ordre : `recherche_id`, `club_domicile`, `club_exterieur`, `date_match`, `comptes_connus` (nom, club, compte, état).

### Contrôles du Worker

Claude peut varier d'une semaine à l'autre : c'est donc le Worker, par du code, qui garantit le résultat. Il refuse ou signale :

- **refus** : version de consigne inattendue, champ manquant, club différent de celui demandé, minutes hors de 0 à 120, lien qui n'est pas sur instagram.com, joueur en double ;
- **retrait automatique** : tout Instagram d'un joueur mineur ou d'âge inconnu, l'âge étant recalculé ici depuis la date de naissance ;
- **recalcul** : le total de minutes par équipe et par match. Il doit faire 990 (1 320 avec prolongation), sauf carton rouge ou changement après la 90e. Un match qui ne tombe pas juste s'affiche avec la mention « minutes à vérifier » ;
- **alerte** : moins de 5 matchs, moins de 14 joueurs par club, ou un `problemes` non vide.

Un résultat refusé ne remplace jamais les données précédentes. Un Instagram `confirme` ou collé à la main par Noé n'est jamais écrasé par une recherche.

## Trouver les Instagram

Un compte trouvé est gardé pour toujours : la recherche ne concerne que les nouveaux joueurs. Dans l'ordre :

1. **La base** : `joueurs.instagram`, puis `contacts` par nom.
2. **Wikidata**, si la routine y a accès : la propriété P2003 contient le compte Instagram de nombreux joueurs. *À tester.* Rapprocher par nom ET date de naissance.
3. **Une recherche par joueur**, faite par Claude pour ceux qui restent, avec ces règles :
   - une seule personne par recherche, jamais plusieurs noms à la fois ;
   - `Prénom Nom instagram`, puis `Prénom Nom <compte du club> instagram` ;
   - si on tombe sur une page de fans, lire sa bio : elle cite souvent le vrai compte. Le noter `a_verifier` ;
   - `confirme` seulement si la bio cite le club ou la sélection ;
   - se méfier des homonymes et des comptes à quelques centaines d'abonnés.
4. **À la main** : un champ pour coller le lien, qui passe le compte en `confirme`.

Ne pas lire Instagram automatiquement depuis le site ou le Worker : la plateforme l'interdit.

## Règles

- **Moins de 18 ans** : pas de lien Instagram ni de case à cocher, mais la mention « mineur, passer par le club ». Même chose si la date de naissance manque, jusqu'à vérification.
- **Aucun envoi automatique.** Noé envoie ses messages lui-même.
- Un joueur déjà contacté affiche la date du dernier message, pour ne pas lui réécrire par erreur.
- Repère discret autour de 5 à 8 joueurs choisis par semaine, sans blocage.
- Ton du hub : pas de rouge, pas de compteur de retard.

## Ordre de construction

0. **Tester la recherche seule, avant de coder.** Créer la routine à la main, la lancer sur Monaco-Nice et comparer au tableau du 28 décembre. Repères : Teze 423 min, Edan Diop 257, Clauss 450, Wahi 422, le joueur mineur de Nice signalé comme tel et sans Instagram. **Lancer le test deux fois** : les minutes doivent être identiques entre les deux, et correspondre aux repères à une minute près. Sinon, s'arrêter et en parler à Noé.
1. Les tables et l'écran.
2. Le Worker et sa réserve KV.
3. Le bouton, le suivi et l'enregistrement automatique.
4. Copier, ouvrir, « Message envoyé ».

## C'est fini quand

- Depuis le téléphone, Noé choisit un match, clique, et les deux équipes arrivent sans autre geste.
- Fermer le site pendant la recherche ne perd rien.
- Les minutes d'un match vérifié à la main correspondent.
- Deux clics rapides ne lancent qu'une recherche, et une seconde recherche ne crée aucun doublon.
- Un mineur n'a jamais de lien Instagram.
- Aucun jeton n'apparaît dans le dépôt ni dans le navigateur.

## Où on en est (29 décembre 2026)

**Étape 0, validée.** La routine « Joueurs de la semaine » existe sur claude.ai, sans dépôt ni connecteur, avec l'environnement « Joueurs » (accès réseau complet) et Sonnet 5.6. La version 1 de la consigne donnait des minutes différentes d'une source à l'autre. Avec la version 2, deux essais sur Monaco-Nice ont rendu exactement les mêmes minutes pour 45 joueurs, à une minute au plus des repères, et les mêmes 22 comptes confirmés. La version 4, en place dans la routine, a tourné une fois, sur Brest-Marseille.

**Étape 1, faite.** Migration `20261229100000_joueurs_de_la_semaine.sql`, page `#yuno/joueurs` (`js/joueurs.js`), règles éprouvées hors écran (`js/joueurs-regles.js`, `node tools/essai-joueurs.mjs`).

- **Une page, pas un bloc dans la Passerelle** : quarante-cinq lignes par affiche l'auraient poussée hors de l'écran. La Passerelle en porte la porte, en tête, et le menu du Réseau aussi.
- **Deux colonnes de plus que prévu** : `joueurs.remarque`, que le tableau montre, et `temps_de_jeu.controle`, sans quoi « minutes à vérifier » n'aurait nulle part où vivre.
- **La base refuse deux recherches en cours pour un même match** (index unique) : c'est elle qui protège du double clic, pas l'écran.
- **L'âge se recalcule à l'écran**, au jour du match, depuis la date de naissance.
- `instagram_source = 'main'` marque ce que Noé a posé ou confirmé lui-même. Une recherche ne l'écrase jamais.

**Étape 2, faite.** Le Worker `joueurs-yuno` (`cloudflare/joueurs/`, adresses et secrets dans son README) et sa réserve KV, sur le compte Cloudflare des photos. Les contrôles vivent dans `src/controles.js`, éprouvés hors ligne par `node tools/essai-worker-joueurs.mjs`. Une vraie recherche Brest-Marseille a déposé 43 joueurs, relus avec la session de Noé.

- **La réserve KV n'est pas un verrou** : une écriture peut mettre une minute à se voir partout. Deux clics à la même seconde ne sont arrêtés que par l'index unique de `recherches_joueurs` : l'étape 3 crée la ligne AVANT d'appeler le Worker.
- **Une routine en pause refuse `/fire`** (400) : elle doit rester active, sans horaire.
- **Un carton rouge affiche « minutes à vérifier »** : le résultat ne dit pas s'il y a eu une exclusion, le Worker ne croit donc pas un total trop bas.
- **Un compte retiré l'est aussi des phrases** (`remarque`, `problemes`), où Claude pourrait le citer.
- **Un dépôt refusé pour son secret (401) ne laisse aucune trace dans la réserve** : la recherche reste « en cours » jusqu'aux 30 minutes. C'est arrivé au premier essai, une faute de frappe dans l'adresse du secret réseau (la lettre l pour le chiffre 1). Le lien vers la session dit alors ce qui s'est passé.

**Étape 3, faite.** Le bouton, le suivi et l'enregistrement (`js/joueurs.js`, `js/joueurs-cloud.js`), les règles dans `js/joueurs-regles.js` (`planDEnregistrement`), éprouvées par `node tools/essai-joueurs.mjs`. Brest-Marseille est passé par ce chemin : 43 joueurs et 215 minutes en base, identiques au résultat du Worker.

- **Un bouton par affiche cochée**, et non un seul pour toutes : chaque lancement ouvre une session Claude.
- **La ligne en base d'abord, le Worker ensuite** : l'index unique arrête le double clic et le second onglet.
- **Le site relit toutes les recherches en cours**, même d'un match passé, toutes les vingt secondes tant que la page est visible. La recherche n'est fermée qu'APRÈS l'enregistrement : coupé au milieu, il se rejoue sans doublon.
- **La base protège elle-même les Instagram de Noé** : l'écriture porte la condition « ni `main`, ni `confirme` ».
- **Deux dates de naissance qui se contredisent : la plus récente reste.** L'erreur peut cacher un lien, jamais montrer celui d'un mineur.
- **Pas de bouton si un des clubs n'est pas dans le vivier** : ses joueurs n'auraient nulle part où se ranger.
- Un joueur sans ligne sur les cinq derniers matchs de son club quitte la liste, mais reste en base.

**Étape 4, faite.** Un bloc « À contacter », en tête des listes, réunit les joueurs cochés, chacun avec « Copier le message », « Ouvrir Instagram » et « Message envoyé ». Aucun message ne part du site.

- **Le modèle vit dans `modeles_messages`** (« Joueur de la semaine »). Le site prend le premier modèle qui contient `{adversaire}`, quel que soit son titre : Noé peut le renommer et le corriger. S'il disparaît, le texte de départ prend le relais.
- **`{adversaire}` se remplit comme on le dit** (« contre Nice », `clubDit`), `{jour}` donne « samedi », « demain » ou la date au-delà d'une semaine.
- **La marque d'abord, le réseau ensuite** : la base ne pose `envoye_le` qu'une fois, un double clic ou un second onglet ne comptent donc qu'un message. Si la suite échoue, la marque est retirée.
- **La fiche du réseau** se retrouve par son lien, puis par son compte, puis par son nom. Même nom mais autre compte : c'est un homonyme, une nouvelle fiche est créée.
- **`statutApresEnvoi` vit dans `js/envois.js`**, partagé avec le réseau.
- Un joueur coché dont l'âge devient mineur ou inconnu n'a plus aucun des trois gestes.

**L'écran, refait en deux étapes** (29 et 30 décembre 2026, demandes de Noé). Les matchs, puis les joueurs : une seule à l'écran, le rang du haut mène de l'une à l'autre et reste visible quand on descend. **Le téléphone d'abord** : c'est là qu'il s'en sert. *Une étape « Messages » a vécu une journée entre-temps : cocher d'abord, écrire ensuite ne lui servait pas. Il écrit depuis la liste, en voyant les minutes et le compte.*

- **La case dit « message envoyé »**, et rien d'autre. Elle crée la fiche du réseau, écrit le journal et date la relation, comme avant. La décocher défait les trois (`retirerEnvoi`, js/api.js).
- **Un bouton « Message » par équipe** : le texte ne change que d'adversaire et de jour, il est donc le même pour tous ses joueurs. On le copie une fois, puis on ouvre les comptes un à un.
- **Le récap ouvre la page et sert de filtre** : le total, puis chaque équipe avec son nombre de messages partis, pour les matchs choisis.
- **Masquer un joueur** : la petite croix en tête de ligne, la case étant au bout, sous le pouce ; « 1 masqué », sous l'équipe, le remet. **Sur cet appareil seulement** (`yuno-joueurs-masques`) : la base n'a pas de colonne pour ça.
- **Toucher le nom ouvre son Instagram** (même jour, demande de Noé). Le compte ne s'écrit plus dans la liste ; sans compte, le nom ouvre le détail.
- **Une mini tuile par joueur**, ses minutes en gros sur la hauteur des deux lignes. Un compte absent ou à vérifier ne se dit que dans le détail.
- **La flèche ouvre le détail** : le compte et son crayon, qui le corrige ou l'ajoute, les cinq matchs avec leur adversaire, la remarque, et la confirmation d'un « compte à vérifier ».
- **« Mettre à jour » et « À savoir » sont deux icônes** à côté du titre du match. Le tri est dans les en-têtes, et il n'y a plus de recherche par nom.
- **Sur ordinateur, les deux équipes face à face**, celle qui reçoit à gauche ; les cinq matchs s'y lisent sans rien ouvrir dès 1 200 px.
- *Mesuré à 375 px : 51 px par joueur au lieu de 181 à 225.*
- **L'étape et les matchs choisis se gardent sur l'appareil** (`yuno-joueurs`) : au retour d'Instagram, un téléphone recharge souvent l'application. Une nouvelle semaine repart de l'étape 1.
