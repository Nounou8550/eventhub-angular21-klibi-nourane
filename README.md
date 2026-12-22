# EventHub

Catalogue d’événements d’une association étudiante, réalisé en Angular 21. L’application fonctionne côté client avec des données TypeScript.

## Prérequis

- Node.js 24.24.0 et npm 11.21.3 utilisés pour le développement
- Angular 21 et TypeScript 5.9

## Installation et lancement

Dans le terminal, à la racine du projet

```powershell
npm install
npm start
```

Ouvrir http://localhost:4200. Pour compiler ou lancer les tests

```powershell
npm run build
npm test -- --watch=false
```

## Fonctionnalités

- Catalogue de six événements avec images, dates, lieux et tarifs.
- Filtrage par catégorie et affichage des favoris.
- Ajout et retrait des favoris, avec compteur réactif.
- Pages de détails, présentation et page introuvable.
- Chargement différé de la page À propos et interface adaptée aux petits écrans.

Les favoris sont conservés pendant la navigation dans l’application. Ils sont réinitialisés au rechargement de la page.

## Structure

- **Header** affiche le nom de l’application et les liens de navigation.
- **EventList** affiche le catalogue, les filtres et le compteur de favoris.
- **EventCard** reçoit un événement et transmet les clics sur le bouton de favoris au parent.
- **EventDetails** affiche l’événement correspondant à l’identifiant de la route.
- **About** présente le projet et se charge à la demande.
- **NotFound** s’affiche pour les adresses inconnues.

Les données se trouvent dans `src/app/data/events.ts`. Le service `Favorites` conserve les identifiants des favoris pendant la navigation.

## Vérification manuelle

- Ouvrir la liste et sélectionner chaque catégorie.
- Ajouter puis retirer un favori et vérifier le compteur.
- Ouvrir un détail puis revenir à la liste.
- Visiter `/events/999` et une adresse inconnue.
- Ouvrir À propos et observer son chargement dans l’onglet Network des outils de développement.
- Vérifier l’affichage à une largeur de téléphone.

## Captures d’écran

Captures à ajouter avant la remise, dans `docs/screenshots/` — catalogue, détail et page À propos.
