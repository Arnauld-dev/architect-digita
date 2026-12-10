import { useState } from 'react'
import { formations, domaines, niveaux } from '../../data/formations.js'
import PageBanniere from '../../components/PageBanniere/PageBanniere.jsx'
import FormationCard from '../../components/FormationCard/FormationCard.jsx'

function Formations() {
  const [domaine, setDomaine] = useState('')
  const [niveau, setNiveau] = useState('')
  const [ouvertes, setOuvertes] = useState(false) // disponibilité

  // On garde les formations qui respectent tous les filtres choisis
  const resultat = formations.filter((f) => {
    if (domaine && f.domaine !== domaine) return false
    if (niveau && f.niveau !== niveau) return false
    if (ouvertes && !f.sessions.some((s) => s.statut === 'Ouverte')) return false
    return true
  })

  return (
    <>
      <PageBanniere
        titre="Nos formations"
        intro="Développez vos compétences avec nos formations informatiques."
      />
      <section className="section">
        <div className="container">
          <div className="filtres">
            <select className="champ" value={domaine} onChange={(e) => setDomaine(e.target.value)} aria-label="Domaine">
              <option value="">Tous les domaines</option>
              {domaines.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
            <select className="champ" value={niveau} onChange={(e) => setNiveau(e.target.value)} aria-label="Niveau">
              <option value="">Tous les niveaux</option>
              {niveaux.map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
            <label className="case">
              <input type="checkbox" checked={ouvertes} onChange={(e) => setOuvertes(e.target.checked)} />
              Sessions ouvertes uniquement
            </label>
          </div>

          {resultat.length > 0 ? (
            <div className="grille grille-3">
              {resultat.map((f) => <FormationCard key={f.id} formation={f} />)}
            </div>
          ) : (
            <p className="message-vide">Aucune formation ne correspond à votre recherche.</p>
          )}
        </div>
      </section>
    </>
  )
}

export default Formations