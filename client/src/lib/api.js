// Small wrapper around fetch for talking to the Express backend.
// In development Vite proxies /api and /auth to http://localhost:5000.
const BASE_URL = import.meta.env.VITE_API_URL || ''

export async function request(path, { method = 'GET', body, token } = {}) {
  const headers = { Accept: 'application/json' }
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (token) headers.Authorization = `Bearer ${token}`

  let response
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      credentials: 'include',
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new Error('Cannot reach the server. Is the backend running?')
  }

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    const error = new Error(data?.error || `Request failed (${response.status}).`)
    error.status = response.status
    throw error
  }
  return data
}

// Auth endpoints
export const signin = (credentials) =>
  request('/auth/signin', { method: 'POST', body: credentials })
export const signout = () => request('/auth/signout')
export const signup = (user) => request('/api/users', { method: 'POST', body: user })

// CRUD endpoints for /api/contacts, /api/projects, /api/qualifications
export const listItems = (resource, token) => request(`/api/${resource}`, { token })
export const createItem = (resource, data, token) =>
  request(`/api/${resource}`, { method: 'POST', body: data, token })
export const updateItem = (resource, id, data, token) =>
  request(`/api/${resource}/${id}`, { method: 'PUT', body: data, token })
export const deleteItem = (resource, id, token) =>
  request(`/api/${resource}/${id}`, { method: 'DELETE', token })
export const deleteAllItems = (resource, token) =>
  request(`/api/${resource}`, { method: 'DELETE', token })
