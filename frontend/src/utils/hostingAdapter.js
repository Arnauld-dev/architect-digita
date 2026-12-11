
export function adapterPackage(pack) {
  return {
    id: pack.id,
    nom: pack.nom,
    prix: pack.prix,
    devise: pack.devise || 'Fbu',
    periode: pack.periode || '',
    duree: pack.duree || '',
    stockage: pack.stockage,
    sites: pack.sites,
    basesDonnees: pack.bases_donnees,
    domaine: pack.domaines,
    emails: pack.emails,
    ssl: pack.ssl || '',
    autres: pack.autres || [],
    renouvellement: pack.renouvellement || '',
    lienCommande: pack.lien_commande || '',
    exemple: false,
    publie: pack.statut === 'publie',
  }
}
