---
label: Candidatures
icon: checklist
order: 87
---

# Gestion des Candidatures

Cette documentation explique le fonctionnement des routes liées aux candidatures, du point de vue des candidats (routes publiques/authentifiées) et des recruteurs (routes authentifiées).

---

## Routes Candidat

### Postuler à une Offre

Permet de candidater à une offre d'emploi, avec ou sans compte utilisateur.

#### Endpoint

```
POST /api/v1/application
```

#### Headers

```
Cookie: access_token_cookie=<jwt_token> (optionnel, si utilisateur inscrit)
Content-Type: application/json
```

#### Corps de la Requête - Utilisateur Inscrit

```json
{
  "job_offer_id": 1,
  "cover_letter": "Je suis très motivé par ce poste car..."
}
```

#### Corps de la Requête - Utilisateur Non Inscrit

```json
{
  "job_offer_id": 1,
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

#### Champs Requis

**Pour utilisateur inscrit :**
- `job_offer_id` (integer) : ID de l'offre

**Pour utilisateur non inscrit :**
- `job_offer_id` (integer) : ID de l'offre
- `personal_info.first_name` (string) : Prénom
- `personal_info.last_name` (string) : Nom
- `personal_info.email` (string) : Email
- `personal_info.phone` (string) : Téléphone
- `resume` (string URL) : URL du CV

#### Champs Optionnels

- `cover_letter` (string) : Lettre de motivation
- `personal_info.address` (string) : Adresse (pour utilisateur non inscrit)

#### Réponse Succès (201)

```json
{
  "message": "Application submitted successfully"
}
```

#### Notes

- Un email de confirmation est envoyé au candidat
- Les utilisateurs inscrits ne peuvent candidater qu'une fois par offre
- Les informations personnelles sont automatiquement récupérées pour les utilisateurs inscrits

#### Codes d'Erreur

| Code | Description |
|------|-------------|
| 400 | Champs manquants ou format invalide |
| 404 | Offre d'emploi non trouvée |
| 409 | Candidature déjà existante (utilisateur inscrit uniquement) |

---

### Consulter ses Candidatures

Liste paginée des candidatures de l'utilisateur authentifié.

#### Endpoint

```
GET /api/v1/user/application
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
| `status` | integer | null | Filtrer par statut (0=PENDING, 1=ACCEPTED, 2=REJECTED) |

#### Réponse Succès (200)

```json
{
  "count": 5,
  "limit": 10,
  "page": 1,
  "result": [
    {
      "id": 1,
      "applied_at": "2025-10-09 16:18:40",
      "status": 0,
      "job_offer": {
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
          "logo": "https://..."
        },
        "category": {
          "id": 1,
          "name": "Tech"
        }
      }
    }
  ]
}
```

#### Champs Exclus

- `candidate_id`, `job_offer_id` : Remplacés/supprimés
- `cover_letter`, `resume`, `personal_info` : Non retournés dans la liste
- `job_offer.description` : Non retourné

#### Codes d'Erreur

| Code | Description |
|------|-------------|
| 401 | Non authentifié |

---

### Détail d'une Candidature

Détail complet d'une candidature spécifique de l'utilisateur.

#### Endpoint

```
GET /api/v1/user/application/<id>
```

#### Headers

```
Cookie: access_token_cookie=<jwt_token>
```

#### Paramètres URL

| Paramètre | Type | Description |
|-----------|------|-------------|
| `id` | integer | ID de la candidature |

#### Réponse Succès (200)

```json
{
  "id": 1,
  "applied_at": "2025-10-09 16:18:40",
  "status": 0,
  "cover_letter": "dedee",
  "resume": "https://kdrive.infomaniak.com/app/share/939320/6a73489c-41bf-411b-b138-8b8d3f8cf9db",
  "personal_info": {
    "email": "chris@snowsky-dev.com",
    "first_name": "Chris Emerson",
    "last_name": "Kouassi",
    "phone": "+330101010101",
    "address": ""
  },
  "job_offer": {
    "id": 1,
    "title": "Accompagnateur Pédagogique",
    "location": "Paris, France",
    "contract_type": 3,
    "published_at": "2025-10-15 14:20:00",
    "created_at": "2025-10-15 14:20:00",
    "modified_at": "2025-10-15 14:20:00",
    "company": {
      "id": 1,
      "name": "Epitech",
      "website": "https://epitech.eu",
      "logo": "https://..."
    },
    "category": {
      "id": 2,
      "name": "Education"
    }
  }
}
```

#### Champs Exclus

- `candidate_id`, `job_offer_id` : Supprimés
- `job_offer.description` : Non retourné

#### Codes d'Erreur

| Code | Description |
|------|-------------|
| 401 | Non authentifié |
| 404 | Candidature non trouvée ou n'appartient pas à l'utilisateur |

---

## Routes Recruteur

!!!warning Authentification et Permissions Requises
Les routes recruteur nécessitent une authentification valide (JWT via cookie) et des permissions de recruteur (utilisateur associé à une entreprise).
!!!

---

### Consulter les Candidatures Reçues

Liste paginée des candidatures reçues sur les offres du recruteur.

#### Endpoint

