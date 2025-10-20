---
label: Admin - Candidatures
icon: checklist
order: 68
---

# Administration des Candidatures

Cette section documente les endpoints de gestion des candidatures réservés aux administrateurs. Ces routes permettent une gestion complète (CRUD) de toutes les candidatures du système.

## Sécurité

!!!warning Permissions Administrateur Requises
Toutes les routes de cette section nécessitent :
- Une authentification valide (JWT token)
- Des permissions d'administrateur
!!!

---

## Créer une Candidature

Créer une nouvelle candidature dans le système. Cette route permet aux administrateurs de créer des candidatures manuellement et d'envoyer des notifications optionnelles.

### Endpoint

```
POST /api/v1/admin/application
```

### Headers

```
Cookie: access_token_cookie=<jwt_token>
Content-Type: application/json
```

### Corps de la Requête

**Option 1 : Candidature avec compte utilisateur**

```json
{
  "job_offer_id": 1,
  "candidate_id": "550e8400-e29b-41d4-a716-446655440000",
  "cover_letter": "Je suis très intéressée par ce poste...",
  "send_notification": true
}
```

**Option 2 : Candidature sans compte utilisateur**

```json
{
  "job_offer_id": 1,
  "personal_info": {
    "first_name": "Marie",
    "last_name": "Dubois",
    "email": "marie.dubois@email.com",
    "phone": "+33 6 12 34 56 78",
    "address": "15 rue de la Paix, 75001 Paris"
  },
  "resume": "https://storage.example.com/resumes/marie-dubois.pdf",
  "cover_letter": "Je suis très intéressée par ce poste...",
  "send_notification": true
}
```

### Champs Requis

| Champ | Type | Description |
|-------|------|-------------|
| `job_offer_id` | integer | ID de l'offre d'emploi |

**Si candidature avec compte :**

| Champ | Type | Description |
|-------|------|-------------|
| `candidate_id` | string (UUID) | ID de l'utilisateur (UUID) |

**Si candidature sans compte :**

| Champ | Type | Description |
|-------|------|-------------|
| `personal_info` | object | Informations personnelles du candidat |
| `personal_info.first_name` | string | Prénom |
| `personal_info.last_name` | string | Nom |
| `personal_info.email` | string | Email |
| `personal_info.phone` | string | Téléphone |
| `resume` | string (URL) | URL du CV |

### Champs Optionnels

| Champ | Type | Description |
|-------|------|-------------|
| `personal_info.address` | string | Adresse complète (si candidature sans compte) |
| `cover_letter` | string | Lettre de motivation |
| `send_notification` | boolean | Envoyer une notification email (défaut: false) |

### Réponse Succès (201)

```json
{
  "message": "Application submitted successfully"
}
```

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 400 | Données invalides ou champs requis manquants |
| 401 | Non authentifié |
| 403 | Permissions administrateur requises |
| 404 | Offre d'emploi ou utilisateur non trouvé |
| 409 | Candidature déjà existante pour cet utilisateur/email |

---

## Liste des Candidatures

Récupérer la liste de toutes les candidatures avec pagination.

### Endpoint

```
GET /api/v1/admin/application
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
  "count": 10,
  "limit": 10,
  "page": 1,
  "result": [
    {
      "id": 5,
      "applied_at": "2025-10-10 11:49:11",
      "status": 0,
      "resume": "https://kdrive.infomaniak.com/app/share/939320/6a73489c-41bf-411b-b138-8b8d3f8cf9db",
      "personal_info": {
        "email": "chris@snowsky-dev.com",
        "first_name": "Chris Emerson",
        "last_name": "Kouassi",
        "phone": "+330101010101",
        "address": ""
      },
      "candidate": {
        "id": "c8171b2c-50c2-481a-bc56-57b230ee7c4b",
        "first_name": "Chris Emerson",
        "last_name": "Kouassi"
      },
      "job_offer": {
        "id": 2,
        "title": "Développeur Fullstack",
        "contract_type": 2,
        "category": {
          "id": 1,
          "name": "Tech"
        }
      }
    }
  ]
}
```

### Notes

- Les champs `candidate_id`, `job_offer_id` et `cover_letter` sont exclus de la liste
- Le champ `resume` et `personal_info` complet sont inclus
- La version simplifiée de `job_offer` est incluse (sans description, localisation, etc.)

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 401 | Non authentifié |
| 403 | Permissions administrateur requises |

---

## Détails d'une Candidature

Récupérer les détails complets d'une candidature spécifique.

### Endpoint

```
GET /api/v1/admin/application/<id>
```

### Headers

```
Cookie: access_token_cookie=<jwt_token>
```

### Paramètres URL

| Paramètre | Type | Description |
|-----------|------|-------------|
| `id` | integer | ID de la candidature |

### Réponse Succès (200)

```json
{
    "applied_at": "2025-10-09 16:18:40",
    "candidate": {
        "first_name": "Chris Emerson",
        "id": "c8171b2c-50c2-481a-bc56-57b230ee7c4b",
        "last_name": "Kouassi"
    },
    "cover_letter": "dedee",
    "id": 1,
    "job_offer": {
        "category": {
            "id": 2,
            "name": "Education"
        },
        "contract_type": 3,
        "id": 1,
        "title": "Accompagnateur Pédagogique"
    },
    "personal_info": {
        "address": "",
        "email": "chris@snowsky-dev.com",
        "first_name": "Chris Emerson",
        "last_name": "Kouassi",
        "phone": "+330101010101"
    },
    "resume": "https://kdrive.infomaniak.com/app/share/939320/6a73489c-41bf-411b-b138-8b8d3f8cf9db",
    "status": 0
}
```

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 401 | Non authentifié |
| 403 | Permissions administrateur requises |
| 404 | Candidature non trouvée |

