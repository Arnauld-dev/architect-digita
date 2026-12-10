// Bannière bleue en haut des pages (titre + introduction).
function PageBanniere({ titre, intro }) {
  return (
    <section className="banniere">
      <div className="container">
        <h1>{titre}</h1>
        {intro && <p>{intro}</p>}
      </div>
    </section>
  )
}

export default PageBanniere