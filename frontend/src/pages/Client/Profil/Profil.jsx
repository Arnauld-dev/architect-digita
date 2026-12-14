
import { useEffect, useState } from 'react'
import {
  User,
  Mail,
  Phone,
  MapPin,
  Save,
  RefreshCw,
  AlertCircle,
  CheckCircle,
} from 'lucide-react'

import api from '../../../services/api.js'
import { useAuth } from '../../../context/AuthContext.jsx'
import './Profil.css'

export default function Profil() {
  const { setUtilisateur } = useAuth()

  const [formulaire, setFormulaire] = useState({
    name: '',
    email: '',
    telephone: '',
    adresse: '',
  })

  const [chargement, setChargement] = useState(true)
  const [enregistrement, setEnregistrement] = useState(false)
  const [erreur, setErreur] = useState('')
  const [erreursValidation, setErreursValidation] = useState({})
  const [succes, setSucces] = useState('')

  useEffect(() => {
    chargerProfil()
  }, [])

  const chargerProfil = async () => {
    setChargement(true)
    setErreur('')

    try {
      const response = await api.get('/auth/me')
      const user = response.data.user
      const customer = user.customer || {}

      setFormulaire({
        name: user.name || '',
        email: user.email || '',
        telephone: customer.telephone || user.telephone || '',
        adresse: customer.adresse || user.adresse || '',
      })
    } catch (error) {
      console.error(error)
      setErreur(
        error.response?.data?.message ||
        'Impossible de charger votre profil.'
      )
    } finally {
      setChargement(false)
    }
  }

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

    setSucces('')
  }

  const enregistrerProfil = async (event) => {
    event.preventDefault()

    setEnregistrement(true)
    setErreur('')
    setSucces('')
    setErreursValidation({})

    try {
      const response = await api.put('/auth/profile', {
        name: formulaire.name,
        email: formulaire.email,
        telephone: formulaire.telephone || null,
        adresse: formulaire.adresse || null,
      })

      const user = response.data.user
      const customer = user.customer || {}

      setUtilisateur(user)

      setFormulaire({
        name: user.name || '',
        email: user.email || '',
        telephone: customer.telephone || '',
        adresse: customer.adresse || '',
      })

      setSucces(
        response.data.message || 'Votre profil a été modifié avec succès.'
      )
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
          'Une erreur est survenue lors de la modification du profil.'
        )
      }
    } finally {
      setEnregistrement(false)
    }
  }

  const afficherErreur = (champ) => {
    const messages = erreursValidation[champ]
    return Array.isArray(messages) ? messages[0] : ''
  }

  if (chargement) {
    return (
      <div className="client-profil-loading">
        <RefreshCw size={25} className="client-profil-spin" />
        <p>Chargement de votre profil...</p>
      </div>
    )
  }

  return (
    <div className="client-profil">

      <div className="client-profil-header">
        <div>
          <h1>Mon profil</h1>
          <p>Consultez et modifiez vos informations personnelles.</p>
        </div>

        <div className="client-profil-header-icon">
          <User size={25} />
        </div>
      </div>

      {erreur && (
        <div className="client-profil-alert error">
          <AlertCircle size={18} />
          <span>{erreur}</span>
        </div>
      )}

      {succes && (
        <div className="client-profil-alert success">
          <CheckCircle size={18} />
          <span>{succes}</span>
        </div>
      )}

      <div className="client-profil-card">

        <div className="client-profil-card-header">
          <div className="client-profil-avatar">
            <User size={30} />
          </div>

          <div>
            <h2>Informations personnelles</h2>
            <p>Ces informations permettent de gérer votre compte client.</p>
          </div>
        </div>

        <form onSubmit={enregistrerProfil}>

          <div className="client-profil-form-grid">

            <div className="client-profil-field">
              <label htmlFor="name">Nom complet *</label>

              <div className="client-profil-input-wrapper">
                <User size={18} />
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formulaire.name}
                  onChange={modifierChamp}
                  placeholder="Votre nom complet"
                  required
                />
              </div>

              {afficherErreur('name') && (
                <small className="client-profil-field-error">
                  {afficherErreur('name')}
                </small>
              )}
            </div>

            <div className="client-profil-field">
              <label htmlFor="email">Adresse e-mail *</label>

              <div className="client-profil-input-wrapper">
                <Mail size={18} />
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formulaire.email}
                  onChange={modifierChamp}
                  placeholder="exemple@email.com"
                  required
                />
              </div>

              {afficherErreur('email') && (
                <small className="client-profil-field-error">
                  {afficherErreur('email')}
                </small>
              )}
            </div>

            <div className="client-profil-field">
              <label htmlFor="telephone">Téléphone</label>

              <div className="client-profil-input-wrapper">
                <Phone size={18} />
                <input
                  id="telephone"
                  type="tel"
                  name="telephone"
                  value={formulaire.telephone}
                  onChange={modifierChamp}
                  placeholder="Votre numéro de téléphone"
                />
              </div>

              {afficherErreur('telephone') && (
                <small className="client-profil-field-error">
                  {afficherErreur('telephone')}
                </small>
              )}
            </div>

            <div className="client-profil-field">
              <label htmlFor="adresse">Adresse</label>

              <div className="client-profil-input-wrapper">
                <MapPin size={18} />
                <input
                  id="adresse"
                  type="text"
                  name="adresse"
                  value={formulaire.adresse}
                  onChange={modifierChamp}
                  placeholder="Votre adresse"
                />
              </div>

              {afficherErreur('adresse') && (
                <small className="client-profil-field-error">
                  {afficherErreur('adresse')}
                </small>
              )}
            </div>

          </div>

          <div className="client-profil-form-footer">
            <p>Les champs marqués d'un * sont obligatoires.</p>

            <button
              type="submit"
              className="client-profil-save"
              disabled={enregistrement}
            >
              {enregistrement ? (
                <>
                  <RefreshCw size={17} className="client-profil-spin" />
                  Enregistrement...
                </>
              ) : (
                <>
                  <Save size={17} />
                  Enregistrer les modifications
                </>
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}
