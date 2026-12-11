
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { User, Mail, Phone, Lock } from 'lucide-react'
import { useAuth } from '../../context/AuthContext.jsx'
import {
  emailValide,
  forceMotDePasse,
  libelleForce,
} from '../../utils/validation.js'
import ChampForm from '../../components/ChampForm/ChampForm.jsx'

function Inscription() {
  const { inscrire } = useAuth()
  const navigate = useNavigate()
  const { from, message } = useLocation().state || {}

  const [form, setForm] = useState({
    nom: '',
    email: '',
    telephone: '',
    motDePasse: '',
    confirmation: '',
  })

  const [erreurs, setErreurs] = useState({})
  const [cgu, setCgu] = useState(false)
  const [envoi, setEnvoi] = useState(false)
  const [erreur, setErreur] = useState('')

  const force = forceMotDePasse(form.motDePasse)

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

    if (form.nom.trim().length < 2) {
      e.nom = 'Saisissez votre nom complet.'
    }

    if (!emailValide(form.email)) {
      e.email = 'Saisissez une adresse e-mail valide.'
    }

    if (form.telephone.replace(/\D/g, '').length < 8) {
      e.telephone = 'Saisissez un numéro de téléphone valide.'
    }

    if (form.motDePasse.length < 8) {
      e.motDePasse = 'Le mot de passe doit contenir au moins 8 caractères.'
    }

    if (form.confirmation !== form.motDePasse) {
      e.confirmation = 'Les deux mots de passe ne sont pas identiques.'
    }

    if (!cgu) {
      e.cgu = 'Vous devez accepter les conditions d’utilisation.'
    }

    setErreurs(e)

    return Object.keys(e).length === 0
  }

  const envoyer = async (e) => {
    e.preventDefault()

    if (envoi || !verifier()) return

    setErreur('')
    setEnvoi(true)

    try {
      await inscrire({
        name: form.nom.trim(),
        email: form.email.trim(),
        telephone: form.telephone.trim(),
        password: form.motDePasse,
        password_confirmation: form.confirmation,
      })

      navigate('/connexion', {
        replace: true,
        state: {
          message: 'Votre compte a été créé avec succès. Connectez-vous maintenant avec vos identifiants.',
          from,
        },
      })
    } catch (error) {
      const donnees = error.response?.data
      const erreursServeur = donnees?.errors || {}

      const correspondance = {
        name: 'nom',
        email: 'email',
        telephone: 'telephone',
        password: 'motDePasse',
        password_confirmation: 'confirmation',
      }

      const nouvellesErreurs = {}

      Object.entries(erreursServeur).forEach(([champ, messages]) => {
        const champFormulaire = correspondance[champ]

        if (champFormulaire && messages?.length) {
          nouvellesErreurs[champFormulaire] = messages[0]
        }
      })

      if (Object.keys(nouvellesErreurs).length > 0) {
        setErreurs((precedentes) => ({
          ...precedentes,
          ...nouvellesErreurs,
        }))
      } else {
        setErreur(
          donnees?.message ||
          'Impossible de créer votre compte. Veuillez réessayer.'
        )
      }
    } finally {
      setEnvoi(false)
    }
  }

  return (
    <>
      <h1 className="auth-titre">Créer un compte</h1>
      <p className="auth-intro">
        Quelques informations suffisent pour commencer.
      </p>

      {message && <p className="alerte alerte-info">{message}</p>}

      <form className="auth-form" onSubmit={envoyer} noValidate>
        <ChampForm
          id="nom"
          label="Nom complet"
          Icone={User}
          placeholder="Votre nom"
          autoComplete="name"
          value={form.nom}
          onChange={changer}
          erreur={erreurs.nom}
        />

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
          id="telephone"
          label="Téléphone"
          type="tel"
          Icone={Phone}
          placeholder="Votre numéro"
          autoComplete="tel"
          value={form.telephone}
          onChange={changer}
          erreur={erreurs.telephone}
        />

        <div>
          <ChampForm
            id="motDePasse"
            label="Mot de passe"
            type="password"
            Icone={Lock}
            placeholder="8 caractères minimum"
            autoComplete="new-password"
            value={form.motDePasse}
            onChange={changer}
            erreur={erreurs.motDePasse}
          />

          {form.motDePasse && (
            <div className="force">
              <div className={`force-barre force-${force}`}>
                <span />
                <span />
                <span />
                <span />
              </div>

              <span className="force-texte">
                Sécurité : {libelleForce[force]}
              </span>
            </div>
          )}
        </div>

        <ChampForm
          id="confirmation"
          label="Confirmer le mot de passe"
          type="password"
          Icone={Lock}
          placeholder="Répétez le mot de passe"
          autoComplete="new-password"
          value={form.confirmation}
          onChange={changer}
          erreur={erreurs.confirmation}
        />

        <label className="case auth-cgu">
          <input
            type="checkbox"
            checked={cgu}
            onChange={(e) => setCgu(e.target.checked)}
          />

          <span>
            J’accepte les{' '}
            <Link to="/conditions-utilisation" target="_blank">
              conditions d’utilisation
            </Link>{' '}
            et la{' '}
            <Link to="/politique-confidentialite" target="_blank">
              politique de confidentialité
            </Link>.
          </span>
        </label>

        {erreurs.cgu && (
          <p className="champ-message" role="alert">
            {erreurs.cgu}
          </p>
        )}

        {erreur && (
          <p className="alerte" role="alert">
            {erreur}
          </p>
        )}

        <button
          type="submit"
          className="auth-bouton"
          disabled={envoi || !cgu}
        >
          {envoi ? 'Création…' : 'Créer mon compte'}
        </button>
      </form>
    </>
  )
}

export default Inscription
