// Icônes SVG (à la place des emojis) pour un rendu plus professionnel
const t = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }

const chemins = {
  todo: <><rect x="4" y="4" width="16" height="16" rx="3" {...t} /><path d="M8.5 12.5l2.5 2.5 4.5-5" {...t} /></>,
  meteo: <><circle cx="9" cy="9" r="3.2" {...t} /><path d="M9 2.8v1.4M2.8 9h1.4M4.6 4.6l1 1M13.4 4.6l-1 1" {...t} /><path d="M8 20h9a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 8 13.5 3.3 3.3 0 0 0 8 20z" {...t} /></>,
  blague: <><circle cx="12" cy="12" r="9" {...t} /><path d="M8 14.5a5 5 0 0 0 8 0M9 9.5h.01M15 9.5h.01" {...t} /></>,
  profil: <><circle cx="12" cy="8" r="4" {...t} /><path d="M4 21a8 8 0 0 1 16 0" {...t} /></>,
  etat: <><path d="M4 7h10M4 12h16M4 17h7" {...t} /><circle cx="18" cy="7" r="2" {...t} /></>,
  api: <><path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" {...t} /></>,
  recherche: <><circle cx="11" cy="11" r="7" {...t} /><path d="M21 21l-4.3-4.3" {...t} /></>,
  soleil: <><circle cx="12" cy="12" r="4.5" {...t} /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" {...t} /></>,
  nuage: <path d="M7 19h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 12.5 3.3 3.3 0 0 0 7 19z" {...t} />,
  pluie: <><path d="M7 15h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 8.5 3.3 3.3 0 0 0 7 15z" {...t} /><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3" {...t} /></>,
  mixte: <><circle cx="8" cy="8" r="3" {...t} /><path d="M8 2v1.2M2 8h1.2M3.8 3.8l.9.9M12.2 3.8l-.9.9" {...t} /><path d="M9 20h8a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 8 13.5 3.3 3.3 0 0 0 9 20z" {...t} /></>,
  vent: <path d="M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h8a2.5 2.5 0 1 1-2.5 2.5" {...t} />,
  actualiser: <><path d="M20 11a8 8 0 1 0-2.3 5.7" {...t} /><path d="M20 4v7h-7" {...t} /></>,
  poubelle: <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" {...t} />,
}

function Icone({ nom, className = '' }) {
  return <svg viewBox="0 0 24 24" className={'icone-svg ' + className}>{chemins[nom]}</svg>
}

export default Icone
