import { useState } from 'react'
function BoutonAcheter({ produit }) {
  const [message, setMessage] = useState('')
  const enRupture = produit.disponibilite === 'Rupture de stock'

  return (
    <div className="acheter">
      <button
        className="btn btn-primary"
        disabled={enRupture}
        onClick={() => setMessage('Le panier sera activé à la Phase 4.')}
      >
        ACHETER
      </button>
      {message && <p className="acheter-message">{message}</p>}
    </div>
  )
}

export default BoutonAcheter