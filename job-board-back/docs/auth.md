# Authentification

Cette section détaille les routes d’authentification de l’API JobBoard, permettant l’inscription, la connexion et la déconnexion des utilisateurs.

## Endpoints

### 1. Inscription

**POST /api/v1/auth/signup**

Permet à un utilisateur de créer un compte.

- **Body JSON requis :**
  - `email` (string) : Adresse email
  - `password` (string) : Mot de passe
  - `phone` (string) : Numéro de téléphone
  - `first_name` (string) : Prénom
  - `last_name` (string) : Nom
  - `resume` (string) : Lien http vers le CV

- **Réponses :**
  - Succès : Utilisateur créé
  - Erreur : Champs manquants, format invalide, email ou téléphone déjà utilisé

### 2. Connexion

**POST /api/v1/login**

Permet à un utilisateur de se connecter et d'obtenir un token JWT.

- **Body JSON requis :**
  - `email` (string) : Adresse email
  - `password` (string) : Mot de passe

- **Réponses :**
  - Succès : Token JWT stocké dans un cookie HTTP sécurisé
  - Erreur : Email ou mot de passe incorrect

### 3. Déconnexion

**POST /api/v1/auth/logout**

Permet à un utilisateur de se déconnecter (invalide le token côté client).

- **Header requis :**
  - Token JWT (automatiquement envoyé via cookie HTTP)

- **Réponses :**
  - Succès : Déconnexion confirmée, cookies JWT supprimés

---


## Sécurité

- Les routes utilisent des tokens JWT pour l'authentification, stockés dans des cookies HTTP sécurisés.
- Les mots de passe sont hashés avec Werkzeug avant stockage.
- Le token JWT contient l'ID utilisateur et des claims additionnels (comme `is_admin`).
- Validation des formats (email, mot de passe, téléphone, noms, URL du CV) lors de l'inscription.
- Vérification de l'unicité de l'email et du téléphone.

### Refresh automatique du jeton JWT

Le serveur met en place un système de refresh automatique du jeton JWT :

- À chaque requête, si le jeton est proche de l’expiration, un nouveau jeton est généré et renvoyé dans les cookies de la réponse.
- Ce mécanisme permet de maintenir la session active sans intervention de l’utilisateur tant que des requêtes sont faites régulièrement.
- Si le jeton est expiré ou absent, une erreur d’authentification est retournée.

## Exemples de requêtes

### Inscription
```json
POST /api/v1/auth/signup
{
  "email": "user@example.com",
  "password": "MotDePasse123!",
  "phone": "+330601020304",
  "first_name": "Jean",
  "last_name": "Dupont",
  "resume": "https://moncv.com/jean-dupont.pdf"
}
```

### Connexion
```json
POST /api/v1/auth/login
{
  "email": "user@example.com",
  "password": "MotDePasse123!"
}
```

### Déconnexion
```http
POST /api/v1/auth/logout
Cookie: access_token_cookie=<token>
```
