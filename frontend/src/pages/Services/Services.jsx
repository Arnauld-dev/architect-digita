
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Code,
  ShoppingCart,
  Braces,
  Smartphone,
  Settings,
  Search,
  Megaphone,
  PenTool,
  Palette,
  Wifi,
  Server,
  ClipboardList,
  Map,
  GraduationCap,
} from 'lucide-react'

import api from '../../services/api.js'
import './Services.css'

// Correspondance entre les noms enregistrés dans Laravel
// et les composants d'icônes Lucide.
const icones = {
  Code,
  ShoppingCart,
  Braces,
  Smartphone,
  Settings,
  Search,
  Megaphone,
  PenTool,
  Palette,
  Wifi,
  Server,
  ClipboardList,
  Map,
  GraduationCap,
}

function Services() {
  const [services, setServices] = useState([])
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    const chargerServices = async () => {
      try {
        const response = await api.get('/services')
        setServices(response.data.data)
      } catch (error) {
        console.error('Erreur lors du chargement des services :', error)
        setErreur('Impossible de charger les services. Veuillez réessayer plus tard.')
      } finally {
        setChargement(false)
      }
    }

    chargerServices()
  }, [])

  return (
    <section className="services-page">
      <div className="container services-grille">

        {/* Colonne de gauche */}
        <div className="services-intro">
          <p className="services-etiquette">
            <span className="services-trait" />
            Ce que nous faisons
          </p>

          <h1>
            De l'idée à la mise en ligne, <span>un seul partenaire.</span>
          </h1>

          <p className="services-texte">
            Développement, réseaux, marketing, design et formation :
            tout ce qu'il faut pour exister et travailler en ligne.
          </p>

          <Link to="/connexion" className="services-lien">
            Demander un devis →
          </Link>
        </div>

        {/* Liste des services venant de Laravel */}
        {chargement ? (
          <p>Chargement des services...</p>
        ) : erreur ? (
          <p role="alert">{erreur}</p>
        ) : services.length === 0 ? (
          <p>Aucun service disponible pour le moment.</p>
        ) : (
          <ul className="services-liste">
            {services.map((service) => {
              const Icone = icones[service.icone] || Code

              return (
                <li key={service.id} className="service-item">
                  <span className="service-icone">
                    <Icone size={20} />
                  </span>

                  <div>
                    <h2>{service.titre}</h2>
                    <p>{service.description}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        )}

      </div>
    </section>
  )
}

export default Services
