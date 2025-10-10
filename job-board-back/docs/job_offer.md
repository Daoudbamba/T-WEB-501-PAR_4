# Fonctionnement des routes d'offre d'emploi

Cette documentation explique le fonctionnement actuel des routes liées aux offres d'emploi sur l'API JobBoard.

## Endpoints principaux

### 1. Liste des offres d'emploi

**GET /job-offer**

Retourne une liste paginée des offres d'emploi actives.

- **Query parameters :**
  - `page` (integer, défaut: 1) : Numéro de page
  - `limit` (integer, défaut: 10) : Nombre d'éléments par page

**Réponse :**
- Liste paginée d'offres d'emploi
- Pour chaque offre :
  - Informations sur l'entreprise (sauf adresse et description)
  - Catégorie
  - Type de contrat (ex : CDI, CDD)
  - Autres champs utiles

**Remarques :**
- Les offres inactives ne sont pas retournées
- Les champs sensibles ou inutiles sont retirés de la réponse

### 2. Détail d'une offre d'emploi

**GET /job-offer/<id>**

Retourne le détail d'une offre d'emploi active.

- **Paramètres :**
  - `id` (integer) : Identifiant de l'offre

**Réponse :**
- Informations complètes sur l'offre
- Informations sur l'entreprise et la catégorie
- Type de contrat et statut

**Remarques :**
- Si l'offre n'existe pas ou n'est pas active, une erreur est retournée

## Exemples de requêtes

### Liste paginée
```http
GET /job-offer?page=1&limit=10
```

### Détail d'une offre
```http
GET /job-offer/42
```

## Sécurité

- Ces routes sont publiques : aucune authentification requise
- Les données sensibles des entreprises sont masquées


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
