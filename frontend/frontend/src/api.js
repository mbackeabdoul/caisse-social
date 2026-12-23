const URL_API = 'http://localhost:3001/api'

export async function appeler(utilisateur, chemin, corps) {
  const reponse = await fetch(URL_API + chemin, {
    method: corps ? 'POST' : 'GET',
    headers: {
      'Content-Type': 'application/json',
      'x-utilisateur': encodeURIComponent(utilisateur)
    },
    body: corps ? JSON.stringify(corps) : undefined
  })
  const donnees = await reponse.json()
  if (!reponse.ok) {
    throw new Error(reponse.status + ' : ' + donnees.erreur)
  }
  return donnees
}
