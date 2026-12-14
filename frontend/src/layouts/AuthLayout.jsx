
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  ArrowLeft,
  Code,
  ShoppingCart,
  GraduationCap,
  Server,
  ShieldCheck,
  Globe,
  Headphones,
} from 'lucide-react'

import './AuthLayout.css'
import '../components/ChampForm/ChampForm.css'

const pages = {
  '/connexion': {
    titre: 'Donnez vie à vos idées numériques.',
    texte: 'Connectez-vous pour commander, demander un devis et suivre vos projets.',
  },
  '/inscription': {
    titre: 'Construisons ensemble votre avenir numérique.',
    texte: 'Créez votre compte et accédez à tous nos services depuis un seul espace.',
  },
  '/mot-de-passe-oublie': {
    titre: 'Retrouvez votre espace en toute simplicité.',
    texte: 'Nous vous accompagnons pour retrouver l’accès à votre compte.',
  },
}

function AuthLayout() {
  const { pathname, state } = useLocation()
  const page = pages[pathname] || pages['/connexion']
  const motDePasseOublie = pathname === '/mot-de-passe-oublie'

  return (
    <div className="auth-page">
      <div className="auth-boite">

        {/* PARTIE GAUCHE */}
        <aside className="auth-visuel">
          <div className="auth-visuel-contenu">
            <span className="auth-surtitre">
              SOLUTIONS NUMÉRIQUES
            </span>

            <h1>{page.titre}</h1>

            <p>{page.texte}</p>

            <div className="auth-services">
              <div className="auth-service">
                <span><Code size={20} /></span>
                <div>
                  <strong>Développement web</strong>
                  <small>Des solutions adaptées à vos besoins.</small>
                </div>
              </div>

              <div className="auth-service">
                <span><ShoppingCart size={20} /></span>
                <div>
                  <strong>Shopping et commandes</strong>
                  <small>Commandez facilement nos services.</small>
                </div>
              </div>

              <div className="auth-service">
                <span><GraduationCap size={20} /></span>
                <div>
                  <strong>Formations numériques</strong>
                  <small>Développez vos compétences.</small>
                </div>
              </div>

              <div className="auth-service">
                <span><Server size={20} /></span>
                <div>
                  <strong>Hébergement web</strong>
                  <small>Hébergez vos projets en ligne.</small>
                </div>
              </div>
            </div>
          </div>

          <div className="auth-visuel-bas">
            <ShieldCheck size={18} />
            <span>Un espace sécurisé pour gérer vos activités.</span>
          </div>
        </aside>

        {/* PARTIE DROITE */}
        <main className="auth-formulaire">

          <div className="auth-formulaire-interieur">

            <div className="auth-mobile-logo">
              <Link to="/">
                <img src="/logo-architect.png" alt="ARCHITECH DIGITAL" />
              </Link>
            </div>

            {!motDePasseOublie && (
              <div className="auth-onglets">
                <NavLink
                  to="/connexion"
                  state={state}
                  className={({ isActive }) =>
                    isActive ? 'auth-onglet actif' : 'auth-onglet'
                  }
                >
                  Connexion
                </NavLink>

                <NavLink
                  to="/inscription"
                  state={state}
                  className={({ isActive }) =>
                    isActive ? 'auth-onglet actif' : 'auth-onglet'
                  }
                >
                  Inscription
                </NavLink>
              </div>
            )}

            {motDePasseOublie && (
              <Link to="/connexion" state={state} className="auth-lien-retour">
                <ArrowLeft size={16} />
                Retour à la connexion
              </Link>
            )}

            <Outlet />

            <div className="auth-securite">
              <ShieldCheck size={16} />
              <span>Vos informations sont protégées et sécurisées.</span>
            </div>
          </div>

          <div className="auth-pied">
            <Link to="/" className="auth-retour">
              <ArrowLeft size={15} />
              Retour au site
            </Link>

            <span>© {new Date().getFullYear()} ARCHITECH DIGITAL</span>
          </div>

        </main>
      </div>
    </div>
  )
}

export default AuthLayout
