
import { Routes, Route } from 'react-router-dom'

import PublicLayout from './layouts/PublicLayout.jsx'
import AuthLayout from './layouts/AuthLayout.jsx'
import ClientLayout from './layouts/ClientLayout.jsx'
import AdminLayout from './layouts/AdminLayout.jsx'
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute.jsx'

import PagePlaceholder from './components/PagePlaceholder/PagePlaceholder.jsx'
import Accueil from './pages/Accueil/Accueil.jsx'
import Services from './pages/Services/Services.jsx'
import Hebergement from './pages/Hebergement/Hebergement.jsx'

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
import Dashboard from './pages/Admin/Dashboard/Dashboard.jsx'
import Utilisateurs from './pages/Admin/Utilisateurs/Utilisateurs.jsx'
import Roles from './pages/Admin/Roles/Roles.jsx'
import Clients from './pages/Admin/Clients/Clients.jsx'
import Employes from './pages/Admin/Employes/Employes.jsx'
import AdminServices from "./pages/Admin/Services/Services.jsx";
import AdminHebergements from './pages/Admin/Hebergements/Hebergements.jsx'
import Devis from './pages/Admin/Devis/Devis.jsx'
import Notifications from './pages/Admin/Notifications/Notifications.jsx'

import ClientDashboard from './pages/Client/Dashboard/Dashboard.jsx'
import ClientDevis from './pages/Client/Devis/Devis.jsx'
import ClientNotifications from './pages/Client/Notifications/Notifications.jsx'
import ClientProfil from './pages/Client/Profil/Profil.jsx'

import AdminProfil from './pages/Admin/Profil/Profil.jsx'
import PolitiqueConfidentialite from './pages/Public/Legal/PolitiqueConfidentialite.jsx'
import ConditionsUtilisation from './pages/Public/Legal/ConditionsUtilisation.jsx'

// Rôles autorisés à accéder au back-office.
const ROLES_INTERNES = [
  'Super Administrateur',
  'Direction',
  'Comptabilité',
  'Responsable Formation',
  'Formateur',
  'Commercial/Boutique',
  'RH',
]

function App() {
  return (
    <Routes>
      {/* ===== Site public ===== */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Accueil />} />
        <Route path="/services" element={<Services />} />
        <Route path="/hebergement" element={<Hebergement />} />


        <Route path="/shopping" element={<Shopping />} />
        <Route path="/shopping/:id" element={<ProductDetails />} />

        <Route
          path="/politique-confidentialite"
          element={<PolitiqueConfidentialite />}
        />

        <Route
          path="/conditions-utilisation"
          element={<ConditionsUtilisation />}
        />

        {/* Ces routes seront protégées lors de la connexion des modules de commande. */}
        <Route path="/panier" element={<PagePlaceholder titre="Panier" />} />
        <Route path="/commande" element={<PagePlaceholder titre="Commande" />} />
        <Route path="/paiement" element={<PagePlaceholder titre="Paiement de commande" />} />
        <Route path="/confirmation" element={<PagePlaceholder titre="Confirmation de commande" />} />
        <Route path="/payer-facture" element={<PagePlaceholder titre="Payer ma facture" />} />

        <Route path="/realisations" element={<Realisations />} />
        <Route path="/actualites" element={<Blog />} />
        <Route path="/actualites/:slug" element={<ArticleDetails />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/devis" element={<PagePlaceholder titre="Demander un devis" />} />

        <Route
          path="*"
          element={<PagePlaceholder titre="Erreur 404 : page introuvable" />}
        />
      </Route>

      {/* ===== Authentification ===== */}
      <Route element={<AuthLayout />}>
        <Route path="/connexion" element={<Connexion />} />
        <Route path="/inscription" element={<Inscription />} />
        <Route path="/mot-de-passe-oublie" element={<MotDePasseOublie />} />
      </Route>

      {/* ===== Espace client : réservé au rôle Client ===== */}
      <Route
        path="/mon-compte"
        element={
          <ProtectedRoute rolesAutorises={['Client']}>
            <ClientLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<ClientDashboard />} />
        <Route path="devis" element={<ClientDevis />} />
        <Route path="notifications" element={<ClientNotifications />} />
        <Route path="profil" element={<ClientProfil />} />

      </Route>

      {/* ===== Back-office : réservé aux utilisateurs internes ===== */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute rolesAutorises={ROLES_INTERNES}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="utilisateurs" element={<Utilisateurs />} />
        <Route path="roles" element={<Roles />} />
        <Route path="clients" element={<Clients />} />
        <Route path="employes" element={<Employes />} />
        <Route path="services" element={<AdminServices />} />
        <Route path="hebergements" element={<AdminHebergements />} />
        <Route path="devis" element={<Devis />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="profil" element={<AdminProfil />} />
      </Route>
    </Routes>
  )
}

export default App
