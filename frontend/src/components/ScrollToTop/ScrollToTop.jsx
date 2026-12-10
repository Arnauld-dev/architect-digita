import { useState, useEffect } from 'react'
import { ArrowUp } from 'lucide-react'
import './ScrollToTop.css'

// Apparaît après 300px de défilement. Placé AU-DESSUS du bouton WhatsApp
// pour éviter tout chevauchement.
function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const surDefilement = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', surDefilement)
    return () => window.removeEventListener('scroll', surDefilement)
  }, [])

  const remonter = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  if (!visible) return null

  return (
    <button
      className="retour-haut"
      onClick={remonter}
      aria-label="Retour en haut de la page"
    >
      <ArrowUp size={22} />
    </button>
  )
}

export default ScrollToTop