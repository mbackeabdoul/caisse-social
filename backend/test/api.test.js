import { test, after } from 'node:test'
import assert from 'node:assert'
import { app } from '../src/app.js'

const serveur = app.listen(0)
const url = `http://localhost:${serveur.address().port}/api`
after(() => serveur.close())

function envoyer(utilisateur, chemin, corps) {
  return fetch(url + chemin, {
    method: corps ? 'POST' : 'GET',
    headers: { 'Content-Type': 'application/json', 'x-utilisateur': encodeURIComponent(utilisateur) },
    body: corps ? JSON.stringify(corps) : undefined
  })
}

// Référence différente à chaque lancement (utile avec une base de données)
const recu = { membre: 'Awa Diallo', montant: 5000, referenceRecu: 'TEST-' + Date.now() }

test('201 puis 409 pour le même reçu', async () => {
  assert.strictEqual((await envoyer('Mariama Sow', '/cotisations', recu)).status, 201)
  assert.strictEqual((await envoyer('Mariama Sow', '/cotisations', recu)).status, 409)
})

test('400 si montant invalide', async () => {
  for (const montant of [0, -5, 10.5, 5000001, '100']) {
    const reponse = await envoyer('Mariama Sow', '/cotisations', { ...recu, montant })
    assert.strictEqual(reponse.status, 400)
  }
})

test('403 pour la présidente et la membre', async () => {
  assert.strictEqual((await envoyer('Aminata Fall', '/cotisations', recu)).status, 403)
  assert.strictEqual((await envoyer('Awa Diallo', '/cotisations', recu)).status, 403)
  assert.strictEqual((await envoyer('Awa Diallo', '/audit')).status, 403)
})

test('une membre ne voit que ses cotisations', async () => {
  const liste = await (await envoyer('Awa Diallo', '/cotisations')).json()
  assert.ok(liste.every((c) => c.membre === 'Awa Diallo'))
})
