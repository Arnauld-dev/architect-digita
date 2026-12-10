// Composant provisoire : affiche le titre d'une page pas encore développée.
// Il sera remplacé page par page dans les phases suivantes.
function PagePlaceholder({ titre }) {
  return (
    <section className="container placeholder">
      <h1>{titre}</h1>
      <p>Page en construction.</p>
    </section>
  )
}

export default PagePlaceholder