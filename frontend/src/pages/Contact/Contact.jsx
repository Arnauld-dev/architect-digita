
import { Phone, Mail, MessageCircle } from 'lucide-react'
import { siteInfo, lienWhatsApp } from '../../config/siteInfo.js'
import PageBanniere from '../../components/PageBanniere/PageBanniere.jsx'
import './Contact.css'

function Contact() {
  return (
    <>
      <PageBanniere
        titre="Contactez-nous"
        sousTitre="Nous sommes à votre écoute"
        description="Une question ou besoin d'informations ? Notre équipe est disponible pour vous accompagner."
        image="/image/hero/contact-banner.png"
        boutonTexte="Envoyer un message"
        boutonLien={lienWhatsApp()}
      />

      <section className="section contact-section">
        <div className="container">
          <div className="contact-grille">
            <article className="contact-carte">
              <div className="contact-icone">
                <Phone size={30} />
              </div>
              <h3>Téléphone</h3>
              <p>{siteInfo.telephone}</p>
              <a href={`tel:${siteInfo.telephone}`}>
                Nous appeler
              </a>
            </article>

            <article className="contact-carte">
              <div className="contact-icone">
                <Mail size={30} />
              </div>
              <h3>E-mail</h3>
              <p>{siteInfo.email}</p>
              <a href={`mailto:${siteInfo.email}`}>
                Nous envoyer un e-mail
              </a>
            </article>
          </div>

          <div className="contact-whatsapp">
            <h2>Besoin d'une réponse rapide ?</h2>
            <p>Contactez directement notre équipe sur WhatsApp.</p>

            <a
              href={lienWhatsApp()}
              className="btn btn-whatsapp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={20} />
              Discuter sur WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
