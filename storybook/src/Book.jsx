import React, { useEffect, useRef, useState } from 'react'
import { addons } from 'storybook/preview-api'
import { SELECT_STORY } from 'storybook/internal/core-events'
import { abschnitte, erklaerung, gruppen, library } from './library.mjs'
import { Icon } from './Figures.jsx'

const book = library(import.meta.glob('/bibliothek/*/*.json', { eager: true, import: 'default' }))
const direct = id => book.pages.some(p => p.id === id)

function Jump({ id, className, children }) {
  const [key] = id.split('/')
  const page = direct(key) ? key : book.get(key).typ
  const storyId = `thea-${page}--docs`
  const scrollTo = page === key ? undefined : key
  const url = './?path=/docs/' + storyId + (scrollTo ? '#' + scrollTo : '')
  function open(event) {
    if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey || window.parent === window) return
    event.preventDefault()
    addons.getChannel().emit(SELECT_STORY, { storyId, viewMode: 'docs', scrollTo })
  }
  return <a className={className} href={url} target="_top" onClick={open}>{children}</a>
}

function Copy({ value, label }) {
  const [message, setMessage] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setMessage('Kopiert')
      setTimeout(() => setMessage(''), 1800)
    } catch { window.prompt('Zum Kopieren markieren', value) }
  }
  return <button type="button" className="th-copy" title={value} aria-label={label + ' · ' + value} onClick={copy}>
    <Icon type={message ? 'check' : 'copy'}/><span aria-live="polite">{message || label}</span>
  </button>
}

function Header({ label, title, lead }) {
  return <header className="th-header">
    <div className="th-kicker">{label}</div>
    <h1>{title}</h1>
    <p>{lead}</p>
  </header>
}

function Nav({ items }) {
  const [selected, setSelected] = useState(items[0].id)
  const clickedAt = useRef(null)
  function jump(id) {
    document.getElementById(id)?.scrollIntoView()
    // Mehrere Abschnitte am Seitenende können dieselbe Scrollposition haben.
    clickedAt.current = window.scrollY
    setSelected(id)
  }
  useEffect(() => {
    function refresh() {
      if (clickedAt.current === window.scrollY) return
      clickedAt.current = null
      const current = items.filter(s => document.getElementById(s.id)?.getBoundingClientRect().top <= 96)
      const bottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1
      setSelected(bottom ? items.at(-1).id : current.at(-1)?.id ?? items[0].id)
    }
    refresh()
    window.addEventListener('scroll', refresh, {passive: true})
    return () => window.removeEventListener('scroll', refresh)
  }, [items])
  return <nav className="th-nav" aria-label="Auf dieser Seite">
    {items.map(({id, name}) => <a key={id} href={'#'+id} aria-current={selected === id ? 'location' : undefined}
      onClick={e => { e.preventDefault(); jump(id) }}>{name}</a>)}
  </nav>
}

function Section({id, name, children}) {
  return <section id={id} className="th-section">
    <h2>{name}</h2>
    {children}
  </section>
}

function Listings({ items }) {
  return <div className="th-list">{items.map(entry =>
    <Jump id={entry.id} key={entry.id} className="th-entry">
      <div><h3>{entry.name}</h3><p>{entry.zweck}</p></div>
      {entry.inhalte && <div><b>Inhalte</b><p>{entry.inhalte.join(' · ') || 'Offen'}</p></div>}
      {entry.grenzen && <div><b>Grenzen</b><p>{entry.grenzen.join(' · ') || 'Offen'}</p></div>}
      <Icon type="arrow"/>
    </Jump>)}</div>
}

function GlossaryExample({ begriffe, beispiel }) {
  const { token, komponente, folienbereich, folie, aufbau } = beispiel
  return <figure className="th-example">
    <figcaption>
      <h3>Vom Token zur Titelfolie</h3>
      <p>{aufbau}</p>
    </figcaption>
    <div className="th-title-slide">
      <span>Thea</span>
      <div>
        <strong>{beispiel.titel}</strong>
        <span>{beispiel.unterzeile}</span>
      </div>
      <small>{beispiel.fusszeile}</small>
    </div>
    <dl className="th-key">
      <div>
        <dt>{begriffe.token.name}</dt>
        <dd><code>{token.Token}</code> <span>{token.Größe} · {token.Gewicht} · {token.Zeilenhöhe}</span></dd>
      </div>
      <div><dt>{begriffe.komponente.name}</dt><dd>{komponente}</dd></div>
      <div><dt>Folienbereich</dt><dd>{folienbereich}</dd></div>
      <div><dt>Vollständige Folie</dt><dd>{folie}</dd></div>
    </dl>
  </figure>
}

