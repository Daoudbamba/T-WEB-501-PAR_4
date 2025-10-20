---
label: Catégories
icon: tag
order: 85
---

# Catégories

Cette section documente les endpoints publics permettant de consulter les catégories de jobs disponibles.

## Sécurité

!!!success Accès Public
Cette route est accessible sans authentification.
!!!

---

## Liste des Catégories

Récupérer la liste de toutes les catégories de jobs disponibles dans le système.

### Endpoint

```
GET /api/v1/category
```

### Headers

Aucun header requis (route publique).

### Réponse Succès (200)

```json
[
  {
    "id": 1,
    "name": "Tech"
  },
  {
    "id": 2,
    "name": "Education"
  },
  {
    "id": 3,
    "name": "Marketing Digital"
  },
  {
    "id": 4,
    "name": "Design"
  },
  {
    "id": 5,
    "name": "DevOps"
  }
]
```

### Structure de Réponse

| Champ | Type | Description |
|-------|------|-------------|
| `[]` | array | Tableau de toutes les catégories |
| `[].id` | integer | ID unique de la catégorie |
| `[].name` | string | Nom de la catégorie |

### Codes d'Erreur

| Code | Description |
|------|-------------|
| 500 | Erreur serveur interne |

---

## Utilisation

Cette route est utilisée pour :

1. **Afficher les filtres de recherche** : Permettre aux utilisateurs de filtrer les offres d'emploi par catégorie
2. **Formulaires de création d'offres** : Proposer une liste de catégories lors de la création d'une offre d'emploi
3. **Navigation** : Créer un menu de navigation par catégories
4. **Statistiques** : Obtenir la liste complète des catégories pour des analyses

---

## Exemples d'Utilisation

### Récupérer Toutes les Catégories

```javascript
const response = await fetch('http://localhost:5000/api/v1/category', {
  method: 'GET'
});

const categories = await response.json();
console.log(`${categories.length} catégories disponibles`);

categories.forEach(category => {
  console.log(`${category.id}: ${category.name}`);
});
```

### Créer un Menu de Navigation

```javascript
const response = await fetch('http://localhost:5000/api/v1/category');
const categories = await response.json();

// Créer un menu déroulant
const select = document.createElement('select');
categories.forEach(category => {
  const option = document.createElement('option');
  option.value = category.id;
  option.textContent = category.name;
  select.appendChild(option);
});

document.body.appendChild(select);
```

### Utiliser avec React

```javascript
import { useEffect, useState } from 'react';

function CategoryFilter() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/v1/category')
      .then(res => res.json())
      .then(categories => {
        setCategories(categories);
        setLoading(false);
      })
      .catch(error => {
        console.error('Erreur:', error);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Chargement...</div>;

  return (
    <div>
      <h3>Filtrer par catégorie</h3>
      <ul>
        {categories.map(category => (
          <li key={category.id}>
            <a href={`/jobs?category=${category.id}`}>
              {category.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

### Filtrer les Offres d'Emploi par Catégorie

```javascript
// 1. Récupérer les catégories
const categoriesResponse = await fetch('http://localhost:5000/api/v1/category');
const categories = await categoriesResponse.json();

// 2. Utilisateur sélectionne une catégorie
const selectedCategoryId = 1; // Développement Web

// 3. Récupérer les offres filtrées
const jobsResponse = await fetch(
  `http://localhost:5000/api/v1/job-offer?category_id=${selectedCategoryId}`
);
const jobsData = await jobsResponse.json();

console.log(`Offres dans la catégorie ${selectedCategoryId}:`, jobsData.job_offers);
```

### Créer un Dictionnaire de Catégories

```javascript
const response = await fetch('http://localhost:5000/api/v1/category');
const categories = await response.json();

// Créer un dictionnaire pour accès rapide par ID
const categoriesById = categories.reduce((acc, category) => {
  acc[category.id] = category;
  return acc;
}, {});

// Utilisation
const categoryName = categoriesById[1].name; // "Tech"
```

---

## Combinaison avec d'Autres Endpoints

### Exemple : Recherche Avancée d'Offres

```javascript
async function searchJobs(filters) {
  // 1. Récupérer les catégories disponibles
  const categoriesRes = await fetch('http://localhost:5000/api/v1/category');
  const categories = await categoriesRes.json();

  // 2. Construire l'URL de recherche
  const params = new URLSearchParams();
  if (filters.category_id) params.append('category_id', filters.category_id);
  if (filters.contract_type !== undefined) params.append('contract_type', filters.contract_type);
  params.append('page', filters.page || 1);
  params.append('limit', filters.limit || 10);

  // 3. Rechercher les offres
  const jobsRes = await fetch(`http://localhost:5000/api/v1/job-offer?${params}`);
  const jobsData = await jobsRes.json();

  return {
    categories,
    jobs: jobsData.job_offers,
    pagination: jobsData.pagination
  };
}

// Utilisation
const results = await searchJobs({
  category_id: 1,
  contract_type: 0, // CDI
  page: 1,
  limit: 20
});

console.log('Catégories:', results.categories);
console.log('Offres:', results.jobs);
```

---

## Notes

- Cette route ne nécessite aucune authentification
- Toutes les catégories sont retournées en une seule requête (pas de pagination)
- Les catégories sont triées par date de création
- Pour créer, modifier ou supprimer des catégories, utilisez les [routes administrateur](/admin_category)
- L'ID de catégorie peut être utilisé comme filtre dans l'endpoint `GET /api/v1/job-offer`

---

## Voir Aussi

- [Offres d'Emploi - Candidat](/job_offer) : Filtrer les offres par catégorie
- [Administration - Catégories](/admin_category) : Gestion des catégories (admin)
