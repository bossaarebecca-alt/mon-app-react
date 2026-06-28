// src/pages/TodoList.jsx
import { useState } from 'react'
import { STYLE_FOND_PAGE, STYLE_HERO_IMAGE, POLICE_TITRE } from '../utils/theme'

function TodoList() {
  const [taches, setTaches] = useState([
    { id: 1, texte: 'Apprendre Git', fait: true },
    { id: 2, texte: 'Créer une page web', fait: true },
    { id: 3, texte: 'Apprendre React', fait: false },
  ])
  const [nouvelle, setNouvelle] = useState('')

  function ajouterTache() {
    if (nouvelle.trim() === '') return
    setTaches([...taches, { id: Date.now(), texte: nouvelle, fait: false }])
    setNouvelle('')
  }

  function toggleTache(id) {
    setTaches(taches.map(t =>
      t.id === id ? { ...t, fait: !t.fait } : t
    ))
  }

  function supprimerTache(id) {
    setTaches(taches.filter(t => t.id !== id))
  }

  const nombreFaites = taches.filter(t => t.fait).length
  const progression = taches.length > 0 ? Math.round((nombreFaites / taches.length) * 100) : 0

  return (
    <div style={STYLE_FOND_PAGE}>

      {/* Header */}
      <div style={{ ...STYLE_HERO_IMAGE, padding: '3.5rem 2rem', textAlign: 'center', color: 'white' }}>
        <div style={{ fontSize: '2.6rem', marginBottom: '0.5rem' }}>✅</div>
        <h1 style={{ fontFamily: POLICE_TITRE, fontSize: '1.9rem', fontWeight: 800, margin: 0 }}>
          Ma Todo List
        </h1>
      </div>

      <div style={{ maxWidth: '520px', margin: '0 auto', padding: '2.2rem 1.5rem' }}>

        {/* Carte principale */}
        <div style={{
          background: 'white',
          borderRadius: '14px',
          padding: '1.8rem',
          boxShadow: '0 1px 3px rgba(0,0,0,0.06), 0 6px 18px rgba(0,0,0,0.06)'
        }}>

          {/* Barre de progression */}
          {taches.length > 0 && (
            <div style={{ marginBottom: '1.4rem' }}>
              <div style={{
                height: '8px',
                background: '#f0f0f5',
                borderRadius: '10px',
                overflow: 'hidden'
              }}>
                <div style={{
                  height: '100%',
                  width: `${progression}%`,
                  background: 'linear-gradient(90deg, #E91E8C, #6C3FC5)',
                  borderRadius: '10px',
                  transition: 'width 0.3s ease'
                }} />
              </div>
              <p style={{ textAlign: 'right', color: '#9999aa', fontSize: '0.8rem', margin: '6px 0 0' }}>
                {nombreFaites} / {taches.length} tâches complétées
              </p>
            </div>
          )}

          {/* Ajout de tâche */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '1.4rem' }}>
            <input
              type="text"
              value={nouvelle}
              onChange={(e) => setNouvelle(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && ajouterTache()}
              placeholder="Nouvelle tâche..."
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
            <button onClick={ajouterTache} style={{
              padding: '11px 22px',
              borderRadius: '8px',
              border: 'none',
              background: 'linear-gradient(135deg, #E91E8C, #6C3FC5)',
              color: 'white',
              cursor: 'pointer',
              fontWeight: 700,
              fontSize: '1.1rem'
            }}>
              +
            </button>
          </div>

          {/* Liste des tâches */}
          {taches.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#aaaab8', fontSize: '0.9rem', padding: '1.5rem 0' }}>
              Aucune tâche pour le moment. Ajoute la première !
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {taches.map(tache => (
                <div key={tache.id} style={{
                  background: tache.fait ? '#fafafd' : 'white',
                  border: '1px solid #f0f0f5',
                  borderRadius: '10px',
                  padding: '12px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  transition: 'opacity 0.2s ease'
                }}>
                  <input
                    type="checkbox"
                    checked={tache.fait}
                    onChange={() => toggleTache(tache.id)}
                    style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: '#E91E8C' }}
                  />
                  <span style={{
                    flex: 1,
                    fontSize: '0.92rem',
                    color: tache.fait ? '#bbbbc8' : '#333344',
                    textDecoration: tache.fait ? 'line-through' : 'none'
                  }}>
                    {tache.texte}
                  </span>
                  <button onClick={() => supprimerTache(tache.id)} style={{
                    background: 'none',
                    border: 'none',
                    color: '#cccdd6',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    padding: '2px'
                  }}>
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default TodoList
