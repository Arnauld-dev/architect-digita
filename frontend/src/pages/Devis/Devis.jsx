import { useState } from 'react'
import { User, Mail, Phone } from 'lucide-react'
import { useAuth } from '../../context/AuthContext.jsx'
import { services } from '../../data/services.js'
import { envoyerDevis } from '../../services/commerce.js'
import { emailValide } from '../../utils/validation.js'
import PageBanniere from '../../components/PageBanniere/PageBanniere.jsx'
import ChampForm from '../../components/ChampForm/ChampForm.jsx'
import '../../components/ChampForm/ChampForm.css'
import './Devis.css'

function Devis() {
  const { utilisateur } = useAuth()
  const [form, setForm] = useState({
    nom: utilisateur?.nom || '', email: utilisateur?.email || '', telephone: '',
    service: '', description: '', budget: '',
  })
  const [erreurs, setErreurs] = useState({})
  const [envoi, setEnvoi] = useState(false)
  const [resultat, setResultat] = useState(null)

  const changer = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErreurs({ ...erreurs, [e.target.name]: '' })
  }

  const verifier = () => {
    const e = {}
    if (form.nom.trim().length < 2) e.nom = 'Saisissez votre nom complet.'
    if (!emailValide(form.email)) e.email = 'Saisissez une adresse e-mail valide.'
    if (form.telephone.replace(/\D/g, '').length < 8) e.telephone = 'Saisissez un numéro de téléphone valide.'
    if (!form.service) e.service = 'Choisissez un service.'
    if (form.description.trim().length < 20) e.description = 'Décrivez votre projet en au moins 20 caractères.'
    setErreurs(e)
    return Object.keys(e).length === 0
  }

  const envoyer = async (e) => {
    e.preventDefault()
    if (envoi || !verifier()) return
    setEnvoi(true)
    setResultat(null)
    try {
      await envoyerDevis(form) // Laravel vérifie la connexion et lie le devis au compte
      setResultat('ok')
    } catch {
      setResultat('erreur')
    } finally {
      setEnvoi(false)
    }
  }

  if (resultat === 'ok') {
    return (
      <>
        <PageBanniere titre="Demander un devis" />
        <section className="section">
          <div className="container container-etroit">
            <p className="alerte alerte-succes">Votre demande a bien été envoyée. Nous reviendrons vers vous rapidement.</p>
          </div>
        </section>
      </>
    )
  }

  return (
    <>
      <PageBanniere titre="Demander un devis" intro="Décrivez votre projet et recevez une proposition." />
      <section className="section section-gris">
        <div className="container">
          <form className="formulaire-carte" onSubmit={envoyer} noValidate>
            <h2>Votre projet</h2>

            <div className="formulaire-ligne">
              <ChampForm id="nom" label="Nom complet" Icone={User} autoComplete="name"
                value={form.nom} onChange={changer} erreur={erreurs.nom} />
              <ChampForm id="telephone" label="Téléphone" type="tel" Icone={Phone} autoComplete="tel"
                value={form.telephone} onChange={changer} erreur={erreurs.telephone} />
            </div>

            <ChampForm id="email" label="E-mail" type="email" Icone={Mail} autoComplete="email"
              value={form.email} onChange={changer} erreur={erreurs.email} />

            <div className="champ-form">
              <label className="auth-label" htmlFor="service">Service concerné</label>
              <select id="service" name="service" className={`champ champ-plein ${erreurs.service ? 'champ-erreur' : ''}`}
                value={form.service} onChange={changer}>
                <option value="">Choisir un service</option>
                {services.map((s) => <option key={s.id} value={s.id}>{s.titre}</option>)}
                <option value="autre">Autre</option>
              </select>
              {erreurs.service && <small className="champ-message" role="alert">{erreurs.service}</small>}
            </div>

            <div className="champ-form">
              <label className="auth-label" htmlFor="description">Description du projet</label>
              <textarea id="description" name="description" rows={5}
                className={`champ champ-plein ${erreurs.description ? 'champ-erreur' : ''}`}
                placeholder="Objectifs, fonctionnalités souhaitées, délais…"
                value={form.description} onChange={changer} />
              {erreurs.description && <small className="champ-message" role="alert">{erreurs.description}</small>}
            </div>

            <div className="champ-form">
              <label className="auth-label" htmlFor="budget">Budget (facultatif)</label>
              <input id="budget" name="budget" className="champ champ-plein"
                placeholder="Ex. : 500 000 Fbu" value={form.budget} onChange={changer} />
            </div>

            {resultat === 'erreur' && <p className="alerte" role="alert">L’envoi a échoué. Veuillez réessayer.</p>}

            <button type="submit" className="auth-bouton" disabled={envoi}>
              {envoi ? 'Envoi…' : 'Envoyer ma demande'}
            </button>
          </form>
        </div>
      </section>
    </>
  )
}

export default Devis