// Packages d'hébergement. Données reprises de la capture fournie.
// - prix : un nombre, ou null si inconnu
// - lienCommande : lien officiel https://, ou '' tant qu'il n'est pas fourni
//   (le bouton "Commander" reste grisé sans lien valide)
const base = {
  exemple: false, publie: true, devise: 'Fbu', periode: '/ an', duree: '1 an',
  ssl: '', autres: [], renouvellement: '', lienCommande: '',
}

export const packages = [
  { ...base, id: 'basique', nom: 'Basique', prix: 100000, stockage: '1 Go (SSD)', sites: '1', basesDonnees: '1', domaine: '1', emails: '3' },
  { ...base, id: 'standard', nom: 'Standard', prix: 150000, stockage: '2 Go (SSD)', sites: '1', basesDonnees: '1', domaine: '1', emails: '5' },
  { ...base, id: 'intermediaire', nom: 'Intermédiaire', prix: 250000, stockage: '5 Go (SSD)', sites: '2', basesDonnees: '2', domaine: '2', emails: '10' },
  { ...base, id: 'avance', nom: 'Avancé', prix: 350000, stockage: '10 Go (SSD)', sites: '2', basesDonnees: '2', domaine: '2', emails: '20' },
  { ...base, id: 'professionnel', nom: 'Professionnel', prix: 450000, stockage: '20 Go (SSD)', sites: '3', basesDonnees: '3', domaine: '5', emails: '50' },
  { ...base, id: 'vip', nom: 'VIP', prix: 600000, stockage: '50 Go (SSD)', sites: '5', basesDonnees: '5', domaine: '5', emails: 'Illimités' },
]

// Lignes affichées dans la carte et dans le tableau de comparaison
// (le certificat SSL n'est pas dans vos données : ajoutez la ligne si besoin)
export const lignes = [
  { label: 'Stockage', cle: 'stockage' },
  { label: 'Sites', cle: 'sites' },
  { label: 'Bases de données', cle: 'basesDonnees' },
  { label: 'Domaines', cle: 'domaine' },
  { label: 'Adresses e-mail', cle: 'emails' },
]

export function formaterPrix(pack) {
  if (pack.prix === null || pack.prix === undefined) return 'Prix à confirmer'
  const nombre = Number(pack.prix).toLocaleString('fr-FR')
  return `${nombre} ${pack.devise} ${pack.periode || ''}`.trim()
}

// Sécurité simple : on n'accepte que les liens https://
export function lienValide(lien) {
  return typeof lien === 'string' && lien.startsWith('https://')
}