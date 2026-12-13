
import { useEffect, useState } from 'react'
import api from '../../../services/api'
import './Services.css'

const FORMULAIRE_INITIAL = {
    slug: '',
    titre: '',
    description: '',
    details: '',
    icone: '',
    a_la_une: false,
    publie: false,
    ordre: 0,
}

// Générer automatiquement un slug à partir du titre.
const genererSlug = (texte) => {
    return texte
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
}

function Services() {
    const [services, setServices] = useState([])
    const [chargement, setChargement] = useState(false)
    const [enregistrement, setEnregistrement] = useState(false)
    const [erreur, setErreur] = useState('')
    const [message, setMessage] = useState('')
    const [recherche, setRecherche] = useState('')

    const [page, setPage] = useState(1)
    const [dernierePage, setDernierePage] = useState(1)
    const [total, setTotal] = useState(0)

    const [modal, setModal] = useState('')
    const [serviceSelectionne, setServiceSelectionne] = useState(null)
    const [formulaire, setFormulaire] = useState(FORMULAIRE_INITIAL)
    const [erreursValidation, setErreursValidation] = useState({})

    const chargerServices = async (numeroPage = 1) => {
        setChargement(true)
        setErreur('')

        try {
            const response = await api.get('/admin/services', {
                params: { page: numeroPage },
            })

            // Laravel retourne un objet de pagination dans data.
            const pagination = response.data.data

            // Les services se trouvent dans pagination.data.
            setServices(Array.isArray(pagination?.data) ? pagination.data : [])

            setPage(pagination?.current_page || 1)
            setDernierePage(pagination?.last_page || 1)
            setTotal(pagination?.total || 0)

        } catch (error) {
            console.error('Erreur chargement services :', error.response || error)

            setErreur(
                error.response?.data?.message ||
                'Impossible de charger les services.'
            )
        } finally {
            setChargement(false)
        }
    }


    useEffect(() => {
        chargerServices(1)
    }, [])

    const servicesFiltres = services.filter((service) => {
        const terme = recherche.toLowerCase().trim()

        if (!terme) return true

        return (
            service.titre?.toLowerCase().includes(terme) ||
            service.slug?.toLowerCase().includes(terme) ||
            service.description?.toLowerCase().includes(terme)
        )
    })

    const ouvrirAjout = () => {
        setFormulaire(FORMULAIRE_INITIAL)
        setServiceSelectionne(null)
        setErreursValidation({})
        setModal('ajout')
    }

    const ouvrirModification = (service) => {
        setServiceSelectionne(service)

        setFormulaire({
            slug: service.slug || '',
            titre: service.titre || '',
            description: service.description || '',
            details: service.details || '',
            icone: service.icone || '',
            a_la_une: Boolean(service.a_la_une),
            publie: Boolean(service.publie),
            ordre: service.ordre ?? 0,
        })

        setErreursValidation({})
        setModal('modification')
    }

    const consulterService = async (service) => {
        try {
            const response = await api.get(`/admin/services/${service.id}`)

            const donnees =
                response.data.data ||
                response.data.service ||
                response.data

            setServiceSelectionne(donnees)
            setModal('details')
        } catch (error) {
            setErreur(
                error.response?.data?.message ||
                'Impossible de consulter ce service.'
            )
        }
    }

    const modifierChamp = (e) => {
        const { name, value, type, checked } = e.target

        setFormulaire((ancien) => ({
            ...ancien,
            [name]: type === 'checkbox' ? checked : value,

            // Le slug change automatiquement lorsque le titre change.
            ...(name === 'titre' ? { slug: genererSlug(value) } : {}),
        }))
    }

    const enregistrerService = async (e) => {
        e.preventDefault()
        setEnregistrement(true)
        setErreur('')
        setMessage('')
        setErreursValidation({})

        const donnees = {
            ...formulaire,
            ordre: Number(formulaire.ordre),
        }

        try {
            if (modal === 'ajout') {
                await api.post('/admin/services', donnees)
                setMessage('Service créé avec succès.')
            } else {
                await api.put(
                    `/admin/services/${serviceSelectionne.id}`,
                    donnees
                )
                setMessage('Service modifié avec succès.')
            }

            setModal('')
            await chargerServices(page)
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

    const changerPublication = async (service) => {
        try {
            await api.patch(`/admin/services/${service.id}/publication`)

            setMessage(
                service.publie
                    ? 'Service dépublié avec succès.'
                    : 'Service publié avec succès.'
            )

            await chargerServices(page)
        } catch (error) {
            setErreur(
                error.response?.data?.message ||
                'Impossible de modifier la publication.'
            )
        }
    }

    const supprimerService = async (service) => {
        const confirmation = window.confirm(
            `Voulez-vous vraiment supprimer le service "${service.titre}" ?`
        )

        if (!confirmation) return

        try {
            await api.delete(`/admin/services/${service.id}`)
            setMessage('Service supprimé avec succès.')

            const nouvellePage =
                services.length === 1 && page > 1 ? page - 1 : page

            await chargerServices(nouvellePage)
        } catch (error) {
            setErreur(
                error.response?.data?.message ||
                'Impossible de supprimer ce service.'
            )
        }
    }

    const erreurChamp = (champ) =>
        erreursValidation[champ]?.[0] || ''

    return (
        <div className="services-page">
            <div className="services-entete">
                <div>
                    <h1>Gestion des services</h1>
                    <p>Créez et gérez les services proposés par ARCHITECH DIGITAL.</p>
                </div>

                <button className="services-btn-principal" onClick={ouvrirAjout}>
                    + Nouveau service
                </button>
            </div>

            {message && (
                <div className="services-message succes">
                    {message}
                    <button onClick={() => setMessage('')}>×</button>
                </div>
            )}

            {erreur && (
                <div className="services-message erreur">
                    {erreur}
                    <button onClick={() => setErreur('')}>×</button>
                </div>
            )}

            <div className="services-statistiques">
                <div className="services-stat-card">
                    <span>Total des services</span>
                    <strong>{total}</strong>
                </div>

                <div className="services-stat-card">
                    <span>Publiés sur cette page</span>
                    <strong>{services.filter((s) => s.publie).length}</strong>
                </div>

                <div className="services-stat-card">
                    <span>À la une sur cette page</span>
                    <strong>{services.filter((s) => s.a_la_une).length}</strong>
                </div>
            </div>

            <div className="services-contenu">
                <div className="services-outils">
                    <div>
                        <h2>Liste des services</h2>
                        <p>Consultez et gérez les services enregistrés.</p>
                    </div>

                    <input
                        type="search"
                        placeholder="Rechercher un service..."
                        value={recherche}
                        onChange={(e) => setRecherche(e.target.value)}
                    />
                </div>

                {chargement ? (
                    <div className="services-etat">Chargement des services...</div>
                ) : servicesFiltres.length === 0 ? (
                    <div className="services-etat">Aucun service trouvé.</div>
                ) : (
                    <div className="services-table-responsive">
                        <table className="services-table">
                            <thead>
                                <tr>
                                    <th>Ordre</th>
                                    <th>Titre</th>
                                    <th>Slug</th>
                                    <th>À la une</th>
                                    <th>Publication</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {servicesFiltres.map((service) => (
                                    <tr key={service.id}>
                                        <td>{service.ordre}</td>
                                        <td className="services-titre">{service.titre}</td>
                                        <td>{service.slug}</td>

                                        <td>
                                            <span className={service.a_la_une ? 'services-badge oui' : 'services-badge non'}>
                                                {service.a_la_une ? 'Oui' : 'Non'}
                                            </span>
                                        </td>

                                        <td>
                                            <span className={service.publie ? 'services-badge oui' : 'services-badge non'}>
                                                {service.publie ? 'Publié' : 'Non publié'}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="services-actions">
                                                <button
                                                    className="services-action-voir"
                                                    onClick={() => consulterService(service)}
                                                >
                                                    Voir
                                                </button>

                                                <button
                                                    className="services-action-modifier"
                                                    onClick={() => ouvrirModification(service)}
                                                >
                                                    Modifier
                                                </button>

                                                <button
                                                    className="services-action-publication"
                                                    onClick={() => changerPublication(service)}
                                                >
                                                    {service.publie ? 'Dépublier' : 'Publier'}
                                                </button>

                                                <button
                                                    className="services-action-supprimer"
                                                    onClick={() => supprimerService(service)}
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

                <div className="services-pagination">
                    <span>{total} service(s) — Page {page} sur {dernierePage}</span>

                    <div>
                        <button
                            disabled={page <= 1 || chargement}
                            onClick={() => chargerServices(page - 1)}
                        >
                            Précédent
                        </button>

                        <button
                            disabled={page >= dernierePage || chargement}
                            onClick={() => chargerServices(page + 1)}
                        >
                            Suivant
                        </button>
                    </div>
                </div>
            </div>

            {(modal === 'ajout' || modal === 'modification') && (
                <div className="services-modal-overlay">
                    <div className="services-modal">
                        <div className="services-modal-entete">
                            <h2>
                                {modal === 'ajout' ? 'Créer un service' : 'Modifier un service'}
                            </h2>
                            <button onClick={() => setModal('')}>×</button>
                        </div>

                        <form onSubmit={enregistrerService}>
                            <div className="services-form-group">
                                <label>Titre *</label>
                                <input
                                    name="titre"
                                    value={formulaire.titre}
                                    onChange={modifierChamp}
                                    maxLength="255"
                                    required
                                />
                                {erreurChamp('titre') && <small>{erreurChamp('titre')}</small>}
                            </div>

                            <div className="services-form-group">
                                <label>Slug </label>

                                <input
                                    name="slug"
                                    value={formulaire.slug}
                                    readOnly
                                    placeholder="Généré automatiquement à partir du titre"
                                />

                                {erreurChamp('slug') && (
                                    <small>{erreurChamp('slug')}</small>
                                )}
                            </div>

                            <div className="services-form-group">
                                <label>Description</label>
                                <textarea
                                    name="description"
                                    value={formulaire.description}
                                    onChange={modifierChamp}
                                    rows="3"
                                    maxLength="255"
                                />
                                {erreurChamp('description') && <small>{erreurChamp('description')}</small>}
                            </div>

                            <div className="services-form-group">
                                <label>Détails</label>
                                <textarea
                                    name="details"
                                    value={formulaire.details}
                                    onChange={modifierChamp}
                                    rows="5"
                                    maxLength="255"
                                />
                                {erreurChamp('details') && <small>{erreurChamp('details')}</small>}
                            </div>

                            <div className="services-form-group">
                                <label>Icône (nom ou classe)</label>
                                <input
                                    name="icone"
                                    value={formulaire.icone}
                                    onChange={modifierChamp}
                                    maxLength="255"
                                    placeholder="Ex. code, laptop, fa-laptop"
                                />
                                {erreurChamp('icone') && <small>{erreurChamp('icone')}</small>}
                            </div>

                            <div className="services-form-group">
                                <label>Ordre d'affichage</label>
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

                            <div className="services-options">
                                <label>
                                    <input
                                        type="checkbox"
                                        name="a_la_une"
                                        checked={formulaire.a_la_une}
                                        onChange={modifierChamp}
                                    />
                                    Mettre à la une
                                </label>

                                <label>
                                    <input
                                        type="checkbox"
                                        name="publie"
                                        checked={formulaire.publie}
                                        onChange={modifierChamp}
                                    />
                                    Publier le service
                                </label>
                            </div>

                            <div className="services-modal-actions">
                                <button
                                    type="button"
                                    className="services-btn-annuler"
                                    onClick={() => setModal('')}
                                >
                                    Annuler
                                </button>

                                <button
                                    type="submit"
                                    className="services-btn-enregistrer"
                                    disabled={enregistrement}
                                >
                                    {enregistrement ? 'Enregistrement...' : 'Enregistrer'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {modal === 'details' && serviceSelectionne && (
                <div className="services-modal-overlay">
                    <div className="services-modal">
                        <div className="services-modal-entete">
                            <h2>Détails du service</h2>
                            <button onClick={() => setModal('')}>×</button>
                        </div>

                        <div className="services-details">
                            <p><strong>Titre :</strong> {serviceSelectionne.titre}</p>
                            <p><strong>Slug :</strong> {serviceSelectionne.slug}</p>
                            <p><strong>Description :</strong> {serviceSelectionne.description || '—'}</p>
                            <p><strong>Détails :</strong> {serviceSelectionne.details || '—'}</p>
                            <p><strong>Icône :</strong> {serviceSelectionne.icone || '—'}</p>
                            <p><strong>Ordre :</strong> {serviceSelectionne.ordre}</p>
                            <p><strong>À la une :</strong> {serviceSelectionne.a_la_une ? 'Oui' : 'Non'}</p>
                            <p><strong>Publication :</strong> {serviceSelectionne.publie ? 'Publié' : 'Non publié'}</p>
                        </div>

                        <div className="services-modal-actions">
                            <button
                                className="services-btn-annuler"
                                onClick={() => setModal('')}
                            >
                                Fermer
                            </button>

                            <button
                                className="services-btn-enregistrer"
                                onClick={() => ouvrirModification(serviceSelectionne)}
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

export default Services
