import { MessageCircle } from 'lucide-react'
import { lienWhatsApp } from '../../config/siteInfo.js'
import './WhatsAppButton.css'

// Bouton fixe en bas à droite de toutes les pages publiques.
function WhatsAppButton() {
  return (
    <a
      href={lienWhatsApp()}
      className="whatsapp-flottant"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Nous contacter sur WhatsApp"
    >
      <MessageCircle size={28} />
    </a>
  )
}

export default WhatsAppButton