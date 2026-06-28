// src/components/Navbar.jsx
import { Link } from 'react-router-dom'
import { DEGRADE_PRINCIPAL, POLICE_TITRE } from '../utils/theme'

function Navbar() {
  return (
    <nav style={{
      background: DEGRADE_PRINCIPAL,
      padding: '1rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '12px',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      boxShadow: '0 2px 12px rgba(0,0,0,0.12)'
    }}>
      <Link to="/" style={{
        color: 'white',
        textDecoration: 'none',
        fontFamily: POLICE_TITRE,
        fontWeight: 700,
        fontSize: '1.15rem',
        letterSpacing: '-0.3px'
      }}>
        Rebecca App
      </Link>
      <div style={{ display: 'flex', gap: '1.3rem', flexWrap: 'wrap' }}>
        <Link to="/accueil-app" style={{ color: 'white', textDecoration: 'none', fontSize: '0.92rem', fontWeight: 500 }}>Accueil</Link>
        <Link to="/todo" style={{ color: 'white', textDecoration: 'none', fontSize: '0.92rem', fontWeight: 500 }}>Todo List</Link>
        <Link to="/meteo" style={{ color: 'white', textDecoration: 'none', fontSize: '0.92rem', fontWeight: 500 }}>Météo</Link>
        <Link to="/blagues" style={{ color: 'white', textDecoration: 'none', fontSize: '0.92rem', fontWeight: 500 }}>Blagues</Link>
        <Link to="/apropos" style={{ color: 'white', textDecoration: 'none', fontSize: '0.92rem', fontWeight: 500 }}>À propos</Link>
      </div>
    </nav>
  )
}

export default Navbar
