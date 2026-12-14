
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FileText,
  Bell,
  ArrowRight,
  Clock,
  CheckCircle,
  XCircle,
  RefreshCw,
  AlertCircle,
} from 'lucide-react'

import api from '../../../services/api.js'
import { useAuth } from '../../../context/AuthContext.jsx'
import './Dashboard.css'

const statuts = {
  nouveau: {
    label: 'Nouveau',
    classe: 'nouveau',
  },
  en_cours: {
    label: 'En cours',
    classe: 'en-cours',
  },
  traite: {
    label: 'Traité',
    classe: 'traite',
  },
  refuse: {
    label: 'Refusé',
    classe: 'refuse',
  },
}

function formaterDate(date) {
  if (!date) return 'Date indisponible'

  return new Date(date).toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

function Dashboard() {
  const { utilisateur } = useAuth()

  const [demandes, setDemandes] = useState([])
  const [totalDemandes, setTotalDemandes] = useState(0)
  const [notificationsNonLues, setNotificationsNonLues] = useState(0)
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    const chargerDashboard = async () => {
      setChargement(true)
      setErreur('')

      try {
        const [reponseDevis, reponseNotifications] = await Promise.all([
          api.get('/my/quote-requests'),
          api.get('/my/notifications/unread-count'),
        ])

        const pagination = reponseDevis.data

        setDemandes(
          Array.isArray(pagination?.data)
            ? pagination.data.slice(0, 5)
            : []
        )

        setTotalDemandes(pagination?.total || 0)

        setNotificationsNonLues(
          reponseNotifications.data?.non_lues || 0
        )
      } catch (error) {
        console.error('Erreur chargement dashboard client :', error)
        setErreur(
          error.response?.data?.message ||
          'Impossible de charger les informations du tableau de bord.'
        )
      } finally {
        setChargement(false)
      }
    }

    chargerDashboard()
  }, [])

  const nomClient = utilisateur?.name || 'Client'

  const obtenirStatut = (statut) => {
    return statuts[statut] || {
      label: statut || 'Inconnu',
      classe: 'inconnu',
    }
  }

  if (chargement) {
    return (
      <div className="client-dashboard-loading">
        <RefreshCw size={28} className="client-loading-icon" />
        <p>Chargement de votre tableau de bord...</p>
      </div>
    )
  }

  return (
    <div className="client-dashboard">
      <div className="client-dashboard-heading">
        <div>
          <h1>Tableau de bord</h1>
          <p>
            Bienvenue, {nomClient}. Voici un aperçu de votre espace client.
          </p>
        </div>
      </div>

      {erreur && (
        <div className="client-dashboard-error">
          <AlertCircle size={20} />
          <span>{erreur}</span>
        </div>
      )}

      <div className="client-dashboard-stats">
        <div className="client-stat-card">
          <div className="client-stat-icon blue">
            <FileText size={23} />
          </div>

          <div className="client-stat-info">
            <span>Mes demandes de devis</span>
            <strong>{totalDemandes}</strong>
            <small>Total de vos demandes</small>
          </div>
        </div>

        <div className="client-stat-card">
          <div className="client-stat-icon orange">
            <Bell size={23} />
          </div>

          <div className="client-stat-info">
            <span>Notifications non lues</span>
            <strong>{notificationsNonLues}</strong>
            <small>Messages en attente de lecture</small>
          </div>
        </div>
      </div>

      <div className="client-dashboard-section">
        <div className="client-section-heading">
          <div>
            <h2>Mes demandes récentes</h2>
            <p>Les cinq dernières demandes de devis.</p>
          </div>

          <Link to="/mon-compte/devis" className="client-see-all">
            Voir toutes les demandes
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="client-dashboard-table-wrapper">
          {demandes.length === 0 ? (
            <div className="client-dashboard-empty">
              <FileText size={36} />
              <h3>Aucune demande de devis</h3>
              <p>
                Vous n'avez pas encore envoyé de demande de devis.
              </p>
              <Link to="/mon-compte/devis" className="client-primary-link">
                Faire une demande
              </Link>
            </div>
          ) : (
            <table className="client-dashboard-table">
              <thead>
                <tr>
                  <th>Numéro</th>
                  <th>Service</th>
                  <th>Date</th>
                  <th>Statut</th>
                </tr>
              </thead>

              <tbody>
                {demandes.map((demande) => {
                  const statut = obtenirStatut(demande.statut)

                  return (
                    <tr key={demande.id}>
                      <td className="client-quote-number">
                        {demande.numero || `#${demande.id}`}
                      </td>

                      <td>{demande.service || 'Non précisé'}</td>

                      <td>{formaterDate(demande.created_at)}</td>

                      <td>
                        <span className={`client-status ${statut.classe}`}>
                          {demande.statut === 'nouveau' && <Clock size={14} />}
                          {demande.statut === 'en_cours' && <RefreshCw size={14} />}
                          {demande.statut === 'traite' && <CheckCircle size={14} />}
                          {demande.statut === 'refuse' && <XCircle size={14} />}
                          {statut.label}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <div className="client-dashboard-shortcuts">
        <Link to="/mon-compte/devis" className="client-shortcut-card">
          <div className="client-shortcut-icon">
            <FileText size={22} />
          </div>
          <div>
            <h3>Mes demandes de devis</h3>
            <p>Consulter et suivre vos demandes.</p>
          </div>
          <ArrowRight size={19} className="client-shortcut-arrow" />
        </Link>

        <Link to="/mon-compte/notifications" className="client-shortcut-card">
          <div className="client-shortcut-icon">
            <Bell size={22} />
          </div>
          <div>
            <h3>Mes notifications</h3>
            <p>Consulter les dernières informations.</p>
          </div>
          <ArrowRight size={19} className="client-shortcut-arrow" />
        </Link>
      </div>
    </div>
  )
}

export default Dashboard
