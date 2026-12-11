
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Code, ShoppingCart, Braces, Smartphone, Settings, Search, Megaphone,
  PenTool, Palette, Wifi, Server, ClipboardList, Map, GraduationCap,
} from 'lucide-react'
import './ServiceCard.css'

const icones = {
  Code, ShoppingCart, Braces, Smartphone, Settings, Search, Megaphone,
  PenTool, Palette, Wifi, Server, ClipboardList, Map, GraduationCap,
}

function ServiceCard({ service, extensible = false }) {
  const [ouvert, setOuvert] = useState(false)

  // Accepte une icône venant de l'API (texte) ou un composant React.
  const Icone = typeof service.icone === 'string'
    ? icones[service.icone] || Code
    : service.icone || Code

  return (
    <article className="carte">
      <div className="carte-icone">
        <Icone size={26} />
      </div>

      <h3>{service.titre}</h3>
      <p className="carte-texte">{service.description}</p>

      {extensible ? (
        <>
          <button
            className="lien-bouton"
            onClick={() => setOuvert(!ouvert)}
            aria-expanded={ouvert}
          >
            {ouvert ? 'Masquer les détails' : 'Voir les détails'}
          </button>

          {ouvert && (
            <p className="carte-details">
              {service.details || "Description détaillée à fournir par l'entreprise."}
            </p>
          )}
        </>
      ) : (
        <Link to="/services" className="lien-fleche">
          En savoir plus →
        </Link>
      )}
    </article>
  )
}

export default ServiceCard
