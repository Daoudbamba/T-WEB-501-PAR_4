// Fonctions liées au profil utilisateur

import { apiFetch } from './client'

// Récupère le profil de l'utilisateur connecté
// Retourne { ok, status, data }
export async function getProfile() {
  const response = await apiFetch('/profile', { method: 'GET' })

  let data = null
  try {
    data = await response.json()
  } catch {
    // pas de JSON renvoyé
  }

  return {
    ok: response.ok,
    status: response.status,
    data,
  }
}

// Met à jour le profil utilisateur
// payload peut contenir : email, first_name, last_name, phone, etc.
export async function updateProfile(payload) {
  const response = await apiFetch('/profile', {
    method: 'PUT',
    body: JSON.stringify(payload),
  })

  let data = null
  try {
    data = await response.json()
  } catch {
    // pas de JSON renvoyé
  }

  return {
    ok: response.ok,
    status: response.status,
    data,
  }
}
