// src/pages/Accueil.jsx
import { Link } from 'react-router-dom'
import { STYLE_FOND_PAGE, STYLE_HERO_IMAGE, POLICE_TITRE } from '../utils/theme'

const sections = [
  { to: '/todo', emoji: '✅', titre: 'Todo List', description: 'Gère tes tâches : ajoute, complète, supprime.' },
  { to: '/meteo', emoji: '🌤️', titre: 'Météo', description: 'Consulte la météo de plusieurs villes du monde.' },
  { to: '/blagues', emoji: '😂', titre: 'Blagues', description: 'Une blague aléatoire à chaque clic, via une vraie API.' },
  { to: '/apropos', emoji: '👩‍💻', titre: 'À propos', description: 'Qui je suis et les compétences que j\'ai acquises.' },
]

function Accueil() {
  return (
    <div style={STYLE_FOND_PAGE}>

      {/* Hero */}
      <div style={{
        ...STYLE_HERO_IMAGE,
        padding: '4.5rem 2rem',
        textAlign: 'center',
        color: 'white'
      }}>
        <span style={{
          display: 'inline-block',
          fontSize: '0.78rem',
          fontWeight: 600,
          letterSpacing: '1.2px',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.75)',
          marginBottom: '0.9rem'
        }}>
          Application multi-pages React
        </span>
        <h1 style={{
          fontFamily: POLICE_TITRE,
          fontSize: '2.4rem',
          fontWeight: 800,
          margin: '0 0 0.8rem',
          letterSpacing: '-0.5px'
        }}>
          Bienvenue sur mon app !
        </h1>
        <p style={{ fontSize: '1.02rem', opacity: 0.9, margin: 0 }}>
          Quatre petits outils, construits pour pratiquer React : hooks, état, et appels API.
        </p>
      </div>

      {/* Grille des sections */}
      <div style={{ maxWidth: '880px', margin: '0 auto', padding: '2.5rem 1.5rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.4rem'
        }}>
          {sections.map(section => (
            <Link
              key={section.to}
              to={section.to}
              style={{
                textDecoration: 'none',
                background: 'white',
                borderRadius: '14px',
                padding: '1.8rem',
                boxShadow: '0 1px 3px rgba(0,0,0,0.06), 0 4px 14px rgba(0,0,0,0.06)',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                display: 'block'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.08), 0 12px 28px rgba(0,0,0,0.10)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.06), 0 4px 14px rgba(0,0,0,0.06)'
              }}
            >
              <div style={{ fontSize: '2.2rem', marginBottom: '0.7rem' }}>{section.emoji}</div>
              <h2 style={{
                fontFamily: POLICE_TITRE,
                fontSize: '1.1rem',
                fontWeight: 700,
                color: '#1a1a2e',
                margin: '0 0 0.5rem'
              }}>
                {section.titre}
              </h2>
              <p style={{ color: '#787888', fontSize: '0.88rem', lineHeight: '1.5', margin: 0 }}>
                {section.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Accueil
