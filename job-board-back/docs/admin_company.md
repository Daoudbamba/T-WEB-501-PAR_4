---
label: Admin - Entreprises
icon: organization
order: 69
---

# Administration des Entreprises

Cette section documente les endpoints de gestion des entreprises réservés aux administrateurs.

## Sécurité

!!!warning Permissions Administrateur Requises
Toutes les routes de cette section nécessitent :
- Une authentification valide (JWT token)
- Des permissions d'administrateur
!!!

---

## Créer une Entreprise

Créer une nouvelle entreprise dans le système.

### Endpoint

```
POST /api/v1/admin/company
```

### Headers

```
Cookie: access_token_cookie=<jwt_token>
Content-Type: application/json
```

### Corps de la Requête

```json
{
  "name": "TechCorp Solutions",
  "address": "123 Tech Street, 75001 Paris, France",
  "siret": "12345678901234",
  "website": "https://techcorp.com",
  "logo": "https://techcorp.com/logo.png",
  "description": "Leader dans les solutions technologiques innovantes"
}
```

### Champs Requis

Tous les champs suivants sont requis lors de la création :

| Champ | Type | Description |
|-------|------|-------------|
| `name` | string | Nom de l'entreprise |
| `address` | string | Adresse complète de l'entreprise |
| `siret` | string | Numéro SIRET (14 chiffres, unique) |
| `website` | string | URL du site web (nullable) |
| `logo` | string | URL du logo (nullable) |
| `description` | string | Description de l'entreprise (nullable) |

### Réponse Succès (201)

```json
{
  "message": "Company created successfully"
}
```

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 400 | Données invalides ou champs requis manquants |
| 401 | Non authentifié |
| 403 | Permissions administrateur requises |
| 409 | Une entreprise avec ce SIRET existe déjà |

---

## Liste des Entreprises

Récupérer la liste de toutes les entreprises avec pagination.

### Endpoint

```
GET /api/v1/admin/company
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
  "count": 2,
  "limit": 10,
  "page": 1,
  "result": [
    {
      "id": 1,
      "name": "Epitech",
      "siret": "12345678901234",
      "website": "https://epitech.eu",
      "logo": "https://upload.wikimedia.org/wikipedia/commons/f/fe/Epitech_Official_Logo.png",
      "created_at": "2025-10-14 10:34:03",
      "modified_at": "2025-10-14 10:34:03"
    },
    {
      "id": 2,
      "name": "Digital Innovations",
      "siret": "98765432109876",
      "website": "https://digitalinno.fr",
      "logo": null,
      "created_at": "2025-10-15 14:20:00",
      "modified_at": "2025-10-15 14:20:00"
    }
  ]
}
```

### Notes

- Les champs `address` et `description` sont exclus de la liste pour alléger la réponse
- Le champ `siret` est inclus dans la liste
- Les informations complètes sont disponibles via l'endpoint de détail (GET /api/v1/admin/company/<id>)

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 401 | Non authentifié |
| 403 | Permissions administrateur requises |

---

## Détails d'une Entreprise

Récupérer les détails complets d'une entreprise spécifique.

### Endpoint

```
GET /api/v1/admin/company/<id>
```

### Headers

```
Cookie: access_token_cookie=<jwt_token>
```

### Paramètres URL

| Paramètre | Type | Description |
|-----------|------|-------------|
| `id` | integer | ID de l'entreprise |

### Réponse Succès (200)

```json
{
  "id": 1,
  "name": "Epitech",
  "address": "123 Tech Street, 75001 Paris",
  "siret": "12345678901234",
  "website": "https://epitech.eu",
  "logo": "https://upload.wikimedia.org/wikipedia/commons/f/fe/Epitech_Official_Logo.png",
  "description": "École d'informatique et de l'expertise informatique",
  "created_at": "2025-10-14 10:34:03",
  "modified_at": "2025-10-14 10:34:03"
}
```

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 401 | Non authentifié |
| 403 | Permissions administrateur requises |
| 404 | Entreprise non trouvée |

