
import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Users,
  Plus,
  Search,
  Eye,
  Pencil,
  Shield,
  ChevronLeft,
  ChevronRight,
  X,
  RefreshCw,
  AlertCircle,
  CheckCircle,
   Trash2,
} from 'lucide-react'
import api from '../../../services/api.js'
import './Utilisateurs.css'

const nomRole = (user) =>
  user.roles?.map((role) => role.name).join(', ') || 'Aucun rôle'

export default function Utilisateurs() {
  const [utilisateurs, setUtilisateurs] = useState([])
  const [roles, setRoles] = useState([])
  const [pagination, setPagination] = useState({
    current_page: 1,
    last_page: 1,
    total: 0,
  })

  const [recherche, setRecherche] = useState('')
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState('')
  const [message, setMessage] = useState('')

  const [modal, setModal] = useState('')
  const [utilisateurSelectionne, setUtilisateurSelectionne] = useState(null)
  const [details, setDetails] = useState(null)
  const [chargementDetails, setChargementDetails] = useState(false)
  const [enregistrement, setEnregistrement] = useState(false)

  const [formulaire, setFormulaire] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    role: '',
  })

  const [nouveauRole, setNouveauRole] = useState('')

  const chargerUtilisateurs = useCallback(async (page = 1) => {
    setChargement(true)
    setErreur('')

    try {
      const response = await api.get('/admin/users', {
        params: { page },
      })

      setUtilisateurs(response.data?.data ?? [])
      setPagination({
        current_page: response.data?.current_page ?? 1,
        last_page: response.data?.last_page ?? 1,
        total: response.data?.total ?? 0,
      })
    } catch (error) {
      console.error(error)
      setErreur(
        error.response?.data?.message ||
        'Impossible de charger les utilisateurs.'
      )
    } finally {
      setChargement(false)
    }
  }, [])

  const chargerRoles = useCallback(async () => {
    try {
      const response = await api.get('/admin/roles')
      setRoles(response.data?.roles ?? [])
    } catch (error) {
      console.error('Erreur chargement rôles :', error)
      setErreur(
        error.response?.data?.message ||
        'Impossible de charger les rôles disponibles.'
      )
    }
  }, [])

  useEffect(() => {
    chargerUtilisateurs()
    chargerRoles()
  }, [chargerUtilisateurs, chargerRoles])

  const utilisateursFiltres = useMemo(() => {
    const terme = recherche.trim().toLowerCase()

    if (!terme) return utilisateurs

    return utilisateurs.filter((user) =>
      [
        user.name,
        user.email,
        nomRole(user),
      ].some((valeur) => String(valeur ?? '').toLowerCase().includes(terme))
    )
  }, [utilisateurs, recherche])

  const ouvrirCreation = () => {
    setErreur('')
    setFormulaire({
      name: '',
      email: '',
      password: '',
      password_confirmation: '',
      role: roles.find((role) => role.name !== 'Client')?.name ?? '',
    })
    setModal('creation')
  }

  const ouvrirModification = (user) => {
    setErreur('')
    setUtilisateurSelectionne(user)
    setFormulaire({
      name: user.name ?? '',
      email: user.email ?? '',
      password: '',
      password_confirmation: '',
      role: '',
    })
    setModal('modification')
  }
  

  const ouvrirDetails = async (user) => {
    setModal('details')
    setDetails(null)
    setErreur('')
    setChargementDetails(true)

    try {
      const response = await api.get(`/admin/users/${user.id}`)
      setDetails(response.data?.user ?? null)
    } catch (error) {
      setErreur(
        error.response?.data?.message ||
        'Impossible de charger les détails de cet utilisateur.'
      )
    } finally {
      setChargementDetails(false)
    }
  }

  const ouvrirRole = (user) => {
    setUtilisateurSelectionne(user)
    setNouveauRole(
      user.roles?.[0]?.name && user.roles[0].name !== 'Client'
        ? user.roles[0].name
        : roles.find((role) => role.name !== 'Client')?.name ?? ''
    )
    setErreur('')
    setModal('role')
  }

  const fermerModal = () => {
    if (enregistrement) return

    setModal('')
    setUtilisateurSelectionne(null)
    setDetails(null)
    setErreur('')
  }

  const modifierChamp = (event) => {
    const { name, value } = event.target
    setFormulaire((ancien) => ({ ...ancien, [name]: value }))
  }

  const enregistrerUtilisateur = async (event) => {
    event.preventDefault()
    setErreur('')
    setMessage('')

    if (modal === 'creation' && formulaire.password !== formulaire.password_confirmation) {
      setErreur('Les deux mots de passe ne correspondent pas.')
      return
    }

    setEnregistrement(true)

    try {
      if (modal === 'creation') {
        await api.post('/admin/users', {
          name: formulaire.name,
          email: formulaire.email,
          password: formulaire.password,
          password_confirmation: formulaire.password_confirmation,
          role: formulaire.role,
        })

        setMessage('Utilisateur créé avec succès.')
      } else {
        await api.put(`/admin/users/${utilisateurSelectionne.id}`, {
          name: formulaire.name,
          email: formulaire.email,
        })

        setMessage('Utilisateur modifié avec succès.')
      }

      setModal('')
      setUtilisateurSelectionne(null)
      await chargerUtilisateurs(pagination.current_page)
    } catch (error) {
      const erreursValidation = error.response?.data?.errors

      if (erreursValidation) {
        setErreur(Object.values(erreursValidation).flat().join(' '))
      } else {
        setErreur(
          error.response?.data?.message ||
          'Une erreur est survenue pendant l’enregistrement.'
        )
      }
    } finally {
      setEnregistrement(false)
    }
  }

  const enregistrerRole = async (event) => {
    event.preventDefault()
    if (!nouveauRole) return

    setEnregistrement(true)
    setErreur('')
    setMessage('')

    try {
      await api.put(`/admin/users/${utilisateurSelectionne.id}/role`, {
        role: nouveauRole,
      })

      setMessage('Rôle modifié avec succès.')
      setModal('')
      setUtilisateurSelectionne(null)
      await chargerUtilisateurs(pagination.current_page)
    } catch (error) {
      setErreur(
        error.response?.data?.message ||
        'Impossible de modifier le rôle.'
      )
    } finally {
      setEnregistrement(false)
    }
  }


  const supprimerUtilisateur = async (user) => {
  const confirmation = window.confirm(
    `Voulez-vous vraiment supprimer le compte de ${user.name} ?`
  )

  if (!confirmation) return

  setErreur('')
  setMessage('')

  try {
    await api.delete(`/admin/users/${user.id}`)

    setMessage('Utilisateur supprimé avec succès.')

    // Recharger la liste des utilisateurs
    await chargerUtilisateurs(pagination.current_page)

  } catch (error) {
    setErreur(
      error.response?.data?.message ||
      'Impossible de supprimer cet utilisateur.'
    )
  }
}

  return (
    <div className="admin-users-page">
      <div className="users-page-header">
        <div>
          <h1>Gestion des utilisateurs</h1>
          <p>Gérez les comptes et les rôles des utilisateurs internes.</p>
        </div>

        <button className="users-primary-button" onClick={ouvrirCreation}>
          <Plus size={18} />
          Nouvel utilisateur
        </button>
      </div>

      {message && (
        <div className="users-success">
          <CheckCircle size={18} />
          {message}
          <button onClick={() => setMessage('')} aria-label="Fermer">
            <X size={16} />
          </button>
        </div>
      )}

      {erreur && (
        <div className="users-error">
          <AlertCircle size={18} />
          {erreur}
        </div>
      )}

      <div className="users-toolbar">
        <div className="users-search">
          <Search size={18} />
          <input
            type="search"
            placeholder="Rechercher sur cette page..."
            value={recherche}
            onChange={(event) => setRecherche(event.target.value)}
          />
        </div>

        <button
          className="users-refresh-button"
          onClick={() => chargerUtilisateurs(pagination.current_page)}
          disabled={chargement}
        >
          <RefreshCw size={16} />
          Actualiser
        </button>
      </div>

      <div className="users-table-card">
        <div className="users-table-heading">
          <div>
            <h2>Liste des utilisateurs</h2>
            <p>{pagination.total} compte(s) au total</p>
          </div>
          <Users size={22} />
        </div>

        {chargement ? (
          <div className="users-loading">
            <RefreshCw size={21} className="users-spin" />
            Chargement des utilisateurs...
          </div>
        ) : utilisateursFiltres.length === 0 ? (
          <div className="users-empty">
            <Users size={35} />
            <p>Aucun utilisateur trouvé.</p>
          </div>
        ) : (
          <div className="users-table-wrapper">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Utilisateur</th>
                  <th>Adresse e-mail</th>
                  <th>Rôle</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {utilisateursFiltres.map((user) => (
                  <tr key={user.id}>
                    <td>
                      <div className="users-identity">
                        <div className="users-avatar">
                          {user.name?.charAt(0)?.toUpperCase() || '?'}
                        </div>
                        <div>
                          <strong>{user.name}</strong>
                          <span>Compte #{user.id}</span>
                        </div>
                      </div>
                    </td>

                    <td>{user.email}</td>

                    <td>
                      <span className="users-role-badge">
                        <Shield size={13} />
                        {nomRole(user)}
                      </span>
                    </td>

                    <td>
                      <div className="users-actions">
  <button
    title="Voir les détails"
    onClick={() => ouvrirDetails(user)}
  >
    <Eye size={17} />
  </button>

  <button
    title="Modifier"
    onClick={() => ouvrirModification(user)}
  >
    <Pencil size={17} />
  </button>

  <button
    title="Modifier le rôle"
    onClick={() => ouvrirRole(user)}
  >
    <Shield size={17} />
  </button>

  <button
    title="Supprimer"
    className="users-delete-button"
    onClick={() => supprimerUtilisateur(user)}
  >
    <Trash2 size={17} />
  </button>
</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="users-pagination">
          <span>
            Page {pagination.current_page} sur {pagination.last_page}
          </span>

          <div>
            <button
              disabled={pagination.current_page <= 1 || chargement}
              onClick={() => chargerUtilisateurs(pagination.current_page - 1)}
              aria-label="Page précédente"
            >
              <ChevronLeft size={18} />
            </button>

            <button
              disabled={pagination.current_page >= pagination.last_page || chargement}
              onClick={() => chargerUtilisateurs(pagination.current_page + 1)}
              aria-label="Page suivante"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {modal && (
        <div className="users-modal-overlay" onMouseDown={fermerModal}>
          <div
            className="users-modal"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="users-modal-header">
              <h2>
                {modal === 'creation' && 'Créer un utilisateur'}
                {modal === 'modification' && 'Modifier un utilisateur'}
                {modal === 'details' && 'Détails de l’utilisateur'}
                {modal === 'role' && 'Modifier le rôle'}
              </h2>

              <button onClick={fermerModal} aria-label="Fermer">
                <X size={20} />
              </button>
            </div>

            {modal === 'details' ? (
              <div className="users-details">
                {chargementDetails ? (
                  <div className="users-loading">
                    <RefreshCw size={20} className="users-spin" />
                    Chargement...
                  </div>
                ) : details ? (
                  <>
                    <div className="users-detail-row">
                      <span>Nom</span>
                      <strong>{details.name}</strong>
                    </div>
                    <div className="users-detail-row">
                      <span>E-mail</span>
                      <strong>{details.email}</strong>
                    </div>
                    <div className="users-detail-row">
                      <span>Rôle(s)</span>
                      <strong>{nomRole(details)}</strong>
                    </div>
                    <div className="users-detail-row">
                      <span>Employé associé</span>
                      <strong>{details.employee ? 'Oui' : 'Non'}</strong>
                    </div>
                    <div className="users-detail-row">
                      <span>Formateur associé</span>
                      <strong>{details.trainer ? 'Oui' : 'Non'}</strong>
                    </div>
                    <div className="users-detail-row">
                      <span>Client associé</span>
                      <strong>{details.customer ? 'Oui' : 'Non'}</strong>
                    </div>
                    <div className="users-detail-row">
                      <span>Date de création</span>
                      <strong>
                        {details.created_at
                          ? new Date(details.created_at).toLocaleDateString('fr-FR')
                          : 'Non disponible'}
                      </strong>
                    </div>
                  </>
                ) : (
                  <p>Les détails ne sont pas disponibles.</p>
                )}
              </div>
            ) : modal === 'role' ? (
              <form onSubmit={enregistrerRole} className="users-form">
                <p>
                  Utilisateur : <strong>{utilisateurSelectionne?.name}</strong>
                </p>

                <label>
                  Nouveau rôle
                  <select
                    value={nouveauRole}
                    onChange={(event) => setNouveauRole(event.target.value)}
                    required
                  >
                    <option value="">Sélectionner un rôle</option>
                    {roles
                      .filter((role) => role.name !== 'Client')
                      .map((role) => (
                        <option key={role.id} value={role.name}>
                          {role.name}
                        </option>
                      ))}
                  </select>
                </label>

                <p className="users-form-notice">
                  Le nouveau rôle remplacera les rôles actuellement attribués.
                  Le rôle Client ne peut pas être attribué ici.
                </p>

                <div className="users-modal-actions">
                  <button type="button" className="users-cancel-button" onClick={fermerModal}>
                    Annuler
                  </button>
                  <button type="submit" className="users-primary-button" disabled={enregistrement}>
                    {enregistrement ? 'Enregistrement...' : 'Enregistrer le rôle'}
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={enregistrerUtilisateur} className="users-form">
                <label>
                  Nom complet
                  <input
                    name="name"
                    value={formulaire.name}
                    onChange={modifierChamp}
                    required
                    maxLength={255}
                  />
                </label>

                <label>
                  Adresse e-mail
                  <input
                    type="email"
                    name="email"
                    value={formulaire.email}
                    onChange={modifierChamp}
                    required
                  />
                </label>

                {modal === 'creation' && (
                  <>
                    <label>
                      Mot de passe
                      <input
                        type="password"
                        name="password"
                        value={formulaire.password}
                        onChange={modifierChamp}
                        minLength={8}
                        required
                      />
                    </label>

                    <label>
                      Confirmer le mot de passe
                      <input
                        type="password"
                        name="password_confirmation"
                        value={formulaire.password_confirmation}
                        onChange={modifierChamp}
                        minLength={8}
                        required
                      />
                    </label>

                    <label>
                      Rôle
                      <select
                        name="role"
                        value={formulaire.role}
                        onChange={modifierChamp}
                        required
                      >
                        <option value="">Sélectionner un rôle</option>
                        {roles
                          .filter((role) => role.name !== 'Client')
                          .map((role) => (
                            <option key={role.id} value={role.name}>
                              {role.name}
                            </option>
                          ))}
                      </select>
                    </label>

                    <p className="users-form-notice">
                      Les comptes internes sont créés par le Super Administrateur.
                      Le rôle Client est réservé à l'inscription publique.
                    </p>
                  </>
                )}

                <div className="users-modal-actions">
                  <button
                    type="button"
                    className="users-cancel-button"
                    onClick={fermerModal}
                  >
                    Annuler
                  </button>

                  <button
                    type="submit"
                    className="users-primary-button"
                    disabled={enregistrement}
                  >
                    {enregistrement ? 'Enregistrement...' : 'Enregistrer'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
