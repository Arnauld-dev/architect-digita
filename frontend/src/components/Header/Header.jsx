import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ArrowRight, Phone } from 'lucide-react'
import { siteInfo, lienTelephone } from '../../config/siteInfo.js'
import Logo from '../Logo/Logo.jsx'
import Recherche from '../Recherche/Recherche.jsx'

import './Header.css'

const liens = [
  { texte: 'Accueil', chemin: '/' },
  { texte: 'Services', chemin: '/services' },
  { texte: 'Hébergement', chemin: '/hebergement' },
  { texte: 'Shopping', chemin: '/shopping' },
  { texte: 'Actualités', chemin: '/actualites' },
  { texte: 'Contact', chemin: '/contact' },
  
]


function Header() {
  const [menuOuvert, setMenuOuvert] = useState(false)
  const [defile, setDefile] = useState(false)

  useEffect(() => {
    const surDefilement = () => setDefile(window.scrollY > 10)
    surDefilement()
    window.addEventListener('scroll', surDefilement)
    return () => window.removeEventListener('scroll', surDefilement)
  }, [])

  const fermerMenu = () => setMenuOuvert(false)

  return (
    <header className={defile ? 'header header-defile' : 'header'}>
      <div className="container header-interieur">
        <Link to="/" className="logo" onClick={fermerMenu} aria-label="Accueil">
          <Logo className="logo-img-header" />
        </Link>

        <nav className={menuOuvert ? 'nav nav-ouvert' : 'nav'} aria-label="Navigation principale">
          <ul className="nav-liens">
            {liens.map((lien) => (
              <li key={lien.chemin}>
                <NavLink to={lien.chemin} end className="nav-lien" onClick={fermerMenu}>
                  {lien.texte}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <a href={lienTelephone()} className="nav-tel" aria-label={`Appeler ${siteInfo.telephone}`}>
              <Phone size={18} /> {siteInfo.telephone}
            </a>
            <span className="rech-bureau"><Recherche /></span>
            <Link to="/connexion" className="btn btn-primary btn-connexion" onClick={fermerMenu}>
              Demander un devis <ArrowRight size={18} />
            </Link>
          </div>
        </nav>

        <div className="header-outils">
          <span className="rech-mobile"><Recherche /></span>
          <button
            className="burger"
            onClick={() => setMenuOuvert(!menuOuvert)}
            aria-label={menuOuvert ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOuvert}
          >
            {menuOuvert ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header

