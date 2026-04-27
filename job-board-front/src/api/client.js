// Client API de base
// TODO: si tu veux, tu pourras plus tard lire l'URL depuis import.meta.env.VITE_API_URL

const BASE_URL = 'http://localhost:40020/api/v1'

export async function apiFetch(path, options = {}) {
  const url = `${BASE_URL}${path}`
  const response = await fetch(url, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  })

  return response
}
