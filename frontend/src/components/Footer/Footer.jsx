import { Link, useNavigate } from 'react-router-dom'
import { MapPin, Phone, Mail } from 'lucide-react'
import { siteInfo, lienWhatsApp } from '../../config/siteInfo.js'
import { useAuth } from '../../context/AuthContext.jsx'
import './Footer.css'
import Logo from '../Logo/Logo.jsx'

const navigation = [
  { texte: 'Accueil', chemin: '/' },
  { texte: 'Services', chemin: '/services' },
  { texte: 'Formations', chemin: '/formations' },
  { texte: 'Shopping', chemin: '/shopping' },
  { texte: 'Hébergement', chemin: '/hebergement' },
]

const services = [
  { texte: 'Développement web', chemin: '/services' },
  { texte: 'Applications mobiles', chemin: '/services' },
  { texte: 'Design graphique', chemin: '/services' },
  { texte: 'Marketing digital', chemin: '/services' },
  { texte: 'Hébergement', chemin: '/hebergement' },
  { texte: 'Voir tous les services', chemin: '/services' },
]

const informations = [
  { texte: 'FAQ', chemin: '/faq' },
  { texte: 'Contact', chemin: '/contact' },
  { texte: 'Mon compte', chemin: '/mon-compte' },
  { texte: 'Payer ma facture', chemin: '/payer-facture' },
  { texte: 'Politique de confidentialité', chemin: '/politique-confidentialite' },
  { texte: "Conditions d'utilisation", chemin: '/conditions-utilisation' },
]

const reseaux = [
  { texte: 'Facebook', lien: siteInfo.facebook },
  { texte: 'Instagram', lien: siteInfo.instagram },
  { texte: 'LinkedIn', lien: siteInfo.linkedin },
].filter((reseau) => reseau.lien)

function Footer() {
  const { estConnecte, deconnecter } = useAuth()
  const navigate = useNavigate()

  const seDeconnecter = () => {
    deconnecter()
    navigate('/')
  }

  return (
    <footer className="footer">
      <div className="container">
      
        <div className="footer-haut">
          <div>
                        <div className="footer-logo">
              <Logo className="logo-img-footer" />
            </div>
          </div>

          <div className="footer-boutons">
            {estConnecte ? (
              <>
                <Link to="/mon-compte" className="btn btn-primary">Mon compte</Link>
                <button className="btn btn-contour" onClick={seDeconnecter}>Déconnexion</button>
              </>
            ) : (
              <>
                <Link to="/connexion" className="btn btn-primary">Connexion</Link>
                <Link to="/inscription" className="btn btn-contour">Inscription</Link>
              </>
            )}
           
          </div>
        </div>

        
        <div className="footer-colonnes">
          <div>
            <h3>Navigation</h3>
            <ul>
              {navigation.map((l) => (
                <li key={l.chemin}><Link to={l.chemin}>{l.texte}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Nos services</h3>
            <ul>
              {services.map((l) => (
                <li key={l.texte}><Link to={l.chemin}>{l.texte}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Informations</h3>
            <ul>
              {informations.map((l) => (
                <li key={l.chemin}><Link to={l.chemin}>{l.texte}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Contact</h3>
            <ul className="footer-contact">
              <li><MapPin size={18} /> <span>{siteInfo.adresse}</span></li>
              <li><Phone size={18} /> <span>{siteInfo.telephone}</span></li>
              <li><Mail size={18} /> <span>{siteInfo.email}</span></li>
            </ul>
          </div>
        </div>

      
        <div className="footer-bas">
          <p>© {new Date().getFullYear()} {siteInfo.nom}. Tous droits réservés.</p>
          {reseaux.length > 0 && (
            <ul className="footer-reseaux">
              {reseaux.map((r) => (
                <li key={r.texte}>
                  <a href={r.lien} target="_blank" rel="noopener noreferrer">{r.texte}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  )
}

export default Footer