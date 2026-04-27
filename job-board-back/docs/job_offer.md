---
label: Offres d'Emploi
icon: briefcase
order: 88
---

# Offres d'Emploi

Cette documentation explique le fonctionnement des routes liées aux offres d'emploi, du point de vue des candidats (routes publiques) et des recruteurs (routes authentifiées).

---

## Routes Candidat (Publiques)

### Liste des Offres d'Emploi

Retourne une liste paginée des offres d'emploi actives, accessible sans authentification.

#### Endpoint

```
GET /api/v1/job-offer
```

#### Query Parameters

| Paramètre | Type | Défaut | Description |
|-----------|------|--------|-------------|
| `page` | integer | 1 | Numéro de page |
| `limit` | integer | 10 | Nombre d'éléments par page |
| `contract_type` | integer | null | Filtrer par type de contrat (0=PERMANENT, 1=FIXED_TERM, 2=INTERNSHIP, 3=FREELANCE, 4=ALTERNANCE) |
| `category_id` | integer | null | Filtrer par catégorie d'emploi |
| `title` | string | null | Rechercher par titre d'offre (recherche insensible à la casse, partielle) |

#### Réponse Succès (200)

```json
{
  "count": 25,
  "limit": 10,
  "page": 1,
  "result": [
    {
      "id": 1,
      "title": "Développeur Full Stack",
      "location": "Paris, France",
      "contract_type": 0,
      "published_at": "2025-10-15 14:20:00",
      "created_at": "2025-10-15 14:20:00",
      "modified_at": "2025-10-15 14:20:00",
      "company": {
        "id": 1,
        "name": "Epitech",
        "website": "https://epitech.eu",
        "logo": "https://upload.wikimedia.org/wikipedia/commons/f/fe/Epitech_Official_Logo.png"
      },
      "category": {
        "id": 1,
        "name": "Tech"
      }
    }
  ]
}
```

#### Champs Exclus

- `company_id`, `category_id` : Remplacés par les objets complets
- `company.address`, `company.description`, `company.siret` : Informations sensibles masquées
- `description`, `status`, `salary` : Non retournés dans la liste

#### Notes

- Seules les offres avec `status = ACTIVE (0)` sont retournées
- Triées par date de publication (plus récente en premier)
- Les filtres sont optionnels et peuvent être combinés
- La recherche par titre utilise une correspondance partielle (ex: "dev" trouve "Développeur", "développeur senior", etc.)

#### Codes d'Erreur

| Code | Description |
|------|-------------|
| 400 | contract_type invalide |

---

### Détail d'une Offre d'Emploi

Retourne le détail complet d'une offre d'emploi active.

#### Endpoint

```
GET /api/v1/job-offer/<id>
```

#### Paramètres URL

| Paramètre | Type | Description |
|-----------|------|-------------|
| `id` | integer | ID de l'offre d'emploi |

#### Réponse Succès (200)

```json
{
  "id": 1,
  "title": "Développeur Full Stack",
  "description": "Nous recherchons un développeur expérimenté...",
  "location": "Paris, France",
  "salary": 45000,
  "contract_type": 0,
  "published_at": "2025-10-15 14:20:00",
  "created_at": "2025-10-15 14:20:00",
  "modified_at": "2025-10-15 14:20:00",
  "company": {
    "id": 1,
    "name": "Epitech",
    "website": "https://epitech.eu",
    "logo": "https://upload.wikimedia.org/wikipedia/commons/f/fe/Epitech_Official_Logo.png"
  },
  "category": {
    "id": 1,
    "name": "Tech"
  }
}
```

#### Champs Exclus

- `company_id`, `category_id` : Remplacés par les objets complets
- `company.address`, `company.description`, `company.siret`, `company.created_at`, `company.modified_at` : Informations sensibles masquées
- `status` : Non retourné pour les candidats

#### Codes d'Erreur

| Code | Description |
|------|-------------|
| 404 | Offre non trouvée ou non active |

---

## Routes Recruteur (Authentifiées)

!!!warning Authentification Requise
Les routes recruteur nécessitent une authentification valide (JWT via cookie) et des permissions de recruteur (utilisateur associé à une entreprise).
!!!

---

### Liste des Offres du Recruteur

Liste paginée des offres d'emploi de l'entreprise du recruteur authentifié.

#### Endpoint

```
GET /api/v1/recruiter/job-offer
```

#### Headers

```
Cookie: access_token_cookie=<jwt_token>
```

#### Query Parameters

| Paramètre | Type | Défaut | Description |
|-----------|------|--------|-------------|
| `page` | integer | 1 | Numéro de page |
| `limit` | integer | 10 | Nombre d'éléments par page |
| `status` | integer | null | Filtrer par statut (0=ACTIVE, 1=EXPIRED, 2=SUSPENDED) |
| `contract_type` | integer | null | Filtrer par type de contrat |
| `category_id` | integer | null | Filtrer par catégorie |

