import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api.js'
import { adapterPackage } from '../../utils/hostingAdapter.js'
import { Target, Eye, ShieldCheck, Layers, GraduationCap, Server } from 'lucide-react'
import { siteInfo } from '../../config/siteInfo.js'

import { formations } from '../../data/formations.js'
import { realisations } from '../../data/realisations.js'
import { partenaires } from '../../data/partenaires.js'
import HeroSlider from '../../components/HeroSlider/HeroSlider.jsx'
import ServiceCard from '../../components/ServiceCard/ServiceCard.jsx'
import HostingCard from '../../components/HostingCard/HostingCard.jsx'
import FormationCard from '../../components/FormationCard/FormationCard.jsx'
import Reveal from '../../components/Reveal/Reveal.jsx'
import './Accueil.css'

function Accueil() {
  const [servicesChoisis, setServicesChoisis] = useState([])
  const [chargementServices, setChargementServices] = useState(true)
  const [erreurServices, setErreurServices] = useState('')
  const [offres, setOffres] = useState([])
const [chargementOffres, setChargementOffres] = useState(true)
const [erreurOffres, setErreurOffres] = useState('')


  useEffect(() => {
    const chargerServices = async () => {
      try {
        const response = await api.get('/services/featured')
        setServicesChoisis(response.data.data)
      } catch (error) {
        console.error('Erreur lors du chargement des services :', error)
        setErreurServices('Impossible de charger les services.')
      } finally {
        setChargementServices(false)
      }
    }

    chargerServices()
  }, [])

  useEffect(() => {
    const chargerOffres = async () => {
      try {
        const response = await api.get('/hosting-packages')
        const donnees = response.data.data || []

        setOffres(
          donnees
            .map(adapterPackage)
            .filter((pack) => pack.publie)
            .slice(0, 3)
        )
      } catch (error) {
        console.error('Erreur de chargement des hébergements :', error)
        setErreurOffres('Impossible de charger les offres.')
      } finally {
        setChargementOffres(false)
      }
    }

    chargerOffres()
  }, [])

  return (
    <>
      <HeroSlider />
      {/*section pour la presentation* */}

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="presentation-grille">
              <div>
                <h2>Qui sommes-nous ?</h2>
                <p className="presentation-texte">{siteInfo.presentation}</p>
                <div className="mvv">
                  <div className="mvv-bloc">
                    <Target size={22} />
                    <div><h3>Mission</h3><p>{siteInfo.mission}</p></div>
                  </div>

                </div>
              </div>
              <img
                src="/image/presentation/presentation.jpeg"
                alt="L’équipe d’ARCHITECH DIGITAL"
                className="image-presentation"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/*  section pour les Services  */}
      <section className="section section-gris">
        <div className="container">
          <div className="section-titre">
            <h2>Nos services</h2>
            <p>Une sélection de ce que nous pouvons réaliser pour vous.</p>
          </div>
          <Reveal>
            <div className="grille grille-4">
              {chargementServices ? (
                <p>Chargement des services...</p>
              ) : erreurServices ? (
                <p role="alert">{erreurServices}</p>
              ) : servicesChoisis.length === 0 ? (
                <p>Aucun service mis en avant pour le moment.</p>
              ) : (
                servicesChoisis.map((s) => (
                  <ServiceCard key={s.id} service={s} />
                ))
              )}
            </div>
          </Reveal>
          <div className="section-action">
            <Link to="/services" className="btn btn-secondary">Voir tous les services</Link>
          </div>
        </div>
      </section>

      {/* section pour l'hébergement */}
      <section className="section">
        <div className="container">
          <div className="section-titre">
            <h2>Hébergement</h2>
            <p>Découvrez les offres d’hébergement disponibles sur LWS.</p>
          </div>
          <Reveal>
            {chargementOffres ? (
              <p>Chargement des offres...</p>
            ) : erreurOffres ? (
              <p role="alert">{erreurOffres}</p>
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
          <div className="section-action">
            <Link to="/hebergement" className="btn btn-secondary">Découvrir nos offres</Link>
          </div>
        </div>
      </section>

      {/* 6.5 Réalisations */}

      

      {/* Pourquoi nous choisir */}
      <section className="section section-gris">
        <div className="container">
          <div className="section-titre">
            <h2>Pourquoi choisir {siteInfo.nom} ?</h2>
          </div>
          <Reveal>
            <div className="grille grille-3">
              <article className="carte">
                <div className="carte-icone"><Layers size={26} /></div>
                <h3>Une offre complète</h3>
                <p className="carte-texte">Quatorze services numériques réunis au même endroit, du web au réseau.</p>
              </article>
              <article className="carte">
                <div className="carte-icone"><GraduationCap size={26} /></div>
                <h3>Formation incluse</h3>
                <p className="carte-texte">Des formations informatiques pour développer vos compétences.</p>
              </article>
              <article className="carte">
                <div className="carte-icone"><Server size={26} /></div>
                <h3>Hébergement et maintenance</h3>
                <p className="carte-texte">Un accompagnement après la mise en ligne de votre projet.</p>
              </article>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6.8 Partenaires : masquée tant qu'aucun partenaire confirmé */}
      {partenaires.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-titre"><h2>Nos partenaires</h2></div>
            <ul className="logos">
              {partenaires.map((p) => (
                <li key={p.id}><img src={p.logo} alt={`Logo ${p.nom}`} /></li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 6.9 Appel à l'action */}

      <section className="cta">
        <div className="container">
          <h2>Démarrez votre projet numérique</h2>
          <p>Parlons de vos besoins et construisons ensemble la solution adaptée.</p>
          <div className="hero-boutons cta-boutons">
            <Link to="/connexion" className="btn btn-primary">Demander un devis</Link>
            <Link to="/contact" className="btn btn-outline-blanc">Nous contacter</Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default Accueil