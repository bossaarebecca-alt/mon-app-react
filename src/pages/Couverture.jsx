// src/pages/Couverture.jsx
import { Link } from 'react-router-dom'
import { STYLE_FOND_PAGE, POLICE_TITRE } from '../utils/theme'

function Couverture() {
  return (
    <div style={{
      ...STYLE_FOND_PAGE,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem'
    }}>
      <div style={{
        maxWidth: '980px',
        width: '100%',
        display: 'grid',
        gridTemplateColumns: '1.1fr 0.9fr',
        gap: '3rem',
        alignItems: 'center'
      }}
      className="couverture-grille"
      >
        {/* Colonne texte */}
        <div style={{ color: 'white' }}>
          <span style={{
            display: 'inline-block',
            fontSize: '0.78rem',
            fontWeight: 600,
            letterSpacing: '1.2px',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.65)',
            marginBottom: '1.2rem'
          }}>
            Rebecca Bossa — Développeuse Web
          </span>

          <h1 style={{
            fontFamily: POLICE_TITRE,
            fontSize: '2.8rem',
            fontWeight: 800,
            margin: '0 0 1rem',
            letterSpacing: '-0.5px',
            lineHeight: '1.15'
          }}>
            Rebecca App
          </h1>

          <p style={{
            fontSize: '1.05rem',
            opacity: 0.85,
            lineHeight: '1.7',
            margin: '0 0 2.4rem'
          }}>
            Une application multi-pages construite avec React pour pratiquer les hooks,
            la gestion d'état et les appels API : une todo list, une météo, un générateur
            de blagues et une page de présentation.
          </p>

          <Link to="/accueil-app" style={{
            display: 'inline-block',
            background: 'linear-gradient(135deg, #E91E8C, #6C3FC5)',
            color: 'white',
            textDecoration: 'none',
            padding: '15px 36px',
            borderRadius: '30px',
            fontWeight: 700,
            fontSize: '1rem',
            boxShadow: '0 8px 24px rgba(233,30,140,0.35)',
            transition: 'transform 0.15s ease'
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            Commencer →
          </Link>
        </div>

        {/* Colonne photo : setup d'ordinateur (libre de droits, Pexels) */}
        <div style={{
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 20px 50px rgba(0,0,0,0.35)',
          border: '4px solid rgba(255,255,255,0.15)'
        }}>
          <img
            src="https://images.pexels.com/photos/31198914/pexels-photo-31198914/free-photo-of-modern-workspace-with-laptop-and-monitor-setup.jpeg?auto=compress&w=900&h=1125&dpr=1"
            alt="Poste de travail de développeuse"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
              aspectRatio: '4 / 5'
            }}
          />
        </div>
      </div>

      {/* Empile les colonnes sur petit écran */}
      <style>{`
        @media (max-width: 760px) {
          .couverture-grille {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
        }
      `}</style>
    </div>
  )
}

export default Couverture
