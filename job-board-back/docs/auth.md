# Authentification

Cette section détaille les routes d’authentification de l’API JobBoard, permettant l’inscription, la connexion et la déconnexion des utilisateurs.

## Endpoints

### 1. Inscription

**POST /auth/signup**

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

**POST /auth/login**

Permet à un utilisateur de se connecter et d’obtenir un token JWT.

- **Body JSON requis :**
  - `email` (string) : Adresse email
  - `password` (string) : Mot de passe

- **Réponses :**
  - Succès : Token JWT renvoyé
  - Erreur : Email ou mot de passe incorrect

### 3. Déconnexion

**POST /auth/logout**

Permet à un utilisateur de se déconnecter (invalide le token côté client).

- **Header requis :**
  - Token JWT

- **Réponses :**
  - Succès : Déconnexion confirmée

---


## Sécurité

- Les routes utilisent des tokens JWT pour l’authentification.
- Les mots de passe sont hashés avant stockage.
- Validation des formats (email, mot de passe, téléphone) lors de l’inscription.

### Refresh automatique du jeton JWT

Le serveur met en place un système de refresh automatique du jeton JWT :

- À chaque requête, si le jeton est proche de l’expiration, un nouveau jeton est généré et renvoyé dans les cookies de la réponse.
- Ce mécanisme permet de maintenir la session active sans intervention de l’utilisateur tant que des requêtes sont faites régulièrement.
- Si le jeton est expiré ou absent, une erreur d’authentification est retournée.

## Exemples de requêtes

### Inscription
```json
POST /auth/signup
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
POST /auth/login
{
  "email": "user@example.com",
  "password": "MotDePasse123!"
}
```

### Déconnexion
```http
POST /auth/logout
Authorization: Bearer <token>
```
