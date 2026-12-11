
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

function ProtectedRoute({ children, rolesAutorises = [] }) {
  const { utilisateur, estConnecte, chargement } = useAuth()
  const location = useLocation()

  // Attendre la vérification de la session.
  if (chargement) {
    return <p>Vérification de votre session...</p>
  }

  // Rediriger les visiteurs non connectés.
  if (!estConnecte) {
    return (
      <Navigate
        to="/connexion"
        state={{
          from: location,
          message: 'Veuillez vous connecter pour accéder à cette page.',
        }}
        replace
      />
    )
  }

  // Récupérer les rôles de l'utilisateur.
  const rolesUtilisateur =
    utilisateur.roles?.map((role) => role.name) || []

  // Vérifier les rôles autorisés.
  if (
    rolesAutorises.length > 0 &&
    !rolesUtilisateur.some((role) => rolesAutorises.includes(role))
  ) {
    const estClient = rolesUtilisateur.includes('Client')

    return (
      <Navigate
        to={estClient ? '/mon-compte' : '/admin'}
        replace
      />
    )
  }

  return children
}

export default ProtectedRoute
