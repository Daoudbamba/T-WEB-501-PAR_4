# 🧾 Documentation — Job Board React App

## 📚 Sommaire
1. [Présentation](#présentation)  
2. [Structure du projet](#structure-du-projet)  
3. [Composants React](#composants-react)  
   - [App](#app)  
   - [Menu](#menu)  
   - [Home](#home)  
   - [Card](#card)  
   - [Candidatures](#candidatures)  
   - [Register](#register)  
   - [LogIn](#login)  
   - [Profile](#profile)  
   - [Company](#company)  
   - [LearnMore](#learnmore)  
   - [Listing](#listing)  
4. [API et services (`api.js`)](#api-et-services)  
   - [Liste des endpoints](#liste-des-endpoints)  
5. [Authentification](#authentification)  
6. [Dépendances](#dépendances)  
7. [Lancement du projet](#lancement-du-projet)  
8. [Améliorations possibles](#améliorations-possibles)

---

## 🚀 Présentation

**Job Board** est une application web développée en **React** permettant :
- de consulter des **offres d’emploi**,
- de **postuler** à ces offres,
- de **gérer son profil** et ses candidatures,
- de **s’inscrire et se connecter** via un système d’authentification avec cookies.

L’application interagit avec une **API RESTful** côté serveur (port `40020` ou `5000` selon les routes).

---

## 🗂️ Structure du projet

```
src/
├── api.js              # Fonctions d’appel à l’API
├── App.jsx             # Composant principal
├── reset.css
├── App.css
├── landscape.css
├── portrait.css
├── properties.css
└── ...
```

---

## ⚛️ Composants React

### 🧩 App
**Fichier :** `App.jsx`  
**Rôle :** Point d’entrée principal de l’application.

- Gère l’état global :  
  - `candid` : liste des offres d’emploi  
  - `category` : liste des catégories  
  - `display` : page actuellement affichée  
  - `idCard` : ID de l’offre sélectionnée  
  - `profile` : informations utilisateur  

- Charge les données au montage via :
  ```js
  getJobOffer()
  getJobCategory()
  ```

- Contient les composants principaux :
  ```jsx
  <Menu ... />
  <Listing ... />
  ```

---

### 🧭 Menu
**Rôle :** Barre de navigation et champ de recherche.

- Contient des liens vers :
  - Accueil
  - Mes candidatures
  - Mon profil
  - Mon entreprise (si utilisateur lié à une entreprise)

- Propriétés :
  ```js
  changeDisplay()  // permet de changer la page affichée
  profil           // informations utilisateur
  ```

---

### 🏠 Home
**Rôle :** Page d’accueil listant les offres d’emploi.

- Affiche :
  - des **filtres** (type de contrat et catégorie)
  - une **liste de cartes** d’offres (`Card`)

---

### 💼 Card
**Rôle :** Carte représentant une offre d’emploi.

- Affiche :
  - le **titre**
  - la **description**
  - la **date**
- Bouton “Learn more” → affiche la page de détails (`LearnMore`)

---

### 📝 Candidatures
**Rôle :** Liste des candidatures envoyées par l’utilisateur.

- Récupère les candidatures via :
  ```js
  getMyApply()
  ```
- Si l’utilisateur n’est **pas connecté**, affiche la page `LogIn`.
- Si connecté, affiche la liste des candidatures.

---

### 🧍 Register
**Rôle :** Page d’inscription.

- Collecte les informations :
  - email, mot de passe, téléphone, prénom, nom, bio, adresse
- Envoie une requête :
  ```js
  insc(email, password, phone, first, last, bio, address)
  ```
- Redirige vers la page d’accueil après inscription.

---

### 🔐 LogIn
**Rôle :** Page de connexion.

- Champs : email, mot de passe
- Envoie :
  ```js
  getConnexion(email, password)
  ```
- Redirige vers “Home” après connexion.

---

### 👤 Profile
**Rôle :** Page de profil utilisateur.

- Charge les données utilisateur :
  ```js
  getProfil()
  ```
- Permet de **modifier** certaines infos :
  ```js
  modifyProfil(email, firstName, lastName, phone)
  ```
- Bouton “Log out” → appelle :
  ```js
  deconnexion()
  ```

---

### 🏢 Company
**Rôle :** Section entreprise (actuellement placeholder).  
Affiche simplement un titre.

---

### 🔍 LearnMore
**Rôle :** Détails d’une offre d’emploi + candidature.

- Charge les détails :
  ```js
  getJobOfferDetails(id)
  ```
- Permet de **postuler** via :
  ```js
  postCandidature(motivation, id)
  ```

---

### 🧩 Listing
**Rôle :** Routeur interne entre les différentes pages :
- `home` → Home  
- `candidatures` → Candidatures  
- `profil` → Profile  
- `company` → Company  
- `learnMore` → LearnMore  

---

## 🌐 API et services

**Fichier :** `api.js`  
**Base URL :**
```js
const url = "http://localhost:40020/api/v1/";
```

### Liste des endpoints

| Fonction | Méthode | Endpoint | Description |
|-----------|----------|-----------|--------------|
| `getJobOffer()` | GET | `/job-offer` | Récupère toutes les offres |
| `getJobOfferDetails(id)` | GET | `/job-offer/{id}` | Détails d’une offre |
| `getJobCategory()` | GET | `/category` | Récupère toutes les catégories |
| `getMyApply()` | GET | `/user/application` | Récupère les candidatures de l’utilisateur |
| `postCandidature(letter, id)` | POST | `/application` | Soumet une candidature |
| `getConnexion(email, password)` | POST | `/auth/login` | Connexion utilisateur |
| `deconnexion()` | POST | `/auth/logout` | Déconnexion utilisateur |
| `getProfil()` | GET | `/profile` | Récupère le profil utilisateur |
| `modifyProfil(email, first, last, phone)` | PUT | `/profile` | Modifie le profil |
| `makeRequest()` | GET | `/protected` | Vérifie la connexion |
| `insc()` | POST | `http://localhost:5000/api/v1/auth/signup` | Inscription utilisateur |

> ⚠️ **Remarque :**  
> L’API d’inscription (`insc`) pointe vers un autre serveur (`localhost:5000`) que les autres routes (`40020`).

---

## 🔑 Authentification

L’authentification repose sur les **cookies** envoyés automatiquement avec :
```js
credentials: 'include'
```
Cela permet à l’API de gérer la session côté serveur sans JWT dans le frontend.

---

## 📦 Dépendances

| Librairie | Rôle |
|------------|------|
| `react` | Composants et hooks |
| `react-dom` | Rendu dans le DOM |
| `vite` | Outil de build et serveur de dev |

CSS utilisés :
- `reset.css`
- `App.css`
- `landscape.css`
- `portrait.css`
- `properties.css`

---

## ▶️ Lancement du projet

### 1. Installation des dépendances
```bash
npm install
```

### 2. Lancement du serveur React
```bash
npm run dev
```

### 3. Vérification de l’API
Assure-toi que ton backend Express ou autre tourne sur :
```
http://localhost:40020/api/v1/
```

---

## 💡 Améliorations possibles

- Ajouter une **vraie gestion des erreurs** (connexion, inscription, requêtes échouées).  
- Mettre en place un **state global (Context ou Redux)** pour éviter la propagation d’états.  
- Ajouter une **barre de recherche fonctionnelle**.  
- Intégrer une **page entreprise** complète.  
- Gérer les **messages de succès/erreur** visuellement (toasts).  
