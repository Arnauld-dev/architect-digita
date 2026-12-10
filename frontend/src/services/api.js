import axios from 'axios'

// Une seule instance Axios pour tout le projet.
// L'adresse du backend vient du fichier .env.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
  withCredentials: true, // envoie les cookies (Sanctum)
})

export default api