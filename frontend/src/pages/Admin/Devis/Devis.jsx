
import { useEffect, useState } from 'react'
import api from '../../../services/api'
import './Devis.css'

const STATUTS = {
  nouveau: 'Nouveau',
  en_cours: 'En cours',
  traite: 'Traité',
  refuse: 'Refusé',
}

function Devis() {
  const [devis, setDevis] = useState([])
  const [chargement, setChargement] = useState(false)
  const [erreur, setErreur] = useState('')
  const [message, setMessage] = useState('')
  const [recherche, setRecherche] = useState('')
  const [filtreStatut, setFiltreStatut] = useState('')

  const [page, setPage] = useState(1)
  const [dernierePage, setDernierePage] = useState(1)
  const [total, setTotal] = useState(0)

  const [modal, setModal] = useState('')
  const [devisSelectionne, setDevisSelectionne] = useState(null)
  const [chargementDetails, setChargementDetails] = useState(false)

  const [nouveauStatut, setNouveauStatut] = useState('')
  const [identifiantCommercial, setIdentifiantCommercial] = useState('')
  const [contenuReponse, setContenuReponse] = useState('')
  const [enregistrement, setEnregistrement] = useState(false)

  // Charger les demandes de devis
  const chargerDevis = async (numeroPage = 1) => {
    setChargement(true)
    setErreur('')

    try {
      const response = await api.get('/admin/quote-requests', {
        params: {
          page: numeroPage,
          search: recherche.trim() || undefined,
          statut: filtreStatut || undefined,
        },
      })

      const pagination = response.data

      setDevis(Array.isArray(pagination.data) ? pagination.data : [])
      setPage(pagination.current_page || 1)
      setDernierePage(pagination.last_page || 1)
      setTotal(pagination.total || 0)
    } catch (error) {
      console.error('Erreur chargement devis :', error.response || error)

      setErreur(
        error.response?.data?.message ||
        'Impossible de charger les demandes de devis.'
      )
    } finally {
      setChargement(false)
    }
  }

  useEffect(() => {
    const delai = setTimeout(() => {
      chargerDevis(1)
    }, 350)

    return () => clearTimeout(delai)
  }, [recherche, filtreStatut])

  // Consulter les détails d'une demande
  const afficherDetails = async (demande) => {
    setModal('details')
    setChargementDetails(true)
    setErreur('')
    setDevisSelectionne(null)

    try {
      const response = await api.get(
        `/admin/quote-requests/${demande.id}`
      )

      const donnees = response.data.data || response.data

      setDevisSelectionne(donnees)
      setNouveauStatut(donnees.statut || 'nouveau')

      // La relation Laravel est traitePar, pas traite_par.
      setIdentifiantCommercial(
        donnees.traite_par || donnees.traitePar?.id || ''
      )

      setContenuReponse('')
    } catch (error) {
      setModal('')
      setErreur(
        error.response?.data?.message ||
        'Impossible de consulter cette demande.'
      )
    } finally {
      setChargementDetails(false)
    }
  }

  // Modifier le statut
  const modifierStatut = async () => {
    if (!devisSelectionne) return

    setEnregistrement(true)
    setErreur('')
    setMessage('')

    try {
      await api.patch(
        `/admin/quote-requests/${devisSelectionne.id}/status`,
        { statut: nouveauStatut }
      )

      setMessage('Statut de la demande mis à jour.')

      await afficherDetails(devisSelectionne)
      await chargerDevis(page)
    } catch (error) {
      setErreur(
        error.response?.data?.message ||
        'Impossible de modifier le statut.'
      )
    } finally {
      setEnregistrement(false)
    }
  }

  // Attribuer la demande à un commercial
  const attribuerCommercial = async (e) => {
    e.preventDefault()

    if (!devisSelectionne || !identifiantCommercial) {
      setErreur('Veuillez saisir l’identifiant du commercial.')
      return
    }

    setEnregistrement(true)
    setErreur('')
    setMessage('')

    try {
      await api.patch(
        `/admin/quote-requests/${devisSelectionne.id}/assign`,
        { traite_par: Number(identifiantCommercial) }
      )

      setMessage('Demande attribuée avec succès.')

      await afficherDetails(devisSelectionne)
      await chargerDevis(page)
    } catch (error) {
      setErreur(
        error.response?.data?.message ||
        'Impossible d’attribuer cette demande. Vérifiez l’identifiant et le rôle du commercial.'
      )
    } finally {
      setEnregistrement(false)
    }
  }

  // Envoyer une réponse au client
  const envoyerReponse = async (e) => {
    e.preventDefault()

    if (!devisSelectionne || !contenuReponse.trim()) return

    setEnregistrement(true)
    setErreur('')
    setMessage('')

    try {
      await api.post(
        `/admin/quote-requests/${devisSelectionne.id}/replies`,
        { contenu: contenuReponse.trim() }
      )

      setMessage('Réponse ajoutée avec succès.')
      setContenuReponse('')

      await afficherDetails(devisSelectionne)
    } catch (error) {
      setErreur(
        error.response?.data?.message ||
        'Impossible d’envoyer la réponse.'
      )
    } finally {
      setEnregistrement(false)
    }
  }

  // Formater une date
  const dateFormatee = (date) => {
    if (!date) return '—'

    const valeur = new Date(date)

    if (Number.isNaN(valeur.getTime())) return date

    return valeur.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    })
  }

  // Fermer la fenêtre de détails
  const fermerModal = () => {
    setModal('')
    setDevisSelectionne(null)
  }

  return (
    <div className="devis-page">

      {/* En-tête */}
      <div className="devis-entete">
        <div>
          <h1>Gestion des devis</h1>
          <p>Consultez et traitez les demandes de devis des clients.</p>
        </div>
      </div>

      {/* Messages */}
      {message && (
        <div className="devis-message succes">
          {message}
          <button onClick={() => setMessage('')}>×</button>
        </div>
      )}

      {erreur && (
        <div className="devis-message erreur">
          {erreur}
          <button onClick={() => setErreur('')}>×</button>
        </div>
      )}

      {/* Statistiques */}
      <div className="devis-statistiques">
        <div className="devis-stat-card">
          <span>Total des demandes</span>
          <strong>{total}</strong>
        </div>

        <div className="devis-stat-card">
          <span>Nouveaux sur cette page</span>
          <strong>
            {devis.filter((d) => d.statut === 'nouveau').length}
          </strong>
        </div>

        <div className="devis-stat-card">
          <span>En cours sur cette page</span>
          <strong>
            {devis.filter((d) => d.statut === 'en_cours').length}
          </strong>
        </div>

        <div className="devis-stat-card">
          <span>Traités sur cette page</span>
          <strong>
            {devis.filter((d) => d.statut === 'traite').length}
          </strong>
        </div>
      </div>

      {/* Liste des demandes */}
      <div className="devis-contenu">

        <div className="devis-outils">
          <div>
            <h2>Demandes reçues</h2>
            <p>Recherchez et filtrez les demandes de devis.</p>
          </div>

          <div className="devis-filtres">
            <input
              type="search"
              placeholder="Numéro, nom ou e-mail..."
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
            />

            <select
              value={filtreStatut}
              onChange={(e) => setFiltreStatut(e.target.value)}
            >
              <option value="">Tous les statuts</option>

              {Object.entries(STATUTS).map(([valeur, libelle]) => (
                <option key={valeur} value={valeur}>
                  {libelle}
                </option>
              ))}
            </select>
          </div>
        </div>

        {chargement ? (
          <div className="devis-etat">
            Chargement des demandes...
          </div>
        ) : devis.length === 0 ? (
          <div className="devis-etat">
            Aucune demande de devis trouvée.
          </div>
        ) : (
          <div className="devis-table-responsive">
            <table className="devis-table">
              <thead>
                <tr>
                  <th>Numéro</th>
                  <th>Client</th>
                  <th>Service</th>
                  <th>Date</th>
                  <th>Statut</th>
                  <th>Commercial</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {devis.map((demande) => (
                  <tr key={demande.id}>
                    <td className="devis-numero">
                      {demande.numero}
                    </td>

                    <td>
                      <strong>{demande.nom}</strong>
                      <small>{demande.email}</small>
                    </td>

                    <td>{demande.service}</td>

                    <td>{dateFormatee(demande.created_at)}</td>

                    <td>
                      <span className={`devis-badge ${demande.statut}`}>
                        {STATUTS[demande.statut] || demande.statut || '—'}
                      </span>
                    </td>

                    <td>
                      {demande.traitePar?.name || 'Non attribuée'}
                    </td>

                    <td>
                      <button
                        className="devis-action-voir"
                        onClick={() => afficherDetails(demande)}
                      >
                        Consulter
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        <div className="devis-pagination">
          <span>
            {total} demande(s) — Page {page} sur {dernierePage}
          </span>

          <div>
            <button
              disabled={page <= 1 || chargement}
              onClick={() => chargerDevis(page - 1)}
            >
              Précédent
            </button>

            <button
              disabled={page >= dernierePage || chargement}
              onClick={() => chargerDevis(page + 1)}
            >
              Suivant
            </button>
          </div>
        </div>
      </div>

      {/* Fenêtre des détails */}
      {modal === 'details' && (
        <div className="devis-modal-overlay">
          <div className="devis-modal">

            <div className="devis-modal-entete">
              <h2>Détails de la demande</h2>
              <button onClick={fermerModal}>×</button>
            </div>

            {chargementDetails ? (
              <div className="devis-etat">
                Chargement des détails...
              </div>
            ) : devisSelectionne ? (
              <>

                {/* Informations générales */}
                <div className="devis-details">
                  <div>
                    <strong>Numéro :</strong>
                    <span>{devisSelectionne.numero}</span>
                  </div>

                  <div>
                    <strong>Nom :</strong>
                    <span>{devisSelectionne.nom}</span>
                  </div>

                  <div>
                    <strong>E-mail :</strong>
                    <span>{devisSelectionne.email}</span>
                  </div>

                  <div>
                    <strong>Téléphone :</strong>
                    <span>{devisSelectionne.telephone}</span>
                  </div>

                  <div>
                    <strong>Service :</strong>
                    <span>{devisSelectionne.service}</span>
                  </div>

                  <div>
                    <strong>Budget :</strong>
                    <span>
                      {devisSelectionne.budget || 'Non précisé'}
                    </span>
                  </div>

                  <div>
                    <strong>Date :</strong>
                    <span>
                      {dateFormatee(devisSelectionne.created_at)}
                    </span>
                  </div>

                  <div>
                    <strong>Statut :</strong>
                    <span className={`devis-badge ${devisSelectionne.statut}`}>
                      {STATUTS[devisSelectionne.statut] || devisSelectionne.statut}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <div className="devis-description">
                  <h3>Description du projet</h3>
                  <p>{devisSelectionne.description}</p>
                </div>

                {/* Statut */}
                <div className="devis-section">
                  <h3>Modifier le statut</h3>

                  <div className="devis-form-inline">
                    <select
                      value={nouveauStatut}
                      onChange={(e) => setNouveauStatut(e.target.value)}
                    >
                      {Object.entries(STATUTS).map(([valeur, libelle]) => (
                        <option key={valeur} value={valeur}>
                          {libelle}
                        </option>
                      ))}
                    </select>

                    <button
                      onClick={modifierStatut}
                      disabled={enregistrement}
                    >
                      Mettre à jour
                    </button>
                  </div>
                </div>

                {/* Attribution */}
                <div className="devis-section">
                  <h3>Attribuer à un commercial</h3>

                  {/* Commercial actuellement attribué */}
                  {devisSelectionne.traitePar && (
                    <p className="devis-attribution-actuelle">
                      Attribuée à :{' '}
                      <strong>
                        {devisSelectionne.traitePar.name}
                      </strong>
                      {' '}({devisSelectionne.traitePar.email})
                    </p>
                  )}

                  {!devisSelectionne.traitePar && (
                    <p className="devis-texte-vide">
                      Cette demande n'est pas encore attribuée.
                    </p>
                  )}

                  <form onSubmit={attribuerCommercial}>
                    <label>
                      Identifiant utilisateur du commercial
                    </label>

                    <div className="devis-form-inline">
                      <input
                        type="number"
                        min="1"
                        value={identifiantCommercial}
                        onChange={(e) => setIdentifiantCommercial(e.target.value)}
                        placeholder="Ex. 12"
                        required
                      />

                      <button
                        type="submit"
                        disabled={enregistrement}
                      >
                        Attribuer
                      </button>
                    </div>

                    <small>
                      L'utilisateur doit posséder le rôle Commercial/Boutique.
                    </small>
                  </form>
                </div>

                {/* Réponse */}
                <div className="devis-section">
                  <h3>Répondre au client</h3>

                  <form onSubmit={envoyerReponse}>
                    <textarea
                      value={contenuReponse}
                      onChange={(e) => setContenuReponse(e.target.value)}
                      rows="4"
                      maxLength="10000"
                      placeholder="Écrivez votre réponse ou votre proposition commerciale..."
                      required
                    />

                    <button
                      type="submit"
                      disabled={enregistrement || !contenuReponse.trim()}
                    >
                      Envoyer la réponse
                    </button>
                  </form>
                </div>

                {/* Historique des statuts */}
                <div className="devis-section">
                  <h3>Historique des statuts</h3>

                  {devisSelectionne.status_histories?.length > 0 ? (
                    <div className="devis-historique">
                      {devisSelectionne.status_histories.map((historique) => (
                        <div key={historique.id}>
                          <strong>
                            {STATUTS[historique.ancien_statut] || historique.ancien_statut}
                            {' → '}
                            {STATUTS[historique.nouveau_statut] || historique.nouveau_statut}
                          </strong>

                          <small>
                            {historique.user?.name || 'Utilisateur'}
                            {' — '}
                            {dateFormatee(historique.created_at)}
                          </small>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="devis-texte-vide">
                      Aucun changement de statut enregistré.
                    </p>
                  )}
                </div>

                {/* Réponses envoyées */}
                <div className="devis-section">
                  <h3>Réponses envoyées</h3>

                  {devisSelectionne.replies?.length > 0 ? (
                    <div className="devis-reponses">
                      {devisSelectionne.replies.map((reponse) => (
                        <div key={reponse.id}>
                          <p>{reponse.contenu}</p>

                          <small>
                            {reponse.user?.name || 'Utilisateur'}
                            {' — '}
                            {dateFormatee(reponse.created_at)}
                          </small>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="devis-texte-vide">
                      Aucune réponse envoyée.
                    </p>
                  )}
                </div>

                {/* Bouton fermer */}
                <div className="devis-modal-actions">
                  <button
                    className="devis-btn-fermer"
                    onClick={fermerModal}
                  >
                    Fermer
                  </button>
                </div>

              </>
            ) : null}
          </div>
        </div>
      )}
    </div>
  )
}

export default Devis
