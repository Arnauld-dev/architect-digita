
import { useEffect, useMemo, useState } from 'react'
import api from '../../../services/api'
import './Clients.css'

const FORMULAIRE_INITIAL = {
  type: 'particulier',
  nom: '',
  email: '',
  telephone: '',
  adresse: '',
}

function Clients() {
  const [clients, setClients] = useState([])
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState('')
  const [recherche, setRecherche] = useState('')

  const [page, setPage] = useState(1)
  const [dernierePage, setDernierePage] = useState(1)
  const [total, setTotal] = useState(0)

  const [modal, setModal] = useState('')
  const [clientSelectionne, setClientSelectionne] = useState(null)
  const [formulaire, setFormulaire] = useState(FORMULAIRE_INITIAL)

  const [enregistrement, setEnregistrement] = useState(false)
  const [message, setMessage] = useState('')
  const [erreursValidation, setErreursValidation] = useState({})

  const chargerClients = async (numeroPage = page) => {
    setChargement(true)
    setErreur('')

    try {
      const response = await api.get('/admin/customers', {
        params: { page: numeroPage },
      })

      setClients(response.data.data || [])
      setPage(response.data.current_page || 1)
      setDernierePage(response.data.last_page || 1)
      setTotal(response.data.total || 0)
    } catch (error) {
      setErreur(
        error.response?.data?.message ||
        'Impossible de charger les clients.'
      )
    } finally {
      setChargement(false)
    }
  }

  useEffect(() => {
    chargerClients(1)
  }, [])

  const clientsFiltres = useMemo(() => {
    const terme = recherche.toLowerCase().trim()

    if (!terme) return clients

    return clients.filter((client) =>
      [
        client.nom,
        client.email,
        client.telephone,
        client.type,
      ].some((valeur) => valeur?.toLowerCase().includes(terme))
    )
  }, [clients, recherche])

  const ouvrirAjout = () => {
    setFormulaire(FORMULAIRE_INITIAL)
    setClientSelectionne(null)
    setErreursValidation({})
    setModal('ajout')
  }

  const ouvrirModification = (client) => {
    setClientSelectionne(client)
    setFormulaire({
      type: client.type || 'particulier',
      nom: client.nom || '',
      email: client.email || '',
      telephone: client.telephone || '',
      adresse: client.adresse || '',
    })
    setErreursValidation({})
    setModal('modification')
  }

  const consulterClient = async (client) => {
    try {
      const response = await api.get(`/admin/customers/${client.id}`)
      setClientSelectionne(response.data.customer)
      setModal('details')
    } catch (error) {
      setErreur(
        error.response?.data?.message ||
        'Impossible de consulter ce client.'
      )
    }
  }

  const modifierChamp = (e) => {
    const { name, value } = e.target

    setFormulaire((ancien) => ({
      ...ancien,
      [name]: value,
    }))
  }

  const enregistrerClient = async (e) => {
    e.preventDefault()
    setEnregistrement(true)
    setErreursValidation({})
    setMessage('')

    try {
      if (modal === 'ajout') {
        await api.post('/admin/customers', formulaire)
        setMessage('Client ajouté avec succès.')
      } else {
        await api.put(
          `/admin/customers/${clientSelectionne.id}`,
          formulaire
        )
        setMessage('Client modifié avec succès.')
      }

      setModal('')
      await chargerClients(page)
    } catch (error) {
      if (error.response?.status === 422) {
        setErreursValidation(error.response.data.errors || {})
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

  const supprimerClient = async (client) => {
    const confirmation = window.confirm(
      `Voulez-vous vraiment supprimer le client ${client.nom} ?`
    )

    if (!confirmation) return

    try {
      await api.delete(`/admin/customers/${client.id}`)
      setMessage('Client supprimé avec succès.')

      const nouvellePage =
        clients.length === 1 && page > 1 ? page - 1 : page

      await chargerClients(nouvellePage)
    } catch (error) {
      setErreur(
        error.response?.data?.message ||
        'Impossible de supprimer ce client.'
      )
    }
  }

  const afficherErreurChamp = (champ) => {
    return erreursValidation[champ]?.[0] || ''
  }

  return (
    <div className="clients-page">
      <div className="clients-entete">
        <div>
          <h1>Gestion des clients</h1>
          <p>Consultez et gérez les clients d'ARCHITECH DIGITAL.</p>
        </div>

        <button className="clients-btn-ajouter" onClick={ouvrirAjout}>
          + Nouveau client
        </button>
      </div>

      {message && (
        <div className="clients-message succes">
          {message}
          <button onClick={() => setMessage('')}>×</button>
        </div>
      )}

      {erreur && (
        <div className="clients-message erreur">
          {erreur}
          <button onClick={() => setErreur('')}>×</button>
        </div>
      )}

      <div className="clients-statistique">
        <div className="clients-stat-card">
          <span>Total des clients</span>
          <strong>{total}</strong>
        </div>

        <div className="clients-stat-card">
          <span>Particuliers sur cette page</span>
          <strong>
            {clients.filter((c) => c.type === 'particulier').length}
          </strong>
        </div>

        <div className="clients-stat-card">
          <span>Entreprises sur cette page</span>
          <strong>
            {clients.filter((c) => c.type === 'entreprise').length}
          </strong>
        </div>
      </div>

      <div className="clients-contenu">
        <div className="clients-outils">
          <div>
            <h2>Liste des clients</h2>
            <p>Retrouvez les informations de vos clients.</p>
          </div>

          <input
            type="search"
            placeholder="Rechercher un client..."
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
          />
        </div>

        {chargement ? (
          <div className="clients-etat">Chargement des clients...</div>
        ) : clientsFiltres.length === 0 ? (
          <div className="clients-etat">
            Aucun client trouvé.
          </div>
        ) : (
          <div className="clients-table-responsive">
            <table className="clients-table">
              <thead>
                <tr>
                  <th>Nom</th>
                  <th>Type</th>
                  <th>E-mail</th>
                  <th>Téléphone</th>
                  <th>Adresse</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {clientsFiltres.map((client) => (
                  <tr key={client.id}>
                    <td className="clients-nom">{client.nom}</td>

                    <td>
                      <span className={`clients-type ${client.type}`}>
                        {client.type}
                      </span>
                    </td>

                    <td>{client.email || '—'}</td>
                    <td>{client.telephone || '—'}</td>
                    <td>{client.adresse || '—'}</td>

                    <td>
                      <div className="clients-actions">
                        <button
                          className="action-voir"
                          onClick={() => consulterClient(client)}
                          title="Consulter"
                        >
                          Voir
                        </button>

                        <button
                          className="action-modifier"
                          onClick={() => ouvrirModification(client)}
                          title="Modifier"
                        >
                          Modifier
                        </button>

                        <button
                          className="action-supprimer"
                          onClick={() => supprimerClient(client)}
                          title="Supprimer"
                        >
                          Supprimer
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="clients-pagination">
          <span>
            Page {page} sur {dernierePage}
          </span>

          <div>
            <button
              disabled={page <= 1 || chargement}
              onClick={() => chargerClients(page - 1)}
            >
              Précédent
            </button>

            <button
              disabled={page >= dernierePage || chargement}
              onClick={() => chargerClients(page + 1)}
            >
              Suivant
            </button>
          </div>
        </div>
      </div>

      {(modal === 'ajout' || modal === 'modification') && (
        <div className="clients-modal-overlay">
          <div className="clients-modal">
            <div className="clients-modal-entete">
              <h2>
                {modal === 'ajout' ? 'Ajouter un client' : 'Modifier le client'}
              </h2>

              <button onClick={() => setModal('')}>×</button>
            </div>

            <form onSubmit={enregistrerClient}>
              <div className="clients-form-group">
                <label>Type de client *</label>
                <select
                  name="type"
                  value={formulaire.type}
                  onChange={modifierChamp}
                  required
                >
                  <option value="particulier">Particulier</option>
                  <option value="entreprise">Entreprise</option>
                </select>
                {afficherErreurChamp('type') && (
                  <small>{afficherErreurChamp('type')}</small>
                )}
              </div>

              <div className="clients-form-group">
                <label>Nom *</label>
                <input
                  name="nom"
                  value={formulaire.nom}
                  onChange={modifierChamp}
                  placeholder="Nom du client ou de l'entreprise"
                  maxLength="150"
                  required
                />
                {afficherErreurChamp('nom') && (
                  <small>{afficherErreurChamp('nom')}</small>
                )}
              </div>

              <div className="clients-form-group">
                <label>Adresse e-mail</label>
                <input
                  type="email"
                  name="email"
                  value={formulaire.email}
                  onChange={modifierChamp}
                  placeholder="exemple@email.com"
                />
                {afficherErreurChamp('email') && (
                  <small>{afficherErreurChamp('email')}</small>
                )}
              </div>

              <div className="clients-form-group">
                <label>Téléphone</label>
                <input
                  name="telephone"
                  value={formulaire.telephone}
                  onChange={modifierChamp}
                  placeholder="Numéro de téléphone"
                  maxLength="30"
                />
                {afficherErreurChamp('telephone') && (
                  <small>{afficherErreurChamp('telephone')}</small>
                )}
              </div>

              <div className="clients-form-group">
                <label>Adresse</label>
                <textarea
                  name="adresse"
                  value={formulaire.adresse}
                  onChange={modifierChamp}
                  placeholder="Adresse du client"
                  maxLength="255"
                  rows="3"
                />
                {afficherErreurChamp('adresse') && (
                  <small>{afficherErreurChamp('adresse')}</small>
                )}
              </div>

              <div className="clients-modal-actions">
                <button
                  type="button"
                  className="clients-btn-annuler"
                  onClick={() => setModal('')}
                >
                  Annuler
                </button>

                <button
                  type="submit"
                  className="clients-btn-enregistrer"
                  disabled={enregistrement}
                >
                  {enregistrement ? 'Enregistrement...' : 'Enregistrer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modal === 'details' && clientSelectionne && (
        <div className="clients-modal-overlay">
          <div className="clients-modal">
            <div className="clients-modal-entete">
              <h2>Détails du client</h2>
              <button onClick={() => setModal('')}>×</button>
            </div>

            <div className="clients-details">
              <p><strong>Nom :</strong> {clientSelectionne.nom}</p>
              <p><strong>Type :</strong> {clientSelectionne.type}</p>
              <p><strong>E-mail :</strong> {clientSelectionne.email || '—'}</p>
              <p><strong>Téléphone :</strong> {clientSelectionne.telephone || '—'}</p>
              <p><strong>Adresse :</strong> {clientSelectionne.adresse || '—'}</p>
              <p><strong>Identifiant :</strong> {clientSelectionne.id}</p>
            </div>

            <div className="clients-modal-actions">
              <button
                className="clients-btn-annuler"
                onClick={() => setModal('')}
              >
                Fermer
              </button>

              <button
                className="clients-btn-enregistrer"
                onClick={() => ouvrirModification(clientSelectionne)}
              >
                Modifier
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Clients
