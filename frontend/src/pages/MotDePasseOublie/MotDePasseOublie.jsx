import { useState } from 'react'
import { Mail } from 'lucide-react'
import { MODE_DEMO } from '../../config/demo.js'
import { emailValide } from '../../utils/validation.js'
import ChampForm from '../../components/ChampForm/ChampForm.jsx'

function MotDePasseOublie() {
  const [email, setEmail] = useState('')
  const [erreur, setErreur] = useState('')
  const [termine, setTermine] = useState(false)

  const envoyer = (e) => {
    e.preventDefault()
    if (!emailValide(email)) {
      setErreur('Saisissez une adresse e-mail valide.')
      return
    }
    // L'envoi réel sera fait par Laravel. Message identique que l'e-mail existe ou non.
    setTermine(true)
  }

  return (
    <>
      <h1 className="auth-titre">Mot de passe oublié</h1>
      <p className="auth-intro">Saisissez l’adresse e-mail de votre compte, nous vous enverrons un lien.</p>

      {termine ? (
        <>
          <p className="alerte alerte-succes">
            Si un compte existe avec cette adresse, un message contenant un lien de réinitialisation vient d’être envoyé.
          </p>
          {MODE_DEMO && <p className="alerte alerte-info">Mode démo : aucun e-mail n’est réellement envoyé.</p>}
        </>
      ) : (
        <form className="auth-form" onSubmit={envoyer} noValidate>
          <ChampForm id="email" label="E-mail" type="email" Icone={Mail} placeholder="vous@exemple.com"
            autoComplete="email" value={email}
            onChange={(e) => { setEmail(e.target.value); setErreur('') }} erreur={erreur} />
          <button type="submit" className="auth-bouton">Envoyer le lien</button>
        </form>
      )}
    </>
  )
}

export default MotDePasseOublie