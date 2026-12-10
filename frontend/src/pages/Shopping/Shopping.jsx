import { useState } from 'react'
import { ExternalLink, Image } from 'lucide-react'
import './Shopping.css'

const LIEN_BOUTIQUE = 'https://globobay.com/'
const TITRE = 'Vendez et achetez en ligne'
const SOUS_TITRE = 'Découvrez notre boutique en ligne sur GlobBay.'
const BOUTON = 'Accéder à la boutique'
const IMAGE = '/image/shopping/shopping.jpg' 

function Shopping() {
  const [imageManquante, setImageManquante] = useState(false)

  return (
    <section className="shop-bandeau">
      <div className="container shop-grille">
        <div className="shop-texte">
          <h1>{TITRE}</h1>
          <p>{SOUS_TITRE}</p>
          <a
            href={LIEN_BOUTIQUE}
            className="shop-bouton"
            target="_blank"
            rel="noopener noreferrer"
          >
            {BOUTON} <ExternalLink size={18} />
          </a>
        </div>

      </div>

              <div className="shop-visuel">
          {!imageManquante ? (
            <img
              src={IMAGE}
              alt="Illustration de la boutique en ligne"
              onError={() => setImageManquante(true)}
            />
          ) : (
            <div className="shop-visuel-vide" role="img" aria-label="Photo à fournir">
              <Image size={40} />
              <span>Photo à fournir</span>
            </div>
          )}
        </div>
    </section>
  )
}

export default Shopping