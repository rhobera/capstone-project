// src/Lib/api.js - HTTP client aligned to backend at /api/
const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

async function request(path, options = {}) {
  const headers = options.headers || {}
  if (!headers['Content-Type'] && !(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json'
  }

  try {
    const token = localStorage.getItem('token')
    if (token) headers['Authorization'] = `Bearer ${token}`
  } catch (e) {}

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers })
  const contentType = res.headers.get('content-type') || ''
  if (!res.ok) {
    let err = new Error(res.statusText)
    if (contentType.includes('application/json')) {
      const data = await res.json()
      err.message = data.message || JSON.stringify(data)
      err.data = data
    } else {
      err.message = await res.text()
    }
    err.status = res.status
    throw err
  }

  if (contentType.includes('application/json')) return res.json()
  return res.text()
}

export async function login(username, password) {
  return request('/api/token/', {
    method: 'POST',
    body: JSON.stringify({ username, password })
  })
}

export async function register(payload) {
  return request('/api/users/register/', {
    method: 'POST',
    body: JSON.stringify(payload)
  })
}

export async function fetchProfile() {
  return request('/api/users/profile/')
}

export async function joinQueue(serviceId) {
  return request('/api/queue/join/', {
    method: 'POST',
    body: JSON.stringify({ service_id: serviceId })
  })
}

export async function getMyQueueStatus() {
  return request('/api/queue/status/')
}

export async function leaveQueue() {
  return request('/api/queue/leave/', { method: 'POST' })
}

export async function serveNext(serviceId) {
  return request('/api/queue/serve-next/', {
    method: 'POST',
    body: JSON.stringify({ service_id: serviceId })
  })
}

export default {
  API_BASE,
  request,
  login,
  register,
  fetchProfile,
  joinQueue,
  getMyQueueStatus,
  leaveQueue,
  serveNext
}