#### Réponse Succès (200)

```json
{
  "count": 5,
  "limit": 10,
  "page": 1,
  "result": [
    {
      "id": 1,
      "title": "Développeur Full Stack",
      "description": "Nous recherchons...",
      "location": "Paris, France",
      "contract_type": 0,
      "status": 0,
      "published_at": "2025-10-15 14:20:00",
      "created_at": "2025-10-15 14:20:00",
      "modified_at": "2025-10-15 14:20:00",
      "category": {
        "id": 1,
        "name": "Tech"
      }
    }
  ]
}
```

#### Champs Exclus

- `category_id`, `company_id` : Remplacés/supprimés
- `salary` : Non retourné dans la liste

#### Notes

- Le recruteur ne voit que les offres de son entreprise
- Toutes les offres sont retournées (tous statuts confondus) sauf si filtré

#### Codes d'Erreur

| Code | Description |
|------|-------------|
| 401 | Non authentifié |
| 403 | Permissions recruteur requises |

---

### Détail d'une Offre du Recruteur

Détail complet d'une offre d'emploi de l'entreprise du recruteur.

#### Endpoint

```
GET /api/v1/recruiter/job-offer/<id>
```

#### Headers

```
Cookie: access_token_cookie=<jwt_token>
```

#### Paramètres URL

| Paramètre | Type | Description |
|-----------|------|-------------|
| `id` | integer | ID de l'offre |

#### Réponse Succès (200)

```json
{
  "id": 1,
  "title": "Développeur Full Stack",
  "description": "Nous recherchons...",
  "location": "Paris, France",
  "salary": 45000,
  "contract_type": 0,
  "status": 0,
  "published_at": "2025-10-15 14:20:00",
  "created_at": "2025-10-15 14:20:00",
  "modified_at": "2025-10-15 14:20:00",
  "category": {
    "id": 1,
    "name": "Tech"
  }
}
```

#### Champs Exclus

- `company_id`, `category_id` : Remplacés/supprimés

#### Codes d'Erreur

| Code | Description |
|------|-------------|
| 401 | Non authentifié |
| 403 | Permissions recruteur requises |
| 404 | Offre non trouvée ou n'appartient pas à l'entreprise du recruteur |

---

### Créer une Offre d'Emploi

Permet à un recruteur de créer une nouvelle offre d'emploi pour son entreprise.

#### Endpoint

```
POST /api/v1/recruiter/job-offer
```

#### Headers

```
Cookie: access_token_cookie=<jwt_token>
Content-Type: application/json
```

#### Corps de la Requête

```json
{
  "title": "Développeur Full Stack",
  "description": "Nous recherchons un développeur expérimenté...",
  "salary": 45000,
  "location": "Paris, France",
  "contract_type": 0,
  "category_id": 1
}
```

#### Champs Requis

| Champ | Type | Description |
|-------|------|-------------|
| `title` | string | Titre de l'offre |
| `description` | string | Description du poste |
| `salary` | number | Salaire proposé (entier ou décimal) |
| `location` | string | Localisation du poste |
| `contract_type` | integer | Type de contrat (0-3) |
| `category_id` | integer | ID de la catégorie |

#### Réponse Succès (201)

```json
{
  "message": "Job offer created successfully"
}
```

#### Notes

- Le `company_id` est automatiquement défini à partir de l'entreprise du recruteur
- Le `status` est automatiquement défini à ACTIVE (0) par défaut

#### Codes d'Erreur

| Code | Description |
|------|-------------|
| 400 | Champs requis manquants ou invalides |
| 401 | Non authentifié |
| 403 | Permissions recruteur requises |
| 404 | Catégorie non trouvée |

---

### Modifier une Offre d'Emploi

Permet à un recruteur de modifier une offre d'emploi de son entreprise.

#### Endpoint

```
PUT /api/v1/recruiter/job-offer/<id>
```

#### Headers

```
Cookie: access_token_cookie=<jwt_token>
Content-Type: application/json
```

#### Paramètres URL

| Paramètre | Type | Description |
|-----------|------|-------------|
| `id` | integer | ID de l'offre à modifier |

#### Corps de la Requête

Vous pouvez envoyer uniquement les champs à modifier :

```json
{
  "title": "Senior Développeur Full Stack",
  "salary": 50000,
  "status": 0
}
```

#### Champs Modifiables

| Champ | Type | Description |
|-------|------|-------------|
| `title` | string | Nouveau titre |
| `description` | string | Nouvelle description |
| `salary` | number | Nouveau salaire |
| `location` | string | Nouvelle localisation |
| `contract_type` | integer | Nouveau type de contrat (0-3) |
| `status` | integer | Nouveau statut (0=ACTIVE, 1=EXPIRED, 2=SUSPENDED) |
| `category_id` | integer | Nouvelle catégorie |

