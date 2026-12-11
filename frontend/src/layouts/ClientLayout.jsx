
import { useState } from 'react'
import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import {
  LayoutDashboard,
  ShoppingBag,
  FileText,
  GraduationCap,
  Receipt,
  Bell,
  UserRound,
  LogOut,
  Menu,
  X,
  Globe,
} from 'lucide-react'
import './ClientLayout.css'

const liens = [
  { titre: 'Tableau de bord', chemin: '/mon-compte', icone: LayoutDashboard, exact: true },
  { titre: 'Mes commandes', chemin: '/mon-compte/commandes', icone: ShoppingBag },
  { titre: 'Mes demandes de devis', chemin: '/mon-compte/devis', icone: FileText },
  { titre: 'Mes formations', chemin: '/mon-compte/formations', icone: GraduationCap },
  { titre: 'Mes factures', chemin: '/mon-compte/factures', icone: Receipt },
  { titre: 'Notifications', chemin: '/mon-compte/notifications', icone: Bell },
  { titre: 'Mon profil', chemin: '/mon-compte/profil', icone: UserRound },
]

function ClientLayout() {
  const { utilisateur, deconnecter } = useAuth()
  const navigate = useNavigate()
  const [menuOuvert, setMenuOuvert] = useState(false)

  const gererDeconnexion = async () => {
    await deconnecter()
    navigate('/connexion')
  }

  return (
    <div className="client-interface">
      {menuOuvert && (
        <button
          className="client-overlay"
          onClick={() => setMenuOuvert(false)}
          aria-label="Fermer le menu"
        />
      )}

      <aside className={`client-sidebar ${menuOuvert ? 'client-sidebar-ouvert' : ''}`}>
        <div className="client-logo">
          <Link to="/mon-compte">
            <span className="client-logo-nom">ARCHITECH</span>
            <span className="client-logo-sous-titre">DIGITAL</span>
          </Link>

          <button
            className="client-fermer-menu"
            onClick={() => setMenuOuvert(false)}
            aria-label="Fermer"
          >
            <X size={22} />
          </button>
        </div>

        <div className="client-sidebar-label">ESPACE CLIENT</div>

        <nav className="client-navigation">
          {liens.map(({ titre, chemin, icone: Icone, exact }) => (
            <NavLink
              key={chemin}
              to={chemin}
              end={exact}
              onClick={() => setMenuOuvert(false)}
              className={({ isActive }) =>
                `client-nav-link ${isActive ? 'actif' : ''}`
              }
            >
              <Icone size={19} />
              <span>{titre}</span>
            </NavLink>
          ))}
        </nav>

        <div className="client-sidebar-bas">
          <Link to="/" className="client-retour-site">
            <Globe size={18} />
            <span>Retour au site</span>
          </Link>

          <button
            className="client-deconnexion"
            onClick={gererDeconnexion}
          >
            <LogOut size={18} />
            <span>Déconnexion</span>
          </button>
        </div>
      </aside>

      <div className="client-contenu">
        <header className="client-topbar">
          <button
            className="client-menu-mobile"
            onClick={() => setMenuOuvert(true)}
            aria-label="Ouvrir le menu"
          >
            <Menu size={23} />
          </button>

          <div className="client-topbar-titre">
            Espace personnel
          </div>

          <div className="client-utilisateur">
            <div className="client-avatar">
              {utilisateur?.name?.charAt(0)?.toUpperCase() || 'C'}
            </div>

            <div className="client-identite">
              <strong>{utilisateur?.name || 'Client'}</strong>
              <span>Client</span>
            </div>
          </div>
        </header>

        <main className="client-page">
          <Outlet />
        </main>

        <footer className="client-footer">
          © {new Date().getFullYear()} ARCHITECH DIGITAL. Tous droits réservés.
        </footer>
      </div>
    </div>
  )
}

export default ClientLayout
