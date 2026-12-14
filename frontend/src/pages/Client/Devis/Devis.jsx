
import { useEffect, useState } from 'react'
import {
  FileText,
  Eye,
  X,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Clock,
  CheckCircle,
  XCircle,
  MessageSquare,
  History,
  AlertCircle,
  Plus,
  Send,
} from 'lucide-react'

import api from '../../../services/api.js'
import './Devis.css'

const statuts = {
  nouveau: { label: 'Nouveau', classe: 'nouveau' },
  en_cours: { label: 'En cours', classe: 'en-cours' },
  traite: { label: 'Traité', classe: 'traite' },
  refuse: { label: 'Refusé', classe: 'refuse' },
}

function formaterDate(date) {
  if (!date) return 'Non disponible'

  return new Date(date).toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

function obtenirStatut(statut) {
  return statuts[statut] || {
    label: statut || 'Inconnu',
    classe: 'inconnu',
  }
}

const formulaireInitial = {
  nom: '',
  email: '',
  telephone: '',
  service: '',
  description: '',
  budget: '',
}

function Devis() {
  const [demandes, setDemandes] = useState([])
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState('')

  const [page, setPage] = useState(1)
  const [dernierePage, setDernierePage] = useState(1)
  const [total, setTotal] = useState(0)

  const [demandeSelectionnee, setDemandeSelectionnee] = useState(null)
  const [chargementDetails, setChargementDetails] = useState(false)
  const [erreurDetails, setErreurDetails] = useState('')

  // États du formulaire de nouvelle demande
  const [formulaireOuvert, setFormulaireOuvert] = useState(false)
  const [formulaire, setFormulaire] = useState(formulaireInitial)
  const [envoiEnCours, setEnvoiEnCours] = useState(false)
  const [erreurFormulaire, setErreurFormulaire] = useState('')
  const [messageSucces, setMessageSucces] = useState('')

  // Charger les demandes du client
  const chargerDemandes = async (numeroPage = 1) => {
    setChargement(true)
    setErreur('')

    try {
      const reponse = await api.get('/my/quote-requests', {
        params: { page: numeroPage },
      })

      const pagination = reponse.data

      setDemandes(
        Array.isArray(pagination?.data) ? pagination.data : []
      )

      setPage(pagination?.current_page || 1)
      setDernierePage(pagination?.last_page || 1)
      setTotal(pagination?.total || 0)
    } catch (error) {
      console.error('Erreur chargement des demandes :', error)

      setErreur(
        error.response?.data?.message ||
        'Impossible de charger vos demandes de devis.'
      )
    } finally {
      setChargement(false)
    }
  }

  useEffect(() => {
    chargerDemandes(1)
  }, [])

  // Ouvrir les détails d'une demande
  const ouvrirDetails = async (id) => {
    setDemandeSelectionnee(null)
    setErreurDetails('')
    setChargementDetails(true)

    try {
      const reponse = await api.get(`/my/quote-requests/${id}`)

      setDemandeSelectionnee(reponse.data?.data || null)
    } catch (error) {
      console.error('Erreur chargement détail devis :', error)

      setErreurDetails(
        error.response?.data?.message ||
        'Impossible de charger les détails de cette demande.'
      )
    } finally {
      setChargementDetails(false)
    }
  }

  // Fermer les détails
  const fermerDetails = () => {
    setDemandeSelectionnee(null)
    setErreurDetails('')
    setChargementDetails(false)
  }

  // Ouvrir le formulaire
  const ouvrirFormulaire = () => {
    setFormulaire(formulaireInitial)
    setErreurFormulaire('')
    setMessageSucces('')
    setFormulaireOuvert(true)
  }

  // Fermer le formulaire
  const fermerFormulaire = () => {
    if (envoiEnCours) return

    setFormulaireOuvert(false)
    setErreurFormulaire('')
  }

  // Modifier les champs du formulaire
  const modifierChamp = (event) => {
    const { name, value } = event.target

    setFormulaire((ancien) => ({
      ...ancien,
      [name]: value,
    }))
  }

  // Envoyer une nouvelle demande au backend
  const envoyerDemande = async (event) => {
    event.preventDefault()

    setEnvoiEnCours(true)
    setErreurFormulaire('')
    setMessageSucces('')

    try {
      await api.post('/quote-requests', {
        nom: formulaire.nom.trim(),
        email: formulaire.email.trim(),
        telephone: formulaire.telephone.trim(),
        service: formulaire.service.trim(),
        description: formulaire.description.trim(),
        budget: formulaire.budget.trim() || null,
      })

      setFormulaire(formulaireInitial)
      setFormulaireOuvert(false)
      setMessageSucces(
        'Votre demande de devis a été envoyée avec succès.'
      )

      // Recharger la première page pour afficher la nouvelle demande
      await chargerDemandes(1)
    } catch (error) {
      console.error('Erreur envoi demande de devis :', error)

      const erreursValidation = error.response?.data?.errors

      if (erreursValidation) {
        setErreurFormulaire(
          Object.values(erreursValidation).flat().join(' ')
        )
      } else {
        setErreurFormulaire(
          error.response?.data?.message ||
          "Impossible d'envoyer votre demande. Veuillez réessayer."
        )
      }
    } finally {
      setEnvoiEnCours(false)
    }
  }

  const statutDemande = demandeSelectionnee
    ? obtenirStatut(demandeSelectionnee.statut)
    : null

  return (
    <div className="client-devis-page">

      {/* En-tête */}
      <div className="client-devis-heading">
        <div>
          <h1>Mes demandes de devis</h1>
          <p>
            Consultez et suivez l'évolution de vos demandes.
          </p>
        </div>

        <button
          type="button"
          className="client-devis-new-button"
          onClick={ouvrirFormulaire}
        >
          <Plus size={18} />
          Nouvelle demande de devis
        </button>
      </div>

      {/* Message de succès */}
      {messageSucces && (
        <div className="client-devis-success">
          <CheckCircle size={19} />
          <span>{messageSucces}</span>

          <button
            type="button"
            onClick={() => setMessageSucces('')}
            aria-label="Fermer"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Total des demandes */}
      <div className="client-devis-summary">
        <div className="client-devis-summary-icon">
          <FileText size={23} />
        </div>

        <div>
          <span>Total de mes demandes</span>
          <strong>{total}</strong>
        </div>
      </div>

      {/* Erreur de chargement */}
      {erreur && (
        <div className="client-devis-error">
          <AlertCircle size={19} />
          {erreur}
        </div>
      )}

      {/* Liste des demandes */}
      <div className="client-devis-card">
        <div className="client-devis-card-heading">
          <div>
            <h2>Liste de mes demandes</h2>
            <p>
              Vos demandes de devis envoyées à ARCHITECH DIGITAL.
            </p>
          </div>
        </div>

        {chargement ? (
          <div className="client-devis-loading">
            <RefreshCw
              size={27}
              className="client-devis-spin"
            />
            <p>Chargement de vos demandes...</p>
          </div>
        ) : demandes.length === 0 ? (
          <div className="client-devis-empty">
            <FileText size={38} />
            <h3>Aucune demande trouvée</h3>
            <p>
              Vous n'avez pas encore envoyé de demande de devis.
            </p>
          </div>
        ) : (
          <>
            <div className="client-devis-table-wrapper">
              <table className="client-devis-table">
                <thead>
                  <tr>
                    <th>Numéro</th>
                    <th>Service</th>
                    <th>Date d'envoi</th>
                    <th>Statut</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {demandes.map((demande) => {
                    const statut = obtenirStatut(demande.statut)

                    return (
                      <tr key={demande.id}>
                        <td className="client-devis-numero">
                          {demande.numero || `#${demande.id}`}
                        </td>

                        <td>
                          {demande.service || 'Non précisé'}
                        </td>

                        <td>
                          {formaterDate(demande.created_at)}
                        </td>

                        <td>
                          <span
                            className={`client-devis-status ${statut.classe}`}
                          >
                            {statut.label}
                          </span>
                        </td>

                        <td>
                          <button
                            type="button"
                            className="client-devis-view-button"
                            onClick={() => ouvrirDetails(demande.id)}
                          >
                            <Eye size={16} />
                            Détails
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="client-devis-pagination">
              <span>
                {total} demande(s) au total
              </span>

              <div className="client-devis-pagination-actions">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => chargerDemandes(page - 1)}
                  aria-label="Page précédente"
                >
                  <ChevronLeft size={18} />
                </button>

                <span>
                  Page {page} sur {dernierePage}
                </span>

                <button
                  type="button"
                  disabled={page >= dernierePage}
                  onClick={() => chargerDemandes(page + 1)}
                  aria-label="Page suivante"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Formulaire de nouvelle demande */}
      {formulaireOuvert && (
        <div
          className="client-devis-modal-overlay"
          onClick={fermerFormulaire}
        >
          <div
            className="client-devis-modal client-devis-form-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="client-devis-modal-header">
              <div>
                <h2>Nouvelle demande de devis</h2>
                <p>
                  Remplissez les informations concernant votre besoin.
                </p>
              </div>

              <button
                type="button"
                className="client-devis-close"
                onClick={fermerFormulaire}
                disabled={envoiEnCours}
                aria-label="Fermer"
              >
                <X size={21} />
              </button>
            </div>

            <form
              className="client-devis-form"
              onSubmit={envoyerDemande}
            >
              {erreurFormulaire && (
                <div className="client-devis-error">
                  <AlertCircle size={18} />
                  <span>{erreurFormulaire}</span>
                </div>
              )}

              <div className="client-devis-form-grid">

                <div className="client-devis-form-group">
                  <label htmlFor="devis-nom">
                    Nom complet *
                  </label>

                  <input
                    id="devis-nom"
                    type="text"
                    name="nom"
                    value={formulaire.nom}
                    onChange={modifierChamp}
                    placeholder="Votre nom complet"
                    required
                  />
                </div>

                <div className="client-devis-form-group">
                  <label htmlFor="devis-email">
                    Adresse e-mail *
                  </label>

                  <input
                    id="devis-email"
                    type="email"
                    name="email"
                    value={formulaire.email}
                    onChange={modifierChamp}
                    placeholder="exemple@email.com"
                    required
                  />
                </div>

                <div className="client-devis-form-group">
                  <label htmlFor="devis-telephone">
                    Téléphone *
                  </label>

                  <input
                    id="devis-telephone"
                    type="tel"
                    name="telephone"
                    value={formulaire.telephone}
                    onChange={modifierChamp}
                    placeholder="Votre numéro de téléphone"
                    required
                  />
                </div>

                <div className="client-devis-form-group">
                  <label htmlFor="devis-service">
                    Service souhaité *
                  </label>

                  <input
                    id="devis-service"
                    type="text"
                    name="service"
                    value={formulaire.service}
                    onChange={modifierChamp}
                    placeholder="Ex. Développement web"
                    required
                  />
                </div>

                <div className="client-devis-form-group client-devis-form-full">
                  <label htmlFor="devis-budget">
                    Budget estimé (facultatif)
                  </label>

                  <input
                    id="devis-budget"
                    type="text"
                    name="budget"
                    value={formulaire.budget}
                    onChange={modifierChamp}
                    placeholder="Ex. 500 000 BIF"
                  />
                </div>

                <div className="client-devis-form-group client-devis-form-full">
                  <label htmlFor="devis-description">
                    Description du besoin *
                  </label>

                  <textarea
                    id="devis-description"
                    name="description"
                    value={formulaire.description}
                    onChange={modifierChamp}
                    placeholder="Décrivez votre projet ou votre besoin..."
                    rows={5}
                    required
                  />
                </div>

              </div>

              <div className="client-devis-form-actions">
                <button
                  type="button"
                  className="client-devis-cancel-button"
                  onClick={fermerFormulaire}
                  disabled={envoiEnCours}
                >
                  Annuler
                </button>

                <button
                  type="submit"
                  className="client-devis-submit-button"
                  disabled={envoiEnCours}
                >
                  {envoiEnCours ? (
                    <>
                      <RefreshCw
                        size={17}
                        className="client-devis-spin"
                      />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send size={17} />
                      Envoyer ma demande
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Fenêtre des détails */}
      {(chargementDetails || erreurDetails || demandeSelectionnee) && (
        <div
          className="client-devis-modal-overlay"
          onClick={fermerDetails}
        >
          <div
            className="client-devis-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="client-devis-modal-header">
              <div>
                <h2>Détails de la demande</h2>
                <p>
                  Informations et suivi de votre demande.
                </p>
              </div>

              <button
                type="button"
                className="client-devis-close"
                onClick={fermerDetails}
                aria-label="Fermer"
              >
                <X size={21} />
              </button>
            </div>

            {chargementDetails ? (
              <div className="client-devis-loading">
                <RefreshCw
                  size={27}
                  className="client-devis-spin"
                />
                <p>Chargement des détails...</p>
              </div>
            ) : erreurDetails ? (
              <div className="client-devis-error client-devis-modal-error">
                <AlertCircle size={19} />
                {erreurDetails}
              </div>
            ) : demandeSelectionnee ? (
              <div className="client-devis-modal-content">

                <div className="client-devis-detail-top">
                  <div>
                    <span>Numéro de demande</span>
                    <strong>
                      {demandeSelectionnee.numero ||
                        `#${demandeSelectionnee.id}`}
                    </strong>
                  </div>

                  <span
                    className={`client-devis-status ${statutDemande.classe}`}
                  >
                    {statutDemande.label}
                  </span>
                </div>

                <div className="client-devis-detail-grid">
                  <div className="client-devis-detail-item">
                    <span>Service demandé</span>
                    <strong>
                      {demandeSelectionnee.service || 'Non précisé'}
                    </strong>
                  </div>

                  <div className="client-devis-detail-item">
                    <span>Date d'envoi</span>
                    <strong>
                      {formaterDate(demandeSelectionnee.created_at)}
                    </strong>
                  </div>

                  <div className="client-devis-detail-item">
                    <span>Budget indiqué</span>
                    <strong>
                      {demandeSelectionnee.budget || 'Non précisé'}
                    </strong>
                  </div>

                  <div className="client-devis-detail-item">
                    <span>Responsable</span>
                    <strong>
                      {demandeSelectionnee.traitePar?.name ||
                        'Non attribué'}
                    </strong>
                  </div>
                </div>

                {/* Description */}
                <div className="client-devis-detail-block">
                  <h3>Description de votre demande</h3>

                  <p>
                    {demandeSelectionnee.description ||
                      'Aucune description.'}
                  </p>
                </div>

                {/* Réponses de l'équipe */}
                <div className="client-devis-detail-block">
                  <h3>
                    <MessageSquare size={18} />
                    Réponses de l'équipe
                  </h3>

                  {demandeSelectionnee.replies?.length > 0 ? (
                    <div className="client-devis-replies">
                      {demandeSelectionnee.replies.map((reponse) => (
                        <div
                          className="client-devis-reply"
                          key={reponse.id}
                        >
                          <div className="client-devis-reply-heading">
                            <strong>
                              {reponse.user?.name ||
                                'Équipe ARCHITECH DIGITAL'}
                            </strong>

                            <span>
                              {formaterDate(reponse.created_at)}
                            </span>
                          </div>

                          <p>{reponse.contenu}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="client-devis-no-data">
                      Aucune réponse pour le moment.
                    </p>
                  )}
                </div>

                {/* Historique des statuts */}
                <div className="client-devis-detail-block">
                  <h3>
                    <History size={18} />
                    Historique du statut
                  </h3>

                  {demandeSelectionnee.statusHistories?.length > 0 ? (
                    <div className="client-devis-history">
                      {demandeSelectionnee.statusHistories.map(
                        (historique) => (
                          <div
                            className="client-devis-history-item"
                            key={historique.id}
                          >
                            <div className="client-devis-history-icon">
                              {historique.nouveau_statut === 'traite' ? (
                                <CheckCircle size={17} />
                              ) : historique.nouveau_statut === 'refuse' ? (
                                <XCircle size={17} />
                              ) : historique.nouveau_statut === 'en_cours' ? (
                                <RefreshCw size={17} />
                              ) : (
                                <Clock size={17} />
                              )}
                            </div>

                            <div>
                              <strong>
                                {obtenirStatut(
                                  historique.nouveau_statut
                                ).label}
                              </strong>

                              <p>
                                {historique.ancien_statut
                                  ? `Ancien statut : ${
                                      obtenirStatut(
                                        historique.ancien_statut
                                      ).label
                                    }`
                                  : 'Statut initial'}
                              </p>

                              <span>
                                {formaterDate(historique.created_at)}
                              </span>
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  ) : (
                    <p className="client-devis-no-data">
                      Aucun changement de statut enregistré.
                    </p>
                  )}
                </div>

              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  )
}

export default Devis
