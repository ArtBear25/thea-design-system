export const erklaerung = 'Jede Zeile beschreibt einen verfügbaren Token. Verwende den angegebenen Token-Namen zur Implementierung. Die mittleren Spalten definieren seine technischen Eigenschaften. Die Spalte „Verwendung“ beschreibt seinen vorgesehenen Einsatzbereich.'

export const gruppen = {
  komponenten: ['Typografische Elemente', 'Grafische Elemente', 'Inhaltsbausteine', 'Datenvisualisierung', 'Folienelemente'],
  kompositionen: ['Folienbereiche', ...['Orientierung', 'Informationen vermitteln', 'Zusammenhänge erklären', 'Aussagen hervorheben', 'Daten vermitteln'].map(x => 'Vollständige Folien/' + x)]
}

export const aufbau = [
  { id: 'tokens', name: 'Tokens & Variablen', zweck: 'Werte und Textstile für die Umsetzung nachschlagen.' },
  { id: 'regeln', name: 'Gestaltungsregeln', zweck: 'Das Zusammenspiel mehrerer Elemente klären.' },
  { id: 'komponenten', name: 'Komponenten', zweck: 'Eine Komponente einsetzen oder verändern.' },
  { id: 'kompositionen', name: 'Kompositionen', zweck: 'Einen Folienbereich oder eine vollständige Folie gestalten.' }
]

// Das Beispiel erklärt die Begriffe. Es gehört nicht zum Bestand der Bibliothek.
const beispiel = {
  token: { Token: 'heading-lg', Größe: '48 px', Gewicht: 'Bold', Zeilenhöhe: '56 px', Verwendung: 'Folienüberschriften' },
  komponente: 'Überschrift', folienbereich: 'Titelblock', folie: 'Titelfolie',
  titel: 'Projektstart', unterzeile: 'Unser erstes Quartal', fusszeile: 'Team Design',
  aufbau: 'Überschrift und Unterzeile bilden den Titelblock. Mit Logo und Fußzeile entsteht die Titelfolie.'
}

const begriffe = {
  token: {
    name: 'Token',
    definition: 'Ein Token ist die kleinste Einheit in Thea. Er beschreibt eine Gestaltungsentscheidung durch einen Namen, einen oder mehrere Werte und die vorgesehene Verwendung.',
    variable: 'Eine Variable ist ein benannter Behälter für einen Wert oder einen Verweis auf eine andere Variable. Beim Import aus Figma übernehmen wir die ausgewählten Gestaltungsentscheidungen als Tokens. Variablen bilden in Thea keine eigene Ebene.'
  },
  gestaltungsregel: {
    name: 'Gestaltungsregel',
    definition: 'Eine Gestaltungsregel beschreibt, wie mehrere Elemente zusammenspielen.',
    beispiel: 'Überschrift und Unterzeile beginnen an derselben linken Kante.'
  },
  komponente: {
    name: 'Komponente',
    definition: 'Eine Komponente ist ein wiederverwendbares Element mit einer eigenen Aufgabe. Sie kann Tokens und weitere Komponenten verwenden.',
    beispiel: `Die Überschrift „${beispiel.titel}“ verwendet den Textstil ${beispiel.token.Token}.`
  },
  variante: {
    name: 'Variante',
    definition: 'Eine Variante ist eine andere Ausführung einer Komponente oder Komposition mit derselben Funktion.',
    beispiel: 'Eine Überschrift kann mit oder ohne Nummer erscheinen.'
  },
  komposition: {
    name: 'Komposition',
    definition: 'Eine Komposition ordnet Komponenten und weitere Kompositionen an. Ein Folienbereich umfasst einen Teil der Folie. Eine vollständige Folie umfasst die gesamte Fläche und ist die größte Komposition in Thea.'
  }
}

const bezeichnungen = {
  'Design Token': begriffe.token.name, Component: begriffe.komponente.name, Baustein: begriffe.komponente.name,
  Composition: begriffe.komposition.name, 'wiederverwendbares Layout': begriffe.komposition.name,
  'Slide Section': 'Folienbereich', Slide: 'Folie', Headline: beispiel.komponente
}

