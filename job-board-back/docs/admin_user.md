---
label: Admin - Utilisateurs
icon: people
order: 71
---

# Administration des Utilisateurs

Cette section documente les endpoints de gestion des utilisateurs réservés aux administrateurs.

## Sécurité

!!!warning Permissions Administrateur Requises
Toutes les routes de cette section nécessitent :
- Une authentification valide (JWT token)
- Des permissions d'administrateur
!!!

---

## Liste des Utilisateurs

Récupérer la liste paginée de tous les utilisateurs inscrits.

### Endpoint

```
GET /api/v1/admin/user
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
            "address": null,
            "bio": null,
            "company": null,
            "created_at": "2025-10-13 16:02:36",
            "email": "illan@snowsky-dev.com",
            "first_name": "Epitech",
            "id": "5b8fbed6-9477-4c2a-8490-18848ef78fbc",
            "is_admin": true,
            "last_name": "Illan",
            "modified_at": "2025-10-14 09:59:45",
            "phone": "+330101010102",
            "resume": "https://kdrive.infomaniak.com/app/share/939320/6a73489c-41bf-411b-b138-8b8d3f8cf9da"
        },
        {
            "address": "Kremlin",
            "bio": "aa",
            "company": {
                "created_at": "2025-10-14 10:34:03",
                "id": 1,
                "logo": "https://upload.wikimedia.org/wikipedia/commons/f/fe/Epitech_Official_Logo.png",
                "modified_at": "2025-10-14 10:34:03",
                "name": "Epitech",
                "siret": "11111111111111",
                "website": "https://epitech.eu"
            },
            "created_at": "2025-10-09 15:10:48",
            "email": "chris@snowsky-dev.com",
            "first_name": "Chris Emerson",
            "id": "c8171b2c-50c2-481a-bc56-57b230ee7c4b",
            "is_admin": true,
            "last_name": "Kouassi",
            "modified_at": "2025-10-13 12:34:21",
            "phone": "+330101010101",
            "resume": "https://kdrive.infomaniak.com/app/share/939320/6a73489c-41bf-411b-b138-8b8d3f8cf9db"
        }
    ]
}
```

### Notes

- Les utilisateurs sont triés par date de création (plus récent en premier)
- Le champ `password` est exclu de la réponse
- Pour les entreprises associées, les champs `address` et `description` sont exclus
- Les UUIDs sont retournés en format string

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 401 | Non authentifié |
| 403 | Permissions administrateur requises |

---

## Détails d'un Utilisateur

Récupérer les détails complets d'un utilisateur spécifique.

### Endpoint

```
GET /api/v1/admin/user/<user_id>
```

### Headers

```
Cookie: access_token_cookie=<jwt_token>
```

### Paramètres URL

| Paramètre | Type | Description |
|-----------|------|-------------|
| `user_id` | string (UUID) | ID de l'utilisateur (UUID) |

### Réponse Succès (200)

```json
{
    "address": null,
    "bio": null,
    "company_id": null,
    "created_at": "2025-10-13 16:02:36",
    "email": "illan@snowsky-dev.com",
    "first_name": "Epitech",
    "id": "5b8fbed6-9477-4c2a-8490-18848ef78fbc",
    "is_admin": true,
    "last_name": "Illan",
    "modified_at": "2025-10-14 09:59:45",
    "phone": "+330101010102",
    "resume": "https://kdrive.infomaniak.com/app/share/939320/6a73489c-41bf-411b-b138-8b8d3f8cf9da"
}
```

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 401 | Non authentifié |
| 403 | Permissions administrateur requises |
| 404 | Utilisateur non trouvé |

---

## Mettre à Jour un Utilisateur

Mettre à jour les informations d'un utilisateur existant. Les administrateurs peuvent modifier les permissions et le rattachement à une entreprise.

### Endpoint

```
PUT /api/v1/admin/user/<user_id>
```

### Headers

```
Cookie: access_token_cookie=<jwt_token>
Content-Type: application/json
```

### Paramètres URL

| Paramètre | Type | Description |
|-----------|------|-------------|
| `user_id` | string (UUID) | ID de l'utilisateur (UUID) |

### Corps de la Requête

Vous pouvez envoyer uniquement les champs à modifier :

```json
{
  "first_name": "Marie",
  "last_name": "Dubois-Laurent",
  "phone": "+33 6 12 34 56 78",
  "is_admin": false,
  "company_id": 1
}
```

### Champs Modifiables

| Champ | Type | Description |
|-------|------|-------------|
| `email` | string | Email (unique) |
| `first_name` | string | Prénom |
| `last_name` | string | Nom |
| `phone` | string | Téléphone (unique) |
| `address` | string | Adresse complète |
| `bio` | string | Biographie/Description |
| `resume` | string (URL) | URL du CV |
| `is_admin` | boolean | Statut administrateur |
| `company_id` | integer | ID de l'entreprise associée |
| `password` | string | Nouveau mot de passe |

### Réponse Succès (200)

```json
{
  "message": "User updated successfully"
}
```

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 400 | Données invalides |
| 401 | Non authentifié |
| 403 | Permissions administrateur requises |
| 404 | Utilisateur ou entreprise non trouvé |
| 409 | Email ou téléphone déjà utilisé |

!!!info Champs Spéciaux
Les champs `is_admin` et `company_id` ne peuvent être modifiés que par les administrateurs. Les utilisateurs normaux ne peuvent pas modifier ces champs via leur profil.
!!!

---

## Supprimer un Utilisateur

