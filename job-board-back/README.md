# JobBoard API

API REST complète pour la gestion d'offres d'emploi et de candidatures, développée avec Flask.

API en ligne : [https://jobboard-api.dazu.fr](https://jobboard-api.dazu.fr)

## Table des Matières

- [Aperçu](#aperçu)
- [Fonctionnalités](#fonctionnalités)
- [Stack Technique](#stack-technique)
- [Prérequis](#prérequis)
- [Installation](#installation)
  - [Installation Standard](#installation-standard)
  - [Installation avec Docker](#installation-avec-docker)
  - [Installation avec Docker Compose](#installation-avec-docker-compose)
- [Configuration](#configuration)
- [Utilisation](#utilisation)
- [Documentation API](#documentation-api)
- [Structure du Projet](#structure-du-projet)
- [Migrations de Base de Données](#migrations-de-base-de-données)

---

## Aperçu

JobBoard est une API REST permettant de gérer une plateforme d'offres d'emploi complète avec trois niveaux d'accès :
- **Public** : Consultation des offres et candidature
- **Utilisateur/Recruteur** : Gestion de profil et candidatures/offres
- **Administrateur** : Gestion complète du système

## Fonctionnalités

- **Offres d'emploi** : Publication, consultation, modification
- **Candidatures** : Postulation avec ou sans compte utilisateur
- **Authentification JWT** : Tokens stockés dans des cookies HTTP sécurisés avec refresh automatique
- **Gestion de profil** : Modification de profil, changement de mot de passe, réinitialisation
- **Panel Recruteur** : Gestion des offres d'emploi et candidatures reçues
- **Panel Administrateur** : CRUD complet sur utilisateurs, entreprises, catégories, offres et candidatures
- **Pagination** : Toutes les listes sont paginées
- **Filtrage** : Filtres par catégorie, type de contrat, statut, etc.
- **Emails automatiques** : Notifications de candidature et réinitialisation de mot de passe
- **CORS** : Configuré pour les requêtes cross-origin avec credentials

## Stack Technique

- **Framework** : Flask 3.1.0
- **ORM** : SQLAlchemy + Flask-SQLAlchemy
- **Migrations** : Flask-Migrate (Alembic)
- **Authentification** : Flask-JWT-Extended (cookies HTTP)
- **Base de données** : MySQL/MariaDB
- **Validation** : Marshmallow
- **CORS** : Flask-CORS
- **Email** : Flask-Mail
- **Documentation** : Retype

## Prérequis

- **Python** 3.10 ou supérieur
- **MySQL** 8.0 ou **MariaDB** 10.6+
- **pip** pour la gestion des packages Python

**OU**

- **Docker** et **Docker Compose** (pour installation conteneurisée)

---

## Installation

### Installation Standard

1. **Cloner le projet** :
   ```bash
   git clone <repo-url>
   cd job-board-back
   ```

2. **Créer un environnement virtuel** (recommandé) :
   ```bash
   python -m venv venv
   source venv/bin/activate  # Linux/Mac
   # ou
   venv\Scripts\activate  # Windows
   ```

3. **Installer les dépendances** :
   ```bash
   pip install -r requirements.txt
   ```

4. **Configurer les variables d'environnement** :
   Créez un fichier `.env` à la racine avec les variables suivantes :
   ```env
   # Base de données
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=your_user
   DB_PASSWORD=your_password
   DB_NAME=jobboard_new

   # JWT
   JWT_SECRET_KEY=your_jwt_secret_key_here

   # Flask
   FLASK_ENV=development
   FLASK_DEBUG=True

   # Email (optionnel, pour les notifications)
   MAIL_SERVER=smtp.gmail.com
   MAIL_PORT=587
   MAIL_USE_TLS=True
   MAIL_USERNAME=your_email@gmail.com
   MAIL_PASSWORD=your_app_password
   ```

5. **Créer la base de données** :
   ```sql
   CREATE DATABASE jobboard_new CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
   ```

6. **Appliquer les migrations** :
   ```bash
   flask db init
   flask db migrate -m "Initial migration"
   flask db upgrade
   ```

7. **(Optionnel) Insérer des données d'exemple** :
   Créez un fichier `schema.sql` à la racine en vous inspirant de `sample_data.sql` :
   ```bash
   cp sample_data.sql schema.sql
   # Modifiez schema.sql selon vos besoins
   mysql -u your_user -p jobboard_new < schema.sql
   ```

   Le fichier `sample_data.sql` contient des exemples de :
   - 8 catégories
   - 5 entreprises
   - 12 offres d'emploi

   Note : Les utilisateurs doivent être créés via l'API (`POST /api/v1/auth/signup`) car les mots de passe doivent être chiffrés.

8. **Lancer le serveur** :
   ```bash
   python app.py
   ```

L'API sera accessible sur `http://localhost:5000`

---

### Installation avec Docker

**Important** : Pensez à passer les variables d'environnement au conteneur Docker.

1. **Construire l'image** :
   ```bash
   docker build -t jobboard-api .
   ```

2. **Lancer le conteneur** avec les variables d'environnement :
   ```bash
   docker run -d \
     -p 40020:40020 \
     -e DB_HOST=your_db_host \
     -e DB_PORT=3306 \
     -e DB_USER=your_user \
     -e DB_PASSWORD=your_password \
     -e DB_NAME=jobboard_new \
     -e JWT_SECRET_KEY=your_secret_key \
     --name jobboard-api \
     jobboard-api
   ```

   **Ou avec un fichier .env** :
   ```bash
   docker run -d \
     -p 40020:40020 \
     --env-file .env \
     --name jobboard-api \
     jobboard-api
   ```

---

### Installation avec Docker Compose

**Recommandé** : Cette méthode lance automatiquement l'API et une base de données MariaDB.

1. **Créer les fichiers de configuration** :

   Créez un fichier `.env` à la racine :
   ```env
   # MariaDB
   MYSQL_ROOT_PASSWORD=root_password
   MYSQL_DATABASE=jobboard_new

   # Utilisateur pour l'API (créé par init.sql)
   DB_HOST=db
   DB_PORT=3306
   DB_USER=some_user
   DB_PASSWORD=test123
   DB_NAME=jobboard_new

   # JWT
   JWT_SECRET_KEY=your_jwt_secret_key
   ```

   Créez un fichier `.docker.env` (variables supplémentaires pour Docker) :
   ```env
   FLASK_ENV=production
   FLASK_DEBUG=False
   ```

2. **Fichier `init.sql`** (déjà présent) :
   Ce fichier est **crucial** pour la connexion réseau de l'API à MySQL. Il crée un utilisateur accessible depuis le réseau Docker :
   ```sql
   CREATE USER IF NOT EXISTS 'some_user'@'%' IDENTIFIED BY 'test123';
   GRANT ALL PRIVILEGES ON jobboard_new.* TO 'some_user'@'%';
   FLUSH PRIVILEGES;
   ```

   Sans ce fichier, l'API ne pourra pas se connecter à MySQL depuis le conteneur.

3. **Fichier `schema.sql`** (optionnel, à créer) :
   Pour insérer des données d'exemple au démarrage de la base de données, créez un fichier `schema.sql` en vous inspirant de `sample_data.sql` :
   ```bash
   cp sample_data.sql schema.sql
   # Modifiez schema.sql selon vos besoins
   ```

   Le fichier `sample_data.sql` fourni contient des exemples de catégories, entreprises et offres d'emploi.

   Note : Les utilisateurs ne sont pas inclus car les mots de passe doivent être chiffrés via l'API.

4. **Lancer les services** :
   ```bash
   docker-compose up -d
   ```

   Cela démarre :
   - `db` : MariaDB sur le port 3306
   - `api` : API Flask sur le port 40020

5. **Vérifier le statut** :
   ```bash
   docker-compose ps
   ```

6. **Voir les logs** :
   ```bash
   docker-compose logs -f api
   docker-compose logs -f db
   ```

7. **Arrêter les services** :
   ```bash
   docker-compose down
   ```

8. **Arrêter et supprimer les volumes** (⚠️ supprime les données) :
   ```bash
   docker-compose down -v
   ```

L'API sera accessible sur `http://localhost:40020`

---

## Configuration

Les variables d'environnement peuvent être définies dans :
- Fichier `.env` (local ou Docker)
- Fichier `.docker.env` (spécifique à Docker Compose)
- Variables d'environnement système

### Variables Disponibles

| Variable | Description | Défaut |
|----------|-------------|--------|
| `DB_HOST` | Hôte de la base de données | `localhost` |
| `DB_PORT` | Port de la base de données | `3306` |
| `DB_USER` | Utilisateur de la base de données | - |
| `DB_PASSWORD` | Mot de passe de la base | - |
| `DB_NAME` | Nom de la base de données | `jobboard_new` |
| `JWT_SECRET_KEY` | Clé secrète pour JWT | - |
| `FLASK_ENV` | Environnement Flask | `development` |
| `FLASK_DEBUG` | Mode debug | `True` |
| `MAIL_SERVER` | Serveur SMTP | - |
| `MAIL_PORT` | Port SMTP | `587` |
| `MAIL_USE_TLS` | Utiliser TLS pour emails | `True` |
| `MAIL_USERNAME` | Email d'envoi | - |
| `MAIL_PASSWORD` | Mot de passe email | - |

---

## Utilisation

### Accès à l'API

- **Base URL** : `http://localhost:5000/api/v1` (standard) ou `http://localhost:40020/api/v1` (Docker)
- **Format** : JSON
- **Authentification** : JWT dans cookies (`access_token_cookie`)

### Exemples de Requêtes

**Inscription** :
```bash
curl -X POST http://localhost:5000/api/v1/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "Password123!",
    "first_name": "John",
    "last_name": "Doe",
    "phone": "+33601020304",
    "resume": "https://example.com/cv.pdf"
  }'
```

**Connexion** :
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{
    "email": "user@example.com",
    "password": "Password123!"
  }'
```

**Consulter son profil** (authentifié) :
```bash
curl -X GET http://localhost:5000/api/v1/profile \
  -b cookies.txt
```

**Lister les offres d'emploi** (public) :
```bash
curl -X GET "http://localhost:5000/api/v1/job-offer?page=1&limit=10"
```

---

## Documentation API

La documentation complète de l'API est disponible avec **Retype**.

### Générer la Documentation

1. **Installer Retype** (Node.js requis) :
   ```bash
   npm install -g retypeapp
   ```

2. **Lancer la documentation** :
   ```bash
   retype start docs
   ```

3. Accéder à la documentation dans votre navigateur à l'adresse affichée (généralement `http://localhost:5000`).

### Documentation Disponible

- **Accueil** : Vue d'ensemble de l'API
- **Authentification** : Signup, Login, Logout
- **Compte Utilisateur** : Profil, mot de passe, candidatures
- **Offres d'Emploi** : Routes candidat et recruteur
- **Candidatures** : Postuler, consulter, gérer
- **Catégories** : Liste des catégories
- **Admin** : CRUD utilisateurs, entreprises, catégories, offres, candidatures

---

## Structure du Projet

```
job-board-back/
├── app.py                      # Point d'entrée de l'application
├── requirements.txt            # Dépendances Python
├── Dockerfile                  # Configuration Docker
├── docker-compose.yml          # Orchestration Docker
├── init.sql                    # Création utilisateur MySQL (nécessaire pour Docker)
├── sample_data.sql             # Exemple de données (catégories, entreprises, offres)
├── schema.sql                  # Vos données personnelles (à créer, dans .gitignore)
├── .env                        # Variables d'environnement (à créer)
├── .docker.env                 # Variables Docker (à créer)
├── common/
│   ├── config.py              # Configuration centralisée
│   └── utils.py               # Utilitaires (emails, validation, etc.)
├── blueprints/
│   ├── auth/                  # Routes d'authentification
│   ├── user/                  # Routes utilisateur (profil, candidatures)
│   ├── job_offer/             # Routes offres d'emploi (candidat + recruteur)
│   ├── application/           # Routes candidatures (candidat + recruteur)
│   ├── category/              # Routes catégories
│   └── admin/                 # Routes administrateur (CRUD complet)
├── database/
│   ├── models.py              # Modèles SQLAlchemy
│   └── schemas.py             # Schémas Marshmallow
├── migrations/                # Migrations Alembic
└── docs/                      # Documentation Retype
    ├── index.md
    ├── auth.md
    ├── user_account.md
    ├── job_offer.md
    ├── application.md
    ├── category.md
    ├── admin_user.md
    ├── admin_company.md
    ├── admin_category.md
    ├── admin_job_offer.md
    ├── admin_application.md
    └── retype.yml
```

---

## Migrations de Base de Données

Ce projet utilise **Flask-Migrate** (Alembic) pour gérer les migrations.

### Commandes Utiles

**Initialiser les migrations** (si pas encore fait) :
```bash
flask db init
```

**Créer une migration** après modification des modèles :
```bash
flask db migrate -m "Description des changements"
```

**Appliquer les migrations** :
```bash
flask db upgrade
```

**Revenir en arrière** :
```bash
flask db downgrade
```

**Voir l'historique** :
```bash
flask db history
```

---

## Sécurité

- **JWT** : Tokens stockés dans des cookies HTTP-only sécurisés
- **CORS** : Configuré pour accepter les credentials
- **Mots de passe** : Hashés avec PBKDF2 (via Werkzeug)
- **Validation** : Tous les champs validés (email, téléphone, URL, etc.)
- **Permissions** : Trois niveaux d'accès (public, utilisateur/recruteur, admin)
- **SIRET** : Validation unique pour les entreprises
- **Email/Téléphone** : Uniques pour les utilisateurs

---

## Développement

### Mode Développement avec Docker Compose

Le fichier `docker-compose.yml` inclut une configuration `watch` qui synchronise automatiquement les changements de code :

```bash
docker-compose up --watch
```

Vos modifications seront automatiquement reflétées dans le conteneur sans redémarrage.

### Accès à la Base de Données

**Avec Docker Compose** :
```bash
docker exec -it mysql_flask_project mysql -u some_user -ptest123 jobboard_new
```

**Local** :
```bash
mysql -u your_user -p jobboard_new
```

---

## Support

Pour toute question ou problème :
- Consultez la documentation complète dans le dossier `docs/`
- Vérifiez les codes d'erreur et messages retournés par l'API
- Assurez-vous d'utiliser `credentials: 'include'` pour les routes authentifiées

---

**Bonne utilisation de l'API JobBoard !**
