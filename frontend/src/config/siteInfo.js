

export const siteInfo = {
  nom: 'ARCHITECH DIGITAL',
  slogan: 'Your parthner in digital solution',
  description:
    ``,
  
  presentation:`ARCHITECH DIGITAL est une société de services informatique à Bujumbura 
    fondée en 2024. Elle offre ses services aux enterprises de petite taille et grandes enterprises.
     Elle est spécialisée dans le développement de logiciels personalisés(logiciel de gestion de stock,ecole,alimentation,finance,...), Conception des sites web(e-commerce,vitrines,poltifolio,...), conception des application web et android ,Design et mise en place des réseaux des entreprises (LAN,WAN,WI-FI) ,D
     esign graphique (conception des logo ,carte de visite, T-shirt printing, branding,UX/UI Design) , Services SIG et conception des cartes géomatiques ,
     Marketing Digital,consultances et acompagnement dans vos projets informatiques.`,

  mission: `Offrir des solutions numériques innovantes et personnalisées
   qui optimisent les performances des activités des entreprises et facilitent leur transition vers le digital, tout en garantissant la qualité, la sécurité et la satisfaction client`,

  vision: '[Vision à fournir]',
  
  engagements: ['Engagement à fournir'],

  adresse: 'Excellence House, 3è Etage no 3.10, Bujumbura-Burundi',
  telephone: '+257 65 127 428',
  email: 'info@architech.bi',
  
  latitude: '',
  longitude: '',


  whatsapp: '+25765127428',

  facebook: '',
  instagram: '',
  linkedin: '',
}

export function lienWhatsApp() {
  return `https://wa.me/${siteInfo.whatsapp}`
}

export function lienTelephone() {
  return `tel:${siteInfo.telephone.replace(/[^+\d]/g, '')}`
}