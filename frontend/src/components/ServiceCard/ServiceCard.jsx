import { useState } from 'react'
import { Link } from 'react-router-dom'
import './ServiceCard.css'

// extensible = false : carte de l'accueil (lien "En savoir plus")
// extensible = true  : carte de la page Services (bouton pour voir les détails)
function ServiceCard({ service, extensible = false }) {
  const [ouvert, setOuvert] = useState(false)
  const Icone = service.icone

  return (
    <article className="carte">
      <div className="carte-icone">
        <Icone size={26} />
      </div>
      <h3>{service.titre}</h3>
      <p className="carte-texte">{service.description}</p>

      {extensible ? (
        <>
          <button className="lien-bouton" onClick={() => setOuvert(!ouvert)} aria-expanded={ouvert}>
            {ouvert ? 'Masquer les détails' : 'Voir les détails'}
          </button>
          {ouvert && (
            <p className="carte-details">
              {service.details || 'Description détaillée à fournir par l’entreprise.'}
            </p>
          )}
        </>
      ) : (
        <Link to="/services" className="lien-fleche">En savoir plus →</Link>
      )}
    </article>
  )
}

export default ServiceCard