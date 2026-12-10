import { Link } from 'react-router-dom'
import { services } from '../../data/services.js'
import './Services.css'

function Services() {
  return (
    <section className="services-page">
      <div className="container services-grille">
        {/* Colonne de gauche */}
        <div className="services-intro">
          <p className="services-etiquette">
            <span className="services-trait" /> Ce que nous faisons
          </p>
          <h1>
            De l’idée à la mise en ligne, <span>un seul partenaire.</span>
          </h1>
          <p className="services-texte">
            Développement, réseaux, marketing, design et formation : tout ce qu’il faut pour
            exister et travailler en ligne.
          </p>
          <Link to="/connexion" className="services-lien">Demander un devis →</Link>
        </div>

        {/* Liste des 14 services */}
        <ul className="services-liste">
          {services.map((s) => {
            const Icone = s.icone
            return (
              <li key={s.id} className="service-item">
                <span className="service-icone"><Icone size={20} /></span>
                <div>
                  <h2>{s.titre}</h2>
                  <p>{s.description}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default Services