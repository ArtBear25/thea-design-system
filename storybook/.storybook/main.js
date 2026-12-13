import { existsSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadLibrary, root } from '../scripts/files.mjs'
import { gruppen } from '../src/library.mjs'

// Nur die Einstiegspunkte für Storybooks Seitenleiste werden erzeugt.
// Die Metadaten bekommen feste IDs. Eine Umbenennung lässt die URL intakt.
function syncPages() {
  const book = loadLibrary()
  book.validate()
  const dir = join(root, '.generated')
  mkdirSync(dir, { recursive: true })
  const pending = new Set(readdirSync(dir).filter(name => /^page-[a-z0-9-]+\.mdx$/.test(name)))
  for (const { id, titel } of book.pages) {
    const name = 'page-' + id + '.mdx'
    const path = join(dir, name)
    const source = `import { Meta } from '@storybook/addon-docs/blocks'
import { Page } from '../src/Book.jsx'

<Meta title="${titel}" id="thea-${id}" />

<Page id="${id}" />
`
    pending.delete(name)
    if (!existsSync(path) || readFileSync(path, 'utf8') !== source) writeFileSync(path, source)
  }
  for (const name of pending) unlinkSync(join(dir, name))
}
syncPages()

export default {
  stories: ['../.generated/*.mdx'],
  framework: '@storybook/html-vite',
  addons: ['@storybook/addon-docs'],
  staticDirs: existsSync(join(root, 'public')) ? ['../public'] : [],
  features: { sidebarOnboardingChecklist: false, menuOnboardingChecklist: false },
  storySorts: [{
    order: [
      '01 Intro', '02 Foundations', ['Tokens & Variablen', 'Gestaltungsregeln'],
      '03 Komponenten', ['Seitenvorlage', ...gruppen.komponenten],
      '04 Kompositionen', ['Seitenvorlage', 'Folienbereiche', 'Vollständige Folien',
        gruppen.kompositionen.slice(1).map(group => group.split('/')[1])]
    ],
  }],
  core: { disableTelemetry: true, disableWhatsNewNotifications: true },
  async viteFinal(config) {
    config.plugins.push({
      name: 'thea-seiten',
      configureServer({ watcher, config: vite }) {
        let timer
        watcher.on('all', (_, path) => {
          if (!path.replaceAll('\\', '/').includes('/bibliothek/') || !path.endsWith('.json')) return
          clearTimeout(timer)
          timer = setTimeout(() => {
            try { syncPages() } catch (error) { vite.logger.error(error.message) }
          }, 120)
        })
      },
    })
    return config
  }
}
