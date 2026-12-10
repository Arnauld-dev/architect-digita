import {
  Code, ShoppingCart, Braces, Smartphone, Settings, Search, Megaphone,
  PenTool, Palette, Wifi, Server, ClipboardList, Map, GraduationCap,
} from 'lucide-react'

// Les 14 services officiels. Descriptions reprises de la capture fournie.
// "details" = description détaillée, vide tant qu'elle n'est pas fournie.
export const services = [
  { id: 'developpement-web', titre: 'Développement web', icone: Code, description: 'Sites vitrines, portails et plateformes web sur mesure, rapides, lisibles sur mobile et bien référencés.', details: '' },
  { id: 'ecommerce', titre: 'Création de site e-commerce', icone: ShoppingCart, description: 'Boutique en ligne avec catalogue, panier, commandes et paiement, adaptée à votre activité.', details: '' },
  { id: 'logiciel-api', titre: 'Développement logiciel et API', icone: Braces, description: 'Logiciels sur mesure et connexion de vos outils grâce à des API documentées.', details: '' },
  { id: 'mobile', titre: 'Applications mobiles Android et iOS', icone: Smartphone, description: 'Applications Android et iOS pour vos clients ou vos équipes, reliées à vos systèmes.', details: '' },
  { id: 'gestion-sur-mesure', titre: 'Systèmes de gestion sur mesure', icone: Settings, description: 'Logiciels de gestion pour écoles, pharmacies, restaurants, commerces et organisations.', details: '' },
  { id: 'seo', titre: 'Référencement SEO', icone: Search, description: 'Améliorez la visibilité de votre site sur Google grâce à un référencement naturel structuré.', details: '' },
  { id: 'marketing-digital', titre: 'Marketing digital', icone: Megaphone, description: 'Stratégie, réseaux sociaux et campagnes pour faire connaître votre activité et générer des demandes.', details: '' },
  { id: 'redaction-web', titre: 'Rédaction web', icone: PenTool, description: 'Textes clairs et optimisés pour vos pages, vos fiches services et votre blog.', details: '' },
  { id: 'design-graphique', titre: 'Design graphique', icone: Palette, description: 'Logo, identité visuelle et supports de communication cohérents avec votre marque.', details: '' },
  { id: 'reseaux', titre: 'Réseaux, Wi-Fi, VoIP et vidéosurveillance', icone: Wifi, description: 'Installation et support de vos réseaux, du Wi-Fi, de la téléphonie IP et de la vidéosurveillance.', details: '' },
  { id: 'hebergement-maintenance', titre: 'Hébergement et maintenance', icone: Server, description: 'Hébergement, sécurité et maintenance de votre site pour qu’il reste en ligne et à jour.', details: '' },
  { id: 'gestion-projet', titre: 'Gestion de projet', icone: ClipboardList, description: 'Pilotage de vos projets numériques : cadrage, planning, suivi et réception.', details: '' },
  // Texte coupé sur la capture : à compléter
  { id: 'sig-cartographie', titre: 'SIG et cartographie', icone: Map, description: 'Cartes interactives et analyse de données géographiques.', details: '' },
  // Texte coupé sur la capture : à compléter
  { id: 'formation', titre: 'Formation informatique', icone: GraduationCap, description: 'Formations pour maîtriser les outils numériques, en présentiel.', details: '' },
]

// PROVISOIRE : les 4 services de l'accueil doivent être choisis par le responsable.
export const servicesAccueil = ['developpement-web', 'ecommerce', 'mobile', 'seo']