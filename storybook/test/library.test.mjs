import { test } from 'node:test'
import assert from 'node:assert/strict'
import { library, erklaerung } from '../src/library.mjs'
import { select, loadLibrary } from '../scripts/files.mjs'
import { fixture, prozessBeispiel } from './fixture.mjs'

const ids = links => links.map(link => link.id).sort()
const step = 'komponenten/prozessschritt.json'
const chain = 'kompositionen/prozesskette.json'

test('Fünf individuelle Prozessschritte nutzen dieselbe Vorlage bis in die Folie', () => {
  const files = prozessBeispiel()
  const prozessschritt = ['Auftakt', 'Analyse', 'Konzept', 'Umsetzung', 'Abschluss']
    .map((titel, i) => ({ titel, text: `Punkt ${i + 1}` }))
  prozessschritt[1].variante = 'mit-icon'
  const book = library(files)
  const html = book.render('prozess', { prozesskette: { prozessschritt } })
  assert.deepEqual([...html.matchAll(/<h3>(.*?)<\/h3><p>(.*?)<\/p>/g)]
    .map(([, titel, text]) => [titel, text]), prozessschritt.map(k => [k.titel, k.text]))
  assert.equal(html.match(/<svg/g).length, 1)
  assert.match(html, /<\/span><h3>Analyse<\/h3>/)
  assert.equal(book.render('prozessschritt'), '<article><h3>Beispiel</h3><p></p></article>')
  assert.equal(book.render('prozesskette', { prozessschritt: [] }), '<section></section>')
  assert.equal(book.index.uebersicht.filter(b => b.id === 'prozessschritt').length, 1)
})

test('Eine Variante des Prozessschritts verwendet Tokens und Komponenten', () => {
  const files = prozessBeispiel()
  const vorher = library(files)
  files[step].varianten.kontrast = '<span style="color:{{farben/kontrast}}">{{icon}}</span>'
  files[chain].daten = { prozessschritt: [{ titel: 'Neu', variante: 'kontrast' }, { titel: 'Alt' }] }
  const book = library(files)
  book.validate()
  assert.equal(book.render('prozessschritt'), vorher.render('prozessschritt'))
  assert.equal(book.render('hinweis'), vorher.render('hinweis'))
  assert.deepEqual(book.read('prozessschritt/varianten').varianten, ['mit-icon', 'kontrast'])
  assert.deepEqual(ids(book.read('farben/kontrast')['verwendet-in']), ['prozessschritt'])
  assert.deepEqual(ids(book.read('icon')['verwendet-in']), ['hinweis', 'prozessschritt'])
  assert.match(book.render('prozess'), /<span style="color:#982040"><svg.*<\/span><h3>Neu<\/h3>/)
  assert.match(book.render('prozess'), /<article><h3>Alt<\/h3>/)
})

test('Eine wählbare Variante braucht einen Platz in der Vorlage', () => {
  const files = prozessBeispiel()
  files[step].html = '<h3>{{.titel}}</h3><p>{{.text}}</p>'
  assert.throws(() => library(files).validate(), /prozessschritt.*\.variante.*fehlt/)
})

test('Unbekannte Varianten und defekte Verweise in ungewählten Varianten fallen auf', () => {
  const files = prozessBeispiel()
  assert.throws(() => library(files).render('prozessschritt', { variante: 'fremd' }), /Variante.*fremd/)
  files[step].varianten.defekt = '{{farben/akzent|Falsch}}'
  assert.throws(() => library(files).validate(), /Eigenschaft fehlt/)
  files[step].varianten.defekt = '{{prozesskette}}'
  assert.throws(() => library(files).validate(), /Zirkuläres Beispiel/)
})

test('Einzelabruf nennt wählbare Eingaben und rendert eigene Inhalte ohne dauerhafte Änderung', () => {
  const book = library(prozessBeispiel())
  const eingabe = book.read('prozessschritt/daten')
  assert.deepEqual(eingabe.daten, { titel: 'Beispiel', text: '' })
  assert.deepEqual(eingabe.varianten, ['mit-icon'])
  assert.ok(!('beispiel' in eingabe))
  const daten = { titel: 'Beratung', variante: 'mit-icon' }
  assert.match(book.read('prozessschritt/beispiel', daten).beispiel, /<svg.*<h3>Beratung<\/h3>/)
  assert.equal(book.read('prozessschritt/beispiel').beispiel, '<article><h3>Beispiel</h3><p></p></article>')
  assert.throws(() => book.read('prozessschritt/varianten', daten), /beispiel/)
  assert.deepEqual(library(fixture()).read('prozessschritt/daten').varianten, [])
})

