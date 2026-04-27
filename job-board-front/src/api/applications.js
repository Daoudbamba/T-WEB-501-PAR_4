// Fonctions liées aux candidatures
// Implémentation des appels à l'API backend

import { apiFetch } from './client'

// Récupère les candidatures de l'utilisateur connecté
// Retourne { ok, status, data, result }
export async function getMyApplications() {
  const response = await apiFetch('/user/application', { method: 'GET' })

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
    result: data && Array.isArray(data.result) ? data.result : [],
  }
}

// Envoie une candidature pour une offre donnée
// Retourne un objet { ok: boolean, status: number, data: any }
export async function applyToOffer(offerId, coverLetter) {
  const response = await apiFetch('/application', {
    method: 'POST',
    body: JSON.stringify({
      job_offer_id: offerId,
      cover_letter: coverLetter,
    }),
  })

  let data = null
  try {
    data = await response.json()
  } catch {
    // le backend peut éventuellement ne pas renvoyer de JSON
  }

  return {
    ok: response.ok,
    status: response.status,
    data,
  }
}