export const abschnitte = [
  { id: 'aufbau', name: 'Aufbau des Design Systems', zweck: 'Abruf-IDs für Tokens & Variablen, Gestaltungsregeln, Komponenten und Kompositionen.' },
  { id: 'anwendungsfaelle', name: 'Kompositionen nach Anwendungsfall', zweck: 'Zweck, benötigte Inhalte und Grenzen jeder Komposition.' },
  { id: 'uebersicht', name: 'Komponentenübersicht', zweck: 'Name und Funktion jeder Komponente.' },
  { id: 'glossar', name: 'Glossar', zweck: 'Definitionen, andere Bezeichnungen und das Beispiel der Titelfolie.' }
]

export const seiten = [
  { id: 'index', titel: '01 Intro' },
  { id: 'tokens', titel: '02 Foundations/Tokens & Variablen' },
  { id: 'regeln', titel: '02 Foundations/Gestaltungsregeln' },
  { id: 'komponenten', titel: '03 Komponenten/Seitenvorlage' },
  { id: 'kompositionen', titel: '04 Kompositionen/Seitenvorlage' }
]

// Dieselbe Projektion versorgt die MDX-Seiten und den lokalen Einzelabruf.
const text = x => typeof x === 'string' && x.trim().length > 0
const objekt = x => x !== null && typeof x === 'object' && !Array.isArray(x)
const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
const check = (ok, message) => { if (!ok) throw new Error(message) }
const norm = str => str.trim().normalize('NFC').toLocaleLowerCase('de')
const platzhalter = /\{\{([^{}]+)\}\}/g
const byName = (a, b) => (a.position ?? 999) - (b.position ?? 999) || a.name.localeCompare(b.name, 'de')
const link = ({ id, name }) => ({ id, name })
const liste = (values, id) => {
  check(Array.isArray(values) && values.every(text), `${id} braucht eine Liste von Texten.`)
  check(new Set(values).size === values.length, `${id} enthält einen doppelten Eintrag.`)
  return values
}

