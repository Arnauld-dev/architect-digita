
function PageBanniere({
  titre,
  intro,
  image,
  sousTitre,
  description,
  boutonTexte,
  boutonLien,
  visuelTitre,
  visuelDescription,
}) {
  const banniereDetaillee = sousTitre || description || boutonTexte

  return (
    <section
      className={`banniere ${banniereDetaillee ? 'banniere-detaillee' : ''}`}
      style={
        image
          ? {
              backgroundImage: `linear-gradient(90deg, rgba(32, 64, 97, 0.96) 0%, rgba(11, 34, 57, 0.82) 48%, rgba(11, 34, 57, 0.25) 100%), url("${image}")`,
            }
          : undefined
      }
    >
      <div className="container banniere-contenu">
        <div className="banniere-texte">
          <h1>{titre}</h1>

          {sousTitre && <h2>{sousTitre}</h2>}

          {(description || intro) && (
            <p>{description || intro}</p>
          )}

          {boutonTexte && boutonLien && (
            <a
              href={boutonLien}
              className="btn btn-primary banniere-bouton"
              target="_blank"
              rel="noopener noreferrer"
            >
              {boutonTexte}
            </a>
          )}
        </div>

        {(visuelTitre || visuelDescription) && (
          <div className="banniere-visuel">
            {visuelTitre && <h3>{visuelTitre}</h3>}
            {visuelDescription && <p>{visuelDescription}</p>}
          </div>
        )}
      </div>
    </section>
  )
}

export default PageBanniere
