
import { useCallback, useEffect, useState } from 'react'
import {
  Users,
  UserRound,
  FileText,
  CalendarDays,
  RefreshCw,
  Search,
  AlertCircle,
  TrendingUp,
  BarChart3,
} from 'lucide-react'
import api from '../../../services/api.js'
import './Dashboard.css'

const formaterNombre = (valeur) =>
  new Intl.NumberFormat('fr-FR').format(Number(valeur ?? 0))

const formaterDate = (date) => {
  if (!date) return ''
  return new Date(`${date}T00:00:00`).toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'short',
  })
}

const formaterMois = (mois) => {
  if (!mois) return ''
  const [annee, numero] = mois.split('-')
  const date = new Date(Number(annee), Number(numero) - 1, 1)

  return date.toLocaleDateString('fr-FR', {
    month: 'short',
    year: '2-digit',
  })
}

function CarteStatistique({ titre, valeur, description, Icon }) {
  return (
    <div className="dashboard-stat-card">
      <div className="dashboard-stat-icon">
        <Icon size={23} />
      </div>

      <div className="dashboard-stat-content">
        <p>{titre}</p>
        <h2>{formaterNombre(valeur)}</h2>
        <span>{description}</span>
      </div>
    </div>
  )
}

function GraphiqueBarres({ donnees, type }) {
  if (!donnees.length) {
    return (
      <div className="dashboard-empty-chart">
        Aucune donnée disponible pour cette période.
      </div>
    )
  }

  const maximum = Math.max(...donnees.map((item) => Number(item.nombre)), 1)

  return (
    <div className="dashboard-bars">
      {donnees.map((item, index) => {
        const largeur = (Number(item.nombre) / maximum) * 100
        const etiquette =
          type === 'journalier'
            ? formaterDate(item.date)
            : formaterMois(item.mois)

        return (
          <div className="dashboard-bar-row" key={`${etiquette}-${index}`}>
            <span className="dashboard-bar-label">{etiquette}</span>

            <div className="dashboard-bar-track">
              <div
                className="dashboard-bar-fill"
                style={{ width: `${largeur}%` }}
              />
            </div>

            <strong>{formaterNombre(item.nombre)}</strong>
          </div>
        )
      })}
    </div>
  )
}

