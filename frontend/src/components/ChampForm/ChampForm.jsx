import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'


function ChampForm(
  { 
  id, 
  label, 
  Icone, 
  erreur, 
  
  aide, type = 'text',
   ...reste }) {

  const [afficher, setAfficher] = useState(false)
  const estMdp = type === 'password'

  return (
    <div className="champ-form">
      <label className="auth-label" htmlFor={id}>{label}</label>
      <div className="champ-icone">
        {Icone && <Icone size={18} />}
        <input
          id={id}
          name={id}
          type={estMdp && afficher ? 'text' : type}
          className={`champ ${estMdp ? 'champ-avec-bouton' : ''} ${erreur ? 'champ-erreur' : ''}`}
          aria-invalid={Boolean(erreur)}
          aria-describedby={erreur ? `${id}-erreur` : undefined}
          {...reste}
        />
        {estMdp && (
          <button
            type="button"
            className="mdp-voir"
            onClick={() => setAfficher(!afficher)}
            aria-label={afficher ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
          >
            {afficher ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {aide && !erreur && <small className="champ-aide">{aide}</small>}
      {erreur && <small id={`${id}-erreur`} className="champ-message" role="alert">{erreur}</small>}
    </div>
  )
}

export default ChampForm