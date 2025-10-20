---
label: Compte Utilisateur
icon: person
order: 90
---

# Gestion du Compte Utilisateur

Cette section explique comment un utilisateur peut gérer son compte sur l'API JobBoard : consulter et modifier son profil, ainsi que changer son mot de passe.

## Sécurité

!!!success Authentification JWT via Cookie
Toutes les routes de cette section (sauf réinitialisation de mot de passe) nécessitent une authentification valide via le cookie `access_token_cookie`.
!!!

---

## Consulter son Profil

Permet à l'utilisateur authentifié de récupérer les informations de son profil.

### Endpoint

```
GET /api/v1/profile
```

### Headers

```
Cookie: access_token_cookie=<jwt_token>
```

### Réponse Succès (200)

```json
{
  "id": "c8171b2c-50c2-481a-bc56-57b230ee7c4b",
  "email": "user@example.com",
  "phone": "+330601020304",
  "first_name": "Jean",
  "last_name": "Dupont",
  "bio": "Développeur Full Stack passionné",
  "address": "123 rue de Paris, 75001 Paris",
  "resume": "https://moncv.com/jean-dupont.pdf",
  "is_admin": false,
  "created_at": "2025-10-09 15:10:48",
  "modified_at": "2025-10-13 12:34:21",
  "company": null
}
```

### Structure de Réponse

| Champ | Type | Description |
|-------|------|-------------|
| `id` | string (UUID) | ID unique de l'utilisateur |
| `email` | string | Adresse email |
| `phone` | string | Numéro de téléphone |
| `first_name` | string | Prénom |
| `last_name` | string | Nom |
| `bio` | string | Biographie/Description |
| `address` | string | Adresse complète |
| `resume` | string (URL) | URL du CV |
| `is_admin` | boolean | Indique si l'utilisateur est administrateur |
| `created_at` | string | Date de création du compte |
| `modified_at` | string | Date de dernière modification |
| `company` | object/null | Informations de l'entreprise (si recruteur) |

### Notes

- Le champ `password` est toujours exclu de la réponse
- Le champ `company_id` est exclu et remplacé par l'objet `company` complet (si applicable)
- Si l'utilisateur est associé à une entreprise, certains champs sensibles de l'entreprise sont masqués (`address`, `description`, `siret`)

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 401 | Non authentifié ou token invalide |
| 404 | Utilisateur non trouvé |

---

## Modifier son Profil

Permet à l'utilisateur de modifier ses informations personnelles.

### Endpoint

```
PUT /api/v1/profile
```

### Headers

```
Cookie: access_token_cookie=<jwt_token>
Content-Type: application/json
```

### Corps de la Requête

Vous pouvez envoyer uniquement les champs à modifier :

```json
{
  "phone": "+330601020304",
  "bio": "Développeur passionné avec 10 ans d'expérience",
  "resume": "https://moncv.com/jean-dupont.pdf"
}
```

### Champs Modifiables

| Champ | Type | Description |
|-------|------|-------------|
| `email` | string | Adresse email (unique, format validé) |
| `phone` | string | Numéro de téléphone (unique, doit commencer par +) |
| `first_name` | string | Prénom (format validé) |
| `last_name` | string | Nom (format validé) |
| `bio` | string | Biographie/Description |
| `address` | string | Adresse complète |
| `resume` | string (URL) | URL du CV (format validé) |

### Validations

- **Email** : Format email valide, unique dans le système
- **Phone** : Format téléphone valide (commence par +), unique dans le système
- **Nom/Prénom** : Format nom valide (pas de chiffres, caractères spéciaux limités)
- **Resume** : URL valide

### Réponse Succès (200)

```json
{
  "message": "Profile updated successfully"
}
```

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 400 | Aucun champ fourni ou données invalides |
| 401 | Non authentifié |
| 404 | Utilisateur non trouvé |
| 409 | Email ou téléphone déjà utilisé par un autre compte |

!!!info Modification Partielle
Vous n'êtes pas obligé d'envoyer tous les champs. Seuls les champs fournis seront mis à jour, et seulement s'ils sont différents des valeurs actuelles.
!!!

---

## Changer son Mot de Passe

Permet à l'utilisateur de changer son mot de passe en fournissant l'ancien mot de passe.

### Endpoint

```
PUT /api/v1/user/update-password
```

### Headers

```
Cookie: access_token_cookie=<jwt_token>
Content-Type: application/json
```

### Corps de la Requête

```json
{
  "old_password": "AncienMotDePasse123!",
  "new_password": "NouveauMotDePasse456!"
}
```

### Champs Requis

| Champ | Type | Description |
|-------|------|-------------|
| `old_password` | string | Ancien mot de passe |
| `new_password` | string | Nouveau mot de passe (format validé) |

### Validations

- **old_password** : Doit correspondre au mot de passe actuel
- **new_password** : Doit respecter le format de mot de passe sécurisé (selon regex configurée)

### Réponse Succès (200)

```json
{
  "message": "Password updated successfully"
}
```

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 400 | Champs manquants ou format invalide |
| 401 | Non authentifié ou ancien mot de passe incorrect |

---

## Mot de Passe Oublié

Processus de réinitialisation du mot de passe en deux étapes.

### Étape 1 : Demander la Réinitialisation

Envoyer un email contenant un lien de réinitialisation.

#### Endpoint

```
POST /api/v1/user/reset-password
```

#### Headers

```
Content-Type: application/json
```

#### Corps de la Requête

```json
{
  "email": "user@example.com"
}
```

