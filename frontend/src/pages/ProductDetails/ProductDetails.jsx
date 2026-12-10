import { Link, useParams } from 'react-router-dom'
import { produits, prixProduit } from '../../data/produits.js'
import ImageProvisoire from '../../components/ImageProvisoire/ImageProvisoire.jsx'
import BoutonAcheter from '../../components/BoutonAcheter/BoutonAcheter.jsx'

function ProductDetails() {
  const { id } = useParams()
  const p = produits.find((x) => x.id === id)

  if (!p) {
    return (
      <section className="container placeholder">
        <h1>Produit introuvable</h1>
        <p><Link to="/shopping">Retour au catalogue</Link></p>
      </section>
    )
  }

  return (
    <section className="section">
      <div className="container detail-grille">
        <ImageProvisoire texte="Photo produit à fournir" ratio="4 / 3" />
        <div>
          {p.exemple && <span className="badge-exemple">Exemple</span>}
          <p className="niveau">{p.categorie}</p>
          <h1>{p.nom}</h1>
          <p className="prix-produit">{prixProduit(p)}</p>
          <p className="carte-texte">{p.description}</p>
          <p className="niveau">Disponibilité : {p.disponibilite || 'À confirmer'}</p>
          <BoutonAcheter produit={p} />
          <p className="niveau"><Link to="/shopping">← Retour au catalogue</Link></p>
        </div>
      </div>
    </section>
  )
}

export default ProductDetails