
import { Link } from 'react-router-dom'
import { ShieldCheck, FileText, ArrowLeft } from 'lucide-react'
import { siteInfo } from '../../../config/siteInfo.js'
import './LegalPages.css'

function LegalLayout({ titre, introduction, icone: Icone, children }) {
  return (
    <div className="legal-page">
      <header className="legal-header">
        <Link to="/" className="legal-retour">
          <ArrowLeft size={17} />
          Retour au site
        </Link>

        <Link to="/" className="legal-marque">
          {siteInfo.nom}
        </Link>
      </header>

      <main className="legal-contenu">
        <div className="legal-hero">
          <div className="legal-hero-icone">
            <Icone size={30} />
          </div>

          <span className="legal-surtitre">{siteInfo.nom}</span>

          <h1>{titre}</h1>

          <p>{introduction}</p>

          <small>Dernière mise à jour : 14 décembre 2026</small>
        </div>

        <nav className="legal-onglets">
          <Link to="/politique-confidentialite">
            <ShieldCheck size={17} />
            Confidentialité
          </Link>

          <Link to="/conditions-utilisation">
            <FileText size={17} />
            Conditions d'utilisation
          </Link>
        </nav>

        <article className="legal-article">
          {children}
        </article>
      </main>

      
    </div>
  )
}

export default LegalLayout
