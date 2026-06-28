// src/pages/APropos.jsx
import { STYLE_FOND_PAGE, STYLE_HERO_IMAGE, POLICE_TITRE } from '../utils/theme'

const competences = [
  { nom: 'HTML', emoji: '📄' },
  { nom: 'CSS', emoji: '🎨' },
  { nom: 'JavaScript', emoji: '⚡' },
  { nom: 'React', emoji: '⚛️' },
  { nom: 'Git', emoji: '🌿' },
  { nom: 'GitHub', emoji: '🐙' },
]

function APropos() {
  return (
    <div style={STYLE_FOND_PAGE}>

      {/* Header */}
      <div style={{ ...STYLE_HERO_IMAGE, padding: '3.5rem 2rem', textAlign: 'center', color: 'white' }}>
        <div style={{ fontSize: '2.6rem', marginBottom: '0.5rem' }}>👩‍💻</div>
        <h1 style={{ fontFamily: POLICE_TITRE, fontSize: '1.9rem', fontWeight: 800, margin: 0 }}>
          À propos
        </h1>
      </div>

      <div style={{ maxWidth: '560px', margin: '0 auto', padding: '2.2rem 1.5rem' }}>
        <div style={{
          background: 'white',
          borderRadius: '14px',
          padding: '2.2rem',
          boxShadow: '0 1px 3px rgba(0,0,0,0.06), 0 6px 18px rgba(0,0,0,0.06)'
        }}>
          <p style={{ color: '#555566', lineHeight: '1.75', fontSize: '1rem', margin: '0 0 1.6rem' }}>
            Je suis Rebecca, développeuse web en apprentissage à Lomé, au Togo.
            J'ai appris Git, GitHub, HTML, CSS, JavaScript et React en construisant
            des projets concrets comme celui-ci.
          </p>

          <h3 style={{
            fontFamily: POLICE_TITRE,
            fontSize: '0.92rem',
            fontWeight: 700,
            color: '#9999aa',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            margin: '0 0 1rem'
          }}>
            Compétences
          </h3>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {competences.map(comp => (
              <span key={comp.nom} style={{
                background: '#FCE8F3',
                color: '#E91E8C',
                padding: '8px 16px',
                borderRadius: '20px',
                fontSize: '0.88rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}>
                <span>{comp.emoji}</span> {comp.nom}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default APropos
