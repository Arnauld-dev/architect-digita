
import { useCallback, useEffect, useState } from 'react'
import {
  Shield,
  ShieldCheck,
  KeyRound,
  Search,
  RefreshCw,
  Eye,
  X,
  AlertCircle,
  CheckCircle,
} from 'lucide-react'
import api from '../../../services/api.js'
import './Roles.css'

export default function Roles() {
  const [roles, setRoles] = useState([])
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState('')
  const [recherche, setRecherche] = useState('')
  const [roleSelectionne, setRoleSelectionne] = useState(null)

  const chargerRoles = useCallback(async () => {
    setChargement(true)
    setErreur('')

    try {
      const response = await api.get('/admin/roles')
      setRoles(response.data?.roles ?? [])
    } catch (error) {
      console.error('Erreur de chargement des rôles :', error)
      setErreur(
        error.response?.data?.message ||
        'Impossible de charger les rôles et permissions.'
      )
    } finally {
      setChargement(false)
    }
  }, [])

  useEffect(() => {
    chargerRoles()
  }, [chargerRoles])

  const rolesFiltres = roles.filter((role) =>
    String(role.name ?? '').toLowerCase().includes(recherche.toLowerCase())
  )

  const ouvrirDetails = (role) => {
    setRoleSelectionne(role)
  }

  const fermerDetails = () => {
    setRoleSelectionne(null)
  }

  return (
    <div className="admin-roles-page">
      <div className="roles-page-header">
        <div>
          <h1>Rôles et permissions</h1>
          <p>Consultez les rôles et les autorisations associées.</p>
        </div>

        <button
          className="roles-refresh-button"
          onClick={chargerRoles}
          disabled={chargement}
        >
          <RefreshCw size={17} />
          Actualiser
        </button>
      </div>

      {erreur && (
        <div className="roles-error">
          <AlertCircle size={18} />
          <span>{erreur}</span>
        </div>
      )}

      <div className="roles-summary">
        <div className="roles-summary-icon">
          <ShieldCheck size={25} />
        </div>
        <div>
          <span>Rôles disponibles</span>
          <strong>{chargement ? '...' : roles.length}</strong>
        </div>
      </div>

      <div className="roles-toolbar">
        <div className="roles-search">
          <Search size={18} />
          <input
            type="search"
            placeholder="Rechercher un rôle..."
            value={recherche}
            onChange={(event) => setRecherche(event.target.value)}
          />
        </div>
      </div>

      <div className="roles-section-heading">
        <div>
          <h2>Liste des rôles</h2>
          <p>Les rôles sont chargés depuis le backend Laravel.</p>
        </div>
      </div>

      {chargement ? (
        <div className="roles-loading">
          <RefreshCw size={21} className="roles-spin" />
          Chargement des rôles...
        </div>
      ) : rolesFiltres.length === 0 ? (
        <div className="roles-empty">
          <Shield size={35} />
          <p>Aucun rôle trouvé.</p>
        </div>
      ) : (
        <div className="roles-grid">
          {rolesFiltres.map((role) => {
            const permissions = role.permissions ?? []

            return (
              <article className="roles-card" key={role.id}>
                <div className="roles-card-top">
                  <div className="roles-card-icon">
                    <Shield size={23} />
                  </div>
                  <span className="roles-guard">
                    {role.guard_name || 'web'}
                  </span>
                </div>

                <h3>{role.name}</h3>

                <div className="roles-permission-count">
                  <KeyRound size={16} />
                  <strong>{permissions.length}</strong>
                  <span>
                    {permissions.length > 1 ? 'permissions' : 'permission'}
                  </span>
                </div>

                <div className="roles-card-footer">
                  <button onClick={() => ouvrirDetails(role)}>
                    <Eye size={16} />
                    Voir les permissions
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      )}

      {roleSelectionne && (
        <div className="roles-modal-overlay" onMouseDown={fermerDetails}>
          <div
            className="roles-modal"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="roles-modal-header">
              <div>
                <div className="roles-modal-icon">
                  <ShieldCheck size={22} />
                </div>
                <div>
                  <h2>{roleSelectionne.name}</h2>
                  <p>Permissions associées à ce rôle</p>
                </div>
              </div>

              <button onClick={fermerDetails} aria-label="Fermer">
                <X size={20} />
              </button>
            </div>

            <div className="roles-modal-body">
              <div className="roles-detail-summary">
                <span>Nombre de permissions</span>
                <strong>
                  {roleSelectionne.permissions?.length ?? 0}
                </strong>
              </div>

              {roleSelectionne.permissions?.length > 0 ? (
                <div className="roles-permissions-list">
                  {roleSelectionne.permissions.map((permission) => (
                    <div
                      className="roles-permission-item"
                      key={permission.id ?? permission.name}
                    >
                      <CheckCircle size={16} />
                      <span>{permission.name}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="roles-empty-permissions">
                  Aucune permission associée à ce rôle.
                </div>
              )}
            </div>

            <div className="roles-modal-footer">
              <button onClick={fermerDetails}>Fermer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
