import { Link } from 'react-router-dom'
import { articles } from '../../data/articles.js'
import PageBanniere from '../../components/PageBanniere/PageBanniere.jsx'


function Blog() {
  return (
    <>
      <PageBanniere
        titre="Nos Actualités"
        sousTitre="Restez informé avec ARCHITECH DIGITAL"
        description="Découvrez nos dernières nouvelles, nos projets, nos conseils et les évolutions de nos services."
        image="/image/hero/actualites-banner.jpeg"
      />
      <section className="section">
        <div className="container">
          {articles.length > 0 ? (
            <div className="grille grille-3">
              {articles.map((a) => (
                <article key={a.slug} className="carte carte-image">

                  <div className="carte-corps">
                    <p className="niveau">
                      {a.categorie} · {new Date(a.date).toLocaleDateString('fr-FR')}
                      {a.auteur && ` · ${a.auteur}`}
                    </p>
                    <h3>{a.titre}</h3>
                    <p className="carte-texte">{a.resume}</p>
                    <Link to={`/actualites/${a.slug}`} className="btn btn-secondary">
                      Lire la suite
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="message-vide">Nos articles seront publiés ici prochainement.</p>
          )}
        </div>
      </section>
    </>
  )
}

export default Blog