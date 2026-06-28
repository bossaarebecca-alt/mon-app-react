// src/pages/Blagues.jsx
import { useState, useEffect } from 'react'
import { STYLE_FOND_PAGE, STYLE_HERO_IMAGE, POLICE_TITRE } from '../utils/theme'

function Blagues() {
  const [blague, setBlague] = useState(null)
  const [chargement, setChargement] = useState(true)

  function chargerBlague() {
    setChargement(true)
    fetch('https://official-joke-api.appspot.com/random_joke')
      .then(res => res.json())
      .then(data => {
        setBlague(data)
        setChargement(false)
      })
      .catch(() => {
        setBlague({ setup: 'Impossible de charger une blague.', punchline: '' })
        setChargement(false)
      })
  }

  useEffect(() => {
    chargerBlague()
  }, [])

  return (
    <div style={STYLE_FOND_PAGE}>

      {/* Header */}
      <div style={{ ...STYLE_HERO_IMAGE, padding: '3.5rem 2rem', textAlign: 'center', color: 'white' }}>
        <div style={{ fontSize: '2.6rem', marginBottom: '0.5rem' }}>😂</div>
        <h1 style={{ fontFamily: POLICE_TITRE, fontSize: '1.9rem', fontWeight: 800, margin: 0 }}>
          Blague du jour
        </h1>
      </div>

      <div style={{ maxWidth: '560px', margin: '0 auto', padding: '2.2rem 1.5rem', textAlign: 'center' }}>

        <div style={{
          background: 'white',
          borderRadius: '14px',
          padding: '2.2rem',
          boxShadow: '0 1px 3px rgba(0,0,0,0.06), 0 6px 18px rgba(0,0,0,0.06)',
          marginBottom: '1.6rem',
          minHeight: '120px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center'
        }}>
          {chargement ? (
            <p style={{ color: '#aaaab8', fontSize: '1rem' }}>Chargement d'une blague...</p>
          ) : (
            <>
              <p style={{ fontSize: '1.08rem', color: '#333344', marginBottom: '1rem', lineHeight: '1.5' }}>
                {blague?.setup}
              </p>
              <p style={{ fontSize: '1.2rem', color: '#E91E8C', fontWeight: 700, margin: 0 }}>
                {blague?.punchline}
              </p>
            </>
          )}
        </div>

        <button onClick={chargerBlague} style={{
          background: 'linear-gradient(135deg, #E91E8C, #6C3FC5)',
          color: 'white',
          border: 'none',
          padding: '13px 30px',
          borderRadius: '25px',
          cursor: 'pointer',
          fontSize: '0.95rem',
          fontWeight: 700,
          boxShadow: '0 4px 14px rgba(233,30,140,0.3)'
        }}>
          🔁 Nouvelle blague
        </button>
      </div>
    </div>
  )
}

export default Blagues