Supprimer définitivement un utilisateur du système.

### Endpoint

```
DELETE /api/v1/admin/user/<user_id>
```

### Headers

```
Cookie: access_token_cookie=<jwt_token>
```

### Paramètres URL

| Paramètre | Type | Description |
|-----------|------|-------------|
| `user_id` | string (UUID) | ID de l'utilisateur (UUID) |

### Réponse Succès (200)

```json
{
  "message": "User deleted successfully"
}
```

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 400 | Tentative de suppression de son propre compte |
| 401 | Non authentifié |
| 403 | Permissions administrateur requises |
| 404 | Utilisateur non trouvé |

!!!danger Auto-suppression Interdite
Un administrateur ne peut pas supprimer son propre compte via cette route. Cette protection évite le verrouillage accidentel du système.
!!!

!!!warning Suppression en Cascade
La suppression d'un utilisateur peut affecter :
- Les candidatures associées
- Les offres d'emploi créées (si recruteur)
- Autres données liées

Assurez-vous de gérer ces dépendances avant la suppression.
!!!

---

## Exemples d'Utilisation

### Lister les Utilisateurs avec Pagination

```javascript
const response = await fetch('http://localhost:5000/api/v1/admin/user?page=1&limit=20', {
  method: 'GET',
  credentials: 'include' // Important pour envoyer les cookies
});

const data = await response.json();
console.log(`${data.count} utilisateurs trouvés`);

// Filtrer les utilisateurs avec entreprise
const withCompany = data.result.filter(user => user.company !== null);
console.log(`${withCompany.length} utilisateurs associés à une entreprise`);
```

### Obtenir les Détails d'un Utilisateur

```javascript
// Utiliser l'UUID de l'utilisateur
const userId = '5b8fbed6-9477-4c2a-8490-18848ef78fbc';

const response = await fetch(`http://localhost:5000/api/v1/admin/user/${userId}`, {
  method: 'GET',
  credentials: 'include' // Important pour envoyer les cookies
});

const user = await response.json();
console.log(`Utilisateur: ${user.first_name} ${user.last_name}`);
console.log(`Email: ${user.email}`);
console.log(`Bio: ${user.bio || 'Non renseignée'}`);
console.log(`Admin: ${user.is_admin ? 'Oui' : 'Non'}`);
```

### Associer un Utilisateur à une Entreprise

```javascript
const userId = '5b8fbed6-9477-4c2a-8490-18848ef78fbc';

const response = await fetch(`http://localhost:5000/api/v1/admin/user/${userId}`, {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json'
  },
  credentials: 'include', // Important pour envoyer les cookies
  body: JSON.stringify({
    company_id: 1
  })
});

const result = await response.json();
console.log('Utilisateur associé à l\'entreprise:', result.message);
```

### Mettre à Jour les Informations d'un Utilisateur

```javascript
const userId = '5b8fbed6-9477-4c2a-8490-18848ef78fbc';

const response = await fetch(`http://localhost:5000/api/v1/admin/user/${userId}`, {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json'
  },
  credentials: 'include', // Important pour envoyer les cookies
  body: JSON.stringify({
    phone: '+33 6 99 88 77 66',
    address: '10 rue de Lyon, 69001 Lyon',
    bio: 'Développeur passionné avec 5 ans d\'expérience'
  })
});

const result = await response.json();
console.log('Mise à jour:', result.message);
```

### Supprimer un Utilisateur

```javascript
const userId = '5b8fbed6-9477-4c2a-8490-18848ef78fbc';
const confirmDelete = confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?');

if (confirmDelete) {
  const response = await fetch(`http://localhost:5000/api/v1/admin/user/${userId}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });

  if (response.ok) {
    const result = await response.json();
    console.log('Utilisateur supprimé:', result.message);
  } else if (response.status === 400) {
    console.error('Impossible de supprimer votre propre compte');
  }
}
```

---

## Cas d'Usage Typiques

### Promouvoir un Utilisateur en Administrateur

```javascript
const userId = '5b8fbed6-9477-4c2a-8490-18848ef78fbc';

await fetch(`http://localhost:5000/api/v1/admin/user/${userId}`, {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json'
  },
  credentials: 'include', // Important pour envoyer les cookies
  body: JSON.stringify({
    is_admin: true
  })
});
```

### Associer un Utilisateur à une Entreprise

```javascript
const userId = '5b8fbed6-9477-4c2a-8490-18848ef78fbc';

await fetch(`http://localhost:5000/api/v1/admin/user/${userId}`, {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json'
  },
  credentials: 'include', // Important pour envoyer les cookies
  body: JSON.stringify({
    company_id: 1
  })
});
```

### Audit des Utilisateurs

Récupérer tous les utilisateurs pour un audit ou des statistiques :

```javascript
let allUsers = [];
let page = 1;
let hasMore = true;

while (hasMore) {
  const response = await fetch(`http://localhost:5000/api/v1/admin/user?page=${page}&limit=100`, {
    credentials: 'include'
  });

  const data = await response.json();
  allUsers = allUsers.concat(data.result);

  // Calculer s'il y a d'autres pages
  const totalPages = Math.ceil(data.count / data.limit);
  hasMore = page < totalPages;
  page++;
}

console.log(`Total: ${allUsers.length} utilisateurs`);

// Statistiques
const admins = allUsers.filter(u => u.is_admin);
const withCompany = allUsers.filter(u => u.company !== null);
console.log(`Administrateurs: ${admins.length}`);
console.log(`Avec entreprise: ${withCompany.length}`);
```
