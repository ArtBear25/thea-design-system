// Ausschließlich im Arbeitsspeicher der Tests. Storybook liest nur bibliothek/.
export function prozessBeispiel() {
  const files = fixture()
  Object.assign(files['komponenten/prozessschritt.json'], {
    html: '<article>{{.variante}}<h3>{{.titel}}</h3><p>{{.text}}</p></article>',
    daten: { titel: 'Beispiel', text: '' },
    varianten: { 'mit-icon': '<span style="color:{{farben/akzent}}">{{icon}}</span>' }
  })
  files['kompositionen/prozesskette.json'].html = '<section>{{prozessschritt}}</section>'
  return files
}

export function fixture() {
  return {
    'komponenten/_vorlage.json': {},
    'kompositionen/_vorlage.json': {},
    'tokens/farben.json': {
      name: 'Farben', frage: 'Welche Farben sind belegt?', spalten: ['Wert'],
      zeilen: [
        { Token: 'akzent', Wert: '#205090', Verwendung: 'Icons in Prozessschritten und in Hinweisen' },
        { Token: 'kontrast', Wert: '#982040', Verwendung: 'Icons in hervorgehobenen Prozessschritten' },
        { Token: 'linie', Wert: '#205090', Verwendung: 'Linien' }
      ]
    },
    'regeln/ikonografie.json': {
      name: 'Ikonografie', frage: 'Wie stehen Zeichen zum Text?',
      regeln: [{ text: 'Zeichen links neben dem Titel ausrichten.' }]
    },
    'komponenten/icon.json': {
      name: 'Icon', gruppe: 'Grafische Elemente', zweck: 'Markierung',
      html: '<svg width="20" height="20" viewBox="0 0 20 20"><circle fill="currentColor" cx="10" cy="10" r="8"/></svg>'
    },
    'komponenten/prozessschritt.json': {
      name: 'Prozessschritt', gruppe: 'Inhaltsbausteine', zweck: 'Einen Schritt beschreiben',
      synonyme: ['Schritt'], quelle: 'Figma Testdatei, Knoten 4-2', bezuege: ['ikonografie'],
      varianten: ['Mit Icon'],
      html: '<article style="color:{{farben/akzent}}">{{icon}} Auftakt</article>'
    },
    'komponenten/hinweis.json': {
      name: 'Hinweis', gruppe: 'Inhaltsbausteine', zweck: 'Auf eine Änderung hinweisen',
      html: '<aside style="color:{{farben/akzent}}">{{icon}} Neue Öffnungszeiten</aside>'
    },
    'kompositionen/prozesskette.json': {
      name: 'Prozesskette', gruppe: 'Folienbereiche', zweck: 'Prozessschritte in der richtigen Reihenfolge anordnen',
      inhalte: ['Prozessschritte'], grenzen: [], aufbau: 'Nebeneinander',
      html: '<div style="display:flex;gap:12px">{{prozessschritt}}{{prozessschritt}}</div>'
    },
    'kompositionen/prozess.json': {
      name: 'Prozess', gruppe: 'Vollständige Folien/Zusammenhänge erklären',
      zweck: 'Einen Ablauf erklären', inhalte: ['Überschrift', 'Prozesskette'],
      html: '<main><h1>Ablauf</h1>{{prozesskette}}</main>'
    }
  }
}
