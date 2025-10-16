# Fonctionnement des routes d'offre d'emploi

Cette documentation explique le fonctionnement actuel des routes liées aux offres d'emploi sur l'API JobBoard, du point de vue des candidats et des recruteurs.

## Routes candidat

### 1. Liste des offres d'emploi

**GET /api/v1/job-offer**

Retourne une liste paginée des offres d'emploi actives.

- **Query parameters :**
  - `page` (integer, défaut: 1) : Numéro de page
  - `limit` (integer, défaut: 10) : Nombre d'éléments par page
  - `contract_type` (integer, optionnel) : Filtrer par type de contrat (0=PERMANENT, 1=FIXED_TERM, 2=INTERNSHIP, 3=FREELANCE)
  - `category_id` (integer, optionnel) : Filtrer par catégorie d'emploi

**Réponse :**
- Liste paginée d'offres d'emploi triée par date de publication (plus récente en premier)
- Pour chaque offre :
  - Informations sur l'entreprise (sans adresse et description)
  - Catégorie complète
  - Titre, localisation, type de contrat, date de publication
- Les champs `company_id`, `category_id`, `description`, `status` et `salary` sont supprimés

**Remarques :**
- Les offres inactives ne sont pas retournées
- Les champs sensibles ou inutiles sont retirés de la réponse
- Les filtres sont optionnels et peuvent être combinés

### 2. Détail d'une offre d'emploi

**GET /api/v1/job-offer/<id>**

Retourne le détail d'une offre d'emploi active.

- **Paramètres :**
  - `id` (integer) : Identifiant de l'offre

**Réponse :**
- Informations complètes sur l'offre (y compris description et salaire)
- Informations sur l'entreprise (sans adresse et description)
- Informations de catégorie complètes
- Les champs `company_id`, `category_id` et `status` sont supprimés

**Remarques :**
- Si l'offre n'existe pas ou n'est pas active, une erreur est retournée

## Routes recruteur

### 1. Liste des offres du recruteur

**GET /api/v1/recruiter/job-offer**

Liste paginée des offres d'emploi de l'entreprise du recruteur authentifié.

- **Headers :**
  - `Authorization: Bearer <token>` (requis, permissions recruteur)
- **Query parameters :**
  - `page` (integer, défaut: 1) : Numéro de page
  - `limit` (integer, défaut: 10) : Nombre d'éléments par page
  - `status` (integer, optionnel) : Filtrer par statut (0=ACTIVE, 1=EXPIRED, 2=SUSPENDED)
  - `contract_type` (integer, optionnel) : Filtrer par type de contrat (0=PERMANENT, 1=FIXED_TERM, 2=INTERNSHIP, 3=FREELANCE)
  - `category_id` (integer, optionnel) : Filtrer par catégorie d'emploi

**Réponse :**
- Liste paginée d'offres de l'entreprise
- Informations de catégorie incluses
- Les champs `category_id`, `company_id`, `description` et `salary` sont supprimés

### 2. Détail d'une offre du recruteur

**GET /api/v1/recruiter/job-offer/<id>**

Détail complet d'une offre d'emploi de l'entreprise du recruteur.

- **Headers :**
  - `Authorization: Bearer <token>` (requis, permissions recruteur)
- **Paramètres :**
  - `id` (integer) : ID de l'offre

**Réponse :**
- Détail complet de l'offre (y compris salary et description)
- Informations de catégorie
- Les champs `company_id` et `category_id` sont supprimés

### 3. Créer une offre d'emploi

**POST /api/v1/recruiter/job-offer**

Permet à un recruteur de créer une nouvelle offre d'emploi.

- **Headers :**
  - `Authorization: Bearer <token>` (requis, permissions recruteur)
