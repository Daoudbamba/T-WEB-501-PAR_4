---
label: Authentification
icon: shield-lock
order: 95
---

# Authentification

Cette section détaille les routes d'authentification de l'API JobBoard, permettant l'inscription, la connexion et la déconnexion des utilisateurs.

## Sécurité

!!!success JWT + Cookies HTTP
L'API utilise des tokens JWT stockés dans des cookies HTTP sécurisés pour l'authentification :
- **Stockage** : Cookies HTTP avec `Secure`, `SameSite=None`
- **Localisation** : Token dans le cookie `access_token_cookie`
- **Expiration** : Configurable (défaut selon configuration serveur)
- **Refresh automatique** : Le token est automatiquement renouvelé quand il approche de l'expiration
- **CSRF** : Protection CSRF désactivée (géré par SameSite)
!!!

---

## Inscription

Créer un nouveau compte utilisateur.

### Endpoint

```
POST /api/v1/auth/signup
```

### Headers

```
Content-Type: application/json
```

### Corps de la Requête

```json
{
  "email": "user@example.com",
  "password": "MotDePasse123!",
  "phone": "+330601020304",
  "first_name": "Jean",
  "last_name": "Dupont",
  "resume": "https://moncv.com/jean-dupont.pdf",
  "bio": "Développeur passionné avec 5 ans d'expérience",
  "address": "123 rue de Paris, 75001 Paris"
}
```

### Champs Requis

| Champ | Type | Description |
|-------|------|-------------|
| `email` | string | Adresse email (unique, format validé) |
| `password` | string | Mot de passe (format validé) |
| `phone` | string | Numéro de téléphone (unique, format validé) |
| `first_name` | string | Prénom (format validé) |
| `last_name` | string | Nom (format validé) |
| `resume` | string (URL) | URL du CV (format validé) |
| `bio` | string | Biographie/Description |
| `address` | string | Adresse complète |

### Validations

- **Email** : Format email valide
- **Password** : Format de mot de passe sécurisé (selon regex configurée)
- **Phone** : Format téléphone valide (commence par +)
- **Nom/Prénom** : Format nom valide
- **Resume** : URL valide
- **Bio** : Chaîne de caractères (nullable)
- **Address** : Chaîne de caractères (nullable)

### Réponse Succès (201)

```json
{
  "message": "Signup completed successfully"
}
```

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 400 | Champs requis manquants ou format invalide |
| 409 | Email ou téléphone déjà utilisé |

---

## Connexion

Se connecter et obtenir un token JWT.

### Endpoint

```
POST /api/v1/auth/login
```

### Headers

```
Content-Type: application/json
```

### Corps de la Requête

```json
{
  "email": "user@example.com",
  "password": "MotDePasse123!"
}
```

### Champs Requis

| Champ | Type | Description |
|-------|------|-------------|
| `email` | string | Adresse email |
| `password` | string | Mot de passe |

### Réponse Succès (200)

```json
{
  "message": "Login successful"
}
```

Le token JWT est automatiquement défini dans un cookie HTTP sécurisé nommé `access_token_cookie`.

### Cookies de Réponse

| Cookie | Description |
|--------|-------------|
| `access_token_cookie` | Token JWT avec `Secure`, `HttpOnly`, `SameSite=None` |

### Token JWT - Additional Claims

Le token contient les claims suivants :
- `identity` : UUID de l'utilisateur
- `is_admin` : Booléen indiquant si l'utilisateur est administrateur

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 400 | Champs requis manquants |
| 401 | Email ou mot de passe incorrect |

---

## Déconnexion

Se déconnecter et invalider le token JWT.

### Endpoint

```
POST /api/v1/auth/logout
```

### Headers

```
Authorization: Bearer <jwt_token>
```

Le token JWT doit être présent dans le cookie `access_token_cookie`.

### Réponse Succès (200)

```json
{
  "message": "Logout successful"
}
```

Les cookies JWT sont automatiquement supprimés.

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 401 | Non authentifié ou token invalide |

---

## Refresh Automatique du Token

Le serveur met en place un système de refresh automatique du jeton JWT via un middleware `after_request` :

### Fonctionnement

1. **À chaque requête** : Le middleware vérifie l'expiration du token
2. **Si proche de l'expiration** : Un nouveau token est généré automatiquement
3. **Mise à jour** : Le nouveau token est défini dans les cookies de la réponse
4. **Transparent** : L'utilisateur n'a aucune action à effectuer

### Configuration

