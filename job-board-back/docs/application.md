# Gestion des candidatures

Cette documentation explique le fonctionnement des routes liées aux candidatures, du point de vue des candidats et des recruteurs.

## Vue d'ensemble

L'API permet aux utilisateurs de candidater à des offres d'emploi, qu'ils soient inscrits ou non. Les candidats peuvent consulter leurs candidatures, et les recruteurs peuvent consulter les candidatures reçues sur leurs offres.

## Routes candidat

### 1. Postuler à une offre

**POST /application**

Permet de candidater à une offre d'emploi. Accessible avec ou sans compte utilisateur.

- **Headers :**
  - `Authorization: Bearer <token>` (optionnel, si utilisateur inscrit)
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

**GET /user/application**

Liste paginée des candidatures de l'utilisateur authentifié.

- **Headers :**
  - `Authorization: Bearer <token>` (requis)
- **Query parameters :**
  - `page` (integer, défaut: 1) : Numéro de page
  - `limit` (integer, défaut: 10) : Nombre d'éléments par page
  - `status` (integer, optionnel) : Filtrer par statut de candidature

**Réponse :**
- Liste paginée avec informations d'offre (sans description)
- Statut de chaque candidature
- Date de candidature

### 3. Détail d'une candidature

**GET /user/application/<id>**

Détail complet d'une candidature spécifique de l'utilisateur.

- **Headers :**
  - `Authorization: Bearer <token>` (requis)
- **Paramètres :**
  - `id` (integer) : ID de la candidature

**Réponse :**
- Détail complet de la candidature
- Informations de l'offre associée
- CV et lettre de motivation

## Routes recruteur

### 1. Consulter les candidatures reçues

**GET /recruiter/application**

Liste paginée des candidatures reçues sur les offres du recruteur.

- **Headers :**
  - `Authorization: Bearer <token>` (requis, permissions recruteur)
- **Query parameters :**
  - `page` (integer, défaut: 1) : Numéro de page
  - `limit` (integer, défaut: 10) : Nombre d'éléments par page
  - `status` (integer, optionnel) : Filtrer par statut
  - `job_offer_id` (integer, optionnel) : Filtrer par offre spécifique

**Réponse :**
- Liste des candidatures avec informations candidat (nom, email uniquement)
- Informations minimales de l'offre (titre, catégorie)
- Statut et date de candidature

### 2. Détail d'une candidature reçue

**GET /recruiter/application/<id>**

Détail complet d'une candidature reçue sur une offre du recruteur.

- **Headers :**
  - `Authorization: Bearer <token>` (requis, permissions recruteur)
- **Paramètres :**
  - `id` (integer) : ID de la candidature

**Réponse :**
- Détail complet de la candidature
- Informations personnelles du candidat
- CV et lettre de motivation
- Informations de l'offre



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
POST /application
Authorization: Bearer <token>
{
  "job_offer_id": 42,
  "cover_letter": "Je suis très motivé par ce poste car..."
}
```

### Candidater (utilisateur non inscrit)
```json
POST /application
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
GET /user/application?page=1&limit=5&status=1
Authorization: Bearer <token>
```

### Recruteur : voir candidatures filtrées
```http
GET /recruiter/application?job_offer_id=42&status=1
Authorization: Bearer <token>
```
