import { Outlet } from 'react-router-dom'

// Layout du back-office, séparé du site public.
// La barre latérale et le contrôle des permissions viendront en Phase 6.
function AdminLayout() {
  return (
    <div>
      <header className="admin-entete">ARCHITECH DIGITAL : Back-office</header>
      <main className="container">
        <Outlet />
      </main>
    </div>
  )
}

export default AdminLayout