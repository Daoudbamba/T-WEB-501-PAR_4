// Fonctions d'authentification (login, signup, logout)

import { apiFetch } from './client'

// Tente de se connecter avec email/mot de passe
// Retourne { ok, status, data }
export async function login(email, password) {
  const response = await apiFetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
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

// Crée un nouvel utilisateur
// payload doit contenir au minimum : email, password, first_name, last_name, phone, bio, address
export async function signup(payload) {
  const body = {
    email: payload.email,
    password: payload.password,
    first_name: payload.first_name,
    last_name: payload.last_name,
    phone: payload.phone,
    bio: payload.bio,
    address: payload.address,
    resume: payload.resume,
  }

  const response = await apiFetch('/auth/signup', {
    method: 'POST',
    body: JSON.stringify(body),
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

// Déconnecte l'utilisateur courant
export async function logout() {
  const response = await apiFetch('/auth/logout', {
    method: 'POST',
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

// Met à jour le mot de passe de l'utilisateur connecté
// oldPassword: ancien mot de passe, newPassword: nouveau mot de passe
export async function updatePassword(oldPassword, newPassword) {
  const response = await apiFetch('/user/update-password', {
    method: 'PUT',
    body: JSON.stringify({
      old_password: oldPassword,
      new_password: newPassword,
    }),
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
