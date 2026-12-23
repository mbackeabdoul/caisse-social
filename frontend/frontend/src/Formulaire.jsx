import { useState } from 'react'
import { appeler } from './api.js'

const vide = { membre: '', montant: '', referenceRecu: '', libelle: '' }

export default function Formulaire({ profil, membres, apresAjout }) {
  const [champs, setChamps] = useState(vide)
  const [message, setMessage] = useState({ texte: '', type: '' })

  function modifier(e) {
    setChamps({ ...champs, [e.target.name]: e.target.value })
  }

  async function envoyer(e) {
    e.preventDefault()
    try {
      await appeler(profil.nom, '/cotisations', { ...champs, montant: Number(champs.montant) })
      setMessage({ texte: 'Cotisation enregistrée', type: 'succes' })
      setChamps(vide)
      apresAjout()
    } catch (erreur) {
      setMessage({ texte: erreur.message, type: 'erreur' })
    }
  }

  return (
    <form onSubmit={envoyer}>
      <h2>Enregistrer une cotisation</h2>
      <label>Membre
        <select name="membre" value={champs.membre} onChange={modifier}>
          <option value="">Choisir</option>
          {membres.map((m) => <option key={m.nom}>{m.nom}</option>)}
        </select>
      </label>
      <label>Montant (FCFA)
        <input name="montant" type="number" value={champs.montant} onChange={modifier} />
      </label>
      <label>Référence du reçu
        <input name="referenceRecu" placeholder="REC-2026-003" value={champs.referenceRecu} onChange={modifier} />
      </label>
      <label>Libellé (facultatif)
        <input name="libelle" value={champs.libelle} onChange={modifier} />
      </label>
      <button>Enregistrer</button>
      <p className={message.type} role="status">{message.texte}</p>
    </form>
  )
}
