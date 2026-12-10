// Produits d'EXEMPLE. Les vrais produits et prix viendront de l'admin (Phase 6-7).
// prix : un nombre, ou null si inconnu
// disponibilite : 'En stock', 'Rupture de stock' ou '' (inconnue)
export const produits = [
  { id: 'exemple-1', exemple: true, nom: 'Produit exemple 1', description: 'Description à fournir.', prix: null, devise: '', disponibilite: '', categorie: 'Catégorie exemple 1' },
  { id: 'exemple-2', exemple: true, nom: 'Produit exemple 2', description: 'Description à fournir.', prix: null, devise: '', disponibilite: '', categorie: 'Catégorie exemple 1' },
  { id: 'exemple-3', exemple: true, nom: 'Produit exemple 3', description: 'Description à fournir.', prix: null, devise: '', disponibilite: '', categorie: 'Catégorie exemple 2' },
]

export function prixProduit(p) {
  if (p.prix === null || p.prix === undefined) return 'Prix à confirmer'
  return `${p.prix} ${p.devise}`.trim()
}