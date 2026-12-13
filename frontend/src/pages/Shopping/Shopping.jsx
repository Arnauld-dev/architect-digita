
import PageBanniere from '../../components/PageBanniere/PageBanniere.jsx'
import {
  ShoppingBag,
  ShieldCheck,
  Smartphone,
  Globe
} from 'lucide-react'
import './Shopping.css'

const LIEN_BOUTIQUE = 'https://globobay.com/'

function Shopping() {
  return (
    <>
      <PageBanniere
        titre="Shopping en Ligne"
        sousTitre="Simple et Sécurisé"
        description="Découvrez Globobay, notre boutique en ligne pour acheter et vendre facilement vos produits."
        image="image/hero/shopping.jpg"
        boutonTexte="Visiter Globobay"
        boutonLien={LIEN_BOUTIQUE}
      />

      <section className="section shopping-avantages">
        <div className="container">
          <div className="section-titre">
            <h2>Pourquoi choisir Globobay ?</h2>
            <p>Découvrez une nouvelle façon de faire vos achats en ligne.</p>
          </div>

          <div className="shopping-grille">
            <div className="shopping-carte">
              <ShoppingBag size={36} />
              <h3>Large choix de produits</h3>
              <p>Découvrez différentes catégories de produits sur une seule boutique.</p>
            </div>

            <div className="shopping-carte">
              <ShieldCheck size={36} />
              <h3>Shopping en toute confiance</h3>
              <p>Profitez d'une expérience d'achat simple et organisée.</p>
            </div>

            <div className="shopping-carte">
              <Smartphone size={36} />
              <h3>Accessible en ligne</h3>
              <p>Consultez la boutique depuis votre ordinateur ou votre téléphone.</p>
            </div>

            <div className="shopping-carte">
              <Globe size={36} />
              <h3>Une boutique en ligne</h3>
              <p>Accédez facilement à Globobay depuis Internet.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="shopping-appel">
        <div className="container shopping-appel-contenu">
          <div>
            <h2>Prêt à découvrir Globobay ?</h2>
            <p>Visitez notre boutique et découvrez les produits disponibles.</p>
          </div>

          <a
            href={LIEN_BOUTIQUE}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Découvrir Globobay
          </a>
        </div>
      </section>
    </>
  )
}

export default Shopping
