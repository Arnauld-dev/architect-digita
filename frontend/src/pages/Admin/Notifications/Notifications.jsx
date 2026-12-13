
import { useEffect, useState } from 'react'
import api from '../../../services/api'
import './Notifications.css'

const TYPES = {
  nouvelle_demande_devis: 'Nouvelle demande de devis',
  changement_statut_devis: 'Changement de statut du devis',
  nouvelle_facture: 'Nouvelle facture',
  nouveau_paiement: 'Nouveau paiement',
}

function Notifications() {
  const [notifications, setNotifications] = useState([])
  const [filtre, setFiltre] = useState('toutes')

  const [chargement, setChargement] = useState(false)
  const [erreur, setErreur] = useState('')
  const [message, setMessage] = useState('')

  const [nombreNonLues, setNombreNonLues] = useState(0)

  const [page, setPage] = useState(1)
  const [dernierePage, setDernierePage] = useState(1)
  const [total, setTotal] = useState(0)

  const [notificationEnCours, setNotificationEnCours] = useState(null)
  const [marquageGlobal, setMarquageGlobal] = useState(false)

  // Charger le nombre de notifications non lues
  const chargerNombreNonLues = async () => {
    try {
      const response = await api.get('/my/notifications/unread-count')
      setNombreNonLues(response.data.non_lues || 0)
    } catch (error) {
      console.error('Erreur nombre notifications :', error)
    }
  }

  // Charger les notifications
  const chargerNotifications = async (numeroPage = 1, typeFiltre = filtre) => {
    setChargement(true)
    setErreur('')

    try {
      const url = typeFiltre === 'non_lues'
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
      console.error('Erreur chargement notifications :', error.response || error)

      setErreur(
        error.response?.data?.message ||
        'Impossible de charger les notifications.'
      )
    } finally {
      setChargement(false)
    }
  }

  useEffect(() => {
    chargerNotifications(1, filtre)
    chargerNombreNonLues()
  }, [filtre])

  // Marquer une notification comme lue
  const marquerCommeLue = async (notification) => {
    if (notification.lu_le) return

    setNotificationEnCours(notification.id)
    setErreur('')
    setMessage('')

    try {
      await api.patch(`/my/notifications/${notification.id}/read`)

      setNotifications((anciennes) =>
        anciennes
          .map((item) =>
            item.id === notification.id
              ? { ...item, lu_le: new Date().toISOString() }
              : item
          )
          .filter((item) => filtre !== 'non_lues' || item.id !== notification.id)
      )

      setNombreNonLues((ancien) => Math.max(0, ancien - 1))

      if (filtre === 'non_lues') {
        setTotal((ancien) => Math.max(0, ancien - 1))
      }

      setMessage('Notification marquée comme lue.')
    } catch (error) {
      setErreur(
        error.response?.data?.message ||
        'Impossible de marquer cette notification comme lue.'
      )
    } finally {
      setNotificationEnCours(null)
    }
  }

  // Marquer toutes les notifications comme lues
  const marquerToutesCommeLues = async () => {
    if (nombreNonLues === 0) return

    setMarquageGlobal(true)
    setErreur('')
    setMessage('')

    try {
      const response = await api.patch('/my/notifications/read-all')

      setMessage(
        response.data.message ||
        'Toutes les notifications ont été marquées comme lues.'
      )

      setNombreNonLues(0)

      if (filtre === 'non_lues') {
        await chargerNotifications(1, 'non_lues')
      } else {
        setNotifications((anciennes) =>
          anciennes.map((item) => ({
            ...item,
            lu_le: item.lu_le || new Date().toISOString(),
          }))
        )
      }
    } catch (error) {
      setErreur(
        error.response?.data?.message ||
        'Impossible de marquer toutes les notifications comme lues.'
      )
    } finally {
      setMarquageGlobal(false)
    }
  }

  // Formater la date et l'heure
  const dateFormatee = (date) => {
    if (!date) return 'Date inconnue'

    const valeur = new Date(date)

    if (Number.isNaN(valeur.getTime())) return date

    return valeur.toLocaleString('fr-FR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const nomType = (type) => {
    return TYPES[type] || (type || 'Notification').replaceAll('_', ' ')
  }

  return (
    <div className="notifications-page">

      {/* En-tête */}
      <div className="notifications-entete">
        <div>
          <h1>Notifications</h1>
          <p>Consultez et gérez vos notifications.</p>
        </div>

        <button
          className="notifications-btn-tout-lire"
          onClick={marquerToutesCommeLues}
          disabled={nombreNonLues === 0 || marquageGlobal}
        >
          {marquageGlobal ? 'Traitement...' : 'Tout marquer comme lu'}
        </button>
      </div>

      {/* Messages */}
      {message && (
        <div className="notifications-message succes">
          {message}
          <button onClick={() => setMessage('')}>×</button>
        </div>
      )}

      {erreur && (
        <div className="notifications-message erreur">
          {erreur}
          <button onClick={() => setErreur('')}>×</button>
        </div>
      )}

      {/* Statistiques */}
      <div className="notifications-statistiques">
        <div className="notifications-stat-card">
          <span>Total des notifications</span>
          <strong>{total}</strong>
        </div>

        <div className="notifications-stat-card">
          <span>Notifications non lues</span>
          <strong>{nombreNonLues}</strong>
        </div>
      </div>

      {/* Liste */}
      <div className="notifications-contenu">

        <div className="notifications-outils">
          <div>
            <h2>Votre boîte de notifications</h2>
            <p>Retrouvez ici les informations concernant votre compte.</p>
          </div>

          <select
            value={filtre}
            onChange={(e) => setFiltre(e.target.value)}
          >
            <option value="toutes">Toutes les notifications</option>
            <option value="non_lues">Notifications non lues</option>
          </select>
        </div>

        {chargement ? (
          <div className="notifications-etat">
            Chargement des notifications...
          </div>
        ) : notifications.length === 0 ? (
          <div className="notifications-etat">
            <h3>Aucune notification</h3>
            <p>
              {filtre === 'non_lues'
                ? 'Vous avez lu toutes vos notifications.'
                : 'Vous ne possédez aucune notification pour le moment.'}
            </p>
          </div>
        ) : (
          <div className="notifications-liste">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`notification-item ${
                  notification.lu_le ? 'notification-lue' : 'notification-non-lue'
                }`}
              >
                <div className="notification-indicateur">
                  <span className="notification-point"></span>
                </div>

                <div className="notification-corps">
                  <div className="notification-titre-ligne">
                    <h3>
                      {notification.titre || nomType(notification.type)}
                    </h3>

                    <span className={`notification-statut ${
                      notification.lu_le ? 'lue' : 'non-lue'
                    }`}>
                      {notification.lu_le ? 'Lue' : 'Non lue'}
                    </span>
                  </div>

                  <p className="notification-type">
                    {nomType(notification.type)}
                  </p>

                  <p className="notification-message">
                    {notification.message}
                  </p>

                  <div className="notification-informations">
                    <span>
                      {dateFormatee(notification.created_at)}
                    </span>

                    {notification.canal && (
                      <span>
                        Canal : {notification.canal}
                      </span>
                    )}
                  </div>
                </div>

                {!notification.lu_le && (
                  <div className="notification-actions">
                    <button
                      onClick={() => marquerCommeLue(notification)}
                      disabled={notificationEnCours === notification.id}
                    >
                      {notificationEnCours === notification.id
                        ? 'Traitement...'
                        : 'Marquer comme lue'}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        <div className="notifications-pagination">
          <span>
            {total} notification(s) — Page {page} sur {dernierePage}
          </span>

          <div>
            <button
              disabled={page <= 1 || chargement}
              onClick={() => chargerNotifications(page - 1)}
            >
              Précédent
            </button>

            <button
              disabled={page >= dernierePage || chargement}
              onClick={() => chargerNotifications(page + 1)}
            >
              Suivant
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Notifications
