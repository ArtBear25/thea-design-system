import { loadLibrary, select } from './files.mjs'
try {
  const [id = 'index', json] = process.argv.slice(2)
  if (process.argv.length > 4 || (json !== undefined && !id.endsWith('/beispiel')))
    throw new Error('Aufruf mit Daten: node scripts/read.mjs ID/beispiel \'<JSON-Objekt>\'')
  if (id === '--check') {
    const book = loadLibrary()
    book.validate()
    console.log(`Bibliothek geprüft. ${book.alle('tokens').length} Tokentabellen, ${book.alle('regeln').length} Regelabschnitte, ${book.alle('komponenten').length} Komponenten, ${book.alle('kompositionen').length} Kompositionen.`)
  } else {
    const result = json === undefined ? select(id) : loadLibrary().read(id, JSON.parse(json))
    console.log(JSON.stringify(result, null, 2))
  }
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
