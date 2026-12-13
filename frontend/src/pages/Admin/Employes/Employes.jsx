
import { useEffect, useState } from 'react'
import api from '../../../services/api'
import './Employes.css'

const FORMULAIRE_INITIAL = {
  matricule: '',
  nom: '',
  prenom: '',
  email_pro: '',
  telephone_pro: '',
  fonction: '',
  departement: '',
  date_entree: '',
  statut: 'actif',
}

function Employes() {
  const [employes, setEmployes] = useState([])
  const [chargement, setChargement] = useState(false)
  const [erreur, setErreur] = useState('')
  const [message, setMessage] = useState('')

  const [recherche, setRecherche] = useState('')
  const [fonction, setFonction] = useState('')
  const [departement, setDepartement] = useState('')
  const [statut, setStatut] = useState('')

  const [page, setPage] = useState(1)
  const [dernierePage, setDernierePage] = useState(1)
  const [total, setTotal] = useState(0)

  const [modal, setModal] = useState('')
  const [employeSelectionne, setEmployeSelectionne] = useState(null)
  const [formulaire, setFormulaire] = useState(FORMULAIRE_INITIAL)
  const [enregistrement, setEnregistrement] = useState(false)
  const [erreursValidation, setErreursValidation] = useState({})

  const chargerEmployes = async (numeroPage = 1, filtres = {}) => {
    setChargement(true)
    setErreur('')

    try {
      const response = await api.get('/admin/employees', {
        params: {
          page: numeroPage,
          search: filtres.recherche ?? recherche,
          fonction: filtres.fonction ?? fonction,
          departement: filtres.departement ?? departement,
          statut: filtres.statut ?? statut,
        },
      })

      setEmployes(response.data.data || [])
      setPage(response.data.current_page || 1)
      setDernierePage(response.data.last_page || 1)
      setTotal(response.data.total || 0)
    } catch (error) {
      setErreur(
        error.response?.data?.message ||
        'Impossible de charger les employés.'
      )
    } finally {
      setChargement(false)
    }
  }

  useEffect(() => {
    chargerEmployes(1)
  }, [])

  const appliquerFiltres = (e) => {
    e.preventDefault()
    chargerEmployes(1)
  }

  const reinitialiserFiltres = () => {
    setRecherche('')
    setFonction('')
    setDepartement('')
    setStatut('')

    chargerEmployes(1, {
      recherche: '',
      fonction: '',
      departement: '',
      statut: '',
    })
  }

  const ouvrirAjout = () => {
    setFormulaire(FORMULAIRE_INITIAL)
    setEmployeSelectionne(null)
    setErreursValidation({})
    setModal('ajout')
  }

  const ouvrirModification = (employe) => {
    setEmployeSelectionne(employe)

    setFormulaire({
      matricule: employe.matricule || '',
      nom: employe.nom || '',
      prenom: employe.prenom || '',
      email_pro: employe.email_pro || '',
      telephone_pro: employe.telephone_pro || '',
      fonction: employe.fonction || '',
      departement: employe.departement || '',
      date_entree: employe.date_entree
        ? employe.date_entree.substring(0, 10)
        : '',
      statut: employe.statut || 'actif',
    })

    setErreursValidation({})
    setModal('modification')
  }

  const consulterEmploye = async (employe) => {
    try {
      const response = await api.get(`/admin/employees/${employe.id}`)
      setEmployeSelectionne(response.data.employee)
      setModal('details')
    } catch (error) {
      setErreur(
        error.response?.data?.message ||
        'Impossible de consulter cet employé.'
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

  const enregistrerEmploye = async (e) => {
    e.preventDefault()
    setEnregistrement(true)
    setErreursValidation({})
    setErreur('')
    setMessage('')

    try {
      if (modal === 'ajout') {
        await api.post('/admin/employees', formulaire)
        setMessage('Employé ajouté avec succès.')
      } else {
        await api.put(
          `/admin/employees/${employeSelectionne.id}`,
          formulaire
        )
        setMessage('Employé modifié avec succès.')
      }

      setModal('')
      await chargerEmployes(page)
    } catch (error) {
      if (error.response?.status === 422) {
        setErreursValidation(error.response.data.errors || {})
        setErreur(
          error.response.data.message ||
          'Vérifiez les informations saisies.'
        )
      } else {
        setErreur(
          error.response?.data?.message ||
          'Une erreur est survenue.'
        )
      }
    } finally {
      setEnregistrement(false)
    }
  }

  const supprimerEmploye = async (employe) => {
    const confirmation = window.confirm(
      `Voulez-vous vraiment supprimer ${employe.prenom} ${employe.nom} ?`
    )

    if (!confirmation) return

    try {
      await api.delete(`/admin/employees/${employe.id}`)
      setMessage('Employé supprimé avec succès.')

      const nouvellePage =
        employes.length === 1 && page > 1 ? page - 1 : page

      await chargerEmployes(nouvellePage)
    } catch (error) {
      setErreur(
        error.response?.data?.message ||
        'Impossible de supprimer cet employé.'
      )
    }
  }

  const erreurChamp = (champ) =>
    erreursValidation[champ]?.[0] || ''

  const nomComplet = (employe) =>
    `${employe.prenom || ''} ${employe.nom || ''}`.trim()

  return (
    <div className="employes-page">
      <div className="employes-entete">
        <div>
          <h1>Gestion des employés</h1>
          <p>Gérez les informations et les statuts de vos employés.</p>
        </div>

        <button className="employes-btn-principal" onClick={ouvrirAjout}>
          + Nouvel employé
        </button>
      </div>

      {message && (
        <div className="employes-message succes">
          {message}
          <button onClick={() => setMessage('')}>×</button>
        </div>
      )}

      {erreur && (
        <div className="employes-message erreur">
          {erreur}
          <button onClick={() => setErreur('')}>×</button>
        </div>
      )}

      <div className="employes-statistiques">
        <div className="employes-stat-card">
          <span>Total des employés</span>
          <strong>{total}</strong>
        </div>

        <div className="employes-stat-card">
          <span>Actifs sur cette page</span>
          <strong>
            {employes.filter((e) => e.statut === 'actif').length}
          </strong>
        </div>

        <div className="employes-stat-card">
          <span>Suspendus sur cette page</span>
          <strong>
            {employes.filter((e) => e.statut === 'suspendu').length}
          </strong>
        </div>

        <div className="employes-stat-card">
          <span>Partis sur cette page</span>
          <strong>
            {employes.filter((e) => e.statut === 'parti').length}
          </strong>
        </div>
      </div>

      <div className="employes-contenu">
        <div className="employes-contenu-entete">
          <div>
            <h2>Liste des employés</h2>
            <p>Recherchez et consultez les employés enregistrés.</p>
          </div>
        </div>

        <form className="employes-filtres" onSubmit={appliquerFiltres}>
          <input
            type="search"
            placeholder="Nom, prénom, matricule, e-mail..."
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
          />

          <input
            type="text"
            placeholder="Fonction"
            value={fonction}
            onChange={(e) => setFonction(e.target.value)}
          />

          <input
            type="text"
            placeholder="Département"
            value={departement}
            onChange={(e) => setDepartement(e.target.value)}
          />

          <select
            value={statut}
            onChange={(e) => setStatut(e.target.value)}
          >
            <option value="">Tous les statuts</option>
            <option value="actif">Actif</option>
            <option value="suspendu">Suspendu</option>
            <option value="parti">Parti</option>
          </select>

          <button type="submit" className="employes-btn-filtrer">
            Rechercher
          </button>

          <button
            type="button"
            className="employes-btn-reset"
            onClick={reinitialiserFiltres}
          >
            Réinitialiser
          </button>
        </form>

        {chargement ? (
          <div className="employes-etat">Chargement des employés...</div>
        ) : employes.length === 0 ? (
          <div className="employes-etat">
            Aucun employé trouvé.
          </div>
        ) : (
          <div className="employes-table-responsive">
            <table className="employes-table">
              <thead>
                <tr>
                  <th>Matricule</th>
                  <th>Nom complet</th>
                  <th>Fonction</th>
                  <th>Département</th>
                  <th>Téléphone</th>
                  <th>Statut</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {employes.map((employe) => (
                  <tr key={employe.id}>
                    <td className="employes-matricule">
                      {employe.matricule}
                    </td>

                    <td className="employes-nom">
                      {nomComplet(employe)}
                    </td>

                    <td>{employe.fonction || '—'}</td>
                    <td>{employe.departement || '—'}</td>
                    <td>{employe.telephone_pro || '—'}</td>

                    <td>
                      <span className={`employes-statut ${employe.statut}`}>
                        {employe.statut || 'Non défini'}
                      </span>
                    </td>

                    <td>
                      <div className="employes-actions">
                        <button
                          className="employes-action-voir"
                          onClick={() => consulterEmploye(employe)}
                        >
                          Voir
                        </button>

                        <button
                          className="employes-action-modifier"
                          onClick={() => ouvrirModification(employe)}
                        >
                          Modifier
                        </button>

                        <button
                          className="employes-action-supprimer"
                          onClick={() => supprimerEmploye(employe)}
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

        <div className="employes-pagination">
          <span>
            {total} employé(s) — Page {page} sur {dernierePage}
          </span>

          <div>
            <button
              disabled={page <= 1 || chargement}
              onClick={() => chargerEmployes(page - 1)}
            >
              Précédent
            </button>

            <button
              disabled={page >= dernierePage || chargement}
              onClick={() => chargerEmployes(page + 1)}
            >
              Suivant
            </button>
          </div>
        </div>
      </div>

      {(modal === 'ajout' || modal === 'modification') && (
        <div className="employes-modal-overlay">
          <div className="employes-modal">
            <div className="employes-modal-entete">
              <h2>
                {modal === 'ajout' ? 'Ajouter un employé' : 'Modifier un employé'}
              </h2>
              <button onClick={() => setModal('')}>×</button>
            </div>

            <form onSubmit={enregistrerEmploye}>
              <div className="employes-form-grid">
                <div className="employes-form-group">
                  <label>Matricule *</label>
                  <input
                    name="matricule"
                    value={formulaire.matricule}
                    onChange={modifierChamp}
                    required
                    maxLength="30"
                    placeholder="Ex. EMP-001"
                  />
                  {erreurChamp('matricule') && (
                    <small>{erreurChamp('matricule')}</small>
                  )}
                </div>

                <div className="employes-form-group">
                  <label>Nom *</label>
                  <input
                    name="nom"
                    value={formulaire.nom}
                    onChange={modifierChamp}
                    required
                    maxLength="255"
                  />
                  {erreurChamp('nom') && (
                    <small>{erreurChamp('nom')}</small>
                  )}
                </div>

                <div className="employes-form-group">
                  <label>Prénom *</label>
                  <input
                    name="prenom"
                    value={formulaire.prenom}
                    onChange={modifierChamp}
                    required
                    maxLength="255"
                  />
                  {erreurChamp('prenom') && (
                    <small>{erreurChamp('prenom')}</small>
                  )}
                </div>

                <div className="employes-form-group">
                  <label>E-mail professionnel</label>
                  <input
                    type="email"
                    name="email_pro"
                    value={formulaire.email_pro}
                    onChange={modifierChamp}
                  />
                  {erreurChamp('email_pro') && (
                    <small>{erreurChamp('email_pro')}</small>
                  )}
                </div>

                <div className="employes-form-group">
                  <label>Téléphone professionnel</label>
                  <input
                    name="telephone_pro"
                    value={formulaire.telephone_pro}
                    onChange={modifierChamp}
                    maxLength="30"
                  />
                  {erreurChamp('telephone_pro') && (
                    <small>{erreurChamp('telephone_pro')}</small>
                  )}
                </div>

                <div className="employes-form-group">
                  <label>Fonction</label>
                  <input
                    name="fonction"
                    value={formulaire.fonction}
                    onChange={modifierChamp}
                    maxLength="100"
                    placeholder="Ex. Développeur"
                  />
                  {erreurChamp('fonction') && (
                    <small>{erreurChamp('fonction')}</small>
                  )}
                </div>

                <div className="employes-form-group">
                  <label>Département</label>
                  <input
                    name="departement"
                    value={formulaire.departement}
                    onChange={modifierChamp}
                    maxLength="100"
                    placeholder="Ex. Informatique"
                  />
                  {erreurChamp('departement') && (
                    <small>{erreurChamp('departement')}</small>
                  )}
                </div>

                <div className="employes-form-group">
                  <label>Date d'entrée</label>
                  <input
                    type="date"
                    name="date_entree"
                    value={formulaire.date_entree}
                    onChange={modifierChamp}
                  />
                  {erreurChamp('date_entree') && (
                    <small>{erreurChamp('date_entree')}</small>
                  )}
                </div>

                <div className="employes-form-group">
                  <label>Statut</label>
                  <select
                    name="statut"
                    value={formulaire.statut}
                    onChange={modifierChamp}
                  >
                    <option value="actif">Actif</option>
                    <option value="suspendu">Suspendu</option>
                    <option value="parti">Parti</option>
                  </select>
                  {erreurChamp('statut') && (
                    <small>{erreurChamp('statut')}</small>
                  )}
                </div>
              </div>

              <div className="employes-modal-actions">
                <button
                  type="button"
                  className="employes-btn-annuler"
                  onClick={() => setModal('')}
                >
                  Annuler
                </button>

                <button
                  type="submit"
                  className="employes-btn-enregistrer"
                  disabled={enregistrement}
                >
                  {enregistrement ? 'Enregistrement...' : 'Enregistrer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modal === 'details' && employeSelectionne && (
        <div className="employes-modal-overlay">
          <div className="employes-modal">
            <div className="employes-modal-entete">
              <h2>Détails de l'employé</h2>
              <button onClick={() => setModal('')}>×</button>
            </div>

            <div className="employes-details">
              <p><strong>Matricule :</strong> {employeSelectionne.matricule}</p>
              <p><strong>Nom :</strong> {employeSelectionne.nom}</p>
              <p><strong>Prénom :</strong> {employeSelectionne.prenom}</p>
              <p><strong>E-mail :</strong> {employeSelectionne.email_pro || '—'}</p>
              <p><strong>Téléphone :</strong> {employeSelectionne.telephone_pro || '—'}</p>
              <p><strong>Fonction :</strong> {employeSelectionne.fonction || '—'}</p>
              <p><strong>Département :</strong> {employeSelectionne.departement || '—'}</p>
              <p><strong>Date d'entrée :</strong> {employeSelectionne.date_entree || '—'}</p>
              <p><strong>Statut :</strong> {employeSelectionne.statut || '—'}</p>
              <p><strong>Compte utilisateur :</strong> {employeSelectionne.user?.name || 'Non associé'}</p>
            </div>

            <div className="employes-affectations">
              <h3>Affectations et responsabilités</h3>

              {!employeSelectionne.assignments?.length ? (
                <p>Aucune affectation enregistrée.</p>
              ) : (
                employeSelectionne.assignments.map((affectation) => (
                  <div className="employes-affectation" key={affectation.id}>
                    <strong>{affectation.responsabilite}</strong>
                    <span>
                      Du {affectation.date_debut}
                      {affectation.date_fin
                        ? ` au ${affectation.date_fin}`
                        : ' — sans date de fin'}
                    </span>
                  </div>
                ))
              )}
            </div>

            <div className="employes-modal-actions">
              <button
                className="employes-btn-annuler"
                onClick={() => setModal('')}
              >
                Fermer
              </button>

              <button
                className="employes-btn-enregistrer"
                onClick={() => ouvrirModification(employeSelectionne)}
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

export default Employes
