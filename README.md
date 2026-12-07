# Introduction à Angular

Application réalisée dans le cadre d’un cours de développement web. Elle rassemble les exercices du cours dans un catalogue accessible à l’adresse `/exercices`.

## Démarrer le projet

Depuis le dossier `test-angular`, utilise npm avec une version de Node.js acceptée par l’Angular CLI du projet (`^22.22.3`, `^24.15.0` ou `>=26.0.0`).

```bash
npm ci
npm start
```

Ouvre ensuite <http://localhost:4200/exercices>.

## Exercices

- **Introduction à Angular** — composants, liaison de données et gestion des événements.
- **Distanciel** — création de personnage, panier de produits et réservations de cinéma.
- **Directives bis** — affichage conditionnel et communication entre composants.
- **Routage Angular** — liens, routes enfants, guard, redirections et pages introuvables.

Pour tester le guard, clique sur **Se connecter** en haut de la page, puis ouvre l’exercice du tableau de bord. Le bouton change un état de connexion simulé pour la démonstration.

## Commandes

| Commande | Utilisation |
| --- | --- |
| `npm start` | Démarrer le serveur de développement. |
| `npm test` | Lancer les tests unitaires avec Vitest. |
| `npm run build` | Compiler le projet dans `dist/`. |
