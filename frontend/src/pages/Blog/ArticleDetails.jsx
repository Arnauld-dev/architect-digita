import { Link, useParams } from 'react-router-dom'
import { articles } from '../../data/articles.js'
import PageBanniere from '../../components/PageBanniere/PageBanniere.jsx'
import ImageProvisoire from '../../components/ImageProvisoire/ImageProvisoire.jsx'

function ArticleDetails() {
  const { slug } = useParams()
  const a = articles.find((x) => x.slug === slug)

  if (!a) {
    return (
      <section className="container placeholder">
        <h1>Article introuvable</h1>
        <p><Link to="/blog">Retour au blog</Link></p>
      </section>
    )
  }

  return (
    <>
      <PageBanniere titre={a.titre} intro={`${a.categorie} · ${new Date(a.date).toLocaleDateString('fr-FR')}`} />
      <section className="section">
        <div className="container container-etroit">
          <ImageProvisoire texte="Image de couverture à fournir" ratio="16 / 9" />
          {a.auteur && <p className="niveau">Par {a.auteur}</p>}
          {a.contenu.map((paragraphe, i) => <p key={i} className="article-paragraphe">{paragraphe}</p>)}
          <p><Link to="/blog">← Retour au blog</Link></p>
        </div>
      </section>
    </>
  )
}

export default ArticleDetails