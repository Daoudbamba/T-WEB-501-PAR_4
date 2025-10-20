# JobBoard - Panel Administrateur

Interface d'administration pour la plateforme JobBoard, développée avec React, TypeScript et Vite.

Site en ligne : [https://jobboard-admin.dazu.fr](https://jobboard-admin.dazu.fr)

## Table des Matières

- [Aperçu](#aperçu)
- [Fonctionnalités](#fonctionnalités)
- [Stack Technique](#stack-technique)
- [Prérequis](#prérequis)
- [Installation](#installation)
- [Configuration](#configuration)
- [Utilisation](#utilisation)
- [Structure du Projet](#structure-du-projet)
- [Développement](#développement)

---

## Aperçu

Le panel administrateur JobBoard permet aux administrateurs de gérer l'ensemble de la plateforme : utilisateurs, entreprises, catégories, offres d'emploi et candidatures.

L'interface est moderne, responsive et optimisée pour une gestion efficace des données avec des tableaux interactifs, des formulaires de création/édition et des confirmations de suppression.

## Fonctionnalités

### Authentification
- Connexion sécurisée avec JWT stocké dans les cookies
- Protection des routes (redirection si non authentifié)
- Déconnexion

### Gestion des Utilisateurs
- Liste paginée des utilisateurs avec recherche et filtres
- Création de nouveaux utilisateurs
- Modification des informations utilisateur
- Suppression avec confirmation
- Attribution du rôle administrateur
- Association à une entreprise (recruteur)

### Gestion des Entreprises
- Liste paginée des entreprises
- CRUD complet (Create, Read, Update, Delete)
- Validation des SIRET (14 chiffres, unique)
- Gestion des logos et sites web

### Gestion des Catégories
- Liste des catégories d'offres d'emploi
- CRUD complet
- Utilisées pour classifier les offres

### Gestion des Offres d'Emploi
- Liste paginée avec filtres (statut, type de contrat, catégorie)
- Création d'offres avec éditeur de description
- Modification des offres existantes
- Changement de statut (ACTIVE, EXPIRED, SUSPENDED)
- Suppression avec confirmation

### Gestion des Candidatures
- Liste paginée avec filtres (statut, offre)
- Visualisation des détails complets
- Modification du statut (PENDING, ACCEPTED, REJECTED)
- Suppression avec confirmation
- Affichage des informations candidat et offre

## Stack Technique

- **Framework** : React 19.1.1
- **Language** : TypeScript 5.9.2
- **Build Tool** : Vite 7.1.7
- **Routing** : React Router DOM 7.9.4
- **State Management** : TanStack Query 5.90.3
- **Forms** : React Hook Form 7.65.0 + Zod 4.1.12
- **Tables** : TanStack Table 8.21.3
- **Styling** : Tailwind CSS 4.1.13
- **UI Components** : Lucide React (icons), shadcn/ui (base components)
- **Dev Tools** : ESLint 9.36.0, TypeScript ESLint 8.44.1

## Prérequis

- **Node.js** 18+ ou supérieur
- **npm** ou **yarn**
- **API Backend** JobBoard en cours d'exécution

---

## Installation

1. **Cloner le projet** :
   ```bash
   git clone <repo-url>
   cd job-board-front-admin
   ```

2. **Installer les dépendances** :
   ```bash
   npm install
   # ou
   yarn install
   ```

3. **Configurer les variables d'environnement** :
   Créez un fichier `.env` à la racine :
   ```bash
   cp .env.example .env
   ```

   Modifiez `.env` selon vos besoins :
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

4. **Lancer le serveur de développement** :
   ```bash
   npm run dev
   # ou
   yarn dev
   ```

L'application sera accessible sur `http://localhost:5173` (ou un autre port si 5173 est occupé).

---

## Configuration

### Variables d'Environnement

| Variable | Description | Exemple |
|----------|-------------|---------|
| `VITE_API_URL` | URL de l'API backend (sans `/v1`) | `http://localhost:5000/api` |

**Note** : Les variables d'environnement Vite doivent commencer par `VITE_` pour être exposées au frontend.

### Configuration de l'API

L'application utilise des cookies HTTP pour l'authentification JWT. Assurez-vous que :
- L'API backend est configurée avec CORS autorisant les credentials
- Les cookies sont configurés avec `SameSite=None` et `Secure=true` en production

---

## Utilisation

### Connexion

1. Accédez à `http://localhost:5173`
2. Connectez-vous avec un compte administrateur :
   - Email : `admin@example.com`
   - Mot de passe : Celui défini lors de la création du compte

**Note** : Pour créer un administrateur, créez un utilisateur via l'API (`POST /api/v1/auth/signup`), puis mettez `is_admin = 1` dans la base de données.

### Navigation

Une fois connecté, vous avez accès au dashboard avec :
- **Dashboard** : Vue d'ensemble (à implémenter)
- **Utilisateurs** : Gestion des utilisateurs
- **Entreprises** : Gestion des entreprises
- **Catégories** : Gestion des catégories
- **Offres d'emploi** : Gestion des offres
- **Candidatures** : Gestion des candidatures

### Actions Courantes

**Créer un élément** :
- Cliquez sur le bouton "Ajouter..." dans la section correspondante
- Remplissez le formulaire
- Validez

**Modifier un élément** :
- Cliquez sur l'icône "Modifier" (crayon) dans le tableau
- Modifiez les champs souhaités
- Enregistrez

**Supprimer un élément** :
- Cliquez sur l'icône "Supprimer" (poubelle)
- Confirmez la suppression dans la boîte de dialogue

---

## Structure du Projet

```
job-board-front-admin/
├── public/                     # Fichiers statiques
├── src/
│   ├── components/            # Composants réutilisables
│   │   ├── DataTable/        # Tables de données avec pagination/tri
│   │   ├── ConfirmDialog/    # Dialogue de confirmation
│   │   ├── Footer/           # Pied de page
│   │   ├── Logo/             # Logo de l'application
│   │   ├── Navbar/           # Barre de navigation
│   │   ├── Sidebar/          # Menu latéral
│   │   ├── PrivateRoute/     # Route protégée (authentification)
│   │   └── ui/               # Composants UI de base (shadcn/ui)
│   │
│   ├── contexts/              # Contextes React
│   │   ├── AuthContext.tsx   # Contexte d'authentification
│   │   └── SidebarContext.tsx # État du sidebar
│   │
│   ├── hooks/                 # Hooks personnalisés
│   │   ├── useAuth.ts        # Hook d'authentification
│   │   ├── useUsers.ts       # Hook pour la gestion des utilisateurs
│   │   ├── useCompanies.ts   # Hook pour les entreprises
│   │   ├── useCategories.ts  # Hook pour les catégories
│   │   ├── useJobOffers.ts   # Hook pour les offres d'emploi
│   │   └── useApplications.ts # Hook pour les candidatures
│   │
│   ├── scenes/                # Pages/Scènes de l'application
│   │   ├── Login/            # Page de connexion
│   │   ├── Dashboard/        # Dashboard principal
│   │   │   ├── Index/        # Vue d'ensemble
│   │   │   ├── Users/        # Gestion des utilisateurs
│   │   │   ├── Companies/    # Gestion des entreprises
│   │   │   ├── Categories/   # Gestion des catégories
│   │   │   ├── JobOffers/    # Gestion des offres
│   │   │   └── Applications/ # Gestion des candidatures
│   │   └── NotFound/         # Page 404
│   │
│   ├── services/              # Services API
│   │   ├── api/
│   │   │   ├── auth.ts       # Endpoints d'authentification
│   │   │   ├── users.ts      # Endpoints utilisateurs
│   │   │   ├── companies.ts  # Endpoints entreprises
│   │   │   ├── categories.ts # Endpoints catégories
│   │   │   ├── jobOffers.ts  # Endpoints offres d'emploi
│   │   │   ├── applications.ts # Endpoints candidatures
│   │   │   └── common.ts     # Configuration API commune
│   │   ├── enumHelpers.ts    # Helpers pour les enums
│   │   └── utils.ts          # Utilitaires
│   │
│   ├── types/                 # Types TypeScript
│   │   └── database.ts       # Types de la base de données
│   │
│   ├── App.tsx               # Composant racine
│   ├── main.tsx              # Point d'entrée
│   └── index.css             # Styles globaux
│
├── .env.example              # Exemple de variables d'environnement
├── .env                      # Variables d'environnement (à créer)
├── .gitignore                # Fichiers à ignorer par Git
├── package.json              # Dépendances et scripts
├── tsconfig.json             # Configuration TypeScript
├── vite.config.ts            # Configuration Vite
├── tailwind.config.ts        # Configuration Tailwind CSS
└── README.md                 # Ce fichier
```

---

## Développement

### Scripts Disponibles

```bash
# Démarrer le serveur de développement
npm run dev

# Créer le build de production
npm run build

# Prévisualiser le build de production
npm run preview

# Linter le code
npm run lint
```

### Conventions de Code

- **TypeScript** : Types stricts, pas de `any` sauf exception
- **Composants** : Functional components avec hooks
- **Naming** :
  - Composants : PascalCase (`UserForm.tsx`)
  - Hooks : camelCase avec préfixe `use` (`useAuth.ts`)
  - Fonctions : camelCase
  - Constantes : UPPER_SNAKE_CASE
- **Imports** : Regroupés par catégorie (React, libraries, components, utils)
- **Styling** : Tailwind CSS classes utilitaires

### Architecture des Hooks

Les hooks personnalisés utilisent **TanStack Query** pour :
- Cache automatique des données
- Invalidation automatique après mutations
- Loading et error states
- Optimistic updates

Exemple :
```typescript
const { data, isLoading, error } = useUsers();
const createMutation = useCreateUser();
```

### Gestion des Formulaires

Les formulaires utilisent **React Hook Form** + **Zod** :
- Validation côté client avec schémas Zod
- Gestion des erreurs automatique
- Soumission asynchrone

### Tables de Données

Les tables utilisent **TanStack Table** :
- Tri
- Pagination
- Recherche
- Actions (éditer, supprimer)

---

## Build de Production

1. **Créer le build** :
   ```bash
   npm run build
   ```

   Les fichiers optimisés seront dans le dossier `dist/`.

2. **Prévisualiser le build** :
   ```bash
   npm run preview
   ```

3. **Déploiement** :
   Le dossier `dist/` peut être servi par n'importe quel serveur web statique (Nginx, Apache, Vercel, Netlify, etc.).

   **Configuration requise** :
   - Réécriture des URLs vers `index.html` pour le routing côté client
   - Variables d'environnement configurées pour la production

### Exemple Nginx

```nginx
server {
    listen 80;
    server_name admin.jobboard.com;
    root /var/www/jobboard-admin/dist;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

---

## Sécurité

- **Authentification** : JWT stocké dans cookies HTTP-only
- **Routes protégées** : Redirection automatique vers login si non authentifié
- **CORS** : Configuré pour accepter uniquement l'origine de l'API
- **Validation** : Double validation (client + serveur)
- **XSS** : React échappe automatiquement les données
- **Permissions** : Vérification côté serveur (l'admin front-end est uniquement une interface)

---

## Dépannage

### L'API n'est pas accessible

Vérifiez que :
- L'API backend est lancée
- `VITE_API_URL` dans `.env` pointe vers la bonne URL
- CORS est configuré sur l'API

### Erreur de connexion

Vérifiez que :
- L'utilisateur est bien administrateur (`is_admin = 1`)
- Les credentials sont corrects
- Les cookies sont autorisés dans le navigateur

### Erreur de build

Essayez :
```bash
# Supprimer node_modules et réinstaller
rm -rf node_modules package-lock.json
npm install

# Nettoyer le cache Vite
rm -rf dist .vite
```

---

## Support

Pour toute question ou problème :
- Consultez la documentation de l'API backend
- Vérifiez les logs de la console navigateur (F12)
- Vérifiez les logs du serveur de développement

---

**Bonne utilisation du panel administrateur JobBoard !**
