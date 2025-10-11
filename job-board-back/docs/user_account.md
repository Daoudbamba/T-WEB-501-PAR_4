# Gestion du compte utilisateur

Cette section explique comment un utilisateur peut gérer son compte sur l’API JobBoard : consulter et modifier son profil, ainsi que changer son mot de passe.

## Endpoints

### 1. Consulter son profil

**GET /profile**

Permet à l’utilisateur authentifié de récupérer les informations de son profil.

- **Header requis :**
  - Token JWT
- **Réponse :**
  - Informations du profil (email, téléphone, prénom, nom, bio, adresse, lien CV)

### 2. Modifier son profil

**PUT /profile**

Permet à l’utilisateur de modifier ses informations personnelles.

- **Header requis :**
  - Token JWT
- **Body JSON possible :**
  - `email` (string)
  - `phone` (string)
  - `first_name` (string)
  - `last_name` (string)
  - `bio` (string)
  - `address` (string)
  - `resume` (string, lien http)
- **Réponse :**
  - `phone` (string) : Numéro de téléphone (doit commencer par un indicatif, ex : +33...)

### 3. Changer son mot de passe

**PUT /user/update-password**

Permet à l’utilisateur de changer son mot de passe.

- **Header requis :**
  - Token JWT
- **Body JSON requis :**
  - `old_password` (string) : Ancien mot de passe
  - `new_password` (string) : Nouveau mot de passe
- **Réponse :**
  - Confirmation du changement

### 4. Mot de passe oublié

**POST /user/reset-password**

Permet à l’utilisateur de demander la réinitialisation de son mot de passe. Un email contenant un lien de réinitialisation est envoyé.

- **Body JSON requis :**
    - `email` (string) : Adresse email du compte
- **Réponse :**
    - Confirmation d’envoi du mail

**PUT /user/reset-password/<token>**

Permet à l’utilisateur de définir un nouveau mot de passe via le lien reçu par email.

- **Body JSON requis :**
    - `token` (string) : Token reçu par email
    - `new_password` (string) : Nouveau mot de passe
- **Paramètres :**
  - `token` (string) : Token reçu par email
- **Réponse :**
    - Confirmation du changement

---

## Sécurité et validation

- Toutes les opérations nécessitent d’être authentifié (JWT).
- Les modifications sont soumises à validation (format email, téléphone, etc).
- Le mot de passe est hashé avant stockage.

## Exemples de requêtes

### Consulter le profil
```http
GET /profile
Cookie: access_token_cookie=<token>
```

### Modifier le profil
```json
PUT /profile
Cookie: access_token_cookie=<token>
{
  "phone": "+33601020304",
  "bio": "Développeur passionné",
  "resume": "https://moncv.com/jean-dupont.pdf"
}
```

### Changer le mot de passe
```json
PUT /user/update-password
Cookie: access_token_cookie=<token>
{
  "old_password": "AncienMotDePasse123!",
  "new_password": "NouveauMotDePasse456!"
}
```

### Mot de passe oublié

Demander la réinitialisation :
```json
POST /user/reset-password
{
  "email": "user@example.com"
}
```

Définir un nouveau mot de passe :
```json
PUT /user/reset-password/<token>
{
  "new_password": "NouveauMotDePasse456!"
}
```