test('Eingaben bleiben Text und werden nicht als HTML oder weitere Komponenten ausgewertet', () => {
  const files = fixture()
  files[step].html = '<h3>{{.titel}}</h3>'
  files[step].daten = { titel: 'Titel' }
  const book = library(files)
  assert.equal(book.render('prozessschritt', { titel: '<B> & {{hinweis}}' }), '<h3>&lt;B&gt; &amp; {{hinweis}}</h3>')
  assert.throws(() => book.render('prozessschritt', { titel: 42 }), /titel/)
  assert.throws(() => book.render('prozessschritt', { tittel: 'Tippfehler' }), /tittel/)
  assert.throws(() => book.render('prozesskette', { prozessschritt: ['Text'] }), /prozessschritt/)
})

test('Einzelabruf Farben liefert die Erklärung und nur die benötigte Tabelle', () => {
  const files = fixture()
  const book = library(files)
  assert.deepEqual(book.read('farben'), {
    id: 'farben', name: 'Farben', erklaerung, spalten: ['Token', 'Wert', 'Verwendung'],
    zeilen: files['tokens/farben.json'].zeilen
  })
  assert.equal(book.read('farben').zeilen.length, 3)
  assert.deepEqual(ids(book.read('farben/akzent')['verwendet-in']), ['hinweis', 'prozessschritt'])
  assert.deepEqual(book.read('prozessschritt/varianten'), {
    id: 'prozessschritt', name: 'Prozessschritt', gruppe: 'Inhaltsbausteine', varianten: ['Mit Icon']
  })
  assert.throws(() => book.read('prozessschritt/falsch'), /Unbekannter Abschnitt/)
  assert.throws(() => book.read('unbekannt'), /Unbekanntes Ziel/)
})

test('Figma-Namen mit Schrägstrichen bleiben in Einzelabruf, HTML und Rückverweis erhalten', () => {
  const files = fixture()
  files['tokens/typografie.json'] = {
    name: 'Typografie', frage: 'Welche Textstile gibt es?', spalten: ['Größe', 'Gewicht'],
    zeilen: [{ Token: 'Text/Titel/XL', Größe: '42px', Gewicht: '700', Verwendung: 'Titel' }]
  }
  files[step].html = '<h2 style="font-size:{{typografie/Text/Titel/XL|Größe}}">Titel</h2>'
  const book = library(files)
  const token = book.read('typografie/Text/Titel/XL')
  assert.equal(token.Token, 'Text/Titel/XL')
  assert.deepEqual(ids(token['verwendet-in']), ['prozessschritt'])
  assert.deepEqual(ids(book.read('prozessschritt/bezuege').bezuege), ['ikonografie', 'typografie/Text/Titel/XL'])
  assert.equal(book.render('prozessschritt'), '<h2 style="font-size:42px">Titel</h2>')
})

test('Das Glossar erklärt die fünf Begriffe auch ohne Bibliothekseinträge', () => {
  const book = library({})
  const { begriffe, beispiel, bezeichnungen, synonyme } = book.read('glossar')
  assert.deepEqual(Object.values(begriffe).map(b => b.name),
    ['Token', 'Gestaltungsregel', 'Komponente', 'Variante', 'Komposition'])
  assert.ok(Object.values(begriffe).every(b => b.definition.length > 0))
  assert.match(begriffe.token.variable, /Wert oder einen Verweis auf eine andere Variable/)
  assert.equal(bezeichnungen.Slide, 'Folie')
  assert.equal(bezeichnungen.Headline, 'Überschrift')
  assert.deepEqual(synonyme, [])
  assert.deepEqual(beispiel.token, {
    Token: 'heading-lg', Größe: '48 px', Gewicht: 'Bold', Zeilenhöhe: '56 px', Verwendung: 'Folienüberschriften'
  })
  assert.deepEqual(Object.keys(beispiel.token), select('typografie').spalten)
  assert.ok(begriffe.komponente.beispiel.includes(beispiel.token.Token))
  assert.deepEqual([beispiel.komponente, beispiel.folienbereich, beispiel.folie],
    ['Überschrift', 'Titelblock', 'Titelfolie'])
  assert.deepEqual(book.read('uebersicht'), [])
  assert.deepEqual(book.read('anwendungsfaelle'), [])
  assert.throws(() => book.read('typografie/heading-lg'), /Unbekanntes Ziel/)
  assert.equal(book.read('index').length, 4)
})

test('Synonyme ergänzen die festen Begriffe und folgen der Umbenennung ihres Ziels', () => {
  const files = fixture()
  const vorher = library(files).read('glossar')
  files[step].name = 'Phase'
  const nachher = library(files).read('glossar')
  assert.equal(vorher.synonyme[0].name, 'Prozessschritt')
  assert.deepEqual(nachher.synonyme, [{ begriff: 'Schritt', id: 'prozessschritt', name: 'Phase' }])
  assert.deepEqual(nachher.begriffe, vorher.begriffe)
})

test('Lokale Einzelabrufe und die Storybook-Daten stimmen überein', () => {
  const book = loadLibrary()
  for (const id of ['index', 'aufbau', 'glossar', ...book.read('tokens').map(item => item.id)]) {
    assert.deepEqual(select(id), book.read(id))
  }
})