#### Réponse Succès (200)

```json
{
  "message": "Password reset email sent successfully"
}
```

#### Notes

- Un email sera envoyé à l'adresse fournie avec un lien de réinitialisation
- Le lien contient un token temporaire unique
- Cette route est publique (pas d'authentification requise)

#### Codes d'Erreur

| Code | Description |
|------|-------------|
| 400 | Adresse email manquante ou invalide |
| 404 | Aucun compte associé à cet email |

### Étape 2 : Définir un Nouveau Mot de Passe

Utiliser le token reçu par email pour définir un nouveau mot de passe.

#### Endpoint

```
PUT /api/v1/user/reset-password/<token>
```

#### Headers

```
Content-Type: application/json
```

#### Paramètres URL

| Paramètre | Type | Description |
|-----------|------|-------------|
| `token` | string | Token reçu par email |

#### Corps de la Requête

```json
{
  "new_password": "NouveauMotDePasse456!"
}
```

#### Réponse Succès (200)

```json
{
  "message": "Password reset successfully"
}
```

#### Codes d'Erreur

| Code | Description |
|------|-------------|
| 400 | Token invalide, expiré ou mot de passe invalide |
| 404 | Utilisateur non trouvé |

---

## Sécurité et Validation

- Toutes les routes de modification nécessitent une authentification (sauf reset-password)
- Les modifications sont soumises à validation stricte (format email, téléphone, etc.)
- Les mots de passe sont hashés avec PBKDF2 avant stockage
- Les tokens de réinitialisation sont temporaires et à usage unique
- Email et téléphone doivent être uniques dans tout le système

---

## Exemples d'Utilisation

### Consulter le Profil

```javascript
const response = await fetch('http://localhost:5000/api/v1/profile', {
  method: 'GET',
  credentials: 'include' // Important pour envoyer les cookies
});

const profile = await response.json();
console.log('Profil:', profile);
console.log('Nom complet:', `${profile.first_name} ${profile.last_name}`);
console.log('Email:', profile.email);

if (profile.company) {
  console.log('Entreprise:', profile.company.name);
}
```

### Modifier le Profil

```javascript
const response = await fetch('http://localhost:5000/api/v1/profile', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json'
  },
  credentials: 'include', // Important pour envoyer les cookies
  body: JSON.stringify({
    phone: '+33601020304',
    bio: 'Développeur passionné avec 10 ans d\'expérience',
    resume: 'https://moncv.com/jean-dupont.pdf'
  })
});

const result = await response.json();
console.log('Mise à jour:', result.message);
```

### Changer le Mot de Passe

```javascript
const response = await fetch('http://localhost:5000/api/v1/user/update-password', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json'
  },
  credentials: 'include', // Important pour envoyer les cookies
  body: JSON.stringify({
    old_password: 'AncienMotDePasse123!',
    new_password: 'NouveauMotDePasse456!'
  })
});

if (response.ok) {
  const result = await response.json();
  console.log('Mot de passe changé:', result.message);
} else if (response.status === 401) {
  console.error('Ancien mot de passe incorrect');
}
```

### Mot de Passe Oublié - Demander la Réinitialisation

```javascript
const response = await fetch('http://localhost:5000/api/v1/user/reset-password', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    email: 'user@example.com'
  })
});

const result = await response.json();
console.log('Email envoyé:', result.message);
```

### Mot de Passe Oublié - Définir le Nouveau Mot de Passe

```javascript
// Token reçu par email
const token = 'token-from-email';

const response = await fetch(`http://localhost:5000/api/v1/user/reset-password/${token}`, {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    new_password: 'NouveauMotDePasse456!'
  })
});

const result = await response.json();
console.log('Mot de passe réinitialisé:', result.message);
```

### Utilisation avec React

```javascript
import { useState, useEffect } from 'react';

function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Charger le profil
    fetch('http://localhost:5000/api/v1/profile', {
      credentials: 'include'
    })
      .then(res => res.json())
      .then(data => {
        setProfile(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Erreur:', error);
        setLoading(false);
      });
  }, []);

  const updateProfile = async (updates) => {
    const response = await fetch('http://localhost:5000/api/v1/profile', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include',
      body: JSON.stringify(updates)
    });

    if (response.ok) {
      // Recharger le profil
      const updatedProfile = await fetch('http://localhost:5000/api/v1/profile', {
        credentials: 'include'
      }).then(res => res.json());

      setProfile(updatedProfile);
    }
  };

  if (loading) return <div>Chargement...</div>;

  return (
    <div>
      <h1>Mon Profil</h1>
      <p>Nom: {profile.first_name} {profile.last_name}</p>
      <p>Email: {profile.email}</p>
      <p>Téléphone: {profile.phone}</p>
      <p>Bio: {profile.bio}</p>
      {/* Formulaire de modification */}
    </div>
  );
}
```

---

## Notes Importantes

- **Credentials** : Toujours utiliser `credentials: 'include'` dans les requêtes fetch pour envoyer/recevoir les cookies
- **Unicité** : Email et téléphone doivent être uniques dans tout le système
- **Validation** : Tous les champs sont validés côté serveur selon des regex strictes
- **Sécurité** : Les mots de passe sont hashés et jamais retournés dans les réponses
- **Modification partielle** : Seuls les champs envoyés et différents des valeurs actuelles seront mis à jour

---

## Voir Aussi

- [Authentification](/auth) : Inscription et connexion
- [Admin - Utilisateurs](/admin_user) : Gestion des utilisateurs (admin)
