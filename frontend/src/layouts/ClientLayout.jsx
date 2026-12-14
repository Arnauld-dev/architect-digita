
import { useState, useEffect } from 'react'
import { Outlet, Link, NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  FileText,
  Bell,
  UserRound,
  LockKeyhole,
  LogOut,
  Menu,
  X,
  ExternalLink,
  ChevronRight,
} from 'lucide-react'

import { useAuth } from '../context/AuthContext.jsx'
import api from '../services/api.js'
import './ClientLayout.css'

const groupesNavigation = [
  {
    titre: 'Mon espace',
    liens: [
      {
        nom: 'Tableau de bord',
        chemin: '/mon-compte',
        icone: LayoutDashboard,
        exact: true,
      },
      {
        nom: 'Mes demandes de devis',
        chemin: '/mon-compte/devis',
        icone: FileText,
      },
      {
        nom: 'Mes notifications',
        chemin: '/mon-compte/notifications',
        icone: Bell,
      },
    ],
  },
  {
    titre: 'Mon compte',
    liens: [
      {
        nom: 'Mon profil',
        chemin: '/mon-compte/profil',
        icone: UserRound,
      },
      {
        nom: 'Sécurité',
        chemin: '/mon-compte/securite',
        icone: LockKeyhole,
      },
    ],
  },
]

function ClientLayout() {
  const { utilisateur, deconnecter } = useAuth()
  const navigate = useNavigate()

  const [menuOuvert, setMenuOuvert] = useState(false)
  const [nombreNotifications, setNombreNotifications] = useState(0)

  const initiales = utilisateur?.name
    ? utilisateur.name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map(mot => mot.charAt(0).toUpperCase())
        .join('')
    : 'CL'

  const chargerNombreNotifications = async () => {
    try {
      const reponse = await api.get('/my/notifications/unread-count')
      setNombreNotifications(reponse.data.non_lues ?? 0)
    } catch (erreur) {
      console.error(
        'Erreur lors du chargement des notifications :',
        erreur
      )
    }
  }

  useEffect(() => {
    chargerNombreNotifications()

    const intervalle = setInterval(
      chargerNombreNotifications,
      30000
    )

    return () => clearInterval(intervalle)
  }, [])

  const gererDeconnexion = async () => {
    try {
      await deconnecter()
      navigate('/connexion')
    } catch (erreur) {
      console.error('Erreur lors de la déconnexion :', erreur)
    }
  }

  const fermerMenu = () => setMenuOuvert(false)

  return (
    <div className="client-interface">

      {menuOuvert && (
        <button
          type="button"
          className="client-overlay"
          aria-label="Fermer le menu"
          onClick={fermerMenu}
        />
      )}

      <aside
        className={`client-sidebar ${
          menuOuvert ? 'client-sidebar-ouvert' : ''
        }`}
      >

        <div className="client-logo">
          <Link to="/mon-compte" onClick={fermerMenu}>
            <img
              src="/logo-architect.png"
              alt="ARCHITECH DIGITAL"
              className="client-logo-image"
            />
          </Link>

          <button
            type="button"
            className="client-fermer-menu"
            onClick={fermerMenu}
            aria-label="Fermer le menu"
          >
            <X size={22} />
          </button>
        </div>

        <div className="client-sidebar-label">
          ESPACE CLIENT
        </div>

        <nav className="client-navigation">

          {groupesNavigation.map(groupe => (
            <div className="client-groupe" key={groupe.titre}>

              <div className="client-groupe-titre">
                {groupe.titre}
              </div>

              {groupe.liens.map(lien => {
                const Icone = lien.icone

                return (
                  <NavLink
                    key={lien.chemin}
                    to={lien.chemin}
                    end={lien.exact}
                    onClick={fermerMenu}
                    className={({ isActive }) =>
                      `client-nav-link ${
                        isActive ? 'actif' : ''
                      }`
                    }
                  >
                    <Icone size={18} />

                    <span>{lien.nom}</span>

                    {lien.chemin === '/mon-compte/notifications' &&
                      nombreNotifications > 0 && (
                        <span className="client-notification-compteur">
                          {nombreNotifications > 99
                            ? '99+'
                            : nombreNotifications}
                        </span>
                      )}
                  </NavLink>
                )
              })}

            </div>
          ))}

        </nav>

        <div className="client-sidebar-bas">

          <Link
            to="/"
            className="client-retour-site"
            onClick={fermerMenu}
          >
            <ExternalLink size={18} />
            <span>Retour au site</span>
          </Link>

          <button
            type="button"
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

          <div className="client-topbar-gauche">

            <button
              type="button"
              className="client-menu-mobile"
              onClick={() => setMenuOuvert(true)}
              aria-label="Ouvrir le menu"
            >
              <Menu size={24} />
            </button>

            <div>
              <div className="client-topbar-titre">
                Espace client
              </div>

              <div className="client-topbar-sous-titre">
                Bienvenue dans votre espace personnel
              </div>
            </div>

          </div>

          <div className="client-topbar-droite">

            <button
              type="button"
              className="client-notification-bouton"
              onClick={() => navigate('/mon-compte/notifications')}
              aria-label="Voir les notifications"
              title="Notifications"
            >
              <Bell size={21} />

              {nombreNotifications > 0 && (
                <span className="client-notification-compteur-top">
                  {nombreNotifications > 99
                    ? '99+'
                    : nombreNotifications}
                </span>
              )}
            </button>

            <div className="client-utilisateur">

              <div className="client-avatar">
                {initiales}
              </div>

              <div className="client-identite">
                <strong>
                  {utilisateur?.name || 'Client'}
                </strong>
                <span>Client</span>
              </div>

              <ChevronRight size={16} />

            </div>

          </div>

        </header>

        <main className="client-page">
          <Outlet />
        </main>

        <footer className="client-footer">
          © {new Date().getFullYear()} ARCHITECH DIGITAL.
          Tous droits réservés.
        </footer>

      </div>
    </div>
  )
}

export default ClientLayout
