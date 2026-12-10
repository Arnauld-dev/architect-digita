import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from '../components/Header/Header.jsx'
import Footer from '../components/Footer/Footer.jsx'
import WhatsAppButton from '../components/WhatsAppButton/WhatsAppButton.jsx'
import ScrollToTop from '../components/ScrollToTop/ScrollToTop.jsx'

// Layout du site public : Header + page active + Footer + boutons flottants.
function PublicLayout() {
  const { pathname } = useLocation()

  // À chaque changement de page, on remonte en haut automatiquement
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </>
  )
}

export default PublicLayout