import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import { library } from '../src/library.mjs'

export const root = fileURLToPath(new URL('../', import.meta.url))
const dir = join(root, 'bibliothek')
function readFile(key) {
  try {
    return JSON.parse(readFileSync(join(dir, key), 'utf8').replace(/^\uFEFF/, ''))
  } catch (e) { throw new Error(key + ': ' + e.message) }
}
export function loadFiles() {
  const files = {}
  for (const typ of ['tokens', 'regeln', 'komponenten', 'kompositionen']) {
    for (const file of readdirSync(join(dir, typ)).filter(f => f.endsWith('.json'))) {
      const key = typ + '/' + file
      files[key] = readFile(key)
    }
  }
  return files
}
export function loadLibrary() { return library(loadFiles()) }

// Für eine einzelne Tabelle sind auch auf der Festplatte nur ihre Daten nötig.
// Bei Rückverweisen und Übersichten wird der Zusammenhang aus dem Bestand ermittelt.
export function select(id) {
  const key = 'tokens/' + id + '.json'
  if (/^[a-z][a-z0-9-]*$/.test(id) && existsSync(join(dir, key))) {
    return library({ [key]: readFile(key) }).read(id)
  }
  if (['index', 'aufbau'].includes(id)) return library({}).read(id)
  return loadLibrary().read(id)
}
