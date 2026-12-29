# Joueurs de la semaine — le Worker

Le passage entre le hub et la routine Claude « Joueurs de la semaine ». Il lance
la recherche, contrôle le résultat et le garde 7 jours. Il n'écrit rien dans
Supabase. Cahier des charges : [docs/joueurs-spec.md](../../docs/joueurs-spec.md).

## Les adresses

| | Qui | |
|---|---|---|
| `POST /recherches` | la session du hub | `{ recherche_id, club_domicile, club_exterieur, date_match, comptes_connus }` → 202 et `session_url` |
| `POST /resultats/<id>` | le secret de dépôt | le JSON de la consigne → 201, ou 422 et la liste des erreurs |
| `GET /recherches/<id>` | la session du hub | `etat` (`en_cours`, `echouee`, `terminee`), `message`, `refus`, `resultat` |

## Les trois secrets

Ils se rangent chez Cloudflare, jamais dans le dépôt. Tant qu'il en manque un, le
Worker répond 503 à tout.

| | |
|---|---|
| `ROUTINE_JETON` | le jeton du déclencheur API de la routine |
| `DEPOT_JETON` | le secret de dépôt, le même que dans les secrets réseau de l'environnement « Joueurs » |
| `UTILISATEUR_ID` | l'identifiant Supabase de Noé, seul compte admis |

L'adresse de la routine (`ROUTINE_URL`, dans `wrangler.toml`) n'est pas un secret.

## Travailler dessus

- `npm run essai` : les contrôles et le Worker entier, hors ligne, avec des joueurs
  inventés.
- `npm run deploy` : publie. Emprunte Wrangler et le jeton Cloudflare de
  `cloudflare/photos`, qui doit donc être installé.

La version attendue (`VERSION_CONSIGNE`, `src/controles.js`) monte avec celle de
[la consigne](../../docs/consigne-routine-joueurs.md).