test('Eine Übernahme unter derselben ID bleibt ein Prozessschritt. Dubletten werden erkannt', () => {
  const files = fixture()
  const original = library(files).index
  files[step] = structuredClone(files[step])
  const book = library(files)
  assert.deepEqual(book.index, original)
  assert.equal(book.index.uebersicht.filter(item => item.id === 'prozessschritt').length, 1)
  assert.deepEqual(ids(book.read('prozessschritt/verwendet-in')['verwendet-in']), ['prozesskette'])
  files['komponenten/kopie.json'] = { ...files[step] }
  assert.throws(() => library(files), /Doppelter Name/)
  files['komponenten/kopie.json'].name = 'Andere Bezeichnung'
  assert.throws(() => library(files), /Doppelte Quelle/)
})

test('Eine neue Bindung im Prozessschritt erreicht Prozesskette und Folie, der Hinweis bleibt unverändert', () => {
  const files = fixture()
  const vorher = library(files)
  assert.deepEqual(ids(vorher.read('icon/verwendet-in')['verwendet-in']), ['hinweis', 'prozessschritt'])
  files[step].html = files[step].html.replace('farben/akzent', 'farben/kontrast')
  const nachher = library(files)
  nachher.validate()
  for (const id of ['prozessschritt', 'prozesskette', 'prozess']) {
    assert.match(vorher.render(id), /#205090/)
    assert.match(nachher.render(id), /#982040/)
    assert.doesNotMatch(nachher.render(id), /#205090|\{\{/)
  }
  assert.equal(nachher.render('hinweis'), vorher.render('hinweis'))
  assert.equal(nachher.render('icon'), vorher.render('icon'))
  assert.deepEqual(ids(nachher.read('farben/akzent')['verwendet-in']), ['hinweis'])
  assert.deepEqual(ids(nachher.read('farben/kontrast')['verwendet-in']), ['prozessschritt'])
})

test('Umbenennen aktualisiert Glossar, Index, Navigation und Verweise in beide Richtungen', () => {
  const files = fixture()
  files[step].name = 'Etappe'
  files[chain].name = 'Ablauf'
  const book = library(files)
  book.validate()
  assert.equal(book.index.uebersicht.find(item => item.id === 'prozessschritt').name, 'Etappe')
  assert.deepEqual(book.index.glossar.synonyme, [{ begriff: 'Schritt', id: 'prozessschritt', name: 'Etappe' }])
  assert.match(book.pages.find(p => p.id === 'prozessschritt').titel, /Etappe$/)
  assert.deepEqual(book.read('prozesskette/bezuege').bezuege, [{id: 'prozessschritt', name: 'Etappe'}])
  assert.deepEqual(book.read('prozessschritt/verwendet-in')['verwendet-in'], [{id: 'prozesskette', name: 'Ablauf'}])
  assert.deepEqual(ids(book.read('ikonografie')['verwendet-in']), ['prozessschritt'])
  assert.deepEqual(book.index.anwendungsfaelle.find(item => item.id === 'prozesskette').grenzen, [])
  assert.equal(book.render('prozess').match(/Auftakt/g).length, 2)
})

test('Ablösen erfordert ein vorhandenes Ziel, anschließend sind auch die Rückverweise aktuell', () => {
  const files = fixture()
  files['komponenten/nachfolger.json'] = { ...files[step], name: 'Station' }
  delete files[step]
  assert.throws(() => library(files), /Unbekanntes Ziel: prozessschritt/)
  files[chain].html = files[chain].html.replaceAll('{{prozessschritt}}', '{{nachfolger}}')
  const book = library(files)
  book.validate()
  assert.deepEqual(ids(book.read('nachfolger')['verwendet-in']), ['prozesskette'])
  assert.equal(book.index.glossar.synonyme[0].id, 'nachfolger')
  assert.throws(() => book.read('prozessschritt'), /Unbekanntes Ziel/)
})

test('Fehler in Tabellen, Eigenschaften, Alternativen und geschachteltem HTML werden gemeldet', () => {
  const files = fixture()
  const table = files['tokens/farben.json']
  table.zeilen.push(table.zeilen[0])
  assert.throws(() => library(files), /Doppelter oder ungültiger Token/)
  table.zeilen.pop()
  table.spalten.push('Referenz')
  assert.throws(() => library(files), /Ungültige Tabellenspalten/)
  table.spalten.pop()
  files[chain].alternativen = ['prozessschritt']
  assert.throws(() => library(files), /Unpassende Alternative/)
  delete files[chain].alternativen
  files[step].html = '{{farben/akzent|Größe}}'
  assert.throws(() => library(files).validate(), /Eigenschaft fehlt/)
  files[step].html = '{{prozesskette}}'
  assert.throws(() => library(files).validate(), /Zirkuläres Beispiel/)
})
