// Fonctions liées aux offres d'emploi
// Implémentation des appels à l'API backend

import { apiFetch } from './client'

// Récupère la liste des offres d'emploi
// Retourne un tableau d'offres (data.result côté backend)
export async function getOffers() {
  const response = await apiFetch('/job-offer', { method: 'GET' })

  if (!response.ok) {
    throw new Error('Erreur lors du chargement des offres')
  }

  const data = await response.json()
  return data.result ?? []
}

// Récupère le détail d'une offre par son id
export async function getOfferDetails(id) {
  const response = await apiFetch(`/job-offer/${id}`, { method: 'GET' })

  if (!response.ok) {
    throw new Error('Erreur lors du chargement du détail de l\'offre')
  }

  const data = await response.json()
  return data
}

// Récupère la liste des catégories d'offres
export async function getCategories() {
  const response = await apiFetch('/category', { method: 'GET' })

  if (!response.ok) {
    throw new Error('Erreur lors du chargement des catégories')
  }

  const data = await response.json()
  return data ?? []
}
