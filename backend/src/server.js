import { app } from './app.js'
import { initialiser } from './store.js'

await initialiser()
app.listen(3001, () => console.log('API sur http://localhost:3001'))
