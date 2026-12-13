import { Link, useParams } from 'react-router-dom'
import { articles } from '../../data/articles.js'
import PageBanniere from '../../components/PageBanniere/PageBanniere.jsx'


function ArticleDetails() {
  const { slug } = useParams()
  const a = articles.find((x) => x.slug === slug)

  if (!a) {
    return (
      <section className="container placeholder">
        <h1>Article introuvable</h1>
        <p><Link to="/actualites">Retour au blog</Link></p>
      </section>
    )
  }

  return (
    <>
      <PageBanniere titre={a.titre} intro={`${a.categorie} · ${new Date(a.date).toLocaleDateString('fr-FR')}`} />
      <section className="section">
        <div className="container container-etroit">
         
          {a.auteur && <p className="niveau">Par {a.auteur}</p>}
          {a.contenu.map((paragraphe, i) => <p key={i} className="article-paragraphe">{paragraphe}</p>)}
          <p><Link to="/actualites">← Retour au blog</Link></p>
        </div>
      </section>
    </>
  )
}

export default ArticleDetails