import { Link, useParams } from 'react-router-dom'
import { formations, valeur } from '../../data/formations.js'
import PageBanniere from '../../components/PageBanniere/PageBanniere.jsx'

// Affiche une liste, ou "À fournir" si elle est vide
function Liste({ titre, elements }) {
  return (
    <div className="detail-bloc">
      <h3>{titre}</h3>
      {elements.length > 0 ? (
        <ul className="liste-puces">
          {elements.map((e) => <li key={e}>{e}</li>)}
        </ul>
      ) : (
        <p className="carte-texte">À fournir.</p>
      )}
    </div>
  )
}

function Texte({ titre, texte }) {
  return (
    <div className="detail-bloc">
      <h3>{titre}</h3>
      <p className="carte-texte">{texte || 'À fournir.'}</p>
    </div>
  )
}

function FormationDetails() {
  const { id } = useParams() // l'identifiant dans l'adresse /formations/:id
  const f = formations.find((x) => x.id === id)

  if (!f) {
    return (
      <section className="container placeholder">
        <h1>Formation introuvable</h1>
        <p><Link to="/formations">Retour aux formations</Link></p>
      </section>
    )
  }

  const tarif = f.tarif ? `${f.tarif} ${f.devise}`.trim() : ''
  const infos = [
    ['Code', f.code], ['Domaine', f.domaine], ['Niveau', f.niveau],
    ['Durée', f.duree], ['Volume horaire', f.volumeHoraire],
    ['Mode', f.mode], ['Formateur', f.formateur], ['Tarif', tarif],
  ]

  return (
    <>
      <PageBanniere titre={f.titre} intro={f.description} />
      <section className="section">
        <div className="container">
          {f.exemple && <span className="badge-exemple">Exemple</span>}

          <div className="infos-grille">
            {infos.map(([label, v]) => (
              <div key={label} className="info-bloc">
                <small>{label}</small>
                <strong>{valeur(v)}</strong>
              </div>
            ))}
          </div>

          <Liste titre="Objectifs" elements={f.objectifs} />
          <Liste titre="Compétences visées" elements={f.competences} />
          <Liste titre="Prérequis" elements={f.prerequis} />
          <Liste titre="Modules" elements={f.modules} />
          <Texte titre="Méthode pédagogique" texte={f.methode} />
          <Texte titre="Calendrier" texte={f.calendrier} />
          <Texte titre="Modalités d’évaluation" texte={f.evaluation} />

          <div className="detail-bloc">
            <h3>Sessions</h3>
            {f.sessions.length === 0 && <p className="carte-texte">Aucune session programmée.</p>}
            {f.sessions.map((s) => (
              <div key={s.code} className="session">
                <div>
                  <strong>{s.code}</strong>
                  <span className={`statut statut-${s.statut.toLowerCase()}`}>{s.statut}</span>
                  <p className="niveau">
                    Début : {valeur(s.debut)} · Horaire : {valeur(s.horaire)} · Places : {valeur(s.places)}
                  </p>
                </div>
                <div className="boutons-ligne">
                  {/* PHASE 5 : l'inscription sera reliée à l'espace client */}
                  <button className="btn btn-primary" disabled>
                    {s.statut === 'Ouverte' ? 'S’inscrire (bientôt)' : 'Inscription fermée'}
                  </button>
                  <Link to="/contact" className="btn btn-secondary">Demander des informations</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default FormationDetails