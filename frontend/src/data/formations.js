
export const domaines = [
  'Développement web et mobile',
  'Bureautique',
  'Réseaux',
  'Cybersécurité',
  'Design',
  'Marketing',
]

export const niveaux = ['Débutant', 'Intermédiaire', 'Avancé']

export function valeur(v) {
  return v 
}

export const formations = [
  {
   
    titre: 'Développement web et mobile',
    image: '/image/formations/developpement-web-mobile.jpg',
    description: 'Description à fournir.', 
    domaine: 'Développement web et mobile', 
   
    sessions: [{ statut: 'Ouverte', debut: '', horaire: '', places: '' }],
  },
   {
   
    titre: 'Reseaux et cybersécurité',
    image: '/image/formations/reseaux.jpg',
    description: 'Description à fournir.', 
    domaine: 'Réseaux', 
  
    sessions: [{ statut: 'Ouverte', debut: '', horaire: '', places: '' }],
  },
   {
   
    titre: 'bureautique',
    description: 'Description à fournir.', 
    image: '/image/formations/bureautique.jpg',
    domaine: 'Bureautique', 
    sessions: [{ statut: 'Ouverte', debut: '', horaire: '', places: '' }],
  },
  
]