import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Mail, Lock } from 'lucide-react'
import { useAuth } from '../../context/AuthContext.jsx'
import { usePanier } from '../../context/PanierContext.jsx'
import { MODE_DEMO } from '../../config/demo.js'
import { emailValide } from '../../utils/validation.js'
import ChampForm from '../../components/ChampForm/ChampForm.jsx'

function Connexion() {
  const { connecterDemo } = useAuth()
  const { reprendreAchat } = usePanier()
  const navigate = useNavigate()
  const { from, message } = useLocation().state || {}

  const [form, setForm] = useState({ email: '', motDePasse: '' })
  const [erreurs, setErreurs] = useState({})
  const [souvenir, setSouvenir] = useState(false)
  const [envoi, setEnvoi] = useState(false)
  const [erreur, setErreur] = useState('')

  const changer = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErreurs({ ...erreurs, [e.target.name]: '' })
  }

  const verifier = () => {
    const e = {}
    if (!emailValide(form.email)) e.email = 'Saisissez une adresse e-mail valide.'
    if (!form.motDePasse) e.motDePasse = 'Saisissez votre mot de passe.'
    setErreurs(e)
    return Object.keys(e).length === 0
  }

  const apresConnexion = () => {
    if (reprendreAchat()) navigate('/panier', { replace: true })
    else navigate(from || '/mon-compte', { replace: true })
  }

  const envoyer = (e) => {
    e.preventDefault()
    if (envoi || !verifier()) return
    setErreur('')

    if (!MODE_DEMO) {
      setErreur('La connexion sera disponible lorsque le serveur sera en ligne.')
      return
    }
    setEnvoi(true)
    connecterDemo()
    apresConnexion()
  }

  return (
    <>
      <h1 className="auth-titre">Connexion à votre compte</h1>
      <p className="auth-intro">Suivez vos commandes, vos factures et vos demandes.</p>

      {message && <p className="alerte alerte-info">{message}</p>}


      <form className="auth-form" onSubmit={envoyer} noValidate>
        <ChampForm
          id="email" label="E-mail" type="email" Icone={Mail}
          placeholder="vous@exemple.com" autoComplete="email"
          value={form.email} onChange={changer} erreur={erreurs.email}
        />
        <ChampForm
          id="motDePasse" label="Mot de passe" type="password" Icone={Lock}
          placeholder="Votre mot de passe" autoComplete="current-password"
          value={form.motDePasse} onChange={changer} erreur={erreurs.motDePasse}
        />

        <div className="auth-options">
          <label className="case">
            <input type="checkbox" checked={souvenir} onChange={(e) => setSouvenir(e.target.checked)} />
            Se souvenir de moi
          </label>
          <Link to="/mot-de-passe-oublie" state={{ from, message }}>Mot de passe oublié ?</Link>
        </div>

        {erreur && <p className="alerte" role="alert">{erreur}</p>}

        <button type="submit" className="auth-bouton" disabled={envoi}>
          {envoi ? 'Connexion…' : 'Se connecter'}
        </button>
      </form>
    </>
  )
}

export default Connexion