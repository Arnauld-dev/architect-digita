import { Routes, Route } from 'react-router-dom'

import PublicLayout from './layouts/PublicLayout.jsx'
import AuthLayout from './layouts/AuthLayout.jsx'
import ClientLayout from './layouts/ClientLayout.jsx'
import AdminLayout from './layouts/AdminLayout.jsx'
import PagePlaceholder from './components/PagePlaceholder/PagePlaceholder.jsx'
import Accueil from './pages/Accueil/Accueil.jsx'
import Services from './pages/Services/Services.jsx'
import Hebergement from './pages/Hebergement/Hebergement.jsx'
import Formations from './pages/Formations/Formations.jsx'
import FormationDetails from './pages/FormationDetails/FormationDetails.jsx'
import Shopping from './pages/Shopping/Shopping.jsx'
import ProductDetails from './pages/ProductDetails/ProductDetails.jsx'
import Realisations from './pages/Realisations/Realisations.jsx'
import Blog from './pages/Blog/Blog.jsx'
import ArticleDetails from './pages/Blog/ArticleDetails.jsx'
import Contact from './pages/Contact/Contact.jsx'
import FAQ from './pages/FAQ/FAQ.jsx'
import Connexion from './pages/Connexion/Connexion.jsx'
import Inscription from './pages/Inscription/Inscription.jsx'
import MotDePasseOublie from './pages/MotDePasseOublie/MotDePasseOublie.jsx'

function App() {
  return (
    <Routes>
      {/* ===== Site public ===== */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Accueil />} />
        <Route path="/services" element={<Services />} />
        <Route path="/hebergement" element={<Hebergement />} />
        <Route path="/formations" element={<Formations />} />
        <Route path="/formations/:id" element={<FormationDetails />} />
        <Route path="/shopping" element={<Shopping />} />
        <Route path="/shopping/:id" element={<ProductDetails />} />
        <Route path="/politique-confidentialite" element={<PagePlaceholder titre="Politique de confidentialité" />} />
        <Route path="/conditions-utilisation" element={<PagePlaceholder titre="Conditions d'utilisation" />} />
        {/* Panier, commande et paiement : seront protégés par connexion en Phase 4 */}
        <Route path="/panier" element={<PagePlaceholder titre="Panier" />} />
        <Route path="/commande" element={<PagePlaceholder titre="Commande" />} />
        <Route path="/paiement" element={<PagePlaceholder titre="Paiement de commande" />} />
        <Route path="/confirmation" element={<PagePlaceholder titre="Confirmation de commande" />} />
        <Route path="/payer-facture" element={<PagePlaceholder titre="Payer ma facture" />} />

        <Route path="/realisations" element={<Realisations />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<ArticleDetails />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/devis" element={<PagePlaceholder titre="Demander un devis" />} />
        <Route path="*" element={<PagePlaceholder titre="Erreur 404 : page introuvable" />} />
      </Route>

      {/* ===== Authentification ===== */}
      <Route element={<AuthLayout />}>
        <Route path="/connexion" element={<Connexion />} />
        <Route path="/inscription" element={<Inscription />} />
        <Route path="/mot-de-passe-oublie" element={<MotDePasseOublie />} />
      </Route>

      {/* ===== Espace client ===== */}
      <Route element={<ClientLayout />}>
        <Route path="/mon-compte" element={<PagePlaceholder titre="Mon compte" />} />
      </Route>

      {/* ===== Back-office ===== */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<PagePlaceholder titre="Tableau de bord" />} />
      </Route>
    </Routes>
  )
}

export default App