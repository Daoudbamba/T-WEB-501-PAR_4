# Gestion des candidatures

Cette documentation explique le fonctionnement des routes liées aux candidatures, du point de vue des candidats et des recruteurs.

## Vue d'ensemble

L'API permet aux utilisateurs de candidater à des offres d'emploi, qu'ils soient inscrits ou non. Les candidats peuvent consulter leurs candidatures, et les recruteurs peuvent consulter les candidatures reçues sur leurs offres.

## Routes candidat

### 1. Postuler à une offre

**POST /api/v1/application**

Permet de candidater à une offre d'emploi. Accessible avec ou sans compte utilisateur.

- **Headers :**
  - `Cookie: access_token_cookie=<token>` (optionnel, si utilisateur inscrit)
- **Body JSON :**
  - `job_offer_id` (integer) : ID de l'offre d'emploi
  - `cover_letter` (string, optionnel) : Texte de la lettre de motivation
  - Si utilisateur non inscrit :
    - `personal_info` (object) : Informations personnelles
      - `first_name` (string) : Prénom
      - `last_name` (string) : Nom
      - `email` (string) : Email
      - `phone` (string) : Téléphone
      - `address` (string, optionnel) : Adresse
    - `resume` (string) : URL vers le CV

**Validation :**
- Format email et téléphone validés
- URLs de CV et lettre de motivation validées
- Vérification que l'utilisateur n'a pas déjà candidaté (si inscrit)

**Réponse :**
- Envoi d'un email de confirmation au candidat
- Retourne un message de succès

### 2. Consulter ses candidatures

**GET /api/v1/user/application**

Liste paginée des candidatures de l'utilisateur authentifié.

- **Headers :**
  - `Cookie: access_token_cookie=<token>` (requis)
- **Query parameters :**
  - `page` (integer, défaut: 1) : Numéro de page
  - `limit` (integer, défaut: 10) : Nombre d'éléments par page
  - `status` (integer, optionnel) : Filtrer par statut de candidature

**Réponse :**
- Liste paginée avec informations d'offre (sans description)
- Statut de chaque candidature (converti en chaîne de caractères)
- Date de candidature
- Les champs `candidate_id`, `job_offer_id`, `cover_letter`, `resume` et `personal_info` sont supprimés de la réponse

### 3. Détail d'une candidature

**GET /api/v1/user/application/<id>**

Détail complet d'une candidature spécifique de l'utilisateur.

- **Headers :**
  - `Cookie: access_token_cookie=<token>` (requis)
- **Paramètres :**
  - `id` (integer) : ID de la candidature

**Réponse :**
- Détail complet de la candidature
- Informations de l'offre associée (sans description)
- CV et lettre de motivation
- Statut converti en chaîne de caractères
- Les champs `candidate_id` et `job_offer_id` sont supprimés de la réponse

## Routes recruteur

### 1. Consulter les candidatures reçues

**GET /api/v1/recruiter/application**

Liste paginée des candidatures reçues sur les offres du recruteur.

- **Headers :**
  - `Cookie: access_token_cookie=<token>` (requis, permissions recruteur)
- **Query parameters :**
  - `page` (integer, défaut: 1) : Numéro de page
  - `limit` (integer, défaut: 10) : Nombre d'éléments par page
  - `status` (integer, optionnel) : Filtrer par statut
  - `job_offer_id` (integer, optionnel) : Filtrer par offre spécifique

**Réponse :**
- Liste des candidatures avec informations candidat (nom et email uniquement)
- Informations minimales de l'offre (titre et catégorie, sans description, localisation, salaire, date de publication ni informations de l'entreprise)
- Statut et date de candidature
- Les champs `candidate_id`, `job_offer_id`, `cover_letter`, `resume` et certaines informations personnelles (`address`, `phone`) sont supprimés

### 2. Détail d'une candidature reçue

**GET /api/v1/recruiter/application/<id>**

Détail complet d'une candidature reçue sur une offre du recruteur.

- **Headers :**
  - `Cookie: access_token_cookie=<token>` (requis, permissions recruteur)
- **Paramètres :**
  - `id` (integer) : ID de la candidature

**Réponse :**
- Détail complet de la candidature
- Informations personnelles du candidat
- CV et lettre de motivation
- Informations de l'offre (sans description, localisation, date de publication ni informations de l'entreprise)
- Les champs `candidate_id` et `job_offer_id` sont supprimés

### 3. Mettre à jour le statut d'une candidature

**PUT /api/v1/recruiter/application/<id>**

Permet de modifier le statut d'une candidature reçue.

- **Headers :**
  - `Cookie: access_token_cookie=<token>` (requis, permissions recruteur)
- **Paramètres :**
  - `id` (integer) : ID de la candidature
- **Body JSON :**
  - `status` (integer) : Nouveau statut de la candidature (0=PENDING, 1=ACCEPTED, 2=REJECTED)

**Validation :**
- Le recruteur doit avoir accès à cette candidature (via les offres de son entreprise)
- Le statut doit être différent du statut actuel
- Le statut doit être un entier valide correspondant à ApplicationStatus

**Réponse :**
- Message de succès confirmant la mise à jour



## Statuts de candidature

Les statuts possibles pour une candidature sont :

- **PENDING (0)** : En attente
- **ACCEPTED (1)** : Acceptée
- **REJECTED (2)** : Refusée

Ces valeurs sont utilisées pour filtrer les candidatures via le paramètre `status` dans les endpoints et correspondent à l'enum `ApplicationStatus` du modèle.

## Sécurité et permissions

- **Candidats :** Ne peuvent voir que leurs propres candidatures
- **Recruteurs :** Ne peuvent voir que les candidatures sur leurs offres d'entreprise
- **Validation :** Tous les champs sont validés (formats, URLs, etc.)
- **Doublons :** Un utilisateur inscrit ne peut candidater qu'une fois par offre

## Exemples de requêtes

### Candidater (utilisateur inscrit)
```json
POST /api/v1/application
Cookie: access_token_cookie=<token>
{
  "job_offer_id": 42,
  "cover_letter": "Je suis très motivé par ce poste car..."
}
```

### Candidater (utilisateur non inscrit)
```json
POST /api/v1/application
{
  "job_offer_id": 42,
  "personal_info": {
    "first_name": "Alice",
    "last_name": "Martin", 
    "email": "alice.martin@email.com",
    "phone": "+330123456789",
    "address": "1 rue de la Paix, Paris"
  },
  "resume": "https://drive.google.com/file/cv.pdf",
  "cover_letter": "Je souhaite rejoindre votre entreprise pour..."
}
```

### Consulter ses candidatures
```http
GET /api/v1/user/application?page=1&limit=5&status=1
Cookie: access_token_cookie=<token>
```

### Recruteur : voir candidatures filtrées
```http
GET /api/v1/recruiter/application?job_offer_id=42&status=1
Cookie: access_token_cookie=<token>
```

### Recruteur : mettre à jour le statut d'une candidature
```json
PUT /api/v1/recruiter/application/123
Cookie: access_token_cookie=<token>
{
  "status": 1
}
```