function Glossary({ glossar }) {
  const { begriffe, beispiel, bezeichnungen, synonyme } = glossar
  return <>
    <div className="th-glossary">
      <dl className="th-terms">{Object.values(begriffe).map(term =>
        <div key={term.name}>
          <dt>{term.name}</dt>
          <dd>{term.definition}
            {term.variable && <p>{term.variable}</p>}
            {term.beispiel && <p><b>Beispiel</b> {term.beispiel}</p>}
          </dd>
        </div>)}
      </dl>
      <GlossaryExample begriffe={begriffe} beispiel={beispiel}/>
    </div>
    <details className="th-note th-aliases">
      <summary>Andere Bezeichnungen <Icon type="down"/></summary>
      <dl className="th-dl">
        {Object.entries(bezeichnungen).map(([term, name]) =>
          <div key={term}><dt>{term}</dt><dd>{name}</dd></div>)}
      </dl>
    </details>
    {synonyme.length > 0 && <>
      <h3>Synonyme aus der Bibliothek</h3>
      <dl className="th-dl">{synonyme.map(({begriff, id, name}) =>
        <div key={id+begriff}><dt>{begriff}</dt><dd><Jump id={id} className="th-link">{name} <Icon type="up"/></Jump></dd></div>)}</dl>
    </>}
  </>
}

function Home() {
  const { aufbau, anwendungsfaelle, uebersicht, glossar } = book.index
  return <>
    <header className="th-index">
      <h1>Intro</h1>
    </header>
    <Section {...abschnitte[0]}>
      <dl className="th-guide">{aufbau.map(({id, name, zweck}) =>
        <div key={id}>
          <dt><Icon type={id}/>{name}</dt>
          <dd>{zweck}</dd>
        </div>)}
      </dl>
    </Section>
    {anwendungsfaelle.length > 0 && <Section {...abschnitte[1]}>
      <Listings items={anwendungsfaelle}/>
    </Section>}
    {uebersicht.length > 0 && <Section {...abschnitte[2]}>
      <Listings items={uebersicht}/>
    </Section>}
    <Section {...abschnitte[3]}>
      <Glossary glossar={glossar}/>
    </Section>
  </>
}

function References({entries = []}) {
  return entries.map(({id,name}) => <Jump className="th-link" id={id} key={id}>{name}<Icon type="up"/></Jump>)
}

function Tokens() {
  const items = book.alle('tokens')
  return <>
    <Header label="02  /  Foundations" title="Tokens & Variablen" lead={erklaerung}/>
    <Nav items={items}/>
    {items.map(item => {
      const {id, name, spalten, zeilen} = book.read(item.id)
      return <Section id={id} name={name} key={id}>
        <div className="th-table"><table aria-label={name}>
          <thead><tr>{spalten.map(key => <th scope="col" key={key}>{key}</th>)}</tr></thead>
          <tbody>{zeilen.map(row =>
            <tr key={row.Token}>{spalten.map(field => <td key={field}>{field === 'Token' ? <code>{row.Token}</code> : <>
              {id === 'farben' && field === 'Wert' && CSS.supports('color',row[field]) && <i className="th-chip" style={{backgroundColor:row[field]}}/>}
              {row[field]}</>}</td>)}</tr>)}</tbody>
          {!zeilen.length && <tfoot><tr><td className="th-placeholder" colSpan={spalten.length}>{item.frage}</td></tr></tfoot>}
        </table></div>
      </Section>
    })}
  </>
}

function Rules() {
  const items = book.alle('regeln')
  return <>
    <Header label="02  /  Foundations" title="Gestaltungsregeln"
      lead="Hier steht, wie Elemente zusammenwirken. Die Verwendung einzelner Werte findest du direkt beim jeweiligen Token."/>
    <Nav items={items}/>
    {items.map(item => <Section {...item} key={item.id}>
      <p className="th-question">{item.frage}</p>
      {item.regeln.length ? item.regeln.map((r,i) => <article key={i} className="th-rule">
        <div><h3>{r.text}</h3>{r.grund && <p>{r.grund}</p>}{r.gegenbeispiel && <p><b>Gegenbeispiel</b> · {r.gegenbeispiel}</p>}</div>
        {r.bild && <img loading="lazy" src={r.bild} alt={r.bildtext}/>}
      </article>) : <div className="th-slots"><span>Regel</span><span>Visuelle Referenz</span><span>Begründung oder Gegenbeispiel · optional</span></div>}
      <References entries={book.read(item.id)['verwendet-in']}/>
    </Section>)}
  </>
}

