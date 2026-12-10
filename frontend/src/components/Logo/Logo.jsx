import { useState } from 'react'
import { siteInfo } from '../../config/siteInfo.js'
import './Logo.css'

const LOGO = '/logo-architect.png' // fichier dans public/

// Affiche le logo. Si l'image est introuvable, affiche le nom en texte.
// className : 'logo-img-header', 'logo-img-footer' ou 'logo-img-auth' (voir Logo.css)
function Logo({ className = 'logo-img-header' }) {
  const [erreur, setErreur] = useState(false)

  if (erreur) {
    return (
      <span className="logo-texte">
        ARCHITECH <span>DIGITAL</span>
      </span>
    )
  }

  return (
    <img
      src={LOGO}
      alt={`Logo ${siteInfo.nom}`}
      className={className}
      onError={() => setErreur(true)}
    />
  )
}

export default Logo