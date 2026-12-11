
import {
  createContext,
  useContext,
  useState,
  useEffect,
} from 'react'

import api from '../services/api.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [utilisateur, setUtilisateur] = useState(null)
  const [chargement, setChargement] = useState(true)

  // Vérifier si un utilisateur possède déjà un jeton.
  useEffect(() => {
    const verifierConnexion = async () => {
      const token = sessionStorage.getItem('auth_token')

      if (!token) {
        setChargement(false)
        return
      }

      try {
        const reponse = await api.get('/auth/me')
        setUtilisateur(reponse.data.user)
      } catch {
        sessionStorage.removeItem('auth_token')
        setUtilisateur(null)
      } finally {
        setChargement(false)
      }
    }

    verifierConnexion()
  }, [])

  // Connexion
  const connecter = async (identifiants) => {
    const reponse = await api.post('/auth/login', identifiants)

    sessionStorage.setItem('auth_token', reponse.data.token)
    setUtilisateur(reponse.data.user)

    return reponse.data
  }

  // Inscription : créer le compte sans connecter l'utilisateur.
  const inscrire = async (donnees) => {
    const reponse = await api.post('/auth/register', donnees)

    return reponse.data
  }

  // Déconnexion
  const deconnecter = async () => {
    try {
      await api.post('/auth/logout')
    } catch {
      // La session locale sera supprimée même si le serveur est indisponible.
    } finally {
      sessionStorage.removeItem('auth_token')
      setUtilisateur(null)
    }
  }

  // Actualiser les informations de l'utilisateur.
  const actualiserUtilisateur = async () => {
    const reponse = await api.get('/auth/me')
    setUtilisateur(reponse.data.user)
    return reponse.data.user
  }

  const valeur = {
    utilisateur,
    setUtilisateur,
    estConnecte: utilisateur !== null,
    chargement,
    connecter,
    inscrire,
    deconnecter,
    actualiserUtilisateur,
  }

  return (
    <AuthContext.Provider value={valeur}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
