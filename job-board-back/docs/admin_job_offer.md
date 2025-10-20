---
label: Admin - Offres d'Emploi
icon: briefcase
order: 67
---

# Administration des Offres d'Emploi

Cette section documente les endpoints de gestion des offres d'emploi réservés aux administrateurs. Ces routes permettent une gestion complète (CRUD) de toutes les offres d'emploi du système.

## Sécurité

!!!warning Permissions Administrateur Requises
Toutes les routes de cette section nécessitent :
- Une authentification valide (JWT token via cookie)
- Des permissions d'administrateur
!!!

---

## Créer une Offre d'Emploi

Créer une nouvelle offre d'emploi dans le système. Les administrateurs peuvent créer des offres pour n'importe quelle entreprise.

### Endpoint

```
POST /api/v1/admin/job-offer
```

### Headers

```
Cookie: access_token_cookie=<jwt_token>
Content-Type: application/json
```

### Corps de la Requête

```json
{
  "title": "Développeur Full Stack Senior",
  "description": "Nous recherchons un développeur expérimenté pour rejoindre notre équipe...",
  "salary": 55000,
  "location": "Paris, France",
  "contract_type": 0,
  "category_id": 1,
  "company_id": 1,
  "status": 0
}
```

### Champs Requis

| Champ | Type | Description |
|-------|------|-------------|
| `title` | string | Titre de l'offre |
| `description` | string | Description détaillée du poste |
| `location` | string | Localisation du poste |
| `contract_type` | integer | Type de contrat (0=PERMANENT, 1=FIXED_TERM, 2=INTERNSHIP, 3=FREELANCE) |
| `category_id` | integer | ID de la catégorie d'emploi |
| `company_id` | integer | ID de l'entreprise |

### Champs Optionnels

| Champ | Type | Description |
|-------|------|-------------|
| `salary` | number | Salaire proposé (entier ou décimal) |
| `status` | integer | Statut de l'offre (0=ACTIVE, 1=EXPIRED, 2=SUSPENDED, défaut: 0) |

### Réponse Succès (201)

```json
{
  "message": "Job offer created successfully"
}
```

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 400 | Données invalides ou champs requis manquants |
| 401 | Non authentifié |
| 403 | Permissions administrateur requises |
| 404 | Entreprise ou catégorie non trouvée |

---

## Liste de Toutes les Offres d'Emploi

Récupérer la liste paginée de toutes les offres d'emploi du système (tous statuts confondus).

### Endpoint

```
GET /api/v1/admin/job-offer
```

### Headers

```
Cookie: access_token_cookie=<jwt_token>
```

### Paramètres Query

| Paramètre | Type | Défaut | Description |
|-----------|------|--------|-------------|
| `page` | integer | 1 | Numéro de la page |
| `limit` | integer | 10 | Nombre d'éléments par page |

### Réponse Succès (200)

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
      "salary": 45000,
      "contract_type": 0,
      "status": 0,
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

### Notes

- Les offres sont triées par date de publication (plus récente en premier)
- Les champs `description`, `company_id` et `category_id` sont exclus de la liste
- Les champs `address`, `description`, `siret`, `created_at` et `modified_at` de l'entreprise sont masqués
- Toutes les offres sont retournées, quel que soit leur statut

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 401 | Non authentifié |
| 403 | Permissions administrateur requises |

---

## Détails d'une Offre d'Emploi

Récupérer les détails complets d'une offre d'emploi spécifique.

### Endpoint

```
GET /api/v1/admin/job-offer/<id>
```

### Headers

```
Cookie: access_token_cookie=<jwt_token>
```

### Paramètres URL

| Paramètre | Type | Description |
|-----------|------|-------------|
| `id` | integer | ID de l'offre d'emploi |

### Réponse Succès (200)

