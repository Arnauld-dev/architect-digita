
import { useState, useEffect } from 'react'
import {
  Outlet,
  Link,
  NavLink,
  useNavigate,
  useLocation
} from 'react-router-dom'

import {
  LayoutDashboard,
  Users,
  ShieldCheck,
  UserRound,
  BriefcaseBusiness,
  Settings,
  Globe,
  FileText,
  Bell,
  LogOut,
  Menu,
  X,
  ExternalLink,
  ChevronRight
} from 'lucide-react'

import { useAuth } from '../context/AuthContext.jsx'
import api from '../services/api.js'
import './AdminLayout.css'

function AdminLayout() {
  const { utilisateur, deconnecter } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [menuOuvert, setMenuOuvert] = useState(false)
  const [nombreNotifications, setNombreNotifications] = useState(0)

  const roles = utilisateur?.roles?.map(role => role.name) || []
  const estSuperAdmin = roles.includes('Super Administrateur')

  const initiales = utilisateur?.name
    ? utilisateur.name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map(mot => mot.charAt(0).toUpperCase())
        .join('')
    : 'AD'

  const groupesNavigation = [
    {
      titre: 'Général',
      liens: [
        {
          nom: 'Tableau de bord',
          chemin: '/admin',
          icone: LayoutDashboard,
          exact: true
        }
      ]
    },
    {
      titre: 'Administration',
      liens: [
        {
          nom: 'Utilisateurs',
          chemin: '/admin/utilisateurs',
          icone: Users
        },
        {
          nom: 'Rôles et permissions',
          chemin: '/admin/roles',
          icone: ShieldCheck
        },
        {
          nom: 'Clients',
          chemin: '/admin/clients',
          icone: UserRound
        },
        {
          nom: 'Employés',
          chemin: '/admin/employes',
          icone: BriefcaseBusiness
        }
      ]
    },
    {
      titre: 'Gestion commerciale',
      liens: [
        {
          nom: 'Services',
          chemin: '/admin/services',
          icone: Settings
        },
        {
          nom: 'Hébergements',
          chemin: '/admin/hebergements',
          icone: Globe
        },
        {
          nom: 'Demandes de devis',
          chemin: '/admin/devis',
          icone: FileText
        }
      ]
    },
        {
      titre: 'Communication',
      liens: [
        {
          nom: 'Notifications',
          chemin: '/admin/notifications',
          icone: Bell
        }
      ]
    },
    {
      titre: 'Compte',
      liens: [
        {
          nom: 'Mon profil',
          chemin: '/admin/profil',
          icone: UserRound
        }
      ]
    }
  ]
  

  // Déterminer le titre de la page actuelle
  const lienActuel = groupesNavigation
    .flatMap(groupe => groupe.liens)
    .find(lien =>
      lien.exact
        ? location.pathname === lien.chemin
        : location.pathname === lien.chemin ||
          location.pathname.startsWith(`${lien.chemin}/`)
    )

  const titrePage = lienActuel?.nom || 'Espace d’administration'

  // Déconnexion
  const gererDeconnexion = async () => {
    try {
      await deconnecter()
      navigate('/connexion')
    } catch (erreur) {
      console.error('Erreur lors de la déconnexion :', erreur)
    }
  }

  // Fermer le menu mobile
  const fermerMenu = () => setMenuOuvert(false)

  // Charger le nombre de notifications non lues
  useEffect(() => {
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

    chargerNombreNotifications()

    const intervalle = setInterval(
      chargerNombreNotifications,
      30000
    )

    return () => clearInterval(intervalle)
  }, [])

  return (
    <div className="admin-interface">

      {/* Overlay du menu mobile */}
      {menuOuvert && (
        <button
          type="button"
          className="admin-overlay"
          aria-label="Fermer le menu"
          onClick={fermerMenu}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`admin-sidebar ${
          menuOuvert ? 'admin-sidebar-ouvert' : ''
        }`}
      >

        {/* Logo */}
        <div className="admin-logo">
          <Link to="/admin" onClick={fermerMenu}>
            <img
              src="/logo-architect.png"
              alt="ARCHITECH DIGITAL"
              className="admin-logo-image"
            />
          </Link>

          <button
            type="button"
            className="admin-fermer-menu"
            onClick={fermerMenu}
            aria-label="Fermer le menu"
          >
            <X size={22} />
          </button>
        </div>

        <div className="admin-sidebar-label">
          ESPACE D'ADMINISTRATION
        </div>

        {/* Navigation */}
        <nav className="admin-navigation">
          {estSuperAdmin ? (
            groupesNavigation.map(groupe => (
              <div className="admin-groupe" key={groupe.titre}>

                <div className="admin-groupe-titre">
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
                        `admin-nav-link ${isActive ? 'actif' : ''}`
                      }
                    >
                      <Icone size={19} strokeWidth={2} />
                      <span>{lien.nom}</span>
                    </NavLink>
                  )
                })}

              </div>
            ))
          ) : (
            <div className="admin-groupe">
              <div className="admin-groupe-titre">
                Navigation
              </div>

              <NavLink
                to="/admin"
                end
                onClick={fermerMenu}
                className={({ isActive }) =>
                  `admin-nav-link ${isActive ? 'actif' : ''}`
                }
              >
                <LayoutDashboard size={19} />
                <span>Tableau de bord</span>
              </NavLink>
            </div>
          )}
        </nav>

        {/* Bas du menu */}
        <div className="admin-sidebar-bas">

          <Link
            to="/"
            className="admin-retour-site"
            onClick={fermerMenu}
          >
            <ExternalLink size={18} />
            <span>Retour au site</span>
          </Link>

          <button
            type="button"
            className="admin-deconnexion"
            onClick={gererDeconnexion}
          >
            <LogOut size={18} />
            <span>Déconnexion</span>
          </button>

        </div>
      </aside>

      {/* CONTENU PRINCIPAL */}
      <div className="admin-contenu">

        {/* BARRE SUPERIEURE */}
        <header className="admin-topbar">

          <div className="admin-topbar-gauche">

            <button
              type="button"
              className="admin-menu-mobile"
              onClick={() => setMenuOuvert(true)}
              aria-label="Ouvrir le menu"
            >
              <Menu size={24} />
            </button>

            <div>
              <div className="admin-topbar-titre">
                {titrePage}
              </div>

              <div className="admin-topbar-sous-titre">
                Gestion de ARCHITECH DIGITAL
              </div>
            </div>

          </div>

          <div className="admin-topbar-droite">

            {/* Notifications */}
            <button
              type="button"
              className="admin-notification-bouton"
              onClick={() => navigate('/admin/notifications')}
              aria-label="Voir les notifications"
              title="Notifications"
            >
              <Bell size={21} />

              {nombreNotifications > 0 && (
                <span className="admin-notification-compteur">
                  {nombreNotifications > 99
                    ? '99+'
                    : nombreNotifications}
                </span>
              )}
            </button>

            {/* Utilisateur connecté */}
           <button
  type="button"
  className="admin-utilisateur"
  onClick={() => navigate('/admin/profil')}
  title="Gérer mon profil"
>
  <div className="admin-avatar">
    {initiales}
  </div>

  <div className="admin-identite">
    <strong>{utilisateur?.name || 'Utilisateur'}</strong>
    <span>{roles[0] || 'Membre'}</span>
  </div>

  <ChevronRight size={16} />
</button>

          </div>
        </header>

        {/* CONTENU DE LA PAGE */}
        <main className="admin-page">
          <Outlet />
        </main>

        {/* FOOTER */}
        <footer className="admin-footer">
          © {new Date().getFullYear()} ARCHITECH DIGITAL.
          Tous droits réservés.
        </footer>

      </div>
    </div>
  )
}

export default AdminLayout
