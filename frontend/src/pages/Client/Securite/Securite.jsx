
import { useState } from 'react'
import {
  LockKeyhole,
  Eye,
  EyeOff,
  Save,
  RefreshCw,
  AlertCircle,
  CheckCircle,
  ShieldCheck,
  KeyRound,
} from 'lucide-react'

import api from '../../../services/api.js'
import './Securite.css'

export default function Securite() {
  const [formulaire, setFormulaire] = useState({
    current_password: '',
    password: '',
    password_confirmation: '',
  })

  const [visibilite, setVisibilite] = useState({
    current_password: false,
    password: false,
    password_confirmation: false,
  })

  const [enregistrement, setEnregistrement] = useState(false)
  const [erreur, setErreur] = useState('')
  const [erreursValidation, setErreursValidation] = useState({})
  const [succes, setSucces] = useState('')

  const modifierChamp = (event) => {
    const { name, value } = event.target

    setFormulaire((precedent) => ({
      ...precedent,
      [name]: value,
    }))

    setErreursValidation((precedentes) => ({
      ...precedentes,
      [name]: [],
    }))

    setErreur('')
    setSucces('')
  }

  const basculerVisibilite = (champ) => {
    setVisibilite((precedente) => ({
      ...precedente,
      [champ]: !precedente[champ],
    }))
  }

  const afficherErreurChamp = (champ) => {
    const messages = erreursValidation[champ]
    return Array.isArray(messages) ? messages[0] : ''
  }

  const changerMotDePasse = async (event) => {
    event.preventDefault()

    setEnregistrement(true)
    setErreur('')
    setSucces('')
    setErreursValidation({})

    try {
      const response = await api.put('/auth/change-password', formulaire)

      setSucces(
        response.data.message ||
        'Votre mot de passe a été modifié avec succès.'
      )

      setFormulaire({
        current_password: '',
        password: '',
        password_confirmation: '',
      })
    } catch (error) {
      console.error(error)

      if (error.response?.status === 422) {
        setErreursValidation(error.response.data.errors || {})
        setErreur(
          error.response.data.message ||
          'Veuillez vérifier les informations saisies.'
        )
      } else {
        setErreur(
          error.response?.data?.message ||
          'Une erreur est survenue lors du changement de mot de passe.'
        )
      }
    } finally {
      setEnregistrement(false)
    }
  }

  const champsMotDePasse = [
    {
      name: 'current_password',
      label: 'Mot de passe actuel',
      placeholder: 'Saisissez votre mot de passe actuel',
    },
    {
      name: 'password',
      label: 'Nouveau mot de passe',
      placeholder: 'Saisissez votre nouveau mot de passe',
    },
    {
      name: 'password_confirmation',
      label: 'Confirmer le nouveau mot de passe',
      placeholder: 'Répétez votre nouveau mot de passe',
    },
  ]

  return (
    <div className="client-securite">

      <div className="client-securite-header">
        <div>
          <h1>Sécurité du compte</h1>
          <p>Protégez votre compte en maintenant votre mot de passe à jour.</p>
        </div>

        <div className="client-securite-header-icon">
          <ShieldCheck size={26} />
        </div>
      </div>

      <div className="client-securite-info">
        <div className="client-securite-info-icon">
          <ShieldCheck size={23} />
        </div>

        <div>
          <h3>Protégez vos informations personnelles</h3>
          <p>
            Choisissez un mot de passe difficile à deviner et ne le partagez
            avec personne.
          </p>
        </div>
      </div>

      {erreur && (
        <div className="client-securite-alert error">
          <AlertCircle size={18} />
          <span>{erreur}</span>
        </div>
      )}

      {succes && (
        <div className="client-securite-alert success">
          <CheckCircle size={18} />
          <span>{succes}</span>
        </div>
      )}

      <div className="client-securite-card">

        <div className="client-securite-card-header">
          <div className="client-securite-card-icon">
            <KeyRound size={23} />
          </div>

          <div>
            <h2>Modifier mon mot de passe</h2>
            <p>
              Saisissez votre mot de passe actuel, puis choisissez-en un nouveau.
            </p>
          </div>
        </div>

        <form onSubmit={changerMotDePasse}>

          <div className="client-securite-fields">

            {champsMotDePasse.map((champ) => (
              <div className="client-securite-field" key={champ.name}>
                <label htmlFor={champ.name}>
                  {champ.label} *
                </label>

                <div className="client-securite-input-wrapper">
                  <LockKeyhole size={18} />

                  <input
                    id={champ.name}
                    type={visibilite[champ.name] ? 'text' : 'password'}
                    name={champ.name}
                    value={formulaire[champ.name]}
                    onChange={modifierChamp}
                    placeholder={champ.placeholder}
                    required
                    autoComplete={
                      champ.name === 'current_password'
                        ? 'current-password'
                        : 'new-password'
                    }
                  />

                  <button
                    type="button"
                    className="client-securite-eye"
                    onClick={() => basculerVisibilite(champ.name)}
                    aria-label={
                      visibilite[champ.name]
                        ? 'Masquer le mot de passe'
                        : 'Afficher le mot de passe'
                    }
                  >
                    {visibilite[champ.name]
                      ? <EyeOff size={18} />
                      : <Eye size={18} />}
                  </button>
                </div>

                {afficherErreurChamp(champ.name) && (
                  <small className="client-securite-field-error">
                    {afficherErreurChamp(champ.name)}
                  </small>
                )}

                {champ.name === 'password' && (
                  <small className="client-securite-hint">
                    Le nouveau mot de passe doit contenir au moins 8 caractères.
                  </small>
                )}
              </div>
            ))}

          </div>

          <div className="client-securite-footer">
            <p>
              <LockKeyhole size={14} />
              Votre session actuelle restera active après le changement.
            </p>

            <button
              type="submit"
              className="client-securite-save"
              disabled={enregistrement}
            >
              {enregistrement ? (
                <>
                  <RefreshCw size={17} className="client-securite-spin" />
                  Modification...
                </>
              ) : (
                <>
                  <Save size={17} />
                  Modifier le mot de passe
                </>
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}