#### Réponse Succès (200)

```json
{
  "message": "Job offer updated successfully"
}
```

#### Codes d'Erreur

| Code | Description |
|------|-------------|
| 400 | Données invalides ou aucun changement |
| 401 | Non authentifié |
| 403 | Permissions recruteur requises |
| 404 | Offre non trouvée ou n'appartient pas à l'entreprise du recruteur |

---

## Types de Contrat

| Valeur | Label | Description |
|--------|-------|-------------|
| 0 | PERMANENT | CDI (Contrat à Durée Indéterminée) |
| 1 | FIXED_TERM | CDD (Contrat à Durée Déterminée) |
| 2 | INTERNSHIP | Stage |
| 3 | FREELANCE | Freelance/Indépendant |

## Statuts d'Offre

| Valeur | Label | Description |
|--------|-------|-------------|
| 0 | ACTIVE | Offre active et visible publiquement |
| 1 | EXPIRED | Offre expirée (non visible publiquement) |
| 2 | SUSPENDED | Offre suspendue (non visible publiquement) |

---

## Exemples d'Utilisation

### Candidat : Lister les Offres avec Filtres

```javascript
const response = await fetch('http://localhost:5000/api/v1/job-offer?page=1&limit=10&contract_type=0&category_id=1', {
  method: 'GET'
});

const data = await response.json();
console.log(`${data.count} offres trouvées`);
data.result.forEach(offer => {
  console.log(`${offer.title} - ${offer.company.name}`);
});
```

### Candidat : Rechercher des Offres par Titre

```javascript
// Recherche simple par titre
const response = await fetch('http://localhost:5000/api/v1/job-offer?title=développeur', {
  method: 'GET'
});

const data = await response.json();
console.log(`${data.count} offres trouvées pour "développeur"`);
data.result.forEach(offer => {
  console.log(`${offer.title} - ${offer.company.name}`);
});

// Recherche combinée : titre + type de contrat + catégorie
const response2 = await fetch('http://localhost:5000/api/v1/job-offer?title=full%20stack&contract_type=0&category_id=1&page=1&limit=10', {
  method: 'GET'
});

const data2 = await response2.json();
console.log(`${data2.count} offres CDI "full stack" en Tech`);
```

### Candidat : Voir le Détail d'une Offre

```javascript
const response = await fetch('http://localhost:5000/api/v1/job-offer/42', {
  method: 'GET'
});

const offer = await response.json();
console.log('Titre:', offer.title);
console.log('Description:', offer.description);
console.log('Salaire:', offer.salary);
console.log('Entreprise:', offer.company.name);
```

### Recruteur : Lister ses Offres

```javascript
const response = await fetch('http://localhost:5000/api/v1/recruiter/job-offer?page=1&limit=10&status=0', {
  method: 'GET',
  credentials: 'include' // Important pour envoyer les cookies
});

const data = await response.json();
console.log(`${data.count} offres actives`);
```

### Recruteur : Créer une Offre

```javascript
const response = await fetch('http://localhost:5000/api/v1/recruiter/job-offer', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  credentials: 'include', // Important pour envoyer les cookies
  body: JSON.stringify({
    title: 'Développeur Python',
    description: 'Rejoignez notre équipe...',
    salary: 50000,
    location: 'Lyon, France',
    contract_type: 0,
    category_id: 1
  })
});

const result = await response.json();
console.log('Offre créée:', result.message);
```

### Recruteur : Modifier une Offre

```javascript
const response = await fetch('http://localhost:5000/api/v1/recruiter/job-offer/42', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json'
  },
  credentials: 'include', // Important pour envoyer les cookies
  body: JSON.stringify({
    salary: 55000,
    status: 0
  })
});

const result = await response.json();
console.log('Mise à jour:', result.message);
```

---

## Notes Importantes

- **Routes publiques** : Pas d'authentification requise pour consulter les offres
- **Routes recruteur** : Authentification requise avec `credentials: 'include'`
- **Permissions** : Les recruteurs ne peuvent gérer que les offres de leur entreprise
- **Visibilité** : Seules les offres ACTIVE sont visibles publiquement
- **Filtrage** : Les candidats peuvent filtrer par type de contrat, catégorie et titre (recherche textuelle)
- **Recherche** : La recherche par titre est insensible à la casse et effectue une correspondance partielle

---

## Voir Aussi

- [Authentification](/auth) : Inscription et connexion
- [Candidatures](/application) : Postuler à une offre
- [Admin - Offres d'Emploi](/admin_job_offer) : Gestion complète (admin)
