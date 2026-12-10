import { createContext, useContext, useState, useEffect, useMemo } from 'react'
import { produits } from '../data/produits.js'

const PanierContext = createContext(null)

const CLE_PANIER = 'architech_panier'
const CLE_ATTENTE = 'architech_achat_en_attente'

function lire(cle, defaut) {
  try {
    const v = localStorage.getItem(cle)
    return v ? JSON.parse(v) : defaut
  } catch {
    return defaut
  }
}
function ecrire(cle, valeur) {
  try {
    localStorage.setItem(cle, JSON.stringify(valeur))
  } catch {
    /* stockage indisponible : on ignore */
  }
}

export function PanierProvider({ children }) {
  // Ne contient que { id, quantite } : JAMAIS le prix.
  const [items, setItems] = useState(() => lire(CLE_PANIER, []))
  const [commande, setCommande] = useState({})

  useEffect(() => ecrire(CLE_PANIER, items), [items])

  const limiter = (q) => Math.min(99, Math.max(1, Number(q) || 1))

  const ajouter = (id, quantite = 1) =>
    setItems((prec) =>
      prec.some((i) => i.id === id)
        ? prec.map((i) => (i.id === id ? { ...i, quantite: limiter(i.quantite + quantite) } : i))
        : [...prec, { id, quantite: limiter(quantite) }]
    )
  const modifier = (id, quantite) =>
    setItems((prec) => prec.map((i) => (i.id === id ? { ...i, quantite: limiter(quantite) } : i)))
  const retirer = (id) => setItems((prec) => prec.filter((i) => i.id !== id))
  const vider = () => setItems([])

  // Produit choisi AVANT d'être connecté : on le garde pendant la connexion.
  const memoriserAchat = (id) => ecrire(CLE_ATTENTE, { id, quantite: 1 })
  const reprendreAchat = () => {
    const achat = lire(CLE_ATTENTE, null)
    if (!achat) return false
    ajouter(achat.id, achat.quantite)
    try { localStorage.removeItem(CLE_ATTENTE) } catch { /* ignoré */ }
    return true
  }

  const lignes = useMemo(
    () =>
      items
        .map((i) => ({ produit: produits.find((p) => p.id === i.id), quantite: i.quantite }))
        .filter((l) => l.produit),
    [items]
  )
  const prixConnus = lignes.every((l) => l.produit.prix !== null && l.produit.prix !== undefined)
  const nombreArticles = lignes.reduce((n, l) => n + l.quantite, 0)

  const valeur = {
    lignes, prixConnus, nombreArticles,
    ajouter, modifier, retirer, vider,
    memoriserAchat, reprendreAchat,
    commande, setCommande,
  }
  return <PanierContext.Provider value={valeur}>{children}</PanierContext.Provider>
}

export function usePanier() {
  return useContext(PanierContext)
}