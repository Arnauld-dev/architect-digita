import { useState } from 'react'
import { realisations } from '../../data/realisations.js'
import PageBanniere from '../../components/PageBanniere/PageBanniere.jsx'
import ProjectCard from '../../components/ProjectCard/ProjectCard.jsx'

const categories = [...new Set(realisations.map((r) => r.categorie).filter(Boolean))]

function Realisations() {
  const [categorie, setCategorie] = useState('')
  const resultat = realisations.filter((r) => !categorie || r.categorie === categorie)

  return (
    <>
      <PageBanniere titre="Nos réalisations" intro="Découvrez les projets réalisés par ARCHITECH DIGITAL." />
      <section className="section">
        <div className="container">
          {categories.length > 0 && (
            <div className="filtres">
              <select className="champ" value={categorie} onChange={(e) => setCategorie(e.target.value)} aria-label="Catégorie">
                <option value="">Toutes les catégories</option>
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          )}
          {resultat.length > 0 ? (
            <div className="grille grille-3">
              {resultat.map((r) => <ProjectCard key={r.id} projet={r} />)}
            </div>
          ) : (
            <p className="message-vide">Nos projets réalisés seront présentés ici prochainement.</p>
          )}
        </div>
      </section>
    </>
  )
}

export default Realisations