export default function Dashboard() {
  const [statistiques, setStatistiques] = useState({
    nombre_clients: 0,
    nombre_employes: 0,
    nombre_demandes_devis: 0,
  })

  const [rapportJournalier, setRapportJournalier] = useState([])
  const [rapportMensuel, setRapportMensuel] = useState([])

  const [dateDebut, setDateDebut] = useState('')
  const [dateFin, setDateFin] = useState('')
  const [filtresAppliques, setFiltresAppliques] = useState({})

  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState('')

  const chargerDashboard = useCallback(async (filtres = {}) => {
    setChargement(true)
    setErreur('')

    try {
      const params = {}

      if (filtres.date_debut) {
        params.date_debut = filtres.date_debut
      }

      if (filtres.date_fin) {
        params.date_fin = filtres.date_fin
      }

      const [resume, journalier, mensuel] = await Promise.all([
        api.get('/admin/reports/summary', { params }),
        api.get('/admin/reports/daily', { params }),
        api.get('/admin/reports/monthly', { params }),
      ])

      setStatistiques(resume.data?.statistiques ?? {
        nombre_clients: 0,
        nombre_employes: 0,
        nombre_demandes_devis: 0,
      })

      setRapportJournalier(journalier.data?.rapport ?? [])
      setRapportMensuel(mensuel.data?.rapport ?? [])
    } catch (error) {
      console.error('Erreur de chargement du tableau de bord :', error)

      if (error.response?.status === 401) {
        setErreur('Votre session a expiré. Veuillez vous reconnecter.')
      } else if (error.response?.status === 403) {
        setErreur('Vous ne disposez pas des permissions nécessaires pour consulter les statistiques.')
      } else {
        setErreur(
          error.response?.data?.message ||
          'Impossible de charger les statistiques. Vérifiez votre connexion au serveur.'
        )
      }
    } finally {
      setChargement(false)
    }
  }, [])

  useEffect(() => {
    chargerDashboard()
  }, [chargerDashboard])

  const appliquerFiltres = (event) => {
    event.preventDefault()

    if (dateDebut && dateFin && dateDebut > dateFin) {
      setErreur('La date de début doit être antérieure à la date de fin.')
      return
    }

    const filtres = {
      date_debut: dateDebut,
      date_fin: dateFin,
    }

    setFiltresAppliques(filtres)
    chargerDashboard(filtres)
  }

  const reinitialiserFiltres = () => {
    setDateDebut('')
    setDateFin('')
    setFiltresAppliques({})
    chargerDashboard({})
  }

  const totalJournalier = rapportJournalier.reduce(
    (total, item) => total + Number(item.nombre || 0),
    0
  )

  const totalMensuel = rapportMensuel.reduce(
    (total, item) => total + Number(item.nombre || 0),
    0
  )

  return (
    <div className="admin-dashboard">
      <div className="dashboard-page-header">
        <div>
          <h1>Tableau de bord</h1>
          <p>Vue générale de l'activité d'ARCHITECH DIGITAL.</p>
        </div>

        <button
          type="button"
          className="dashboard-refresh-button"
          onClick={() => chargerDashboard(filtresAppliques)}
          disabled={chargement}
        >
          <RefreshCw size={17} className={chargement ? 'dashboard-spin' : ''} />
          Actualiser
        </button>
      </div>

      <form className="dashboard-filter" onSubmit={appliquerFiltres}>
        <div className="dashboard-filter-title">
          <CalendarDays size={19} />
          <strong>Filtrer les statistiques</strong>
        </div>

        <div className="dashboard-filter-fields">
          <label>
            Date de début
            <input
              type="date"
              value={dateDebut}
              onChange={(event) => setDateDebut(event.target.value)}
            />
          </label>

          <label>
            Date de fin
            <input
              type="date"
              value={dateFin}
              min={dateDebut || undefined}
              onChange={(event) => setDateFin(event.target.value)}
            />
          </label>

          <button type="submit" disabled={chargement}>
            <Search size={16} />
            Appliquer
          </button>

          <button
            type="button"
            className="dashboard-reset-button"
            onClick={reinitialiserFiltres}
            disabled={chargement}
          >
            Réinitialiser
          </button>
        </div>
      </form>

      {erreur && (
        <div className="dashboard-error">
          <AlertCircle size={19} />
          <span>{erreur}</span>
        </div>
      )}

      <div className="dashboard-section-heading">
        <div>
          <h2>Vue générale</h2>
          <p>Indicateurs issus de la base de données.</p>
        </div>
      </div>

      <div className="dashboard-stats-grid">
        <CarteStatistique
          titre="Clients"
          valeur={statistiques.nombre_clients}
          description="Clients enregistrés"
          Icon={Users}
        />

        <CarteStatistique
          titre="Employés"
          valeur={statistiques.nombre_employes}
          description="Employés enregistrés"
          Icon={UserRound}
        />

        <CarteStatistique
          titre="Demandes de devis"
          valeur={statistiques.nombre_demandes_devis}
          description="Demandes enregistrées"
          Icon={FileText}
        />
      </div>

      {chargement && (
        <div className="dashboard-loading">
          <RefreshCw size={20} className="dashboard-spin" />
          Chargement des statistiques...
        </div>
      )}

      {!chargement && !erreur && (
        <>
          <div className="dashboard-section-heading">
            <div>
              <h2>Analyse des demandes de devis</h2>
              <p>Évolution des demandes selon la période sélectionnée.</p>
            </div>
          </div>

          <div className="dashboard-charts-grid">
            <section className="dashboard-chart-card">
              <div className="dashboard-chart-header">
                <div className="dashboard-chart-icon">
                  <BarChart3 size={20} />
                </div>
                <div>
                  <h3>Rapport journalier</h3>
                  <p>Demandes par jour</p>
                </div>
              </div>

              <div className="dashboard-chart-total">
                <strong>{formaterNombre(totalJournalier)}</strong>
                <span>Demandes sur les jours affichés</span>
              </div>

              <GraphiqueBarres
                donnees={rapportJournalier.slice(-10)}
                type="journalier"
              />
            </section>

            <section className="dashboard-chart-card">
              <div className="dashboard-chart-header">
                <div className="dashboard-chart-icon">
                  <TrendingUp size={20} />
                </div>
                <div>
                  <h3>Rapport mensuel</h3>
                  <p>Demandes par mois</p>
                </div>
              </div>

              <div className="dashboard-chart-total">
                <strong>{formaterNombre(totalMensuel)}</strong>
                <span>Demandes sur les mois affichés</span>
              </div>

              <GraphiqueBarres
                donnees={rapportMensuel}
                type="mensuel"
              />
            </section>
          </div>
        </>
      )}
    </div>
  )
}
