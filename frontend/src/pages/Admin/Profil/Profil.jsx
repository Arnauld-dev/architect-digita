
import { useEffect, useState } from 'react'
import { UserRound, LockKeyhole, Save, Eye, EyeOff } from 'lucide-react'
import { useAuth } from '../../../context/AuthContext.jsx'
import api from '../../../services/api.js'
import './Profil.css'

function Profil() {
  const { setUtilisateur } = useAuth()

  const [chargement, setChargement] = useState(true)
  const [enregistrement, setEnregistrement] = useState(false)
  const [modificationMdp, setModificationMdp] = useState(false)

  const [message, setMessage] = useState('')
  const [erreur, setErreur] = useState('')
  const [erreursValidation, setErreursValidation] = useState({})

  const [profil, setProfil] = useState({
    name: '',
    email: '',
    telephone: '',
    adresse: ''
  })

  const [motDePasse, setMotDePasse] = useState({
    current_password: '',
    password: '',
    password_confirmation: ''
  })

  const [visibilite, setVisibilite] = useState({
    actuel: false,
    nouveau: false,
    confirmation: false
  })

  useEffect(() => {
    const chargerProfil = async () => {
      try {
        const response = await api.get('/auth/me')
        const user = response.data.user

        setProfil({
          name: user.name || '',
          email: user.email || '',
          telephone: user.customer?.telephone || '',
          adresse: user.customer?.adresse || ''
        })
      } catch (error) {
        setErreur(
          error.response?.data?.message ||
          'Impossible de charger votre profil.'
        )
      } finally {
        setChargement(false)
      }
    }

    chargerProfil()
  }, [])

  const modifierChamp = (e) => {
    setProfil({
      ...profil,
      [e.target.name]: e.target.value
    })
  }

  const enregistrerProfil = async (e) => {
    e.preventDefault()
    setErreur('')
    setMessage('')
    setErreursValidation({})
    setEnregistrement(true)

    try {
      const response = await api.put('/auth/profile', profil)

      setUtilisateur(response.data.user)
      setMessage(response.data.message || 'Profil modifié avec succès.')
    } catch (error) {
      setErreur(
        error.response?.data?.message ||
        'Erreur lors de la modification du profil.'
      )

      setErreursValidation(error.response?.data?.errors || {})
    } finally {
      setEnregistrement(false)
    }
  }

  const modifierMotDePasse = (e) => {
    setMotDePasse({
      ...motDePasse,
      [e.target.name]: e.target.value
    })
  }

  const changerMotDePasse = async (e) => {
    e.preventDefault()
    setErreur('')
    setMessage('')
    setErreursValidation({})
    setModificationMdp(true)

    try {
      const response = await api.put(
        '/auth/change-password',
        motDePasse
      )

      setMessage(
        response.data.message ||
        'Mot de passe modifié avec succès.'
      )

      setMotDePasse({
        current_password: '',
        password: '',
        password_confirmation: ''
      })
    } catch (error) {
      setErreur(
        error.response?.data?.message ||
        'Erreur lors du changement de mot de passe.'
      )

      setErreursValidation(error.response?.data?.errors || {})
    } finally {
      setModificationMdp(false)
    }
  }

  const basculerVisibilite = (champ) => {
    setVisibilite({
      ...visibilite,
      [champ]: !visibilite[champ]
    })
  }

  if (chargement) {
    return (
      <div className="admin-page">
        <p>Chargement de votre profil...</p>
      </div>
    )
  }

  return (
    <div className="admin-profil">

      <div className="admin-profil-entete">
        <div>
          <h1>Mon profil</h1>
          <p>Gérez vos informations personnelles et vos accès.</p>
        </div>
      </div>

      {message && (
        <div className="profil-message succes">{message}</div>
      )}

      {erreur && (
        <div className="profil-message erreur">{erreur}</div>
      )}

      {/* INFORMATIONS PERSONNELLES */}
      <section className="profil-card">

        <div className="profil-card-entete">
          <div className="profil-icone">
            <UserRound size={22} />
          </div>

          <div>
            <h2>Informations personnelles</h2>
            <p>Modifiez votre identité et votre identifiant de connexion.</p>
          </div>
        </div>

        <form onSubmit={enregistrerProfil}>

          <div className="profil-grille">

            <div className="profil-champ">
              <label htmlFor="name">Nom et prénom</label>
              <input
                id="name"
                name="name"
                value={profil.name}
                onChange={modifierChamp}
                required
              />
              {erreursValidation.name && (
                <small>{erreursValidation.name[0]}</small>
              )}
            </div>

            <div className="profil-champ">
              <label htmlFor="email">Adresse e-mail de connexion</label>
              <input
                id="email"
                name="email"
                type="email"
                value={profil.email}
                onChange={modifierChamp}
                required
              />
              {erreursValidation.email && (
                <small>{erreursValidation.email[0]}</small>
              )}
            </div>

            <div className="profil-champ">
              <label htmlFor="telephone">Téléphone</label>
              <input
                id="telephone"
                name="telephone"
                value={profil.telephone}
                onChange={modifierChamp}
                placeholder="Votre numéro de téléphone"
              />
              {erreursValidation.telephone && (
                <small>{erreursValidation.telephone[0]}</small>
              )}
            </div>

            <div className="profil-champ">
              <label htmlFor="adresse">Adresse</label>
              <input
                id="adresse"
                name="adresse"
                value={profil.adresse}
                onChange={modifierChamp}
                placeholder="Votre adresse"
              />
              {erreursValidation.adresse && (
                <small>{erreursValidation.adresse[0]}</small>
              )}
            </div>

          </div>

          <div className="profil-actions">
            <button type="submit" disabled={enregistrement}>
              <Save size={17} />
              {enregistrement ? 'Enregistrement...' : 'Enregistrer les modifications'}
            </button>
          </div>

        </form>
      </section>

      {/* SECURITE DU COMPTE */}
      <section className="profil-card">

        <div className="profil-card-entete">
          <div className="profil-icone orange">
            <LockKeyhole size={22} />
          </div>

          <div>
            <h2>Sécurité du compte</h2>
            <p>Changez votre mot de passe pour protéger votre compte.</p>
          </div>
        </div>

        <form onSubmit={changerMotDePasse}>

          <div className="profil-grille">

            <div className="profil-champ">
              <label htmlFor="current_password">Mot de passe actuel</label>
              <div className="profil-password">
                <input
                  id="current_password"
                  name="current_password"
                  type={visibilite.actuel ? 'text' : 'password'}
                  value={motDePasse.current_password}
                  onChange={modifierMotDePasse}
                  required
                />
                <button
                  type="button"
                  onClick={() => basculerVisibilite('actuel')}
                  aria-label="Afficher ou masquer le mot de passe"
                >
                  {visibilite.actuel ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {erreursValidation.current_password && (
                <small>{erreursValidation.current_password[0]}</small>
              )}
            </div>

            <div className="profil-champ">
              <label htmlFor="password">Nouveau mot de passe</label>
              <div className="profil-password">
                <input
                  id="password"
                  name="password"
                  type={visibilite.nouveau ? 'text' : 'password'}
                  value={motDePasse.password}
                  onChange={modifierMotDePasse}
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  onClick={() => basculerVisibilite('nouveau')}
                  aria-label="Afficher ou masquer le mot de passe"
                >
                  {visibilite.nouveau ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {erreursValidation.password && (
                <small>{erreursValidation.password[0]}</small>
              )}
            </div>

            <div className="profil-champ">
              <label htmlFor="password_confirmation">
                Confirmer le nouveau mot de passe
              </label>
              <div className="profil-password">
                <input
                  id="password_confirmation"
                  name="password_confirmation"
                  type={visibilite.confirmation ? 'text' : 'password'}
                  value={motDePasse.password_confirmation}
                  onChange={modifierMotDePasse}
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  onClick={() => basculerVisibilite('confirmation')}
                  aria-label="Afficher ou masquer la confirmation"
                >
                  {visibilite.confirmation ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

          </div>

          <div className="profil-actions">
            <button type="submit" disabled={modificationMdp}>
              <LockKeyhole size={17} />
              {modificationMdp ? 'Modification...' : 'Changer le mot de passe'}
            </button>
          </div>

        </form>
      </section>

    </div>
  )
}

export default Profil