- **Durée de vie du token** : Configurable via `TIME_LIMIT_EXPIRATION_ACCESS_TOKEN`
- **Seuil de refresh** : Configurable via `TIME_LIMIT_REFRESH_ACCESS_TOKEN`
- **Exemple** : Si le token expire dans moins de X secondes, il est renouvelé

!!!info Session Active
Ce mécanisme permet de maintenir la session active sans intervention de l'utilisateur tant que des requêtes sont effectuées régulièrement.
!!!

---

## Sécurité - Détails Techniques

### Hachage des Mots de Passe

- **Algorithme** : Werkzeug `generate_password_hash` (utilise PBKDF2)
- **Vérification** : `check_password_hash` lors de la connexion
- **Stockage** : Seul le hash est stocké en base de données

### Configuration JWT

```python
JWT_TOKEN_LOCATION = ['cookies']
JWT_COOKIE_CSRF_PROTECT = False
JWT_COOKIE_SECURE = True
JWT_COOKIE_SAMESITE = 'None'
JWT_ACCESS_TOKEN_EXPIRES = timedelta(seconds=configured_value)
```

### CORS

L'API autorise les requêtes cross-origin avec credentials :
- **Origins autorisés** : Configurables via `CORS_ORIGINS`
- **Credentials** : `supports_credentials: True`
- **Headers exposés** : `Set-Cookie`, `Access-Control-Allow-Origin`

---

## Exemples d'Utilisation

### Inscription d'un Nouvel Utilisateur

```javascript
const response = await fetch('http://localhost:5000/api/v1/auth/signup', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    email: 'jean.dupont@example.com',
    password: 'MotDePasse123!',
    phone: '+33601020304',
    first_name: 'Jean',
    last_name: 'Dupont',
    resume: 'https://moncv.com/jean-dupont.pdf',
    bio: 'Développeur Full Stack passionné',
    address: '123 rue de Paris, 75001 Paris'
  })
});

const result = await response.json();
console.log('Inscription:', result.message);
```

### Connexion

```javascript
const response = await fetch('http://localhost:5000/api/v1/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  credentials: 'include', // Important pour recevoir les cookies
  body: JSON.stringify({
    email: 'jean.dupont@example.com',
    password: 'MotDePasse123!'
  })
});

const result = await response.json();
console.log('Connexion:', result.message);

// Le token JWT est maintenant stocké dans le cookie
```

### Requête Authentifiée

```javascript
// Le cookie est automatiquement envoyé avec les requêtes
const response = await fetch('http://localhost:5000/api/v1/profile', {
  method: 'GET',
  credentials: 'include' // Important pour envoyer les cookies
});

const profile = await response.json();
console.log('Profil:', profile);
```

### Déconnexion

```javascript
const response = await fetch('http://localhost:5000/api/v1/auth/logout', {
  method: 'POST',
  credentials: 'include' // Important pour envoyer les cookies
});

const result = await response.json();
console.log('Déconnexion:', result.message);

// Le cookie JWT est maintenant supprimé
```

### Gestion des Erreurs

```javascript
async function login(email, password) {
  try {
    const response = await fetch('http://localhost:5000/api/v1/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include',
      body: JSON.stringify({ email, password })
    });

    if (!response.ok) {
      const error = await response.json();

      if (response.status === 401) {
        console.error('Email ou mot de passe incorrect');
      } else if (response.status === 400) {
        console.error('Données invalides:', error.message);
      }

      throw new Error(error.message);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Erreur de connexion:', error);
    throw error;
  }
}
```

### Utilisation avec React

```javascript
import { useState } from 'react';

function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const response = await fetch('http://localhost:5000/api/v1/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({ email, password })
      });

      if (!response.ok) {
        const error = await response.json();
        setError(error.message);
        return;
      }

      const result = await response.json();
      console.log('Connecté:', result.message);

      // Rediriger l'utilisateur
      window.location.href = '/dashboard';
    } catch (err) {
      setError('Erreur de connexion');
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="error">{error}</div>}

      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
      />

      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Mot de passe"
        required
      />

      <button type="submit">Se connecter</button>
    </form>
  );
}
```

---

## Notes Importantes

- **Credentials** : Toujours utiliser `credentials: 'include'` dans les requêtes fetch pour envoyer/recevoir les cookies
- **CORS** : Le serveur doit autoriser l'origine du frontend dans la configuration CORS
- **HTTPS** : En production, utiliser HTTPS pour la sécurité des cookies `Secure`
- **SameSite** : `SameSite=None` nécessite HTTPS en production
- **Refresh** : Le token est automatiquement renouvelé, pas besoin de gérer manuellement
