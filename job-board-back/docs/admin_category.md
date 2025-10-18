---
label: Admin - Catégories
icon: tag
order: 70
---

# Administration des Catégories

Cette section documente les endpoints de gestion des catégories réservés aux administrateurs.

## Sécurité

!!!warning Permissions Administrateur Requises
Toutes les routes de cette section nécessitent :
- Une authentification valide (JWT token)
- Des permissions d'administrateur
!!!

---

## Créer une Catégorie

Créer une nouvelle catégorie de jobs.

### Endpoint

```
POST /api/v1/admin/category
```

### Headers

```
Cookie: access_token_cookie=<jwt_token>
Content-Type: application/json
```

### Corps de la Requête

```json
{
  "name": "Développement Web"
}
```

### Réponse Succès (201)

```json
{
  "message": "Category created successfully"
}
```

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 400 | Données invalides (nom manquant ou invalide) |
| 401 | Non authentifié |
| 403 | Permissions administrateur requises |
| 409 | Une catégorie avec ce nom existe déjà |

---

## Liste des Catégories

Récupérer la liste de toutes les catégories avec pagination.

### Endpoint

```
GET /api/v1/admin/category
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
            "name": "Tech"
        },
        {
            "id": 2,
            "name": "Education"
        }
    ]
}
```

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 401 | Non authentifié |
| 403 | Permissions administrateur requises |

---

## Détails d'une Catégorie

Récupérer les détails d'une catégorie spécifique.

### Endpoint

```
GET /api/v1/admin/category/<id>
```

### Headers

```
Cookie: access_token_cookie=<jwt_token>
```

### Paramètres URL

| Paramètre | Type | Description |
|-----------|------|-------------|
| `id` | integer | ID de la catégorie |

### Réponse Succès (200)

```json
{
    "id": 1,
    "name": "Tech"
}
```

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 401 | Non authentifié |
| 403 | Permissions administrateur requises |
| 404 | Catégorie non trouvée |

---

## Mettre à Jour une Catégorie

Mettre à jour les informations d'une catégorie existante.

### Endpoint

```
PUT /api/v1/admin/category/<id>
```

### Headers

```
Cookie: access_token_cookie=<jwt_token>
Content-Type: application/json
```

### Paramètres URL

| Paramètre | Type | Description |
|-----------|------|-------------|
| `id` | integer | ID de la catégorie |

### Corps de la Requête

```json
{
  "name": "Développement Full Stack"
}
```

### Réponse Succès (200)

```json
{
  "message": "Category updated successfully"
}
```

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 400 | Données invalides |
| 401 | Non authentifié |
| 403 | Permissions administrateur requises |
| 404 | Catégorie non trouvée |
| 409 | Une catégorie avec ce nom existe déjà |

---

## Supprimer une Catégorie

Supprimer une catégorie existante.

### Endpoint

```
DELETE /api/v1/admin/category/<id>
```

### Headers

```
Cookie: access_token_cookie=<jwt_token>
```

### Paramètres URL

| Paramètre | Type | Description |
|-----------|------|-------------|
| `id` | integer | ID de la catégorie |

### Réponse Succès (200)

```json
{
  "message": "Category deleted successfully"
}
```

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 401 | Non authentifié |
| 403 | Permissions administrateur requises |
| 404 | Catégorie non trouvée |
| 409 | Impossible de supprimer (offres d'emploi associées) |

!!!warning Contraintes de Suppression
Une catégorie ne peut pas être supprimée si des offres d'emploi y sont associées. Vous devez d'abord réassigner ou supprimer ces offres.
!!!

---

## Exemples d'Utilisation

### Créer une Catégorie

```javascript
const response = await fetch('http://localhost:5000/api/v1/admin/category', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  credentials: 'include', // Important pour envoyer les cookies
  body: JSON.stringify({
    name: 'Marketing Digital'
  })
});

const result = await response.json();
console.log('Catégorie créée:', result.message);
```

### Lister les Catégories avec Pagination

```javascript
const response = await fetch('http://localhost:5000/api/v1/admin/category?page=1&limit=20', {
  method: 'GET',
  credentials: 'include' // Important pour envoyer les cookies
});

const data = await response.json();
console.log(`${data.count} catégories trouvées`);
```

### Mettre à Jour une Catégorie

```javascript
const response = await fetch('http://localhost:5000/api/v1/admin/category/1', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json'
  },
  credentials: 'include', // Important pour envoyer les cookies
  body: JSON.stringify({
    name: 'Développement Frontend'
  })
});

const result = await response.json();
console.log('Mise à jour:', result.message);
```

### Supprimer une Catégorie

```javascript
const response = await fetch('http://localhost:5000/api/v1/admin/category/1', {
  method: 'DELETE',
  credentials: 'include' // Important pour envoyer les cookies
});

if (response.ok) {
  console.log('Catégorie supprimée avec succès');
}
```
