# JobBoard Front (Moi)

Frontend candidat reconstruit from scratch pour le projet JobBoard.

## Vue d'ensemble

- Consultation des offres avec filtres (recherche, type de contrat, catégorie)
- Détail d'une offre + candidature avec lettre de motivation
- Création de compte et connexion (JWT en cookie côté backend)
- Espace "Mon compte" (profil) avec édition des informations
- Page "Mes candidatures" listant l'historique des candidatures

## Architecture

- `src/App.jsx` : shell principal (navigation par état entre les pages)
- `src/pages/` :
  - `HomePage.jsx` : liste des offres, filtres, détail + formulaire de candidature
  - `LoginPage.jsx` : connexion
  - `RegisterPage.jsx` : inscription
  - `AccountPage.jsx` : profil utilisateur + déconnexion
  - `ApplicationsPage.jsx` : candidatures de l'utilisateur connecté
- `src/components/` :
  - `Header.jsx` : barre de navigation
  - `JobList.jsx` : affichage des offres sous forme de cartes
  - `JobDetails.jsx` : détails d'une offre
  - `ApplyForm.jsx` : formulaire de candidature
- `src/api/` :
  - `client.js` : helper `apiFetch` avec base URL `http://localhost:40020/api/v1`
  - `offers.js` : offres + catégories
  - `auth.js` : login / signup / logout
  - `profile.js` : profil
  - `applications.js` : candidatures

## Flux principaux

### 1. Parcours candidat

1. Arrivée sur la page d'accueil :
   - Appel `GET /job-offer` pour récupérer les offres.
   - Appel `GET /category` pour récupérer les catégories.
   - Affichage des offres dans `JobList` avec filtres :
     - recherche (titre / lieu),
     - type de contrat,
     - catégorie.
2. Clic sur une offre :
   - Mise à jour de `selectedOffer`.
   - Affichage de `JobDetails` + `ApplyForm` pour cette offre.
3. Candidature :
   - L'utilisateur saisit une lettre de motivation.
   - Envoi `POST /application` avec `job_offer_id` et `cover_letter`.
   - Gestion des cas :
     - succès ➜ message de confirmation,
     - `401` ➜ demande de connexion,
     - autre erreur ➜ message d'erreur générique.

### 2. Authentification

- **Inscription** :
  - `RegisterPage` envoie `POST /auth/signup` avec les champs requis.
  - Affiche les messages d'erreur précis retournés par le backend (validation).
- **Connexion** :
  - `LoginPage` envoie `POST /auth/login`.
  - Le backend place un JWT dans un cookie (géré côté API).
  - En cas de succès, retour à l'accueil.

### 3. Espace personnel

- **Mon compte** :
  - `AccountPage` appelle `GET /profile`.
  - En cas de `401`, affiche un message invitant à se connecter.
  - Sinon, affiche email / prénom / nom / téléphone dans un formulaire éditable.
  - Enregistrement : `PUT /profile`.
  - Déconnexion : `POST /auth/logout` puis retour à l'accueil.

- **Mes candidatures** :
  - `ApplicationsPage` appelle `GET /user/application`.
  - En cas de `401`, affiche un message d'information.
  - Sinon, affiche chaque candidature avec :
    - titre de l'offre,
    - entreprise,
    - date formatée,
    - statut.

## Démarrage

```bash
cd job-board-front-moi
npm install
npm run dev
```

Le backend doit être lancé via Docker dans `job-board-back` (API sur `http://localhost:40020/api/v1`).