```json
{
  "id": 1,
  "title": "Développeur Full Stack",
  "description": "Nous recherchons un développeur expérimenté...",
  "location": "Paris, France",
  "salary": 45000,
  "contract_type": 0,
  "status": 0,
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

### Notes

- Les champs `company_id` et `category_id` sont exclus
- Les champs `address`, `description`, `siret`, `created_at` et `modified_at` de l'entreprise sont masqués
- Les administrateurs peuvent voir toutes les offres, quel que soit leur statut

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 401 | Non authentifié |
| 403 | Permissions administrateur requises |
| 404 | Offre d'emploi non trouvée |

---

## Mettre à Jour une Offre d'Emploi

Mettre à jour les informations d'une offre d'emploi existante.

### Endpoint

```
PUT /api/v1/admin/job-offer/<id>
```

### Headers

```
Cookie: access_token_cookie=<jwt_token>
Content-Type: application/json
```

### Paramètres URL

| Paramètre | Type | Description |
|-----------|------|-------------|
| `id` | integer | ID de l'offre d'emploi |

### Corps de la Requête

Vous pouvez envoyer uniquement les champs à modifier :

```json
{
  "title": "Senior Développeur Full Stack",
  "salary": 60000,
  "status": 0,
  "description": "Description mise à jour..."
}
```

### Champs Modifiables

| Champ | Type | Description |
|-------|------|-------------|
| `title` | string | Titre de l'offre |
| `description` | string | Description du poste |
| `salary` | number | Salaire proposé |
| `location` | string | Localisation |
| `contract_type` | integer | Type de contrat (0-3) |
| `category_id` | integer | ID de la catégorie |
| `company_id` | integer | ID de l'entreprise |
| `status` | integer | Statut (0=ACTIVE, 1=EXPIRED, 2=SUSPENDED) |

### Réponse Succès (200)

```json
{
  "message": "Job offer updated successfully"
}
```

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 400 | Données invalides |
| 401 | Non authentifié |
| 403 | Permissions administrateur requises |
| 404 | Offre d'emploi, entreprise ou catégorie non trouvée |

---

## Supprimer une Offre d'Emploi

Supprimer définitivement une offre d'emploi du système.

### Endpoint

```
DELETE /api/v1/admin/job-offer/<id>
```

### Headers

```
Cookie: access_token_cookie=<jwt_token>
```

### Paramètres URL

| Paramètre | Type | Description |
|-----------|------|-------------|
| `id` | integer | ID de l'offre d'emploi |

### Réponse Succès (200)

```json
{
  "message": "Job offer deleted successfully"
}
```

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 401 | Non authentifié |
| 403 | Permissions administrateur requises |
| 404 | Offre d'emploi non trouvée |

!!!danger Suppression en Cascade
La suppression d'une offre d'emploi supprimera également toutes les candidatures associées. Assurez-vous de bien comprendre les conséquences avant de supprimer une offre.
!!!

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
| 1 | EXPIRED | Offre expirée |
| 2 | SUSPENDED | Offre suspendue temporairement |

---

## Exemples d'Utilisation

### Créer une Offre d'Emploi

```javascript
const response = await fetch('http://localhost:5000/api/v1/admin/job-offer', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  credentials: 'include', // Important pour envoyer les cookies
  body: JSON.stringify({
    title: 'Développeur Python',
    description: 'Rejoignez notre équipe de développement backend...',
    salary: 50000,
    location: 'Lyon, France',
    contract_type: 0,
    category_id: 1,
    company_id: 1,
    status: 0
  })
});

const result = await response.json();
console.log('Offre créée:', result.message);
```

### Lister Toutes les Offres

```javascript
const response = await fetch('http://localhost:5000/api/v1/admin/job-offer?page=1&limit=20', {
  method: 'GET',
  credentials: 'include' // Important pour envoyer les cookies
});

const data = await response.json();
console.log(`${data.count} offres trouvées`);

// Filtrer par statut
const activeOffers = data.result.filter(offer => offer.status === 0);
console.log(`${activeOffers.length} offres actives`);
```

### Obtenir les Détails d'une Offre

```javascript
const response = await fetch('http://localhost:5000/api/v1/admin/job-offer/42', {
  method: 'GET',
  credentials: 'include' // Important pour envoyer les cookies
});

