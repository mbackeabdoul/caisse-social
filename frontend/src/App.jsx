import { useState, useEffect } from 'react'
import { appeler } from './api.js'
import Formulaire from './Formulaire.jsx'
import Tableau from './Tableau.jsx'

const profils = [
  { nom: 'Mariama Sow', role: 'TRESORIERE' },
  { nom: 'Aminata Fall', role: 'PRESIDENTE' },
  { nom: 'Awa Diallo', role: 'MEMBRE' }
]

export default function App() {
  const [profil, setProfil] = useState(profils[0])

  function changer(e) {
    setProfil(profils.find((p) => p.nom === e.target.value))
  }

  return (
    <>
      <header>
        <div className="marque">
          <span className="logo">FE</span>
          <div>
            <h1>Femmes Espoir</h1>
            <p>Notre caisse sociale</p>
          </div>
        </div>
        <select value={profil.nom} onChange={changer} aria-label="Profil de démonstration">
          {profils.map((p) => (
            <option key={p.nom} value={p.nom}>{p.nom} ({p.role})</option>
          ))}
        </select>
      </header>
      <div className="bande"></div>
      <main>
        <h2 className="bonjour">Bonjour {profil.nom}</h2>
      {/* key : l'écran repart de zéro quand on change de profil */}
      <Ecran key={profil.nom} profil={profil} />
      </main>
      <footer>Femmes Espoir : chaque franc est noté, chaque opération est tracée.</footer>
    </>
  )
}

function Ecran({ profil }) {
  const [bord, setBord] = useState(null)
  const [cotisations, setCotisations] = useState([])
  const [audit, setAudit] = useState([])
  const [membres, setMembres] = useState([])
  const [erreur, setErreur] = useState('')

  async function charger() {
    try {
      setBord(await appeler(profil.nom, '/tableau-de-bord'))
      setCotisations(await appeler(profil.nom, '/cotisations'))
      setMembres(await appeler(profil.nom, '/membres'))
      if (profil.role !== 'MEMBRE') {
        setAudit(await appeler(profil.nom, '/audit'))
      }
    } catch (e) {
      setErreur(e.message)
    }
  }

  useEffect(() => {
    charger()
  }, [])

  if (erreur) return <p className="erreur">{erreur}</p>
  if (!bord) return <p>Chargement…</p>

  return (
    <>
      <div className="resume">
        <section className="solde">
          <p>Solde global de la caisse</p>
          <strong>{bord.soldeGlobal.toLocaleString('fr-FR')} FCFA</strong>
          {profil.role === 'MEMBRE' && <p>Mon solde : {bord.soldePersonnel.toLocaleString('fr-FR')} FCFA</p>}
        </section>
        <div className="chiffre"><strong>{bord.nombreCotisations}</strong>cotisations</div>
        <div className="chiffre"><strong>{bord.membresActives}</strong>membres actives</div>
      </div>

      {profil.role === 'TRESORIERE' && (
        <Formulaire profil={profil} membres={membres} apresAjout={charger} />
      )}

      <Tableau titre={profil.role === 'MEMBRE' ? 'Mes cotisations' : 'Historique des épargnes'} lignes={cotisations} />
      {profil.role !== 'MEMBRE' && <Tableau titre="Journal d’audit" lignes={audit} avecAuteur />}
    </>
  )
}
