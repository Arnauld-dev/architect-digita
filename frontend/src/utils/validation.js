// Vérifications simples côté formulaire. Laravel refera les vraies validations.
export const emailValide = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())

// 0 à 4 selon la longueur et la variété des caractères
export function forceMotDePasse(mdp) {
  let points = 0
  if (mdp.length >= 8) points++
  if (/[a-z]/.test(mdp) && /[A-Z]/.test(mdp)) points++
  if (/\d/.test(mdp)) points++
  if (/[^A-Za-z0-9]/.test(mdp)) points++
  return mdp.length === 0 ? 0 : Math.max(1, points)
}

export const libelleForce = ['', 'Faible', 'Moyen', 'Bon', 'Très bon']