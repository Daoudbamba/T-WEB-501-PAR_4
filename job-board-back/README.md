# JobBoard API

JobBoard est une API Flask permettant de gérer un site d’offres d’emploi : consultation, candidature, gestion des utilisateurs, recruteurs et administrateurs.

## Fonctionnalités principales
- Consultation des offres d’emploi
- Candidature (avec ou sans compte)
- Gestion du compte utilisateur (profil, mot de passe, etc.)
- Authentification JWT (avec refresh automatique)
- Panel recruteur et administrateur

## Installation

1. Clonez le projet :
   ```bash
   git clone <repo-url>
   cd job-board-back
   ```
2. Installez les dépendances Python :
   ```bash
   pip install -r requirements.txt
   ```
3. Configurez la base de données et les variables d’environnement dans `common/config.py`.
4. Lancez le serveur Flask :
   ```bash
   python app.py
   ```

## Documentation

La documentation complète de l’API est disponible dans le dossier `docs/`.

Pour la consulter avec Retype :
1. Installez Retype (si besoin) :
   ```bash
   npm install -g retypeapp
   ```
2. Générez la documentation :
   ```bash
   retype start docs
   ```

Vous pouvez alors naviguer la documentation dans votre navigateur.

---

Pour toute question ou évolution, consultez la doc ou le code source.
