---
label: Accueil
icon: home
order: 100
---

# Documentation de l'API JobBoard

Bienvenue dans la documentation officielle de l'API JobBoard, une plateforme complète de gestion d'offres d'emploi et de candidatures.

---

## Vue d'Ensemble

JobBoard est une API REST qui permet de gérer :
- 👤 **Utilisateurs** : Inscription, connexion, gestion de profil
- 💼 **Offres d'emploi** : Publication, consultation, modification
- 📝 **Candidatures** : Postulation, suivi, gestion
- 🏢 **Entreprises** : Profils d'entreprises et recruteurs
- 🏷️ **Catégories** : Classification des offres d'emploi

---

## Démarrage Rapide

### URL de Base

```
http://localhost:5000/api/v1
```

### Authentification

L'API utilise **JWT (JSON Web Tokens)** stockés dans des cookies HTTP sécurisés :
- **Cookie name** : `access_token_cookie`
- **Type** : HttpOnly, Secure, SameSite=None
- **Expiration** : Configurable (avec refresh automatique)

Pour les requêtes authentifiées, utilisez `credentials: 'include'` :

```javascript
fetch('http://localhost:5000/api/v1/profile', {
  credentials: 'include'
});
```

---

## Structure de l'API

### Routes Publiques

- 🔓 **`GET /api/v1/job-offer`** : Liste des offres d'emploi
- 🔓 **`GET /api/v1/job-offer/<id>`** : Détail d'une offre
- 🔓 **`GET /api/v1/category`** : Liste des catégories
- 🔓 **`POST /api/v1/application`** : Postuler (avec ou sans compte)
- 🔓 **`POST /api/v1/auth/signup`** : Créer un compte
- 🔓 **`POST /api/v1/auth/login`** : Se connecter
- 🔓 **`POST /api/v1/user/reset-password`** : Réinitialiser mot de passe

### Routes Utilisateur Authentifié

- 🔒 **`GET /api/v1/profile`** : Voir son profil
- 🔒 **`PUT /api/v1/profile`** : Modifier son profil
- 🔒 **`PUT /api/v1/user/update-password`** : Changer son mot de passe
- 🔒 **`GET /api/v1/user/application`** : Ses candidatures
- 🔒 **`POST /api/v1/auth/logout`** : Se déconnecter

### Routes Recruteur

- 👔 **`GET /api/v1/recruiter/job-offer`** : Ses offres d'emploi
- 👔 **`POST /api/v1/recruiter/job-offer`** : Créer une offre
- 👔 **`PUT /api/v1/recruiter/job-offer/<id>`** : Modifier une offre
- 👔 **`GET /api/v1/recruiter/application`** : Candidatures reçues
- 👔 **`PUT /api/v1/recruiter/application/<id>`** : Changer statut candidature

### Routes Administrateur

- 🛡️ **`/api/v1/admin/user`** : Gestion des utilisateurs
- 🛡️ **`/api/v1/admin/company`** : Gestion des entreprises
- 🛡️ **`/api/v1/admin/category`** : Gestion des catégories
- 🛡️ **`/api/v1/admin/job-offer`** : Gestion de toutes les offres
- 🛡️ **`/api/v1/admin/application`** : Gestion de toutes les candidatures

---

## Parcours Utilisateur

### Parcours Candidat

1. **Inscription** → `POST /api/v1/auth/signup`
2. **Connexion** → `POST /api/v1/auth/login`
3. **Consulter les offres** → `GET /api/v1/job-offer`
4. **Postuler** → `POST /api/v1/application`
5. **Suivre ses candidatures** → `GET /api/v1/user/application`

### Parcours Recruteur

1. **Inscription + Association à une entreprise** (par admin)
2. **Connexion** → `POST /api/v1/auth/login`
3. **Publier une offre** → `POST /api/v1/recruiter/job-offer`
4. **Consulter les candidatures** → `GET /api/v1/recruiter/application`
5. **Gérer les candidatures** → `PUT /api/v1/recruiter/application/<id>`

---

## Pagination

Toutes les routes de liste supportent la pagination :