---

## Mettre à Jour une Candidature

Mettre à jour les informations d'une candidature existante, y compris son statut.

### Endpoint

```
PUT /api/v1/admin/application/<id>
```

### Headers

```
Cookie: access_token_cookie=<jwt_token>
Content-Type: application/json
```

### Paramètres URL

| Paramètre | Type | Description |
|-----------|------|-------------|
| `id` | integer | ID de la candidature |

### Corps de la Requête

Vous pouvez envoyer uniquement les champs à modifier :

```json
{
  "status": 1,
}
```

### Champs Modifiables

| Champ | Type | Description |
|-------|------|-------------|
| `candidate_id` | string (UUID) | ID du candidat (si lié à un compte) |
| `status` | integer | Statut (0: En attente, 1: Acceptée, 2: Rejetée) |
| `personal_info` | object | Informations personnelles (si sans compte) |
| `resume` | string (URL) | URL du CV |
| `cover_letter` | string | Lettre de motivation |
| `job_offer_id` | integer | ID de l'offre d'emploi |

### Réponse Succès (200)

```json
{
  "message": "Application updated successfully"
}
```

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 400 | Données invalides |
| 401 | Non authentifié |
| 403 | Permissions administrateur requises |
| 404 | Candidature non trouvée |

!!!info Notifications Automatiques
Lorsque le statut d'une candidature change, une notification email peut être automatiquement envoyée au candidat selon la configuration du système.
!!!

---

## Supprimer une Candidature

Supprimer définitivement une candidature du système.

### Endpoint

```
DELETE /api/v1/admin/application/<id>
```

### Headers

```
Cookie: access_token_cookie=<jwt_token>
```

### Paramètres URL

| Paramètre | Type | Description |
|-----------|------|-------------|
| `id` | integer | ID de la candidature |

### Réponse Succès (200)

```json
{
  "message": "Application deleted successfully"
}
```

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 401 | Non authentifié |
| 403 | Permissions administrateur requises |
| 404 | Candidature non trouvée |

!!!danger Suppression Définitive
La suppression d'une candidature est définitive et ne peut pas être annulée. Toutes les données associées (historique, notes, etc.) seront perdues.
!!!

---

## Statuts de Candidature

| Valeur | Label | Description |
|--------|-------|-------------|
| 0 | En attente | Candidature soumise, en attente de traitement |
| 1 | Acceptée | Candidature acceptée par le recruteur |
| 2 | Rejetée | Candidature rejetée |

---

## Exemples d'Utilisation

### Créer une Candidature avec Compte Utilisateur

```javascript
const response = await fetch('http://localhost:5000/api/v1/admin/application', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  credentials: 'include', // Important pour envoyer les cookies
  body: JSON.stringify({
    job_offer_id: 1,
    candidate_id: '550e8400-e29b-41d4-a716-446655440000',
    cover_letter: 'Candidature créée par l\'administrateur...',
    send_notification: true
  })
});

const result = await response.json();
console.log('Candidature créée:', result.message);
```

### Créer une Candidature sans Compte Utilisateur

```javascript
const response = await fetch('http://localhost:5000/api/v1/admin/application', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  credentials: 'include', // Important pour envoyer les cookies
  body: JSON.stringify({
    job_offer_id: 1,
    personal_info: {
      first_name: 'Sophie',
      last_name: 'Laurent',
      email: 'sophie.laurent@email.com',
      phone: '+33 6 11 22 33 44',
      address: '10 avenue des Champs, 75008 Paris'
    },
    resume: 'https://storage.example.com/resumes/sophie.pdf',
    cover_letter: 'Candidature créée par l\'administrateur...',
    send_notification: true
  })
});

const result = await response.json();
console.log('Candidature créée:', result.message);
```

### Lister Toutes les Candidatures

```javascript
const response = await fetch('http://localhost:5000/api/v1/admin/application?page=1&limit=50', {
  method: 'GET',
  credentials: 'include' // Important pour envoyer les cookies
});

const data = await response.json();
console.log(`${data.pagination.total} candidatures trouvées`);

// Filtrer par statut
const pending = data.applications.filter(app => app.status === 0);
console.log(`${pending.length} candidatures en attente`);
```

### Accepter une Candidature

```javascript
const response = await fetch('http://localhost:5000/api/v1/admin/application/42', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json'
  },
  credentials: 'include', // Important pour envoyer les cookies
  body: JSON.stringify({
    status: 1
  })
});

const result = await response.json();
console.log('Candidature acceptée:', result.message);
```

### Supprimer une Candidature

```javascript
const confirmDelete = confirm('Êtes-vous sûr de vouloir supprimer cette candidature ?');

if (confirmDelete) {
  const response = await fetch('http://localhost:5000/api/v1/admin/application/42', {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });

  if (response.ok) {
    console.log('Candidature supprimée avec succès');
  }
}
```

### Obtenir les Détails Complets

```javascript
const response = await fetch('http://localhost:5000/api/v1/admin/application/42', {
  method: 'GET',
  credentials: 'include' // Important pour envoyer les cookies
});

const application = await response.json();

// Pour candidature avec compte utilisateur
if (application.candidate) {
  console.log('Candidat:', `${application.candidate.first_name} ${application.candidate.last_name}`);
}

// Pour candidature sans compte utilisateur
if (application.personal_info) {
  console.log('Candidat:', `${application.personal_info.first_name} ${application.personal_info.last_name}`);
  console.log('Email:', application.personal_info.email);
  console.log('Téléphone:', application.personal_info.phone);
}

console.log('Offre:', application.job_offer.title);
console.log('Statut:', application.status);
console.log('CV:', application.resume);
console.log('Lettre de motivation:', application.cover_letter);
```
