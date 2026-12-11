import { Link } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
import { useEffect, useState } from 'react'
import api from '../../services/api.js'
import { lignes, formaterPrix } from '../../data/hebergement.js'
import { adapterPackage } from '../../utils/hostingAdapter.js'
import PageBanniere from '../../components/PageBanniere/PageBanniere.jsx'
import HostingCard from '../../components/HostingCard/HostingCard.jsx'
import Accordion from '../../components/Accordion/Accordion.jsx'
import Reveal from '../../components/Reveal/Reveal.jsx'
const questions = [
  {
    question: 'Comment commander un package ?',
    reponse: 'Cliquez sur « Commander » : vous êtes redirigé vers le site officiel de LWS, où la commande et le paiement sont entièrement effectués.',
  },
  {
    question: 'Puis-je payer mon hébergement sur ARCHITECH DIGITAL ?',
    reponse: 'Non. La commande et le paiement des packages d’hébergement se font uniquement sur LWS.',
  },
  {
    question: 'Quelles sont les conditions de renouvellement ?',
    reponse: 'Réponse à fournir par l’entreprise.',
  },
]

function Hebergement() {
  const [offres, setOffres] = useState([])
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    const chargerOffres = async () => {
      try {
        const response = await api.get('/hosting-packages')
        const donnees = response.data.data || []
        setOffres(donnees.map(adapterPackage))
      } catch (error) {
        console.error('Erreur de chargement des offres :', error)
        setErreur('Impossible de charger les offres d’hébergement.')
      } finally {
        setChargement(false)
      }
    }

    chargerOffres()
  }, [])

  return (
    <>
      <PageBanniere
        titre="Hébergement"
        intro="Découvrez et comparez les packages d’hébergement disponibles sur LWS."
      />

      <section className="section">
        <div className="container presentation-grille">
          <div>
            <h2>Des offres d’hébergement pour vos projets</h2>
            <p className="presentation-texte">
              Consultez les offres ci-dessous. Lorsque vous cliquez sur « Commander », vous
              êtes redirigé vers le site officiel de LWS, où la commande et le paiement
              sont entièrement effectués.
            </p>
            <a href="https://www.lws.fr/" target="_blank" rel="noopener noreferrer" className="lien-fleche">
              Site officiel de LWS <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </section>


      <section className="section section-gris">
        <div className="container">
          <div className="section-titre"><h2>Nos packages</h2></div>
          <Reveal>
            {chargement ? (
              <p>Chargement des offres...</p>
            ) : erreur ? (
              <p role="alert">{erreur}</p>
            ) : offres.length === 0 ? (
              <p>Aucune offre disponible pour le moment.</p>
            ) : (
              <div className="grille grille-3">
                {offres.map((p) => (
                  <HostingCard key={p.id} pack={p} />
                ))}
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* Comparaison */}
      <section className="section">
        <div className="container">
          <div className="section-titre"><h2>Comparer les packages</h2></div>
          <div className="tableau-defilant">
            <table className="tableau">
              <thead>
                <tr>
                  <th></th>
                  {offres.map((p) => <th key={p.id}>{p.nom}</th>)}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>Prix</th>
                  {offres.map((p) => <td key={p.id}>{formaterPrix(p)}</td>)}
                </tr>
                {lignes.map((l) => (
                  <tr key={l.cle}>
                    <th>{l.label}</th>
                    {offres.map((p) => <td key={p.id}>{p[l.cle] || 'À confirmer'}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Avantages : uniquement des faits confirmés */}
      <section className="section section-gris">
        <div className="container">
          <div className="section-titre"><h2>À savoir</h2></div>
          <div className="carte carte-centrale">
            <p>Commande et paiement entièrement effectués sur le site officiel de LWS.</p>
            <p className="carte-texte">Les autres avantages seront ajoutés lorsqu’ils seront confirmés par l’entreprise.</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container container-etroit">
          <div className="section-titre"><h2>Questions fréquentes</h2></div>
          <Accordion questions={questions} />
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>Besoin d’aide pour choisir ?</h2>
          <p>Contactez-nous, nous vous aiderons à choisir l’offre adaptée.</p>
          <div className="hero-boutons cta-boutons">
            <Link to="/contact" className="btn btn-primary">Nous contacter</Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default Hebergement