**Paramètres** :
- `page` (défaut: 1) : Numéro de page
- `limit` (défaut: 10) : Nombre d'éléments par page

**Réponse** :
```json
{
  "count": 100,
  "limit": 10,
  "page": 1,
  "result": [...]
}
```

---

## Gestion des Erreurs

### Codes HTTP Courants

| Code | Description |
|------|-------------|
| 200 | Succès |
| 201 | Ressource créée |
| 400 | Requête invalide |
| 401 | Non authentifié |
| 403 | Permissions insuffisantes |
| 404 | Ressource non trouvée |
| 409 | Conflit (doublon) |
| 500 | Erreur serveur |

### Format d'Erreur

```json
{
  "message": "Description de l'erreur"
}
```

---

## Enums et Constantes

### Types de Contrat

| Valeur | Label |
|--------|-------|
| 0 | PERMANENT (CDI) |
| 1 | FIXED_TERM (CDD) |
| 2 | INTERNSHIP (Stage) |
| 3 | FREELANCE |

### Statuts d'Offre

| Valeur | Label |
|--------|-------|
| 0 | ACTIVE |
| 1 | EXPIRED |
| 2 | SUSPENDED |

### Statuts de Candidature

| Valeur | Label |
|--------|-------|
| 0 | PENDING |
| 1 | ACCEPTED |
| 2 | REJECTED |

---

## Documentation Détaillée

### Authentification et Utilisateurs
- [🔐 Authentification](/auth) : Signup, Login, Logout
- [👤 Compte Utilisateur](/user_account) : Profil, Mot de passe

### Fonctionnalités Principales
- [💼 Offres d'Emploi](/job_offer) : Candidats et Recruteurs
- [📝 Candidatures](/application) : Candidats et Recruteurs
- [🏷️ Catégories](/category) : Consultation

### Administration
- [🛡️ Admin - Utilisateurs](/admin_user) : CRUD utilisateurs
- [🛡️ Admin - Entreprises](/admin_company) : CRUD entreprises
- [🛡️ Admin - Catégories](/admin_category) : CRUD catégories
- [🛡️ Admin - Offres d'Emploi](/admin_job_offer) : CRUD offres
- [🛡️ Admin - Candidatures](/admin_application) : CRUD candidatures

---

## Exemples de Code

### Inscription et Connexion

```javascript
// Inscription
const signupResponse = await fetch('http://localhost:5000/api/v1/auth/signup', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'user@example.com',
    password: 'MotDePasse123!',
    phone: '+33601020304',
    first_name: 'Jean',
    last_name: 'Dupont',
    resume: 'https://moncv.com/cv.pdf',
    bio: 'Développeur Full Stack',
    address: '123 rue de Paris'
  })
});

// Connexion
const loginResponse = await fetch('http://localhost:5000/api/v1/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  credentials: 'include',
  body: JSON.stringify({
    email: 'user@example.com',
    password: 'MotDePasse123!'
  })
});
```

### Consulter et Postuler

```javascript
// Lister les offres
const offersResponse = await fetch('http://localhost:5000/api/v1/job-offer?page=1&limit=10&category_id=1');
const offers = await offersResponse.json();

// Postuler
const applyResponse = await fetch('http://localhost:5000/api/v1/application', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  credentials: 'include',
  body: JSON.stringify({
    job_offer_id: 42,
    cover_letter: 'Je suis très motivé...'
  })
});
```

---

## Notes Techniques

- **CORS** : Configuré pour accepter les requêtes cross-origin avec credentials
- **Validation** : Tous les champs sont validés (email, téléphone, URLs, etc.)
- **Sécurité** : Mots de passe hashés avec PBKDF2
- **Base de données** : MySQL avec SQLAlchemy
- **Email** : Notifications automatiques pour candidatures et réinitialisation

---

## Support

Pour toute question ou problème :
- Consultez la documentation détaillée de chaque section
- Vérifiez les codes d'erreur et messages retournés
- Assurez-vous d'utiliser `credentials: 'include'` pour les routes authentifiées

---

**🚀 Bonne utilisation de l'API JobBoard !**