const fields = {
  verwendung: 'Vorschau und Verwendung', aufbau: 'Inhaltsanforderungen und Aufbau',
  eigenschaften: 'Eigenschaften', varianten: 'Varianten und Anpassungen', hinweise: 'Gestaltungsregeln',
  bezuege: 'Verwendete Einträge und Verweise', alternativen: 'Alternativen', beispiel: 'Implementierungsbeispiel',
  'verwendet-in': 'Verwendet in'
}
const slots = {
  verwendung: 'Zeige das gerenderte Ergebnis und erkläre, für welche Aufgabe es geeignet ist.',
  aufbau: 'Beschreibe die benötigten Inhalte und ihre Anordnung. Lass unbekannte Grenzen offen.',
  eigenschaften: 'Welche Inhalte und Eigenschaften lassen sich einzeln einstellen?',
  varianten: 'Welche Ausführungen sind wählbar? Ein Platzhalter wie {{.titel}} nimmt Text auf, {{.variante}} den gewählten Teil der Vorlage.',
  hinweise: 'Halte Besonderheiten dieses Eintrags fest. Verlinke übergreifende Gestaltungsregeln.',
  bezuege: 'Verknüpfe Komponenten, Kompositionen, Gestaltungsregeln und Tokens über ihre IDs.',
  alternativen: 'Verweise auf eine andere Komposition, wenn eine belegte Grenze erreicht ist.',
  beispiel: 'Hinterlege funktionierendes HTML. Daraus entstehen Vorschau und kopierbarer Code.',
  'verwendet-in': 'Hier erscheinen automatisch die Seiten, die diesen Eintrag verwenden.'
}

function Template({type}) {
  const component = type === 'komponenten'
  const { begriffe, beispiel } = book.index.glossar
  const title = component ? 'Komponenten' : 'Kompositionen'
  const items = book.alle(type)
  return <>
    <Header title={title} label={(component ? '03' : '04') + '  /  Seitenvorlage'}
      lead={component ? begriffe.komponente.definition : begriffe.komposition.definition}/>
    {items.length > 0 && <Section id="bestand" name="Einträge"><Listings items={items}/></Section>}
    <Section id="struktur" name="Aufbau einer Seite">
      <p className="th-question">{component
        ? begriffe.variante.beispiel + ' Beide Varianten gehören auf dieselbe Seite.'
        : beispiel.aufbau + ' Ordne vollständige Folien nach ihrer Aussage ein.'} Nutze die Felder, die du belegen kannst.</p>
      <dl className="th-dl">{Object.entries(fields)
        .filter(([key]) => !(component ? ['aufbau','alternativen'] : ['eigenschaften']).includes(key))
        .map(([key,label]) => <div key={key}><dt>{label}</dt><dd>{slots[key]}</dd></div>)}</dl>
    </Section>
    <Section id="gruppen" name="Mögliche Gruppen">
      <ul className="th-groups">{gruppen[type].map(g => <li key={g}>{g.replace('/', '  /  ')}</li>)}</ul>
      <p className="th-question">Eine Gruppe erscheint in der Seitenleiste, sobald sie einen Eintrag enthält.</p>
      <details className="th-note"><summary><Icon type="terminal"/> Leere Datenvorlage <Icon type="down"/></summary>
        <p>Arbeite mit einer Kopie von <code>bibliothek/{type}/_vorlage.json</code>. Der Dateiname der Kopie wird zur stabilen ID.</p>
        <Code value={JSON.stringify(book.read(type).vorlage,null,2)}/>
      </details>
    </Section>
  </>
}

function Code({value}) {
  return <div className="th-code"><Copy label="Code kopieren" value={value}/><pre><code>{value}</code></pre></div>
}
function Entry({id}) {
  const entry = book.read(id), item = book.get(id)
  const html = '<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \u0027none\u0027; img-src data: \u0027self\u0027; style-src \u0027unsafe-inline\u0027">' + entry.beispiel
  return <>
    <Header title={entry.name} label={entry.gruppe.replace('/', ' / ')} lead={entry.verwendung.zweck}/>
    <Section id="verwendung" name="Vorschau">
      <iframe className="th-preview" title={entry.name} sandbox="" srcDoc={html}/>
    </Section>
    {Object.keys(entry.daten).length > 0 && <Section id="daten" name="Beispieldaten">
      <Code value={JSON.stringify(entry.daten, null, 2)}/>
    </Section>}
    {Object.entries(fields).filter(([key]) => key !== 'verwendung' && (entry[key]?.length || key === 'aufbau' && entry.aufbau)).map(([key,name]) =>
      <Section id={key} name={name} key={key}>
        {key === 'beispiel' ? <Code value={entry.beispiel}/> :
          key === 'aufbau' ? <><p>{item.aufbau}</p><dl className="th-dl"><div><dt>Inhalte</dt><dd>{entry.aufbau.inhalte.join(' · ') || 'Offen'}</dd></div>
            <div><dt>Grenzen</dt><dd>{entry.aufbau.grenzen.join(' · ') || 'Offen'}</dd></div></dl></> :
          typeof entry[key][0] === 'string' ? <ul>{entry[key].map(v => <li key={v}>{v}</li>)}</ul> : <References entries={entry[key]}/>}
      </Section>)}
  </>
}

export function Page({id}) {
  return <main className="thea sb-unstyled" lang="de" key={id}>
    {id === 'index' ? <Home/> : id === 'tokens' ? <Tokens/> : id === 'regeln' ? <Rules/> :
      Object.hasOwn(gruppen, id) ? <Template type={id}/> : <Entry id={id}/>}
  </main>
}
