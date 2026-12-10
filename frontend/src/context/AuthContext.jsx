import { createContext, useContext, useState, useEffect } from 'react'
import api from '../services/api.js'
import { MODE_DEMO } from '../config/demo.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [utilisateur, setUtilisateur] = useState(null)
  const [chargement, setChargement] = useState(!MODE_DEMO)

  // Au démarrage, on demande à Laravel qui est connecté (Phase 7).
  useEffect(() => {
    if (MODE_DEMO) return
    api.get('/user')
      .then((reponse) => setUtilisateur(reponse.data))
      .catch(() => setUtilisateur(null))
      .finally(() => setChargement(false))
  }, [])

  // DÉMO uniquement : fausse connexion pour tester les écrans.
  const connecterDemo = () => setUtilisateur({ nom: 'Client Démo', email: 'demo@exemple.test' })
  const deconnecter = () => setUtilisateur(null)

  const valeur = {
    utilisateur,
    estConnecte: utilisateur !== null,
    chargement,
    setUtilisateur,
    connecterDemo,
    deconnecter,
  }
  return <AuthContext.Provider value={valeur}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}