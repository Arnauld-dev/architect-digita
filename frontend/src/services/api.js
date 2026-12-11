
import axios from 'axios'

// Instance Axios unique pour communiquer avec Laravel.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

// Ajouter automatiquement le jeton Sanctum aux requêtes protégées.
api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('auth_token')

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

export default api
