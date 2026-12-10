import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { slidesHero } from '../../data/hero.js'
import './HeroSlider.css'

const DELAI = 6000

function Slide({ slide, active }) {
  const [erreur, setErreur] = useState(false)

  return (
    <div
      className={active ? 'slide slide-active' : 'slide'}
      role="group"
      aria-roledescription="diapositive"
      aria-hidden={!active}
    >
      {slide.image && !erreur && (
        <img className="slide-fond" src={slide.image} alt="" onError={() => setErreur(true)} />
      )}
      <div className="slide-voile" />

      <div className="container slide-contenu">
        <div className="slide-texte">

          {slide.id === slidesHero[0].id ? <h1>{slide.titre}</h1> : <h2>{slide.titre}</h2>}
          <p>{slide.texte}</p>
          <div className="slide-boutons">
            {slide.boutons.map((b) => (
              <Link
                key={b.texte}
                to={b.lien}
                className={b.principal ? 'btn btn-primary' : 'btn btn-outline-blanc'}
                tabIndex={active ? 0 : -1}
              >
                {b.texte}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function HeroSlider() {
  const slides = slidesHero
  const total = slides.length

  const [index, setIndex] = useState(0)
  const [pause, setPause] = useState(false)
  const departTouche = useRef(null)

  const aller = (i) => setIndex((i + total) % total)

  useEffect(() => {
    if (pause || total < 2) return
    
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const minuteur = setInterval(() => setIndex((i) => (i + 1) % total), DELAI)

    return () => clearInterval(minuteur)
  }, [pause, total, index])

  if (total === 0) return null


  const toucheDebut = (e) => { departTouche.current = e.touches[0].clientX }
  const toucheFin = (e) => {
    if (departTouche.current === null) return
    const ecart = e.changedTouches[0].clientX - departTouche.current
    if (Math.abs(ecart) > 50) aller(ecart < 0 ? index + 1 : index - 1)
    departTouche.current = null
  }

  return (
    <section
      className="banniere-slider"
      aria-roledescription="carrousel"
      aria-label="Présentation d’ARCHITECH DIGITAL"
      onMouseEnter={() => setPause(true)}
      onMouseLeave={() => setPause(false)}
      onFocus={() => setPause(true)}
      onBlur={() => setPause(false)}
      onTouchStart={toucheDebut}
      onTouchEnd={toucheFin}
    >
      {slides.map((slide, i) => (
        <Slide key={slide.id} slide={slide} active={i === index} />
      ))}

      {total > 1 && (
        <>
          <button className="fleche fleche-gauche" onClick={() => aller(index - 1)} aria-label="Slide précédente">
            <ChevronLeft size={26} />
          </button>
          <button className="fleche fleche-droite" onClick={() => aller(index + 1)} aria-label="Slide suivante">
            <ChevronRight size={26} />
          </button>

          <div className="points">
            {slides.map((slide, i) => (
              <button
                key={slide.id}
                className={i === index ? 'point point-actif' : 'point'}
                onClick={() => aller(i)}
                aria-label={`Aller à : ${slide.titre}`}
                aria-current={i === index}
              />
            ))}
          </div>
        </>
      )}
    </section>
  )
}

export default HeroSlider