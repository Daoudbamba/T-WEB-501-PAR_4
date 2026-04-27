# JobBoard

Plateforme complète de gestion d'offres d'emploi et de candidatures, composée de trois applications interconnectées.

Repository maintenu par [@Daoudbamba](https://github.com/Daoudbamba).

---

## 📋 Table des Matières

- [Vue d'Ensemble](#vue-densemble)
- [Architecture](#architecture)
- [Projets](#projets)
  - [Backend API](#backend-api)
  - [Frontend Utilisateur](#frontend-utilisateur)
  - [Panel Administrateur](#panel-administrateur)
- [Démarrage Rapide](#démarrage-rapide)
- [Fonctionnalités Globales](#fonctionnalités-globales)
- [Stack Technique](#stack-technique)
- [Configuration](#configuration)
- [Développement](#développement)
- [Documentation](#documentation)
- [Roadmap](#roadmap)

---

## Vue d'Ensemble

**JobBoard** est une plateforme moderne de recrutement permettant :
- Aux **candidats** de consulter et postuler à des offres d'emploi
- Aux **recruteurs** de publier des offres et gérer les candidatures reçues
- Aux **administrateurs** de gérer l'ensemble de la plateforme

Le projet est divisé en deux applications indépendantes mais interconnectées via une API REST sécurisée.

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         JOBBOARD                                │
└─────────────────────────────────────────────────────────────────┘
                              │
                 ┌────────────┼────────────┐
                 │            │            │
         ┌───────▼──────┐ ┌──▼──────┐ ┌──▼────────────┐
         │   Frontend   │ │ Backend │ │Panel Admin    │
         │  Utilisateur │ │   API   │ │               │
         │  (React)     │ │ (Flask) │ │ (React + TS)  │
         └──────────────┘ └────┬────┘ └───────────────┘
                               │
                          ┌────▼─────┐
                          │  MySQL/  │
                          │ MariaDB  │
                          └──────────┘
```

### Flux de Données

1. **Frontend Utilisateur** → API → Base de données
   - Consultation des offres publiques
   - Candidature avec ou sans compte
   - Gestion de profil candidat

2. **Panel Admin** → API → Base de données
   - Gestion CRUD complète
   - Supervision de la plateforme

3. **API Backend** ↔ Base de données
   - Authentification JWT (cookies)
   - Validation des données
   - Business logic

---

## Projets

### Backend API

**📂 Dossier** : `job-board-back/` <br/>
**🔧 Technologie** : Flask (Python) <br/>
**✅ Statut** : **Fonctionnel** <br/>
**📄 Documentation** : [README Backend](./job-board-back/README.md) <br/>

API REST complète fournissant tous les endpoints nécessaires pour la plateforme.

#### Caractéristiques
- **Authentification** : JWT stocké dans des cookies HTTP sécurisés
- **Base de données** : MySQL/MariaDB avec SQLAlchemy
- **Migrations** : Flask-Migrate (Alembic)
- **Documentation** : Retype (Markdown)
- **Email** : Notifications automatiques
- **CORS** : Configuré pour accepter les credentials

#### Endpoints Principaux
- `/api/v1/auth/*` - Authentification (signup, login, logout)
- `/api/v1/profile` - Gestion de profil
- `/api/v1/job-offer` - Offres d'emploi (public + recruteur)
- `/api/v1/application` - Candidatures
- `/api/v1/admin/*` - Administration complète

#### Quick Start
```bash
cd job-board-back
pip install -r requirements.txt
flask db init
flask db migrate -m "Initial migration"
flask db upgrade
python app.py
```

**URL par défaut** : `http://localhost:5000`

---

### Frontend Utilisateur

**📂 Dossier** : `job-board-front/` <br/>
**🔧 Technologie** : React + Vite <br/>
**✅ Statut** : **Fonctionnel** <br/>
**📄 Documentation** : [README Frontend](./job-board-front/readme.md) <br/>

Interface publique pour les candidats et recruteurs.

#### Fonctionnalités
- 🔍 Recherche et filtrage d'offres d'emploi (titre, catégorie, type de contrat, localisation)
- 📝 Candidature avec ou sans compte
- 👤 Création et gestion de profil candidat
- 📋 Suivi des candidatures pour les utilisateurs connectés
- 🔐 Authentification sécurisée (JWT cookies)
- 📱 Design responsive

#### Stack Technique
- React 19
- Vite 7
- React Router (navigation)
- CSS modules pour le styling
- Fetch API pour les requêtes HTTP

#### Quick Start
```bash
cd job-board-front
npm install
cp .env.example .env
# Configurer VITE_API_URL dans .env
npm run dev
```

**URL par défaut** : `http://localhost:5173`

---

### Panel Administrateur

**📂 Dossier** : `job-board-front-admin/` <br/>
**🔧 Technologie** : React + TypeScript + Vite <br/>
**✅ Statut** : **Fonctionnel** <br/>
**📄 Documentation** : [README Admin](./job-board-front-admin/README.md) <br/>

Interface d'administration pour gérer l'ensemble de la plateforme.

#### Fonctionnalités
- 👥 **Utilisateurs** : CRUD complet, attribution rôle admin/recruteur
- 🏢 **Entreprises** : Gestion des entreprises
- 🏷️ **Catégories** : Classification des offres
- 💼 **Offres d'emploi** : Gestion complète avec statuts
- 📋 **Candidatures** : Visualisation et modification des statuts
- 📊 Tables interactives avec pagination

#### Stack Technique
- React 19 + TypeScript
- TanStack Query (cache & state)
- TanStack Table (tables de données)
- React Hook Form + Zod (formulaires)
- Tailwind CSS + shadcn/ui
- Lucide React (icons)

#### Quick Start
```bash
cd job-board-front-admin
npm install
cp .env.example .env
# Modifier .env avec VITE_API_URL
npm run dev
```

**URL par défaut** : `http://localhost:5173`

---

## Démarrage Rapide

### Prérequis Globaux

- **Python** 3.10+ (pour le backend)
- **Node.js** 18+ (pour les frontends)
- **MySQL** ou **MariaDB** 10.6+
- **Git**

### Installation Complète

#### 1. Cloner le Projet

```bash
git clone <repo-url>
cd JobBoard
```

#### 2. Lancer le Backend

```bash
cd job-board-back

# Avec Docker Compose (recommandé)
cp .env.example .env
# Modifier .env selon vos besoins
docker-compose up -d

# OU Installation locale
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
flask db upgrade
python app.py
```

**Backend accessible sur** : `http://localhost:5000` (local) ou `http://localhost:40020` (Docker)

#### 3. Lancer le Panel Admin

```bash
cd ../job-board-front-admin
npm install
cp .env.example .env
# Configurer VITE_API_URL dans .env
npm run dev
```

**Panel admin accessible sur** : `http://localhost:5173`

#### 4. Lancer le Frontend Utilisateur

```bash
cd ../job-board-front
npm install
cp .env.example .env
# Configurer VITE_API_URL dans .env
npm run dev
```

**Frontend utilisateur accessible sur** : `http://localhost:5173`

#### 5. Créer un Administrateur

```bash
# 1. Créer un utilisateur via l'API
curl -X POST http://localhost:5000/api/v1/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "AdminPassword123!",
    "first_name": "Admin",
    "last_name": "User",
    "phone": "+33601020304",
    "resume": "https://example.com/cv.pdf"
  }'

# 2. Dans MySQL, mettre is_admin = 1
mysql -u root -p jobboard_new
UPDATE users SET is_admin = 1 WHERE email = 'admin@example.com';
```

Vous pouvez maintenant vous connecter au panel admin avec `admin@example.com`.

---

## Fonctionnalités Globales

### Pour les Candidats (Frontend Utilisateur)

- ✅ Consultation des offres d'emploi sans compte
- ✅ Filtrage par catégorie, type de contrat, localisation
- ✅ Candidature avec ou sans compte
- ✅ Création de profil candidat
- ✅ Suivi de ses candidatures
- ✅ Modification de profil et CV

### Pour les Recruteurs

- ✅ Association à une entreprise (par admin)
- ✅ Publication d'offres d'emploi
- ✅ Modification et suspension d'offres
- ✅ Consultation des candidatures reçues
- ✅ Modification du statut des candidatures

### Pour les Administrateurs (Panel Admin)

- ✅ Gestion complète des utilisateurs
- ✅ Création et gestion des entreprises
- ✅ Gestion des catégories d'offres
- ✅ Supervision de toutes les offres d'emploi
- ✅ Gestion de toutes les candidatures
- ✅ Attribution des rôles (admin, recruteur)

---

## Stack Technique

### Backend
- **Framework** : Flask 3.1.0
- **ORM** : SQLAlchemy + Flask-SQLAlchemy
- **Base de données** : MySQL/MariaDB
- **Authentification** : Flask-JWT-Extended (cookies)
- **Migrations** : Flask-Migrate (Alembic)
- **Validation** : Marshmallow
- **Email** : Flask-Mail
- **CORS** : Flask-CORS

### Frontend Utilisateur
- **Framework** : React 19
- **Build** : Vite 7
- **Styling** : CSS pur

### Panel Administrateur
- **Framework** : React 19 + TypeScript 5.9
- **Build** : Vite 7
- **State** : TanStack Query 5
- **Forms** : React Hook Form + Zod
- **Tables** : TanStack Table 8
- **Styling** : Tailwind CSS 4 + shadcn/ui

---

## Configuration

### Variables d'Environnement

#### Backend (`job-board-back/.env`)
```env
# Base de données
DB_HOST=localhost
DB_PORT=3306
DB_USER=your_user
DB_PASSWORD=your_password
DB_NAME=jobboard_new

# JWT
JWT_SECRET_KEY=your_secret_key

# Flask
FLASK_ENV=development
FLASK_DEBUG=True

# Email (optionnel)
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
MAIL_USE_TLS=True
MAIL_USERNAME=your_email@gmail.com
MAIL_PASSWORD=your_app_password
```

#### Panel Admin (`job-board-front-admin/.env`)
```env
VITE_API_URL=http://localhost:5000/api
```

#### Frontend Utilisateur (`job-board-front/.env`)
```env
VITE_API_URL=http://localhost:5000/api
```

---

## Développement

### Structure du Projet

```
JobBoard/
├── job-board-back/           # API Backend (Flask)
│   ├── app.py               # Point d'entrée
│   ├── blueprints/          # Routes organisées par module
│   ├── database/            # Modèles et schémas
│   ├── migrations/          # Migrations Alembic
│   ├── docs/                # Documentation Retype
│   ├── Dockerfile
│   ├── docker-compose.yml
│   └── README.md
│
├── job-board-front/          # Frontend Utilisateur (React)
│   ├── src/
│   ├── package.json
│   └── (README à venir)
│
├── job-board-front-admin/    # Panel Admin (React + TS)
│   ├── src/
│   │   ├── components/      # Composants réutilisables
│   │   ├── scenes/          # Pages
│   │   ├── services/        # API services
│   │   ├── hooks/           # Hooks personnalisés
│   │   └── types/           # Types TypeScript
│   ├── package.json
│   └── README.md
│
└── README.md                 # Ce fichier
```


### Scripts Utiles

**Backend** :
```bash
cd job-board-back
flask db migrate -m "Description"  # Créer une migration
flask db upgrade                   # Appliquer les migrations
python app.py                      # Lancer le serveur
retype start docs                  # Documentation
```

**Frontend Admin** :
```bash
cd job-board-front-admin
npm run dev      # Développement
npm run build    # Build production
npm run lint     # Linter
```

**Frontend Utilisateur** :
```bash
cd job-board-front
npm run dev      # Développement
npm run build    # Build production
```

---

## Documentation

### Documentation API

La documentation complète de l'API est disponible avec Retype :

```bash
cd job-board-back
npm install -g retypeapp
retype start docs
```

Accédez à `http://localhost:5000` pour consulter :
- Endpoints détaillés
- Exemples de requêtes
- Schémas de données
- Codes d'erreur

### Documentation par Module

- [Backend API - README](./job-board-back/README.md)
- [Panel Admin - README](./job-board-front-admin/README.md)
- Frontend Utilisateur - README (à venir)

---

## Roadmap

### ✅ Complété

- [x] API Backend complète avec authentification JWT
- [x] Documentation API (Retype)
- [x] Panel administrateur fonctionnel
- [x] Docker Compose pour déploiement facile
- [x] Gestion des candidatures avec/sans compte
- [x] Frontend utilisateur
  - [x] Page d'accueil
  - [x] Liste des offres avec filtres avancés
  - [x] Détail d'une offre
  - [x] Formulaire de candidature (avec/sans compte)
  - [x] Espace candidat (profil, candidatures)
  - [x] Espace recruteur (offres, candidatures)

### 🚀 Améliorations Futures

- [ ] Notifications en temps réel
- [ ] Messagerie entre recruteurs et candidats
- [ ] Analytics et statistiques avancées
- [ ] Export des données (CSV, PDF)
- [ ] Tests E2E automatisés

---

## Etat Actuel (Publication GitHub)

Projet en etat **fonctionnel** sur les 3 briques principales :
- Backend API Flask
- Frontend utilisateur React
- Panel admin React + TypeScript

Points importants avant push :
- Verifier et nettoyer les fichiers generes localement (`node_modules`, `dist`)
- Verifier les fichiers sensibles (`.env`) et conserver uniquement les templates (`.env.example`)
- Committer les changements par blocs logiques (backend, frontend, documentation)

Ce README est pret pour une publication sur un profil GitHub personnel et presente l'architecture, le demarrage, la stack et la roadmap.

---

## Support

Pour toute question ou problème :
- Consultez les README spécifiques de chaque projet
- Ouvrez une issue sur GitHub
- Vérifiez la documentation API

---

**🚀 Bon développement sur JobBoard !**
