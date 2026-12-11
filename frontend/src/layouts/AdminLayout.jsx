
import { Outlet, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

function AdminLayout() {
  const { utilisateur, deconnecter } = useAuth()
  const navigate = useNavigate()

  const gererDeconnexion = async () => {
    await deconnecter()
    navigate('/connexion')
  }

  return (
    <div className="admin-layout">
      <header className="admin-entete">
        <div className="container">
          <Link to="/admin">
            ARCHITECH DIGITAL : Back-office
          </Link>

          <div>
            <span>
              {utilisateur?.name || 'Utilisateur'}
            </span>

            <button type="button" onClick={gererDeconnexion}>
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        <Outlet />
      </main>
    </div>
  )
}

export default AdminLayout
