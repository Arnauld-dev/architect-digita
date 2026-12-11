import { useState, useEffect, useRef, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import api from '../../services/api.js'
import { articles } from '../../data/articles.js'
import './Recherche.css'

// Enlève accents et majuscules pour comparer
const normaliser = (s) =>
  String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

const pages = [
  { titre: 'Accueil', chemin: '/' },
  { titre: 'Services', chemin: '/services' },

  { titre: 'Shopping', chemin: '/shopping' },
  { titre: 'Hébergement', chemin: '/hebergement' },
  { titre: 'Réalisations', chemin: '/realisations' },
  { titre: 'Blog', chemin: '/blog' },
  { titre: 'Contact', chemin: '/contact' },
  { titre: 'FAQ', chemin: '/faq' },
  { titre: 'Demander un devis', chemin: '/devis' },
  { titre: 'Payer ma facture', chemin: '/payer-facture' },
]

// Liste de ce qu'on peut trouver (construite une seule fois)
const index = [
  ...pages.map((p) => ({ type: 'Page', titre: p.titre, texte: '', chemin: p.chemin })),
  ...articles.map((a) => ({ type: 'Article', titre: a.titre, texte: a.resume, chemin: `/blog/${a.slug}` })),
]

function Recherche() {
  
  const [ouvert, setOuvert] = useState(false)
  const [terme, setTerme] = useState('')
  const champ = useRef(null)
  const [services, setServices] = useState([])

useEffect(() => {
  const chargerServices = async () => {
    try {
      const response = await api.get('/services')
      setServices(response.data.data)
    } catch (error) {
      console.error('Erreur de chargement des services :', error)
    }
  }

  chargerServices()
}, [])

  const fermer = () => {
    setOuvert(false)
    setTerme('')
  }

  // Focus à l'ouverture, Échap pour fermer
  useEffect(() => {
    if (!ouvert) return
    champ.current?.focus()
    const surTouche = (e) => e.key === 'Escape' && fermer()
    window.addEventListener('keydown', surTouche)
    return () => window.removeEventListener('keydown', surTouche)
  }, [ouvert])

  const requete = normaliser(terme.trim())
 const resultats = useMemo(() => {
  if (requete.length < 2) return []

  const servicesIndex = services.map((s) => ({
    type: 'Service',
    titre: s.titre,
    texte: s.description || '',
    chemin: '/services',
  }))

  return [...index, ...servicesIndex]
    .filter((e) =>
      normaliser(`${e.titre} ${e.texte}`).includes(requete)
    )
    .slice(0, 8)
}, [requete, services])

  return (
    <>
      <button
        type="button"
        className="recherche-bouton"
        onClick={() => setOuvert(!ouvert)}
        aria-label={ouvert ? 'Fermer la recherche' : 'Rechercher'}
        aria-expanded={ouvert}
      >
        {ouvert ? <X size={22} /> : <Search size={22} />}
      </button>

      {ouvert && (
        <div className="recherche-panneau" role="search">
          <div className="container">
            <div className="recherche-champ">
              <Search size={20} />
              <input
                ref={champ}
                type="search"
                value={terme}
                onChange={(e) => setTerme(e.target.value)}
                placeholder="Rechercher une page, un service, une formation…"
                aria-label="Rechercher"
              />
            </div>

            {requete.length >= 2 && (
              resultats.length > 0 ? (
                <ul className="recherche-resultats">
                  {resultats.map((r, i) => (
                    <li key={`${r.chemin}-${i}`}>
                      <Link to={r.chemin} onClick={fermer}>
                        <span className="recherche-type">{r.type}</span>
                        <strong>{r.titre}</strong>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="recherche-vide">Aucun résultat pour « {terme} ».</p>
              )
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default Recherche