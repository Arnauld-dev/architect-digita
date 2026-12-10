import { useState } from 'react'
import { Check } from 'lucide-react'
import { lignes, formaterPrix, lienValide } from '../../data/hebergement.js'
import './HostingCard.css'
import { Link } from 'react-router-dom'

function HostingCard({ pack }) {
  const [ouvert, setOuvert] = useState(false)
  const caracteristiques = lignes.filter((l) => pack[l.cle])

  return (
    <article className="carte-heberg">
      <h3 className="heberg-nom">
        {pack.nom}
        {pack.exemple && <span className="badge-exemple">Exemple</span>}
      </h3>


      <p className="heberg-prix">{formaterPrix(pack)}</p>

      <div className="heberg-corps">
        {caracteristiques.length > 0 ? (
          <ul className="carac-liste">
            {caracteristiques.map((l) => (
              <li key={l.cle}>
                <Check size={18} />
                <span>{l.label} : <strong>{pack[l.cle]}</strong></span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="carte-texte">Caractéristiques à confirmer.</p>
        )}

        <button className="lien-bouton" onClick={() => setOuvert(!ouvert)} aria-expanded={ouvert}>
          {ouvert ? 'Masquer les détails' : 'Voir les détails'}
        </button>

        {ouvert && (
          <div className="carte-details">
            <p>Durée : {pack.duree || 'à confirmer'}</p>
            {pack.autres.length > 0 && (
              <ul>{pack.autres.map((a) => <li key={a}>{a}</li>)}</ul>
            )}
            <p>
              {pack.renouvellement
                ? `Renouvellement : ${pack.renouvellement}`
                : 'Conditions de renouvellement à confirmer.'}
            </p>
          </div>
        )}
      </div>

      <div className="heberg-pied">
        {lienValide(pack.lienCommande) ? (
          <a href={pack.lienCommande} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
            Commander
          </a>
        ) : (
          <Link to="/connexion" className="btn btn-primary">
            Commander maintenant
          </Link>
        )}
      </div>
    </article>
  )
}

export default HostingCard