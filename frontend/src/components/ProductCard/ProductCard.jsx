import { Link } from 'react-router-dom'
import { prixProduit } from '../../data/produits.js'
import ImageProvisoire from '../ImageProvisoire/ImageProvisoire.jsx'
import BoutonAcheter from '../BoutonAcheter/BoutonAcheter.jsx'

function ProductCard({ produit }) {
  return (
    <article className="carte carte-image">
      <ImageProvisoire texte="Photo produit à fournir" ratio="4 / 3" />
      <div className="carte-corps">
        {produit.exemple && <span className="badge-exemple">Exemple</span>}
        <p className="niveau">{produit.categorie}</p>
        <h3>{produit.nom}</h3>
        <p className="carte-texte">{produit.description}</p>
        <p className="prix-produit">{prixProduit(produit)}</p>
        <p className="niveau">Disponibilité : {produit.disponibilite || 'À confirmer'}</p>
        <div className="boutons-ligne">
          <Link to={`/shopping/${produit.id}`} className="btn btn-secondary">
            Voir les détails
          </Link>
          <BoutonAcheter produit={produit} />
        </div>
      </div>
    </article>
  )
}

export default ProductCard