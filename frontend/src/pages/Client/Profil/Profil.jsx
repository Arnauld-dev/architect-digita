
import { useEffect, useState } from 'react'
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  LockKeyhole,
  Eye,
  EyeOff,
  Save,
  ShieldCheck,
  LoaderCircle,
} from 'lucide-react'

import { useAuth } from '../../../context/AuthContext.jsx'
import api from '../../../services/api.js'
import './Profil.css'

function Profil() {
  const { setUtilisateur } = useAuth()

  const [chargement, setChargement] = useState(true)
  const [enregistrementProfil, setEnregistrementProfil] = useState(false)
  const [enregistrementMotDePasse, setEnregistrementMotDePasse] =
    useState(false)

  const [messageSucces, setMessageSucces] = useState('')
  const [messageErreur, setMessageErreur] = useState('')
  const [erreursValidation, setErreursValidation] = useState({})

  const [profil, setProfil] = useState({
    name: '',
    email: '',
    telephone: '',
    adresse: '',
  })

  const [motDePasse, setMotDePasse] = useState({
    current_password: '',
    password: '',
    password_confirmation: '',
  })

  const [visibilite, setVisibilite] = useState({
    actuel: false,
    nouveau: false,
    confirmation: false,
  })

  // Charger les informations de l'utilisateur
  useEffect(() => {
    const chargerProfil = async () => {
      try {
        setChargement(true)

        const reponse = await api.get('/auth/me')
        const user = reponse.data.user

        setProfil({
          name: user?.name || '',
          email: user?.email || '',
          telephone: user?.customer?.telephone || '',
          adresse: user?.customer?.adresse || '',
        })
      } catch (erreur) {
        console.error('Erreur lors du chargement du profil :', erreur)
        setMessageErreur(
          'Impossible de charger vos informations personnelles.'
        )
      } finally {
        setChargement(false)
      }
    }

    chargerProfil()
  }, [])

  // Modifier les champs du profil
  const gererChangementProfil = (e) => {
    const { name, value } = e.target

    setProfil((ancien) => ({
      ...ancien,
      [name]: value,
    }))
  }

  // Modifier les champs du mot de passe
  const gererChangementMotDePasse = (e) => {
    const { name, value } = e.target

    setMotDePasse((ancien) => ({
      ...ancien,
      [name]: value,
    }))
  }

  // Enregistrer les informations personnelles
  const enregistrerProfil = async (e) => {
    e.preventDefault()

    setMessageSucces('')
    setMessageErreur('')
    setErreursValidation({})
    setEnregistrementProfil(true)

    try {
      const reponse = await api.put('/auth/profile', profil)

      if (reponse.data.user) {
        setUtilisateur(reponse.data.user)
      }

      setMessageSucces(
        reponse.data.message || 'Votre profil a été modifié avec succès.'
      )
    } catch (erreur) {
      console.error('Erreur modification profil :', erreur)

      if (erreur.response?.status === 422) {
        setErreursValidation(erreur.response.data.errors || {})
        setMessageErreur(
          'Veuillez vérifier les informations saisies.'
        )
      } else {
        setMessageErreur(
          erreur.response?.data?.message ||
          'Une erreur est survenue lors de la modification du profil.'
        )
      }
    } finally {
      setEnregistrementProfil(false)
    }
  }

  // Modifier le mot de passe
  const enregistrerMotDePasse = async (e) => {
    e.preventDefault()

    setMessageSucces('')
    setMessageErreur('')
    setErreursValidation({})

    if (motDePasse.password !== motDePasse.password_confirmation) {
      setMessageErreur('Les deux nouveaux mots de passe ne correspondent pas.')
      return
    }

    setEnregistrementMotDePasse(true)

    try {
      const reponse = await api.put(
        '/auth/change-password',
        motDePasse
      )

      setMessageSucces(
        reponse.data.message ||
        'Votre mot de passe a été modifié avec succès.'
      )

      setMotDePasse({
        current_password: '',
        password: '',
        password_confirmation: '',
      })

    } catch (erreur) {
      console.error('Erreur modification mot de passe :', erreur)

      if (erreur.response?.status === 422) {
        setErreursValidation(erreur.response.data.errors || {})
        setMessageErreur(
          'Vérifiez votre ancien mot de passe et les nouvelles informations.'
        )
      } else {
        setMessageErreur(
          erreur.response?.data?.message ||
          'Une erreur est survenue lors du changement de mot de passe.'
        )
      }
    } finally {
      setEnregistrementMotDePasse(false)
    }
  }

  // Afficher ou masquer un mot de passe
  const basculerVisibilite = (champ) => {
    setVisibilite((ancien) => ({
      ...ancien,
      [champ]: !ancien[champ],
    }))
  }

  if (chargement) {
    return (
      <div className="client-profil-chargement">
        <LoaderCircle size={30} className="client-profil-spinner" />
        <p>Chargement de votre profil...</p>
      </div>
    )
  }

  return (
    <div className="client-profil">

      {/* En-tête */}
      <div className="client-profil-entete">
        <div>
          <h1>Mon profil</h1>
          <p>
            Gérez vos informations personnelles et la sécurité de votre compte.
          </p>
        </div>

        <div className="client-profil-icone">
          <UserRound size={28} />
        </div>
      </div>

      {/* Messages */}
      {messageSucces && (
        <div className="client-profil-message succes">
          <ShieldCheck size={19} />
          <span>{messageSucces}</span>
        </div>
      )}

      {messageErreur && (
        <div className="client-profil-message erreur">
          <span>{messageErreur}</span>
        </div>
      )}

      {/* INFORMATIONS PERSONNELLES */}
      <section className="client-profil-section">

        <div className="client-profil-section-entete">
          <div className="client-profil-section-icone">
            <UserRound size={21} />
          </div>

          <div>
            <h2>Informations personnelles</h2>
            <p>Modifiez les informations de votre compte.</p>
          </div>
        </div>

        <form onSubmit={enregistrerProfil}>

          <div className="client-profil-grille">

            <div className="client-profil-champ">
              <label htmlFor="name">Nom complet</label>

              <div className="client-profil-input">
                <UserRound size={18} />

                <input
                  id="name"
                  type="text"
                  name="name"
                  value={profil.name}
                  onChange={gererChangementProfil}
                  placeholder="Votre nom complet"
                  required
                />
              </div>

              {erreursValidation.name && (
                <small>{erreursValidation.name[0]}</small>
              )}
            </div>

            <div className="client-profil-champ">
              <label htmlFor="email">Adresse e-mail</label>

              <div className="client-profil-input">
                <Mail size={18} />

                <input
                  id="email"
                  type="email"
                  name="email"
                  value={profil.email}
                  onChange={gererChangementProfil}
                  placeholder="exemple@email.com"
                  required
                />
              </div>

              {erreursValidation.email && (
                <small>{erreursValidation.email[0]}</small>
              )}
            </div>

            <div className="client-profil-champ">
              <label htmlFor="telephone">Téléphone</label>

              <div className="client-profil-input">
                <Phone size={18} />

                <input
                  id="telephone"
                  type="tel"
                  name="telephone"
                  value={profil.telephone}
                  onChange={gererChangementProfil}
                  placeholder="Votre numéro de téléphone"
                />
              </div>

              {erreursValidation.telephone && (
                <small>{erreursValidation.telephone[0]}</small>
              )}
            </div>

            <div className="client-profil-champ">
              <label htmlFor="adresse">Adresse</label>

              <div className="client-profil-input">
                <MapPin size={18} />

                <input
                  id="adresse"
                  type="text"
                  name="adresse"
                  value={profil.adresse}
                  onChange={gererChangementProfil}
                  placeholder="Votre adresse"
                />
              </div>

              {erreursValidation.adresse && (
                <small>{erreursValidation.adresse[0]}</small>
              )}
            </div>

          </div>

          <div className="client-profil-actions">
            <button
              type="submit"
              className="client-profil-bouton"
              disabled={enregistrementProfil}
            >
              {enregistrementProfil ? (
                <>
                  <LoaderCircle size={18} className="client-profil-spinner" />
                  Enregistrement...
                </>
              ) : (
                <>
                  <Save size={18} />
                  Enregistrer les modifications
                </>
              )}
            </button>
          </div>

        </form>
      </section>

      {/* SECURITE DU COMPTE */}
      <section className="client-profil-section">

        <div className="client-profil-section-entete">
          <div className="client-profil-section-icone">
            <LockKeyhole size={21} />
          </div>

          <div>
            <h2>Sécurité du compte</h2>
            <p>
              Modifiez votre mot de passe pour protéger votre compte.
            </p>
          </div>
        </div>

        <form onSubmit={enregistrerMotDePasse}>

          <div className="client-profil-grille">

            <div className="client-profil-champ client-profil-champ-large">
              <label htmlFor="current_password">
                Mot de passe actuel
              </label>

              <div className="client-profil-input">
                <LockKeyhole size={18} />

                <input
                  id="current_password"
                  type={visibilite.actuel ? 'text' : 'password'}
                  name="current_password"
                  value={motDePasse.current_password}
                  onChange={gererChangementMotDePasse}
                  placeholder="Entrez votre mot de passe actuel"
                  required
                />

                <button
                  type="button"
                  onClick={() => basculerVisibilite('actuel')}
                  aria-label="Afficher ou masquer le mot de passe actuel"
                >
                  {visibilite.actuel ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>

              {erreursValidation.current_password && (
                <small>{erreursValidation.current_password[0]}</small>
              )}
            </div>

            <div className="client-profil-champ">
              <label htmlFor="password">
                Nouveau mot de passe
              </label>

              <div className="client-profil-input">
                <LockKeyhole size={18} />

                <input
                  id="password"
                  type={visibilite.nouveau ? 'text' : 'password'}
                  name="password"
                  value={motDePasse.password}
                  onChange={gererChangementMotDePasse}
                  placeholder="Nouveau mot de passe"
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  onClick={() => basculerVisibilite('nouveau')}
                  aria-label="Afficher ou masquer le nouveau mot de passe"
                >
                  {visibilite.nouveau ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>

              {erreursValidation.password && (
                <small>{erreursValidation.password[0]}</small>
              )}

              <span className="client-profil-aide">
                Minimum 8 caractères.
              </span>
            </div>

            <div className="client-profil-champ">
              <label htmlFor="password_confirmation">
                Confirmer le nouveau mot de passe
              </label>

              <div className="client-profil-input">
                <LockKeyhole size={18} />

                <input
                  id="password_confirmation"
                  type={visibilite.confirmation ? 'text' : 'password'}
                  name="password_confirmation"
                  value={motDePasse.password_confirmation}
                  onChange={gererChangementMotDePasse}
                  placeholder="Confirmez le nouveau mot de passe"
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  onClick={() => basculerVisibilite('confirmation')}
                  aria-label="Afficher ou masquer la confirmation"
                >
                  {visibilite.confirmation ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

          </div>

          <div className="client-profil-actions">
            <button
              type="submit"
              className="client-profil-bouton client-profil-bouton-securite"
              disabled={enregistrementMotDePasse}
            >
              {enregistrementMotDePasse ? (
                <>
                  <LoaderCircle size={18} className="client-profil-spinner" />
                  Modification...
                </>
              ) : (
                <>
                  <ShieldCheck size={18} />
                  Modifier le mot de passe
                </>
              )}
            </button>
          </div>

        </form>
      </section>

    </div>
  )
}

export default Profil
