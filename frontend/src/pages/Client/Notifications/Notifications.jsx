
import { useEffect, useState } from 'react'
import {
  Bell,
  Check,
  CheckCheck,
  RefreshCw,
  Mail,
  MailOpen,
  Clock,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Inbox,
} from 'lucide-react'

import api from '../../../services/api.js'
import './Notifications.css'

export default function Notifications() {
  const [notifications, setNotifications] = useState([])
  const [filtre, setFiltre] = useState('toutes')
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState('')
  const [messageSucces, setMessageSucces] = useState('')
  const [nonLues, setNonLues] = useState(0)

  const [page, setPage] = useState(1)
  const [dernierePage, setDernierePage] = useState(1)
  const [total, setTotal] = useState(0)

  const [actionEnCours, setActionEnCours] = useState(null)

  useEffect(() => {
    chargerNotifications(1)
    chargerNombreNonLues()
  }, [])

  const chargerNombreNonLues = async () => {
    try {
      const response = await api.get('/my/notifications/unread-count')
      setNonLues(response.data.non_lues || 0)
    } catch (error) {
      console.error('Erreur compteur notifications :', error)
    }
  }

  const chargerNotifications = async (numeroPage = 1) => {
    setChargement(true)
    setErreur('')
    setMessageSucces('')

    try {
      const url = filtre === 'non_lues'
        ? '/my/notifications/unread'
        : '/my/notifications'

      const response = await api.get(url, {
        params: { page: numeroPage },
      })

      const pagination = response.data

      setNotifications(
        Array.isArray(pagination.data) ? pagination.data : []
      )

      setPage(pagination.current_page || 1)
      setDernierePage(pagination.last_page || 1)
      setTotal(pagination.total || 0)
    } catch (error) {
      console.error(error)
      setErreur(
        error.response?.data?.message ||
        'Impossible de charger les notifications.'
      )
    } finally {
      setChargement(false)
    }
  }

  useEffect(() => {
    chargerNotifications(1)
  }, [filtre])

  const changerFiltre = (nouveauFiltre) => {
    setFiltre(nouveauFiltre)
    setPage(1)
  }

  const marquerCommeLue = async (notification) => {
    if (notification.lu_le) return

    setActionEnCours(notification.id)
    setErreur('')
    setMessageSucces('')

    try {
      await api.patch(`/my/notifications/${notification.id}/read`)

      setNotifications((precedentes) =>
        precedentes.map((item) =>
          item.id === notification.id
            ? { ...item, lu_le: new Date().toISOString() }
            : item
        )
      )

      setNonLues((precedent) => Math.max(0, precedent - 1))
      setMessageSucces('Notification marquée comme lue.')
    } catch (error) {
      setErreur(
        error.response?.data?.message ||
        'Impossible de marquer cette notification comme lue.'
      )
    } finally {
      setActionEnCours(null)
    }
  }

  const marquerToutesCommeLues = async () => {
    if (nonLues === 0) return

    setActionEnCours('toutes')
    setErreur('')
    setMessageSucces('')

    try {
      await api.patch('/my/notifications/read-all')

      setNotifications((precedentes) =>
        precedentes.map((item) => ({
          ...item,
          lu_le: item.lu_le || new Date().toISOString(),
        }))
      )

      setNonLues(0)
      setMessageSucces('Toutes les notifications ont été marquées comme lues.')

      if (filtre === 'non_lues') {
        chargerNotifications(1)
      }
    } catch (error) {
      setErreur(
        error.response?.data?.message ||
        'Impossible de marquer toutes les notifications comme lues.'
      )
    } finally {
      setActionEnCours(null)
    }
  }

  const changerPage = (nouvellePage) => {
    if (nouvellePage < 1 || nouvellePage > dernierePage) return

    setPage(nouvellePage)
    chargerNotifications(nouvellePage)
  }

  const formaterDate = (date) => {
    if (!date) return ''

    return new Date(date).toLocaleString('fr-FR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const obtenirTitre = (notification) => {
    return notification.titre || notification.type || 'Notification'
  }

  return (
    <div className="client-notifications">

      <div className="client-notifications-header">
        <div>
          <h1>Mes notifications</h1>
          <p>Consultez les informations et les actualités de votre compte.</p>
        </div>

        <button
          className="client-notifications-refresh"
          onClick={() => {
            chargerNotifications(page)
            chargerNombreNonLues()
          }}
          disabled={chargement}
        >
          <RefreshCw size={17} />
          Actualiser
        </button>
      </div>

      <div className="client-notifications-stats">
        <div className="client-notifications-stat-card">
          <div className="client-notifications-stat-icon">
            <Bell size={22} />
          </div>

          <div>
            <span>Notifications non lues</span>
            <strong>{nonLues}</strong>
          </div>
        </div>

        <div className="client-notifications-stat-card">
          <div className="client-notifications-stat-icon">
            <Inbox size={22} />
          </div>

          <div>
            <span>Total des notifications</span>
            <strong>{total}</strong>
          </div>
        </div>
      </div>

      <div className="client-notifications-toolbar">

        <div className="client-notifications-tabs">
          <button
            className={filtre === 'toutes' ? 'active' : ''}
            onClick={() => changerFiltre('toutes')}
          >
            Toutes
          </button>

          <button
            className={filtre === 'non_lues' ? 'active' : ''}
            onClick={() => changerFiltre('non_lues')}
          >
            Non lues
            {nonLues > 0 && <span>{nonLues}</span>}
          </button>
        </div>

        <button
          className="client-notifications-read-all"
          onClick={marquerToutesCommeLues}
          disabled={nonLues === 0 || actionEnCours === 'toutes'}
        >
          <CheckCheck size={17} />
          {actionEnCours === 'toutes'
            ? 'Traitement...'
            : 'Tout marquer comme lu'}
        </button>
      </div>

      {erreur && (
        <div className="client-notifications-alert error">
          <AlertCircle size={18} />
          {erreur}
        </div>
      )}

      {messageSucces && (
        <div className="client-notifications-alert success">
          <Check size={18} />
          {messageSucces}
        </div>
      )}

      <div className="client-notifications-list">

        {chargement ? (
          <div className="client-notifications-loading">
            <RefreshCw size={25} className="notification-spin" />
            <p>Chargement des notifications...</p>
          </div>
        ) : notifications.length === 0 ? (
          <div className="client-notifications-empty">
            <Bell size={42} />
            <h3>Aucune notification</h3>
            <p>
              {filtre === 'non_lues'
                ? 'Vous avez lu toutes vos notifications.'
                : 'Vous ne possédez aucune notification pour le moment.'}
            </p>
          </div>
        ) : (
          notifications.map((notification) => {
            const estLue = Boolean(notification.lu_le)

            return (
              <div
                className={`client-notification-item ${!estLue ? 'unread' : ''}`}
                key={notification.id}
              >
                <div className="client-notification-icon">
                  {estLue
                    ? <MailOpen size={21} />
                    : <Mail size={21} />}
                </div>

                <div className="client-notification-content">
                  <div className="client-notification-title-row">
                    <h3>{obtenirTitre(notification)}</h3>

                    {!estLue && (
                      <span className="client-notification-unread-badge">
                        Non lue
                      </span>
                    )}
                  </div>

                  <p>
                    {notification.message || 'Vous avez reçu une nouvelle notification.'}
                  </p>

                  <div className="client-notification-meta">
                    <span>
                      <Clock size={14} />
                      {formaterDate(notification.created_at)}
                    </span>

                    {notification.canal && (
                      <span className="client-notification-channel">
                        {notification.canal}
                      </span>
                    )}

                    {notification.type && (
                      <span className="client-notification-type">
                        {notification.type}
                      </span>
                    )}
                  </div>
                </div>

                {!estLue && (
                  <button
                    className="client-notification-read-button"
                    onClick={() => marquerCommeLue(notification)}
                    disabled={actionEnCours === notification.id}
                    title="Marquer comme lu"
                  >
                    <Check size={17} />
                    <span>
                      {actionEnCours === notification.id
                        ? 'Traitement...'
                        : 'Marquer comme lu'}
                    </span>
                  </button>
                )}
              </div>
            )
          })
        )}
      </div>

      {!chargement && dernierePage > 1 && (
        <div className="client-notifications-pagination">
          <span>
            Page {page} sur {dernierePage}
          </span>

          <div>
            <button
              onClick={() => changerPage(page - 1)}
              disabled={page <= 1}
            >
              <ChevronLeft size={18} />
            </button>

            <button
              onClick={() => changerPage(page + 1)}
              disabled={page >= dernierePage}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}

    </div>
  )
}
