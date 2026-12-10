import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react'
import { siteInfo, lienWhatsApp } from '../../config/siteInfo.js'
import PageBanniere from '../../components/PageBanniere/PageBanniere.jsx'

function Contact() {
  // Aucun formulaire ici (consigne du cahier des charges §19)
  const reseaux = [
    { texte: 'Facebook', lien: siteInfo.facebook },
    { texte: 'Instagram', lien: siteInfo.instagram },
    { texte: 'LinkedIn', lien: siteInfo.linkedin },
  ].filter((r) => r.lien)

  // La carte n'apparaît que si les coordonnées sont fournies
  const lat = parseFloat(siteInfo.latitude)
  const lng = parseFloat(siteInfo.longitude)
  const carteOk = !Number.isNaN(lat) && !Number.isNaN(lng)
  const d = 0.005
  const lienCarte = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - d}%2C${lat - d}%2C${lng + d}%2C${lat + d}&layer=mapnik&marker=${lat}%2C${lng}`

  return (
    <>
      <PageBanniere titre="Contact" intro="Retrouvez toutes nos coordonnées." />
      <section className="section">
        <div className="container">
          <div className="grille grille-3">
            <article className="carte">
              <div className="carte-icone"><MapPin size={26} /></div>
              <h3>Adresse</h3>
              <p className="carte-texte">{siteInfo.adresse}</p>
            </article>
            <article className="carte">
              <div className="carte-icone"><Phone size={26} /></div>
              <h3>Téléphone</h3>
              <p className="carte-texte">{siteInfo.telephone}</p>
            </article>
            <article className="carte">
              <div className="carte-icone"><Mail size={26} /></div>
              <h3>E-mail</h3>
              <p className="carte-texte">{siteInfo.email}</p>
            </article>
          </div>

          <div className="section-action">
            {siteInfo.whatsapp ? (
              <a href={lienWhatsApp()} className="btn btn-whatsapp" target="_blank" rel="noopener noreferrer">
                <MessageCircle size={18} /> Nous écrire sur WhatsApp
              </a>
            ) :(<button className="btn btn-whatsapp" disabled>
              <MessageCircle size={18} /> WhatsApp : numéro à fournir
            </button>)}
          </div>

          {reseaux.length > 0 && (
            <p className="section-action">
              {reseaux.map((r) => (
                <a key={r.texte} href={r.lien} target="_blank" rel="noopener noreferrer" className="lien-reseau">
                  {r.texte}
                </a>
              ))}
            </p>
          )}

          {carteOk && (
            <iframe className="carte-geo" title="Carte de localisation" src={lienCarte} loading="lazy" />
          )}
        </div>
      </section>
    </>
  )
}

export default Contact