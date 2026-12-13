
import { useEffect, useState } from 'react'
import api from '../../../services/api'
import './Hebergements.css'

const FORMULAIRE_INITIAL = {
  nom: '',
  prix: '',
  devise: 'USD',
  periode: '',
  duree: '',
  stockage: '',
  sites: '',
  bases_donnees: '',
  domaines: '',
  emails: '',
  ssl: '',
  autres: [],
  renouvellement: '',
  lien_commande: '',
  statut: 'brouillon',
  ordre: 0,
}

const LIBELLES_STATUT = {
  brouillon: 'Brouillon',
  publie: 'Publié',
  suspendu: 'Suspendu',
  archive: 'Archivé',
}

function Hebergements() {
  const [hebergements, setHebergements] = useState([])
  const [chargement, setChargement] = useState(false)
  const [enregistrement, setEnregistrement] = useState(false)
  const [erreur, setErreur] = useState('')
  const [message, setMessage] = useState('')
  const [recherche, setRecherche] = useState('')

  const [page, setPage] = useState(1)
  const [dernierePage, setDernierePage] = useState(1)
  const [total, setTotal] = useState(0)

  const [modal, setModal] = useState('')
  const [hebergementSelectionne, setHebergementSelectionne] = useState(null)
  const [formulaire, setFormulaire] = useState(FORMULAIRE_INITIAL)
  const [erreursValidation, setErreursValidation] = useState({})

  const chargerHebergements = async (numeroPage = 1) => {
    setChargement(true)
    setErreur('')

    try {
      const response = await api.get('/admin/hosting-packages', {
        params: { page: numeroPage },
      })

      const pagination = response.data.data

      setHebergements(
        Array.isArray(pagination?.data) ? pagination.data : []
      )
      setPage(pagination?.current_page || 1)
      setDernierePage(pagination?.last_page || 1)
      setTotal(pagination?.total || 0)
    } catch (error) {
      console.error('Erreur chargement hébergements :', error.response || error)

      setErreur(
        error.response?.data?.message ||
        'Impossible de charger les offres d’hébergement.'
      )
    } finally {
      setChargement(false)
    }
  }

  useEffect(() => {
    chargerHebergements(1)
  }, [])

  const hebergementsFiltres = hebergements.filter((offre) => {
    const terme = recherche.toLowerCase().trim()

    if (!terme) return true

    return (
      offre.nom?.toLowerCase().includes(terme) ||
      offre.devise?.toLowerCase().includes(terme) ||
      offre.statut?.toLowerCase().includes(terme)
    )
  })

  const ouvrirAjout = () => {
    setFormulaire({ ...FORMULAIRE_INITIAL })
    setHebergementSelectionne(null)
    setErreursValidation({})
    setErreur('')
    setModal('ajout')
  }

  const ouvrirModification = (offre) => {
    setHebergementSelectionne(offre)

    setFormulaire({
      ...FORMULAIRE_INITIAL,
      ...offre,
      prix: offre.prix ?? '',
      ordre: offre.ordre ?? 0,
      autres: Array.isArray(offre.autres) ? offre.autres : [],
    })

    setErreursValidation({})
    setErreur('')
    setModal('modification')
  }

  const consulterHebergement = async (offre) => {
    setErreur('')

    try {
      const response = await api.get(
        `/admin/hosting-packages/${offre.id}`
      )

      const donnees = response.data.data || response.data

      setHebergementSelectionne(donnees)
      setModal('details')
    } catch (error) {
      setErreur(
        error.response?.data?.message ||
        'Impossible de consulter cette offre.'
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

  const modifierAutres = (e) => {
    const valeurs = e.target.value
      .split('\n')
      .map((element) => element.trim())
      .filter(Boolean)

    setFormulaire((ancien) => ({
      ...ancien,
      autres: valeurs,
    }))
  }

  const erreurChamp = (champ) =>
    erreursValidation[champ]?.[0] || ''

  const enregistrerHebergement = async (e) => {
    e.preventDefault()
    setEnregistrement(true)
    setErreur('')
    setMessage('')
    setErreursValidation({})

    const donnees = {
      ...formulaire,
      prix: formulaire.prix === '' ? null : Number(formulaire.prix),
      ordre: formulaire.ordre === '' ? null : Number(formulaire.ordre),
    }

    try {
      if (modal === 'ajout') {
        await api.post('/admin/hosting-packages', donnees)
        setMessage('Offre d’hébergement créée avec succès.')
      } else {
        await api.put(
          `/admin/hosting-packages/${hebergementSelectionne.id}`,
          donnees
        )
        setMessage('Offre d’hébergement modifiée avec succès.')
      }

      setModal('')
      await chargerHebergements(page)
    } catch (error) {
      console.error('Erreur enregistrement :', error.response || error)

      if (error.response?.status === 422) {
        setErreursValidation(error.response.data.errors || {})
        setErreur(
          error.response.data.message ||
          'Vérifiez les informations saisies.'
        )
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

  const changerPublication = async (offre) => {
    setErreur('')
    setMessage('')

    try {
      await api.patch(
        `/admin/hosting-packages/${offre.id}/publication`
      )

      setMessage(
        offre.statut === 'publie'
          ? 'Offre dépubliée avec succès.'
          : 'Offre publiée avec succès.'
      )

      await chargerHebergements(page)
    } catch (error) {
      setErreur(
        error.response?.data?.message ||
        'Impossible de modifier le statut de publication.'
      )
    }
  }

  const supprimerHebergement = async (offre) => {
    const confirmation = window.confirm(
      `Voulez-vous vraiment supprimer l’offre "${offre.nom}" ?`
    )

    if (!confirmation) return

    setErreur('')
    setMessage('')

    try {
      await api.delete(`/admin/hosting-packages/${offre.id}`)

      setMessage('Offre d’hébergement supprimée avec succès.')

      const nouvellePage =
        hebergements.length === 1 && page > 1 ? page - 1 : page

      await chargerHebergements(nouvellePage)
    } catch (error) {
      setErreur(
        error.response?.data?.message ||
        'Impossible de supprimer cette offre.'
      )
    }
  }

  const nombrePublies = hebergements.filter(
    (offre) => offre.statut === 'publie'
  ).length

  const nombreBrouillons = hebergements.filter(
    (offre) => offre.statut === 'brouillon'
  ).length

  return (
    <div className="hebergements-page">
      <div className="hebergements-entete">
        <div>
          <h1>Gestion des hébergements</h1>
          <p>Créez et gérez les offres d’hébergement d’ARCHITECH DIGITAL.</p>
        </div>

        <button
          className="hebergements-btn-principal"
          onClick={ouvrirAjout}
        >
          + Nouvelle offre
        </button>
      </div>

      {message && (
        <div className="hebergements-message succes">
          {message}
          <button onClick={() => setMessage('')}>×</button>
        </div>
      )}

      {erreur && (
        <div className="hebergements-message erreur">
          {erreur}
          <button onClick={() => setErreur('')}>×</button>
        </div>
      )}

      <div className="hebergements-statistiques">
        <div className="hebergements-stat-card">
          <span>Total des offres</span>
          <strong>{total}</strong>
        </div>

        <div className="hebergements-stat-card">
          <span>Publiées sur cette page</span>
          <strong>{nombrePublies}</strong>
        </div>

        <div className="hebergements-stat-card">
          <span>Brouillons sur cette page</span>
          <strong>{nombreBrouillons}</strong>
        </div>
      </div>

      <div className="hebergements-contenu">
        <div className="hebergements-outils">
          <div>
            <h2>Liste des offres</h2>
            <p>Consultez et gérez les offres enregistrées.</p>
          </div>

          <input
            type="search"
            placeholder="Rechercher une offre..."
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
          />
        </div>

        {chargement ? (
          <div className="hebergements-etat">
            Chargement des offres...
          </div>
        ) : hebergementsFiltres.length === 0 ? (
          <div className="hebergements-etat">
            Aucune offre d’hébergement trouvée.
          </div>
        ) : (
          <div className="hebergements-table-responsive">
            <table className="hebergements-table">
              <thead>
                <tr>
                  <th>Ordre</th>
                  <th>Nom de l’offre</th>
                  <th>Prix</th>
                  <th>Période</th>
                  <th>Stockage</th>
                  <th>Statut</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {hebergementsFiltres.map((offre) => (
                  <tr key={offre.id}>
                    <td>{offre.ordre ?? '—'}</td>
                    <td className="hebergements-nom">{offre.nom}</td>
                    <td>
                      {offre.prix !== null && offre.prix !== undefined
                        ? `${offre.prix} ${offre.devise || ''}`
                        : 'Sur demande'}
                    </td>
                    <td>{offre.periode || '—'}</td>
                    <td>{offre.stockage || '—'}</td>

                    <td>
                      <span className={`hebergements-badge ${offre.statut}`}>
                        {LIBELLES_STATUT[offre.statut] || offre.statut}
                      </span>
                    </td>

                    <td>
                      <div className="hebergements-actions">
                        <button
                          className="hebergements-action-voir"
                          onClick={() => consulterHebergement(offre)}
                        >
                          Voir
                        </button>

                        <button
                          className="hebergements-action-modifier"
                          onClick={() => ouvrirModification(offre)}
                        >
                          Modifier
                        </button>

                        <button
                          className="hebergements-action-publication"
                          onClick={() => changerPublication(offre)}
                        >
                          {offre.statut === 'publie' ? 'Dépublier' : 'Publier'}
                        </button>

                        <button
                          className="hebergements-action-supprimer"
                          onClick={() => supprimerHebergement(offre)}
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

        <div className="hebergements-pagination">
          <span>
            {total} offre(s) — Page {page} sur {dernierePage}
          </span>

          <div>
            <button
              disabled={page <= 1 || chargement}
              onClick={() => chargerHebergements(page - 1)}
            >
              Précédent
            </button>

            <button
              disabled={page >= dernierePage || chargement}
              onClick={() => chargerHebergements(page + 1)}
            >
              Suivant
            </button>
          </div>
        </div>
      </div>

      {(modal === 'ajout' || modal === 'modification') && (
        <div className="hebergements-modal-overlay">
          <div className="hebergements-modal">
            <div className="hebergements-modal-entete">
              <h2>
                {modal === 'ajout' ? 'Créer une offre' : 'Modifier une offre'}
              </h2>
              <button onClick={() => setModal('')}>×</button>
            </div>

            <form onSubmit={enregistrerHebergement}>
              <div className="hebergements-form-section">
                <h3>Informations générales</h3>

                <div className="hebergements-form-grid">
                  <div className="hebergements-form-group">
                    <label>Nom de l’offre *</label>
                    <input
                      name="nom"
                      value={formulaire.nom}
                      onChange={modifierChamp}
                      maxLength="255"
                      required
                    />
                    {erreurChamp('nom') && <small>{erreurChamp('nom')}</small>}
                  </div>

                  <div className="hebergements-form-group">
                    <label>Prix</label>
                    <input
                      type="number"
                      name="prix"
                      value={formulaire.prix}
                      onChange={modifierChamp}
                      min="0"
                    />
                    {erreurChamp('prix') && <small>{erreurChamp('prix')}</small>}
                  </div>

                  <div className="hebergements-form-group">
                    <label>Devise</label>
                    <input
                      name="devise"
                      value={formulaire.devise}
                      onChange={modifierChamp}
                      maxLength="10"
                      placeholder="USD, BIF..."
                    />
                    {erreurChamp('devise') && <small>{erreurChamp('devise')}</small>}
                  </div>

                  <div className="hebergements-form-group">
                    <label>Période</label>
                    <input
                      name="periode"
                      value={formulaire.periode}
                      onChange={modifierChamp}
                      maxLength="20"
                      placeholder="Mois, année..."
                    />
                    {erreurChamp('periode') && <small>{erreurChamp('periode')}</small>}
                  </div>

                  <div className="hebergements-form-group">
                    <label>Durée</label>
                    <input
                      name="duree"
                      value={formulaire.duree}
                      onChange={modifierChamp}
                      maxLength="50"
                    />
                    {erreurChamp('duree') && <small>{erreurChamp('duree')}</small>}
                  </div>

                  <div className="hebergements-form-group">
                    <label>Stockage</label>
                    <input
                      name="stockage"
                      value={formulaire.stockage}
                      onChange={modifierChamp}
                      maxLength="50"
                    />
                    {erreurChamp('stockage') && <small>{erreurChamp('stockage')}</small>}
                  </div>
                </div>
              </div>

              <div className="hebergements-form-section">
                <h3>Caractéristiques de l’offre</h3>

                <div className="hebergements-form-grid">
                  {[
                    ['sites', 'Nombre de sites'],
                    ['bases_donnees', 'Bases de données'],
                    ['domaines', 'Domaines'],
                    ['emails', 'Comptes e-mail'],
                    ['ssl', 'Certificat SSL'],
                  ].map(([nom, libelle]) => (
                    <div className="hebergements-form-group" key={nom}>
                      <label>{libelle}</label>
                      <input
                        name={nom}
                        value={formulaire[nom]}
                        onChange={modifierChamp}
                        maxLength={nom === 'ssl' ? 50 : 30}
                      />
                      {erreurChamp(nom) && <small>{erreurChamp(nom)}</small>}
                    </div>
                  ))}
                </div>

                <div className="hebergements-form-group">
                  <label>Autres caractéristiques</label>
                  <textarea
                    value={formulaire.autres.join('\n')}
                    onChange={modifierAutres}
                    rows="4"
                    placeholder={'Une caractéristique par ligne\nEx. Sauvegarde quotidienne\nSupport technique'}
                  />
                  <small>Une caractéristique par ligne.</small>
                  {erreurChamp('autres') && <small>{erreurChamp('autres')}</small>}
                </div>
              </div>

              <div className="hebergements-form-section">
                <h3>Commande et gestion</h3>

                <div className="hebergements-form-group">
                  <label>Renouvellement</label>
                  <textarea
                    name="renouvellement"
                    value={formulaire.renouvellement || ''}
                    onChange={modifierChamp}
                    rows="2"
                  />
                  {erreurChamp('renouvellement') && <small>{erreurChamp('renouvellement')}</small>}
                </div>

                <div className="hebergements-form-group">
                  <label>Lien de commande (HTTPS)</label>
                  <input
                    type="url"
                    name="lien_commande"
                    value={formulaire.lien_commande || ''}
                    onChange={modifierChamp}
                    maxLength="500"
                    placeholder="https://..."
                  />
                  {erreurChamp('lien_commande') && <small>{erreurChamp('lien_commande')}</small>}
                </div>

                <div className="hebergements-form-grid">
                  <div className="hebergements-form-group">
                    <label>Statut</label>
                    <select
                      name="statut"
                      value={formulaire.statut}
                      onChange={modifierChamp}
                      required
                    >
                      <option value="brouillon">Brouillon</option>
                      <option value="publie">Publié</option>
                      <option value="suspendu">Suspendu</option>
                      <option value="archive">Archivé</option>
                    </select>
                    {erreurChamp('statut') && <small>{erreurChamp('statut')}</small>}
                  </div>

                  <div className="hebergements-form-group">
                    <label>Ordre d’affichage</label>
                    <input
                      type="number"
                      name="ordre"
                      value={formulaire.ordre}
                      onChange={modifierChamp}
                      min="0"
                      max="65535"
                    />
                    {erreurChamp('ordre') && <small>{erreurChamp('ordre')}</small>}
                  </div>
                </div>
              </div>

              <div className="hebergements-modal-actions">
                <button
                  type="button"
                  className="hebergements-btn-annuler"
                  onClick={() => setModal('')}
                >
                  Annuler
                </button>

                <button
                  type="submit"
                  className="hebergements-btn-enregistrer"
                  disabled={enregistrement}
                >
                  {enregistrement ? 'Enregistrement...' : 'Enregistrer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modal === 'details' && hebergementSelectionne && (
        <div className="hebergements-modal-overlay">
          <div className="hebergements-modal">
            <div className="hebergements-modal-entete">
              <h2>Détails de l’offre</h2>
              <button onClick={() => setModal('')}>×</button>
            </div>

            <div className="hebergements-details">
              <p><strong>Nom :</strong> {hebergementSelectionne.nom}</p>
              <p><strong>Prix :</strong> {hebergementSelectionne.prix ?? 'Sur demande'} {hebergementSelectionne.devise || ''}</p>
              <p><strong>Période :</strong> {hebergementSelectionne.periode || '—'}</p>
              <p><strong>Durée :</strong> {hebergementSelectionne.duree || '—'}</p>
              <p><strong>Stockage :</strong> {hebergementSelectionne.stockage || '—'}</p>
              <p><strong>Sites :</strong> {hebergementSelectionne.sites || '—'}</p>
              <p><strong>Bases de données :</strong> {hebergementSelectionne.bases_donnees || '—'}</p>
              <p><strong>Domaines :</strong> {hebergementSelectionne.domaines || '—'}</p>
              <p><strong>E-mails :</strong> {hebergementSelectionne.emails || '—'}</p>
              <p><strong>SSL :</strong> {hebergementSelectionne.ssl || '—'}</p>
              <p><strong>Renouvellement :</strong> {hebergementSelectionne.renouvellement || '—'}</p>
              <p><strong>Lien de commande :</strong> {hebergementSelectionne.lien_commande || '—'}</p>
              <p><strong>Statut :</strong> {LIBELLES_STATUT[hebergementSelectionne.statut] || hebergementSelectionne.statut}</p>
              <p><strong>Ordre :</strong> {hebergementSelectionne.ordre ?? '—'}</p>

              <div>
                <strong>Autres caractéristiques :</strong>
                {Array.isArray(hebergementSelectionne.autres) &&
                hebergementSelectionne.autres.length > 0 ? (
                  <ul>
                    {hebergementSelectionne.autres.map((element, index) => (
                      <li key={index}>{element}</li>
                    ))}
                  </ul>
                ) : (
                  <p>—</p>
                )}
              </div>
            </div>

            <div className="hebergements-modal-actions">
              <button
                className="hebergements-btn-annuler"
                onClick={() => setModal('')}
              >
                Fermer
              </button>

              <button
                className="hebergements-btn-enregistrer"
                onClick={() => ouvrirModification(hebergementSelectionne)}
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

export default Hebergements