export function library(files) {
  const records = new Map(), vorlagen = {}, ziel = new Map(), namen = new Set(), quellen = new Set()
  for (const [path, data] of Object.entries(files)) {
    const [, typ, id] = path.match(/(tokens|regeln|komponenten|kompositionen)\/([^/]+)\.json$/) ?? []
    check(typ, `Unbekannter Pfad ${path}`)
    if (id === '_vorlage' && gruppen[typ]) {
      vorlagen[typ] = data
      continue
    }
    check(/^[a-z][a-z0-9-]*$/.test(id) && !records.has(id) && ![...seiten, ...abschnitte].some(s => s.id === id), `Belegte oder ungültige ID: ${id}`)
    check(text(data.name) && !/[/<>"\r\n]/.test(data.name), `${id}: Name fehlt oder enthält Sonderzeichen für die Navigation.`)
    const key = typ + '/' + norm(data.name)
    check(!namen.has(key), `Doppelter Name: ${data.name}. Bestehenden Eintrag ergänzen.`)
    namen.add(key)
    const item = { ...data, id, typ }
    records.set(id, item)
    ziel.set(id, item)
    if (data.synonyme) liste(data.synonyme, id + '/synonyme')
    if (typ === 'tokens' || typ === 'regeln') {
      check(text(item.frage), `${id}: Die Leitfrage fehlt.`)
    }

    if (typ === 'tokens') {
      const props = liste(data.spalten, id)
      const cols = ['Token', ...props, 'Verwendung']
      check(props.length && cols.length === new Set(cols.map(norm)).size && !props.some(v => ['typ', 'referenz', 'aufgelöster wert'].includes(norm(v))), `${id}: Ungültige Tabellenspalten.`)
      check(Array.isArray(data.zeilen), `${id}: zeilen fehlt.`)
      for (const row of data.zeilen) {
        check(Object.keys(row).length === cols.length && cols.every(k => text(row[k])), `${id}: Pro Zeile genau ${cols.join(', ')} befüllen.`)
        const token = id + '/' + row.Token
        check(!ziel.has(token) && !/[{}|]/.test(row.Token), `Doppelter oder ungültiger Token: ${token}`)
        ziel.set(token, { id: token, name: row.Token, row, typ: 'token' })
      }
    } else if (typ === 'regeln') {
      check(Array.isArray(data.regeln) && data.regeln.every(r => text(r.text) && (!r.bild || (text(r.bild) && text(r.bildtext)))), `${id}: Regeltext oder Bildbeschreibung fehlt.`)
    } else {
      check(gruppen[typ].includes(data.gruppe) && text(data.zweck) && text(data.html), `${id}: Gruppe, Zweck oder HTML fehlt.`)
      check(data.daten === undefined || objekt(data.daten), `${id}: daten muss ein Objekt sein.`)
      // Bisherige Listen beschreiben Varianten. Benannte HTML-Fragmente machen sie wählbar.
      item.fragmente = {}
      if (objekt(data.varianten)) {
        item.fragmente = data.varianten
        item.varianten = Object.keys(item.fragmente)
        check(!item.varianten.length || item.html.includes('{{.variante}}'), `${id}: {{.variante}} fehlt im HTML.`)
        check(Object.values(item.fragmente).every(v => typeof v === 'string' && !v.includes('{{.variante}}')), `${id}: Ungültiges Varianten-HTML.`)
      }
      if (data.quelle) {
        const q = typ + '/' + data.quelle.trim()
        check(!quellen.has(q), `Doppelte Quelle: ${data.quelle}. Dieselbe Quelle am vorhandenen Eintrag pflegen.`)
        quellen.add(q)
      }
      for (const key of ['hinweise', 'varianten', 'bezuege', 'inhalte', 'grenzen', 'eigenschaften', 'alternativen'])
        liste(item[key] ?? [], id + '/' + key)
    }
  }

  const alle = typ => [...records.values()].filter(r => r.typ === typ).sort(byName)
  const eintraege = [...alle('komponenten'), ...alle('kompositionen')]
  const pages = [...seiten, ...eintraege.map(b => ({
    id: b.id, titel: `${b.typ === 'komponenten' ? '03 Komponenten' : '04 Kompositionen'}/${b.gruppe}/${b.name}`
  }))]
  const get = id => {
    const result = ziel.get(id)
    check(result, `Unbekanntes Ziel: ${id}`)
    return result
  }

  // Fachliche Bezüge und im Beispiel verwendete Einträge zeigen auf feste IDs.
  const verwendet = new Map(), eingehend = new Map(), synonyme = []
  for (const item of records.values()) {
    const ids = new Set(item.bezuege ?? [])
    const htmlTeile = [item.html, ...Object.values(item.fragmente ?? {})]
    for (const [, ref] of htmlTeile.join('\n').matchAll(platzhalter)) {
      if (!ref.startsWith('.')) ids.add(ref.split('|')[0])
    }
    for (const id of ids) {
      get(id)
      check(id !== item.id, `Selbstverweis: ${id}`)
      if (!eingehend.has(id)) eingehend.set(id, [])
      eingehend.get(id).push(link(item))
    }
    verwendet.set(item.id, [...ids].map(id => link(get(id))))
    for (const alt of item.alternativen ?? []) check(get(alt).typ === item.typ && alt !== item.id, `Unpassende Alternative: ${alt}`)
    for (const name of item.synonyme ?? []) synonyme.push({ begriff: name, ...link(item) })
  }
  synonyme.sort((a,b) => a.begriff.localeCompare(b.begriff, 'de'))
  const index = {
    aufbau,
    anwendungsfaelle: alle('kompositionen').map(b => ({ ...link(b), gruppe: b.gruppe, zweck: b.zweck, inhalte: b.inhalte ?? [], grenzen: b.grenzen ?? [] })),
    uebersicht: alle('komponenten').map(b => ({ ...link(b), gruppe: b.gruppe, zweck: b.zweck })),
    glossar: { begriffe, beispiel, bezeichnungen, synonyme }
  }
  const compact = { index: abschnitte, ...index }
  for (const typ of ['tokens','regeln']) compact[typ] = alle(typ).map(link)
  for (const typ of Object.keys(gruppen)) compact[typ] = { gruppen: gruppen[typ], vorlage: vorlagen[typ], eintraege: alle(typ).map(link) }

  // Ein Aufruf ersetzt nur die übergebenen Werte. Jede Instanz erhält eigene Daten.
  function render(id, daten = {}, pfad = []) {
    check(!pfad.includes(id), 'Zirkuläres Beispiel: ' + [...pfad, id].join(' → '))
    const item = get(id)
    check(item.html && objekt(daten), `${id}: HTML und ein Datenobjekt erforderlich.`)
    const { variante = '', ...werte } = { ...item.daten, ...daten }
    check(variante === '' || (typeof variante === 'string' && Object.hasOwn(item.fragmente, variante)),
      `${id}: Unbekannte Variante: ${variante}`)
    const vorlage = item.html.replaceAll('{{.variante}}', () => variante ? item.fragmente[variante] : '')
    const ungenutzt = new Set(Object.keys(werte))
    const html = vorlage.replace(platzhalter, (_, ref) => {
      if (ref.startsWith('.')) {
        const key = ref.slice(1)
        check(typeof werte[key] === 'string', `${id}: Text für ${key} fehlt.`)
        ungenutzt.delete(key)
        return werte[key].replace(/[&<>"']/g, c => entities[c])
      }
      // Schrägstriche bleiben Teil des Figma-Namens. Ein | trennt die Eigenschaft.
      const [base, feld, extra] = ref.split('|')
      const target = get(base)
      if (target.typ === 'token') {
        const value = target.row[feld ?? 'Wert']
        check(text(value) && !['Token','Verwendung'].includes(feld) && extra === undefined, `Eigenschaft fehlt: ${ref}`)
        return value
      }
      check(target.html && feld === undefined, `HTML fehlt: ${ref}`)
      ungenutzt.delete(base)
      const eingabe = Object.hasOwn(werte, base) ? werte[base] : {}
      const instanzen = Array.isArray(eingabe) ? eingabe : [eingabe]
      return instanzen.map(d => render(base, d, [...pfad, id])).join('')
    })
    check(!ungenutzt.size, `${id}: Unbekannte Felder: ${[...ungenutzt].join(', ')}`)
    return html
  }
  function details(b, eingabe) {
    return {
      verwendung: { zweck: b.zweck, quelle: b.quelle, synonyme: b.synonyme ?? [] },
      daten: b.daten ?? {},
      ...(b.typ === 'kompositionen'
        ? { aufbau: { inhalte: b.inhalte ?? [], grenzen: b.grenzen ?? [], aufbau: b.aufbau } }
        : { eigenschaften: b.eigenschaften ?? [] }),
      varianten: b.varianten ?? [],
      hinweise: b.hinweise ?? [],
      bezuege: verwendet.get(b.id),
      alternativen: (b.alternativen ?? []).map(id => link(get(id))),
      'verwendet-in': eingehend.get(b.id) ?? [],
      get beispiel() { return render(b.id, eingabe) }
    }
  }
  function read(path = 'index', eingabe) {
    const [id, section, extra] = path.split('/')
    if (eingabe !== undefined)
      check(section === 'beispiel' && extra === undefined && get(id).html, 'Eigene Daten sind nur bei ID/beispiel möglich.')
    if (Object.hasOwn(compact, path)) return compact[path]
    const item = get(id)
    if (item.typ === 'tokens' && section === undefined)
      return { id, name: item.name, erklaerung, spalten: ['Token', ...item.spalten, 'Verwendung'], zeilen: item.zeilen }
    if (item.typ === 'tokens') {
      const token = get(path)
      return { id: path, erklaerung, ...token.row, 'verwendet-in': eingehend.get(path) ?? [] }
    }
    check(section !== '' && extra === undefined, `Unbekannter Abschnitt: ${path}`)
    if (item.typ === 'regeln' && !section)
      return { id, name: item.name, frage: item.frage, regeln: item.regeln, 'verwendet-in': eingehend.get(id) ?? [] }
    check(item.html, `Unbekannter Abschnitt: ${path}`)
    const data = details(item, eingabe)
    const head = { ...link(item), gruppe: item.gruppe }
    if (!section) return { ...head, ...data }
    if (section === 'daten') return { ...head, daten: data.daten, varianten: Object.keys(item.fragmente) }
    check(Object.hasOwn(data, section), `Unbekannter Abschnitt: ${path}`)
    return { ...head, [section]: data[section] }
  }

  function validate() {
    for (const typ of Object.keys(gruppen)) check(vorlagen[typ], 'Seitenvorlage fehlt: ' + typ)
    for (const b of eintraege) {
      render(b.id)
      for (const variante of Object.keys(b.fragmente)) render(b.id, { variante })
    }
  }
  return { pages, read, alle, get, render, index, validate }
}
