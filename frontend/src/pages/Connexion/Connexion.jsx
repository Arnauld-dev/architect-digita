
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Mail, Lock } from 'lucide-react'
import { useAuth } from '../../context/AuthContext.jsx'
import { usePanier } from '../../context/PanierContext.jsx'
import { emailValide } from '../../utils/validation.js'
import ChampForm from '../../components/ChampForm/ChampForm.jsx'

function Connexion() {
  const { connecter } = useAuth()
  const { reprendreAchat } = usePanier()
  const navigate = useNavigate()
  const { from, message } = useLocation().state || {}

  const [form, setForm] = useState({
    email: '',
    motDePasse: '',
  })

  const [erreurs, setErreurs] = useState({})
  const [souvenir, setSouvenir] = useState(false)
  const [envoi, setEnvoi] = useState(false)
  const [erreur, setErreur] = useState('')

  const changer = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })

    setErreurs({
      ...erreurs,
      [e.target.name]: '',
    })

    setErreur('')
  }

  const verifier = () => {
    const e = {}

    if (!emailValide(form.email)) {
      e.email = 'Saisissez une adresse e-mail valide.'
    }

    if (!form.motDePasse) {
      e.motDePasse = 'Saisissez votre mot de passe.'
    }

    setErreurs(e)

    return Object.keys(e).length === 0
  }

  const apresConnexion = (utilisateur) => {
    const roles = utilisateur.roles?.map((role) => role.name) || []
    const estClient = roles.includes('Client')

    if (estClient && reprendreAchat()) {
      navigate('/panier', { replace: true })
      return
    }

    if (from) {
      navigate(from, { replace: true })
      return
    }

    navigate(estClient ? '/mon-compte' : '/admin', {
      replace: true,
    })
  }

  const envoyer = async (e) => {
    e.preventDefault()

    if (envoi || !verifier()) return

    setErreur('')
    setEnvoi(true)

    try {
      const reponse = await connecter({
        email: form.email,
        password: form.motDePasse,
      })

      apresConnexion(reponse.user)
    } catch (error) {
      const donnees = error.response?.data
      const erreursServeur = donnees?.errors || {}

      if (erreursServeur.email?.length) {
        setErreurs((precedentes) => ({
          ...precedentes,
          email: erreursServeur.email[0],
        }))
      } else if (erreursServeur.password?.length) {
        setErreurs((precedentes) => ({
          ...precedentes,
          motDePasse: erreursServeur.password[0],
        }))
      } else {
        setErreur(
          donnees?.message ||
          'Impossible de se connecter. Vérifiez vos identifiants ou réessayez.'
        )
      }
    } finally {
      setEnvoi(false)
    }
  }

  return (
    <>
      <h1 className="auth-titre">Connexion à votre compte</h1>
      <p className="auth-intro">
        Suivez vos commandes, vos factures et vos demandes.
      </p>

      {message && <p className="alerte alerte-info">{message}</p>}

      <form className="auth-form" onSubmit={envoyer} noValidate>
        <ChampForm
          id="email"
          label="E-mail"
          type="email"
          Icone={Mail}
          placeholder="vous@exemple.com"
          autoComplete="email"
          value={form.email}
          onChange={changer}
          erreur={erreurs.email}
        />

        <ChampForm
          id="motDePasse"
          label="Mot de passe"
          type="password"
          Icone={Lock}
          placeholder="Votre mot de passe"
          autoComplete="current-password"
          value={form.motDePasse}
          onChange={changer}
          erreur={erreurs.motDePasse}
        />

        <div className="auth-options">
          <label className="case">
            <input
              type="checkbox"
              checked={souvenir}
              onChange={(e) => setSouvenir(e.target.checked)}
            />
            Se souvenir de moi
          </label>

          <Link
            to="/mot-de-passe-oublie"
            state={{ from, message }}
          >
            Mot de passe oublié ?
          </Link>
        </div>

        {erreur && (
          <p className="alerte" role="alert">
            {erreur}
          </p>
        )}

        <button
          type="submit"
          className="auth-bouton"
          disabled={envoi}
        >
          {envoi ? 'Connexion…' : 'Se connecter'}
        </button>
      </form>
    </>
  )
}

export default Connexion
