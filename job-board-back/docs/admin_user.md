# Routes administrateur : gestion des utilisateurs

Cette documentation explique le fonctionnement des routes liées à la gestion des utilisateurs par les administrateurs sur l’API JobBoard.

## Endpoints principaux

### 1. Liste des utilisateurs

**GET /api/v1/admin/user**

Permet à un administrateur de consulter la liste paginée de tous les utilisateurs inscrits.

- **Headers :**
  - `Cookie: access_token_cookie=<token>` (requis, permissions administrateur)
- **Query parameters :**
  - `page` (integer, défaut: 1) : Numéro de page
  - `limit` (integer, défaut: 10) : Nombre d'éléments par page

**Réponse :**
- Liste paginée d'utilisateurs triée par date de création (plus récent en premier)
- Pour chaque utilisateur :
  - Informations personnelles (nom, prénom, email, téléphone, etc.)
  - Informations sur l'entreprise (si rattaché à une entreprise, sans adresse ni description)
  - Date de création
  - Statut admin
- Les champs `password`, `company_id`, `company.address` et `company.description` sont supprimés de la réponse

**Sécurité :**
- Seuls les administrateurs authentifiés peuvent accéder à cette route
- Permissions vérifiées via le décorateur `require_admin_perms`

## Exemples de requêtes

### Liste paginée des utilisateurs
```http
GET /admin/user?page=1&limit=10
Cookie: access_token_cookie=<token>
```

---

Pour toute évolution (suppression, modification, etc.), se référer au code source ou à la documentation à jour.
