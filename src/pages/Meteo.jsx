// src/pages/Meteo.jsx
import { useState } from 'react'
import { STYLE_FOND_PAGE, STYLE_HERO_IMAGE, POLICE_TITRE, ambianceMeteo } from '../utils/theme'

const meteoVilles = {
  paris: { ville: 'Paris', temp: '18°C', condition: 'Nuageux', emoji: '☁️' },
  lome: { ville: 'Lomé', temp: '32°C', condition: 'Ensoleillé', emoji: '☀️' },
  london: { ville: 'Londres', temp: '12°C', condition: 'Pluvieux', emoji: '🌧️' },
  tokyo: { ville: 'Tokyo', temp: '22°C', condition: 'Partiellement nuageux', emoji: '⛅' },
  newyork: { ville: 'New York', temp: '15°C', condition: 'Venteux', emoji: '💨' },
}

function Meteo() {
  const [recherche, setRecherche] = useState('')
  const [meteo, setMeteo] = useState(null)
  const [erreur, setErreur] = useState('')

  function chercherMeteo() {
    const cle = recherche.toLowerCase().replace(/\s/g, '')
    const resultat = meteoVilles[cle]
    if (resultat) {
      setMeteo(resultat)
      setErreur('')
    } else {
      setMeteo(null)
      setErreur('Ville non trouvée. Essaie : Paris, Lomé, Londres, Tokyo, New York')
    }
  }

  const ambiance = meteo ? ambianceMeteo(meteo.condition) : null

  return (
    <div style={STYLE_FOND_PAGE}>

      {/* Header */}
      <div style={{ ...STYLE_HERO_IMAGE, padding: '3.5rem 2rem', textAlign: 'center', color: 'white' }}>
        <div style={{ fontSize: '2.6rem', marginBottom: '0.5rem' }}>🌤️</div>
        <h1 style={{ fontFamily: POLICE_TITRE, fontSize: '1.9rem', fontWeight: 800, margin: 0 }}>
          Météo
        </h1>
      </div>

      <div style={{ maxWidth: '460px', margin: '0 auto', padding: '2.2rem 1.5rem', textAlign: 'center' }}>

        <div style={{ display: 'flex', gap: '8px', marginBottom: '1.5rem' }}>
          <input
            type="text"
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && chercherMeteo()}
            placeholder="Tape une ville..."
            style={{
              flex: 1,
              padding: '11px 15px',
              borderRadius: '8px',
              border: '1px solid #e5e5ec',
              fontSize: '0.92rem',
              outline: 'none',
              fontFamily: 'inherit'
            }}
          />
          <button onClick={chercherMeteo} style={{
            padding: '11px 22px',
            borderRadius: '8px',
            border: 'none',
            background: 'linear-gradient(135deg, #E91E8C, #6C3FC5)',
            color: 'white',
            cursor: 'pointer',
            fontWeight: 700,
            fontSize: '0.9rem'
          }}>
            Chercher
          </button>
        </div>

        {erreur && (
          <p style={{
            color: '#E91E8C',
            fontSize: '0.88rem',
            background: 'rgba(255,255,255,0.9)',
            padding: '10px 16px',
            borderRadius: '8px'
          }}>
            {erreur}
          </p>
        )}

        {meteo && (
          <div style={{
            background: ambiance.fond,
            borderRadius: '16px',
            padding: '2.2rem',
            boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
            border: `2px solid ${ambiance.couleur}22`
          }}>
            <div style={{ fontSize: '4rem' }}>{meteo.emoji}</div>
            <h2 style={{ fontFamily: POLICE_TITRE, color: '#1a1a2e', margin: '0.5rem 0', fontSize: '1.3rem' }}>
              {meteo.ville}
            </h2>
            <p style={{ fontSize: '3rem', fontWeight: 800, color: ambiance.couleur, margin: 0, fontFamily: POLICE_TITRE }}>
              {meteo.temp}
            </p>
            <p style={{ color: '#787888', marginTop: '0.5rem', fontWeight: 600 }}>
              {meteo.condition}
            </p>
          </div>
        )}

        {!meteo && !erreur && (
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.88rem' }}>
            Essaie : Paris, Lomé, Londres, Tokyo ou New York
          </p>
        )}
      </div>
    </div>
  )
}

export default Meteo
