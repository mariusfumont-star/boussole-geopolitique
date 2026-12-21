# Boussole géopolitique

Application web installable (PWA) pour comprendre la géopolitique simplement : carte du monde interactive, fiches pays et régions, quiz avec cartes mémoire, veille d’actualité commentée.

Créé par Grégory FUMONT.

## Fichiers

- `index.html` : l’application (fiches, quiz et code).
- `veille.json` : la veille d’actualité, mise à jour chaque semaine par une tâche planifiée.
- `manifest.webmanifest`, `sw.js`, `icon*` : installation sur téléphone et usage hors connexion.

## Format de `veille.json`

```json
{ "maj": "21 décembre 2026",
  "articles": [ { "date": "AAAA-MM-JJ", "region": "Europe | Moyen-Orient | Asie-Pacifique | Afrique | Amériques | Arctique",
                  "titre": "…", "texte": "…", "pourquoi": "…", "sources": [["Nom", "https://…"]] } ],
  "quiz": [ { "date": "AAAA-MM-JJ", "q": "Question ?", "r": ["bonne réponse", "leurre", "leurre", "leurre"], "b": 0, "e": "Explication" } ] }
```

Les questions de `quiz` s’ajoutent au thème « Actualité » du quiz (la bonne réponse est toujours en premier : l’appli mélange l’ordre).
```
```