```
GET /api/v1/recruiter/application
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
| `status` | integer | null | Filtrer par statut |
| `job_offer_id` | integer | null | Filtrer par offre spécifique |

#### Réponse Succès (200)

```json
{
  "count": 10,
  "limit": 10,
  "page": 1,
  "result": [
    {
      "id": 1,
      "applied_at": "2025-10-09 16:18:40",
      "status": 0,
      "personal_info": {
        "email": "chris@snowsky-dev.com",
        "first_name": "Chris Emerson",
        "last_name": "Kouassi"
      },
      "job_offer": {
        "id": 1,
        "title": "Accompagnateur Pédagogique",
        "contract_type": 3,
        "category": {
          "id": 2,
          "name": "Education"
        }
      }
    }
  ]
}
```

#### Champs Exclus

- `candidate_id`, `job_offer_id` : Supprimés
- `cover_letter`, `resume` : Non retournés dans la liste
- `personal_info.address`, `personal_info.phone` : Masqués dans la liste

#### Codes d'Erreur

| Code | Description |
|------|-------------|
| 401 | Non authentifié |
| 403 | Permissions recruteur requises |

---

### Détail d'une Candidature Reçue

Détail complet d'une candidature reçue sur une offre du recruteur.

#### Endpoint

```
GET /api/v1/recruiter/application/<id>
```

#### Headers

```
Cookie: access_token_cookie=<jwt_token>
```

#### Paramètres URL

| Paramètre | Type | Description |
|-----------|------|-------------|
| `id` | integer | ID de la candidature |

#### Réponse Succès (200)

```json
{
  "id": 1,
  "applied_at": "2025-10-09 16:18:40",
  "status": 0,
  "cover_letter": "dedee",
  "resume": "https://kdrive.infomaniak.com/app/share/939320/6a73489c-41bf-411b-b138-8b8d3f8cf9db",
  "personal_info": {
    "email": "chris@snowsky-dev.com",
    "first_name": "Chris Emerson",
    "last_name": "Kouassi",
    "phone": "+330101010101",
    "address": ""
  },
  "job_offer": {
    "id": 1,
    "title": "Accompagnateur Pédagogique",
    "contract_type": 3,
    "category": {
      "id": 2,
      "name": "Education"
    }
  }
}
```

#### Champs Exclus

- `candidate_id`, `job_offer_id` : Supprimés

#### Codes d'Erreur

| Code | Description |
|------|-------------|
| 401 | Non authentifié |
| 403 | Permissions recruteur requises |
| 404 | Candidature non trouvée ou n'appartient pas aux offres du recruteur |

---

### Mettre à Jour le Statut d'une Candidature

Permet de modifier le statut d'une candidature reçue.

#### Endpoint

```
PUT /api/v1/recruiter/application/<id>
```

#### Headers

```
Cookie: access_token_cookie=<jwt_token>
Content-Type: application/json
```

#### Paramètres URL

| Paramètre | Type | Description |
|-----------|------|-------------|
| `id` | integer | ID de la candidature |

#### Corps de la Requête

```json
{
  "status": 1
}
```

#### Champs Requis

| Champ | Type | Description |
|-------|------|-------------|
| `status` | integer | Nouveau statut (0=PENDING, 1=ACCEPTED, 2=REJECTED) |

#### Réponse Succès (200)

```json
{
  "message": "Application status updated successfully"
}
```

#### Codes d'Erreur

| Code | Description |
|------|-------------|
| 400 | Statut manquant, invalide ou identique au statut actuel |
| 401 | Non authentifié |
| 403 | Permissions recruteur requises |
| 404 | Candidature non trouvée ou n'appartient pas aux offres du recruteur |

---

## Statuts de Candidature

| Valeur | Label | Description |
|--------|-------|-------------|
| 0 | PENDING | En attente de traitement |
| 1 | ACCEPTED | Acceptée par le recruteur |
| 2 | REJECTED | Refusée |

---

## Exemples d'Utilisation

### Candidat Inscrit : Postuler

```javascript
const response = await fetch('http://localhost:5000/api/v1/application', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  credentials: 'include',
  body: JSON.stringify({
    job_offer_id: 42,
    cover_letter: 'Je suis très motivé...'
  })
});

const result = await response.json();
console.log(result.message);
```

### Candidat Non Inscrit : Postuler

```javascript
const response = await fetch('http://localhost:5000/api/v1/application', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    job_offer_id: 42,
    personal_info: {
      first_name: 'Alice',
      last_name: 'Martin',
      email: 'alice.martin@email.com',
      phone: '+330123456789'
    },
    resume: 'https://drive.google.com/file/cv.pdf',
    cover_letter: 'Je souhaite rejoindre...'
  })
});
```

### Candidat : Consulter ses Candidatures

```javascript
const response = await fetch('http://localhost:5000/api/v1/user/application?page=1&limit=5', {
  method: 'GET',
  credentials: 'include'
});

const data = await response.json();
console.log(`${data.count} candidatures`);
```

### Recruteur : Voir les Candidatures Reçues

```javascript
const response = await fetch('http://localhost:5000/api/v1/recruiter/application?job_offer_id=42&status=0', {
  method: 'GET',
  credentials: 'include'
});

const data = await response.json();
console.log(`${data.count} candidatures en attente`);
```

### Recruteur : Accepter une Candidature

```javascript
const response = await fetch('http://localhost:5000/api/v1/recruiter/application/123', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json'
  },
  credentials: 'include',
  body: JSON.stringify({
    status: 1
  })
});

const result = await response.json();
console.log('Candidature acceptée:', result.message);
```

---

## Notes Importantes

- **Utilisateurs inscrits** : Informations automatiquement récupérées du profil
- **Utilisateurs non inscrits** : Doivent fournir toutes les informations personnelles
- **Email de confirmation** : Envoyé automatiquement après candidature
- **Doublons** : Les utilisateurs inscrits ne peuvent candidater qu'une fois par offre
- **Permissions** : Les recruteurs ne voient que les candidatures sur leurs offres

---

## Voir Aussi

- [Authentification](/auth) : Inscription et connexion
- [Offres d'Emploi](/job_offer) : Consulter les offres
- [Admin - Candidatures](/admin_application) : Gestion complète (admin)
