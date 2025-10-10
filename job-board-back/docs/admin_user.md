# Routes administrateur : gestion des utilisateurs

Cette documentation explique le fonctionnement des routes liées à la gestion des utilisateurs par les administrateurs sur l’API JobBoard.

## Endpoints principaux

### 1. Liste des utilisateurs

**GET /admin/user**

Permet à un administrateur de consulter la liste paginée de tous les utilisateurs inscrits.

- **Headers :**
  - `Authorization: Bearer <token>` (requis, permissions administrateur)
- **Query parameters :**
  - `page` (integer, défaut: 1) : Numéro de page
  - `limit` (integer, défaut: 10) : Nombre d'éléments par page

**Réponse :**
- Liste paginée d’utilisateurs
- Pour chaque utilisateur :
  - Informations personnelles (nom, prénom, email, téléphone, etc.)
  - Informations sur l’entreprise (si rattaché à une entreprise, sans adresse ni description)
  - Date de création
  - Statut admin
- Les mots de passe et données sensibles sont retirés

**Sécurité :**
- Seuls les administrateurs authentifiés peuvent accéder à cette route
- Permissions vérifiées via le décorateur `require_admin_perms`

## Exemples de requêtes

### Liste paginée des utilisateurs
```http
GET /admin/user?page=1&limit=10
Authorization: Bearer <token>
```

---

Pour toute évolution (suppression, modification, etc.), se référer au code source ou à la documentation à jour.
