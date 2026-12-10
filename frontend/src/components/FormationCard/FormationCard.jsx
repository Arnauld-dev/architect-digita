
function FormationCard({ formation }) {

  return (
    <article className="carte carte-image">
      <img src={formation.image} alt={formation.titre} />
      <div className="carte-corps">
        {formation.exemple && <span className="badge-exemple">Exemple</span>}
        <h3>{formation.titre}</h3>
        <p className="carte-texte">{formation.description}</p>
      
      </div>
    </article>
  )
}

export default FormationCard