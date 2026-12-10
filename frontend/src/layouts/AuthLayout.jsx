import { Link, Outlet, useLocation } from 'react-router-dom'
import { ArrowLeft, Laptop, Code, ShoppingCart, GraduationCap, Smartphone, Server } from 'lucide-react'
import './AuthLayout.css'
import '../components/ChampForm/ChampForm.css'

const pages = {
  '/connexion': {
    titre: 'Donnez vie à vos idées numériques.',
    texte: 'Connectez-vous pour commander, demander un devis et suivre vos demandes.',
    question: 'Pas encore de compte ?',
    lienTexte: 'Créer un compte',
    lien: '/inscription',
  },
  '/inscription': {
    titre: 'Rejoignez ARCHITECH DIGITAL.',
    texte: 'Un seul compte pour vos commandes, vos factures, vos devis et vos formations.',
    question: 'Déjà inscrit ?',
    lienTexte: 'Se connecter',
    lien: '/connexion',
  },
  '/mot-de-passe-oublie': {
    titre: 'Pas de panique.',
    texte: 'Nous vous aidons à retrouver l’accès à votre compte en quelques instants.',
    question: 'Vous vous souvenez ?',
    lienTexte: 'Retour à la connexion',
    lien: '/connexion',
  },
}

function AuthLayout() {
  const { pathname, state } = useLocation()
  const page = pages[pathname] || pages['/connexion']

  return (
    <div className="auth-page">
      <div className="auth-boite">
        {/* Moitié gauche : illustration */}
        <aside className="auth-visuel">
          <div className="auth-scene" aria-hidden="true">
            <div className="scene-cercle">
              <Laptop size={96} strokeWidth={1.5} />
            </div>
            <span className="scene-bulle scene-b1"><Code size={22} /></span>
            <span className="scene-bulle scene-b2"><ShoppingCart size={22} /></span>
            <span className="scene-bulle scene-b3"><GraduationCap size={22} /></span>
            <span className="scene-bulle scene-b4"><Smartphone size={22} /></span>
            <span className="scene-bulle scene-b5"><Server size={22} /></span>
          </div>

          <div className="auth-visuel-texte">
            <h2>{page.titre}</h2>
            <p>{page.texte}</p>
          </div>
        </aside>

        {/* Moitié droite : formulaire */}
        <main className="auth-formulaire">
          <div className="auth-formulaire-interieur">
            <div className="auth-haut">
              <Link to="/" className="auth-marque">
                ARCHITECH <span>DIGITAL</span>
              </Link>
             
            </div>

            <Outlet />
          </div>

          <p className="auth-bas">
            {page.question}{' '}
            <Link to={page.lien} state={state}>{page.lienTexte}</Link>
          </p>
          <Link to="/" className="auth-retour">
                <ArrowLeft size={16} /> Retour au site
              </Link>
        </main>
      </div>
    </div>
  )
}

export default AuthLayout