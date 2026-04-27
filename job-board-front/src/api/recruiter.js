// Fonctions liées à l'espace recruteur / entreprise

import { apiFetch } from './client'

// Liste les offres du recruteur connecté
// Retourne { ok, status, data }
export async function listRecruiterOffers({ page = 1, limit = 20, status, contract_type, category_id } = {}) {
  const params = new URLSearchParams()
  params.set('page', page)
  params.set('limit', limit)

  if (status !== undefined && status !== null && status !== '') {
    params.set('status', status)
  }
  if (contract_type !== undefined && contract_type !== null && contract_type !== '') {
    params.set('contract_type', contract_type)
  }
  if (category_id !== undefined && category_id !== null && category_id !== '') {
    params.set('category_id', category_id)
  }

  const response = await apiFetch(`/recruiter/job-offer?${params.toString()}`, {
    method: 'GET',
  })

  let data = null
  try {
    data = await response.json()
  } catch {
    // pas de JSON
  }

  return {
    ok: response.ok,
    status: response.status,
    data,
  }
}

// Crée une nouvelle offre pour l'entreprise du recruteur connecté
// payload doit contenir : title, description, salary, location, contract_type (0-3), category_id
export async function createRecruiterOffer(payload) {
  const response = await apiFetch('/recruiter/job-offer', {
    method: 'POST',
    body: JSON.stringify(payload),
  })

  let data = null
  try {
    data = await response.json()
  } catch {
    // pas de JSON
  }

  return {
    ok: response.ok,
    status: response.status,
    data,
  }
}

// Met à jour une offre du recruteur (par exemple le statut)
// payload peut contenir : title, description, salary, location, contract_type, status, category_id
export async function updateRecruiterOffer(id, payload) {
  const response = await apiFetch(`/recruiter/job-offer/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })

  let data = null
  try {
    data = await response.json()
  } catch {
    // pas de JSON
  }

  return {
    ok: response.ok,
    status: response.status,
    data,
  }
}

// Liste les candidatures reçues sur les offres du recruteur
// (non encore utilisée dans l'UI, mais prête si besoin)
export async function listRecruiterApplications({ page = 1, limit = 20, status, job_offer_id } = {}) {
  const params = new URLSearchParams()
  params.set('page', page)
  params.set('limit', limit)

  if (status !== undefined && status !== null && status !== '') {
    params.set('status', status)
  }
  if (job_offer_id !== undefined && job_offer_id !== null && job_offer_id !== '') {
    params.set('job_offer_id', job_offer_id)
  }

  const response = await apiFetch(`/recruiter/application?${params.toString()}`, {
    method: 'GET',
  })

  let data = null
  try {
    data = await response.json()
  } catch {
    // pas de JSON
  }

  return {
    ok: response.ok,
    status: response.status,
    data,
  }
}
