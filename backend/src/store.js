export const membres = [
  { nom: 'Mariama Sow', role: 'TRESORIERE' },
  { nom: 'Aminata Fall', role: 'PRESIDENTE' },
  { nom: 'Awa Diallo', role: 'MEMBRE' },
  { nom: 'Fatou Ndiaye', role: 'MEMBRE' }
]

const cotisations = []
const audit = []

export async function listerCotisations() {
  return cotisations
}

export async function listerAudit() {
  return audit
}

// Renvoie null si la référence de reçu existe déjà
export async function ajouterCotisation(donnees, auteur) {
  const existe = cotisations.find((c) => c.referenceRecu === donnees.referenceRecu)
  if (existe) {
    return null
  }

  const date = new Date().toISOString()
  const cotisation = { id: cotisations.length + 1, ...donnees, date }
  cotisations.push(cotisation)

  audit.push(Object.freeze({ id: audit.length + 1, auteur, ...donnees, date }))
  return cotisation
}

export async function initialiser() {
  await ajouterCotisation({ membre: 'Awa Diallo', montant: 10000, referenceRecu: 'REC-2026-001', libelle: 'Épargne mensuelle' }, 'Mariama Sow')
  await ajouterCotisation({ membre: 'Fatou Ndiaye', montant: 15000, referenceRecu: 'REC-2026-002', libelle: 'Épargne volontaire' }, 'Mariama Sow')
}