- **Body JSON :**
  - `title` (string) : Titre de l'offre
  - `description` (string) : Description du poste
  - `salary` (number, optionnel) : Salaire proposé
  - `location` (string) : Localisation du poste
  - `contract_type` (integer) : Type de contrat (0=PERMANENT, 1=FIXED_TERM, 2=INTERNSHIP, 3=FREELANCE)
  - `category_id` (integer) : ID de la catégorie d'emploi

**Validation :**
- Tous les champs requis doivent être présents
- Le salaire doit être un nombre (entier ou décimal)
- Le type de contrat doit être valide
- La catégorie doit exister

**Réponse :**
- Message de succès confirmant la création

### 4. Modifier une offre d'emploi

**PUT /api/v1/recruiter/job-offer/<id>**

Permet à un recruteur de modifier une offre d'emploi de son entreprise.

- **Headers :**
  - `Authorization: Bearer <token>` (requis, permissions recruteur)
- **Paramètres :**
  - `id` (integer) : ID de l'offre à modifier
- **Body JSON (optionnel, seuls les champs à modifier) :**
  - `title` (string) : Nouveau titre
  - `description` (string) : Nouvelle description
  - `salary` (number) : Nouveau salaire
  - `location` (string) : Nouvelle localisation
  - `contract_type` (integer) : Nouveau type de contrat
  - `status` (integer) : Nouveau statut (0=ACTIVE, 1=EXPIRED, 2=SUSPENDED)
  - `category_id` (integer) : Nouvelle catégorie

**Validation :**
- Au moins un champ doit être modifié
- Les valeurs modifiées doivent être différentes des valeurs actuelles
- Validation des formats et existence des références

**Réponse :**
- Message de succès confirmant la mise à jour

**Remarques :**
- Si l'offre n'existe pas ou n'est pas active, une erreur est retournée

## Exemples de requêtes

### Routes candidat

#### Liste paginée
```http
GET /api/v1/job-offer?page=1&limit=10
```

#### Liste avec filtres
```http
GET /api/v1/job-offer?page=1&limit=10&contract_type=0&category_id=3
```

#### Détail d'une offre
```http
GET /api/v1/job-offer/42
```

### Routes recruteur

#### Liste des offres du recruteur avec filtres
```http
GET /api/v1/recruiter/job-offer?page=1&limit=5&status=0&contract_type=0&category_id=3
Authorization: Bearer <token>
```

#### Détail d'une offre du recruteur
```http
GET /api/v1/recruiter/job-offer/42
Authorization: Bearer <token>
```

#### Créer une nouvelle offre
```json
POST /api/v1/recruiter/job-offer
Authorization: Bearer <token>
{
  "title": "Développeur Full Stack",
  "description": "Nous recherchons un développeur expérimenté...",
  "salary": 45000,
  "location": "Paris, France",
  "contract_type": 0,
  "category_id": 1
}
```

#### Modifier une offre existante
```json
PUT /api/v1/recruiter/job-offer/42
Authorization: Bearer <token>
{
  "title": "Senior Développeur Full Stack",
  "salary": 50000,
  "status": 0
}
```

## Sécurité

- **Routes candidat** : Publiques, aucune authentification requise
- **Routes recruteur** : Authentification JWT requise avec permissions recruteur
- Les recruteurs ne peuvent voir/modifier que les offres de leur entreprise
- Les données sensibles des entreprises sont masquées dans les réponses publiques


## Statuts et types de contrat

### Statuts d'une offre d'emploi

- **ACTIVE (0)** : Offre visible et consultable
- **EXPIRED (1)** : Offre expirée (non retournée par l’API)
- **SUSPENDED (2)** : Offre suspendue (non retournée par l’API)

### Types de contrat

- **PERMANENT (0)** : CDI
- **FIXED_TERM (1)** : CDD
- **INTERNSHIP (2)** : Stage
- **FREELANCE (3)** : Freelance

Les valeurs numériques sont utilisées en base, mais l’API retourne des labels lisibles (ex : "CDI", "Stage").

---

Pour toute évolution ou ajout de filtres, se référer au code source ou à la documentation à jour.
