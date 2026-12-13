import React from 'react'

export function Icon({ type }) {
  const shape = {
    up: <path d="M5 12h14m-6-6 6 6-6 6"/>,
    arrow: <path d="M6 18 18 6M6.5 6H18v11.5"/>,
    down: <path d="m6 9 6 6 6-6"/>,
    copy: <><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V3H4v12h1"/></>,
    check: <path d="m4 12 5 5 11-11"/>,
    terminal: <><path d="m4 6 6 6-6 6M12 18h8"/></>,
    tokens: <>
      <circle cx="7" cy="8" r="5.5" fill="var(--accent)" stroke="none"/>
      <circle cx="15.5" cy="8" r="5.5"/>
      <circle cx="11.25" cy="15.5" r="5.5"/>
    </>,
    regeln: <>
      <rect x="4" y="5" width="16" height="15" rx="1"/>
      <path d="M12 13h5m-5 3h3"/>
      <path d="M1 9h22M8 1v22" stroke="var(--accent)" strokeWidth="1.5"/>
    </>,
    komponenten: <>
      <path d="M2 2h8v8H2zM2 14h8v8H2zM14 14h8v8h-8z"/>
      <circle cx="18" cy="6" r="4.5" fill="var(--accent)" stroke="none"/>
    </>,
    kompositionen: <>
      <rect x="1" y="4" width="22" height="16" rx="1"/>
      <path d="M1 9h22M11 9v11m3-7h6m-6 3h4"/>
      <path d="M4 12h4v5H4z" fill="var(--accent)" stroke="none"/>
    </>,
  }[type]
  return <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{shape}</svg>
}
