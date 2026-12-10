import { Outlet } from 'react-router-dom'

// Layout de l'espace client / apprenant.
// La protection par connexion sera ajoutée en Phase 5.
function ClientLayout() {
  return (
    <main className="container">
      <Outlet />
    </main>
  )
}

export default ClientLayout