const offer = await response.json();
console.log('Offre:', offer.title);
console.log('Entreprise:', offer.company.name);
console.log('Statut:', offer.status);
```

### Mettre à Jour une Offre

```javascript
const response = await fetch('http://localhost:5000/api/v1/admin/job-offer/42', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json'
  },
  credentials: 'include', // Important pour envoyer les cookies
  body: JSON.stringify({
    salary: 55000,
    status: 0,
    title: 'Senior Développeur Python'
  })
});

const result = await response.json();
console.log('Mise à jour:', result.message);
```

### Suspendre une Offre

```javascript
const response = await fetch('http://localhost:5000/api/v1/admin/job-offer/42', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json'
  },
  credentials: 'include', // Important pour envoyer les cookies
  body: JSON.stringify({
    status: 2  // SUSPENDED
  })
});

const result = await response.json();
console.log('Offre suspendue:', result.message);
```

### Supprimer une Offre

```javascript
const confirmDelete = confirm('Êtes-vous sûr de vouloir supprimer cette offre ? Toutes les candidatures associées seront également supprimées.');

if (confirmDelete) {
  const response = await fetch('http://localhost:5000/api/v1/admin/job-offer/42', {
    method: 'DELETE',
    credentials: 'include' // Important pour envoyer les cookies
  });

  if (response.ok) {
    const result = await response.json();
    console.log('Offre supprimée:', result.message);
  }
}
```

---

## Cas d'Usage Typiques

### Créer une Offre pour une Nouvelle Entreprise

```javascript
// 1. Créer l'entreprise d'abord
const companyResponse = await fetch('http://localhost:5000/api/v1/admin/company', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  credentials: 'include',
  body: JSON.stringify({
    name: 'StartupXYZ',
    address: '10 rue de la Tech, 75001 Paris',
    siret: '98765432109876',
    website: 'https://startupxyz.com'
  })
});

// 2. Créer l'offre
const offerResponse = await fetch('http://localhost:5000/api/v1/admin/job-offer', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  credentials: 'include',
  body: JSON.stringify({
    title: 'CTO',
    description: 'Nous recherchons notre premier CTO...',
    location: 'Paris, France',
    contract_type: 0,
    category_id: 1,
    company_id: 1,  // ID de l'entreprise créée
    salary: 80000
  })
});
```

### Audit des Offres d'Emploi

```javascript
let allOffers = [];
let page = 1;
let hasMore = true;

while (hasMore) {
  const response = await fetch(`http://localhost:5000/api/v1/admin/job-offer?page=${page}&limit=100`, {
    credentials: 'include'
  });

  const data = await response.json();
  allOffers = allOffers.concat(data.result);

  const totalPages = Math.ceil(data.count / data.limit);
  hasMore = page < totalPages;
  page++;
}

console.log(`Total: ${allOffers.length} offres`);

// Statistiques
const activeOffers = allOffers.filter(o => o.status === 0);
const expiredOffers = allOffers.filter(o => o.status === 1);
const suspendedOffers = allOffers.filter(o => o.status === 2);

console.log(`Actives: ${activeOffers.length}`);
console.log(`Expirées: ${expiredOffers.length}`);
console.log(`Suspendues: ${suspendedOffers.length}`);
```

---

## Notes Importantes

- **Authentification** : Toujours utiliser `credentials: 'include'` dans les requêtes fetch pour envoyer les cookies
- Les administrateurs peuvent créer des offres pour n'importe quelle entreprise
- Contrairement aux recruteurs, les administrateurs peuvent voir et modifier toutes les offres
- La suppression d'une offre supprime également toutes les candidatures associées
- Les administrateurs peuvent changer le statut d'une offre à tout moment
- Le champ `company_id` peut être modifié pour réassigner une offre à une autre entreprise

---

## Voir Aussi

- [Offres d'Emploi - Candidat](/job_offer) : Routes publiques pour consulter les offres
- [Offres d'Emploi - Recruteur](/job_offer) : Routes pour les recruteurs
- [Admin - Entreprises](/admin_company) : Gestion des entreprises
- [Admin - Catégories](/admin_category) : Gestion des catégories
