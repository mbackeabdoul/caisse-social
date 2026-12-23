import express from 'express'
import cors from 'cors'
import * as store from './store.js'

export const app = express()
app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

// Middleware : qui est connecté ? (rôle simulé pour ce sprint)
function identifier(req, res, next) {
  const nom = decodeURIComponent(req.header('x-utilisateur') || '')
  const utilisateur = store.membres.find((m) => m.nom === nom)
  if (!utilisateur) {
    return res.status(403).json({ erreur: 'Utilisateur inconnu' })
  }
  req.utilisateur = utilisateur
  next()
}

app.use('/api', identifier)

app.get('/api/membres', (req, res) => {
  if (req.utilisateur.role === 'MEMBRE') {
    return res.json([req.utilisateur])
  }
  res.json(store.membres)
})

app.get('/api/tableau-de-bord', async (req, res) => {
  const cotisations = await store.listerCotisations()
  let soldeGlobal = 0
  let soldePersonnel = 0
  for (const c of cotisations) {
    soldeGlobal += c.montant
    if (c.membre === req.utilisateur.nom) {
      soldePersonnel += c.montant
    }
  }
  res.json({
    soldeGlobal,
    soldePersonnel,
    nombreCotisations: cotisations.length,
    membresActives: new Set(cotisations.map((c) => c.membre)).size
  })
})

// RM-04 : une MEMBRE ne reçoit que ses propres cotisations
app.get('/api/cotisations', async (req, res) => {
  let cotisations = await store.listerCotisations()
  if (req.utilisateur.role === 'MEMBRE') {
    cotisations = cotisations.filter((c) => c.membre === req.utilisateur.nom)
  }
  res.json(cotisations)
})

app.get('/api/audit', async (req, res) => {
  if (req.utilisateur.role === 'MEMBRE') {
    return res.status(403).json({ erreur: 'Accès au journal refusé' })
  }
  res.json(await store.listerAudit())
})

app.post('/api/cotisations', async (req, res) => {
  // RM-02 : seule la trésorière enregistre
  if (req.utilisateur.role !== 'TRESORIERE') {
    return res.status(403).json({ erreur: 'Seule la trésorière peut enregistrer' })
  }

  // RM-01 : validation
  const { membre, montant, referenceRecu, libelle } = req.body || {}
  if (!Number.isInteger(montant) || montant <= 0 || montant > 5000000) {
    return res.status(400).json({ erreur: 'Montant : un entier entre 1 et 5 000 000 FCFA' })
  }
  if (!store.membres.some((m) => m.nom === membre)) {
    return res.status(400).json({ erreur: 'Membre obligatoire et connue' })
  }
  if (typeof referenceRecu !== 'string' || referenceRecu.trim() === '') {
    return res.status(400).json({ erreur: 'Référence de reçu obligatoire' })
  }

  // RM-03 et RM-05 : anti-doublon et audit (dans le store)
  const cotisation = await store.ajouterCotisation(
    {
      membre,
      montant,
      referenceRecu: referenceRecu.trim().toUpperCase(),
      libelle: String(libelle || '')
    },
    req.utilisateur.nom
  )
  if (!cotisation) {
    return res.status(409).json({ erreur: 'Ce reçu est déjà enregistré' })
  }
  res.status(201).json(cotisation)
})

// Toute erreur imprévue
app.use((err, req, res, next) => {
  console.error(err)
  res.status(err.status || 500).json({ erreur: 'Requête impossible à traiter' })
})