---

## Mettre à Jour une Entreprise

Mettre à jour les informations d'une entreprise existante.

### Endpoint

```
PUT /api/v1/admin/company/<id>
```

### Headers

```
Cookie: access_token_cookie=<jwt_token>
Content-Type: application/json
```

### Paramètres URL

| Paramètre | Type | Description |
|-----------|------|-------------|
| `id` | integer | ID de l'entreprise |

### Corps de la Requête

Vous pouvez envoyer uniquement les champs à modifier :

```json
{
  "description": "Leader mondial dans les solutions technologiques",
  "website": "https://new-website.com"
}
```

### Champs Modifiables

| Champ | Type | Description |
|-------|------|-------------|
| `name` | string | Nom de l'entreprise |
| `address` | string | Adresse complète |
| `siret` | string | Numéro SIRET (unique) |
| `website` | string | URL du site web |
| `logo` | string | URL du logo |
| `description` | string | Description de l'entreprise |

### Réponse Succès (200)

```json
{
  "message": "Company updated successfully"
}
```

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 400 | Données invalides |
| 401 | Non authentifié |
| 403 | Permissions administrateur requises |
| 404 | Entreprise non trouvée |
| 409 | Une entreprise avec ce SIRET existe déjà |

---

## Supprimer une Entreprise

Supprimer une entreprise existante.

### Endpoint

```
DELETE /api/v1/admin/company/<id>
```

### Headers

```
Cookie: access_token_cookie=<jwt_token>
```

### Paramètres URL

| Paramètre | Type | Description |
|-----------|------|-------------|
| `id` | integer | ID de l'entreprise |

### Réponse Succès (200)

```json
{
  "message": "Company deleted successfully"
}
```

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 401 | Non authentifié |
| 403 | Permissions administrateur requises |
| 404 | Entreprise non trouvée |
| 409 | Impossible de supprimer (recruteurs ou offres associés) |

!!!warning Contraintes de Suppression
Une entreprise ne peut pas être supprimée si :
- Des recruteurs y sont associés
- Des offres d'emploi y sont liées

Vous devez d'abord réassigner ou supprimer ces éléments.
!!!

---

## Exemples d'Utilisation

### Créer une Entreprise

```javascript
const response = await fetch('http://localhost:5000/api/v1/admin/company', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  credentials: 'include', // Important pour envoyer les cookies
  body: JSON.stringify({
    name: 'StartupXYZ',
    address: '10 rue de la Tech, 75001 Paris',
    siret: '98765432109876',
    website: 'https://startupxyz.com',
    logo: 'https://startupxyz.com/logo.png',
    description: 'Startup innovante dans la FinTech'
  })
});

const result = await response.json();
console.log('Entreprise créée:', result.message);
```

### Lister les Entreprises avec Pagination

```javascript
const response = await fetch('http://localhost:5000/api/v1/admin/company?page=1&limit=20', {
  method: 'GET',
  credentials: 'include' // Important pour envoyer les cookies
});

const data = await response.json();
console.log(`${data.count} entreprises trouvées`);
data.result.forEach(company => {
  console.log(`${company.name} - Logo: ${company.logo || 'Aucun'}`);
});
```

### Mettre à Jour une Entreprise

```javascript
const response = await fetch('http://localhost:5000/api/v1/admin/company/1', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json'
  },
  credentials: 'include', // Important pour envoyer les cookies
  body: JSON.stringify({
    logo: 'https://newlogo.com/logo.png',
    website: 'https://new-website.com'
  })
});

const result = await response.json();
console.log('Mise à jour:', result.message);
```

### Supprimer une Entreprise

```javascript
const response = await fetch('http://localhost:5000/api/v1/admin/company/1', {
  method: 'DELETE',
  credentials: 'include' // Important pour envoyer les cookies
});

if (response.ok) {
  const result = await response.json();
  console.log('Entreprise supprimée:', result.message);
} else {
  const error = await response.json();
  console.error('Erreur:', error.message);
}
```
