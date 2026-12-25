// src/pages/TodoList.jsx
import { useState } from 'react'
import EnTete from '../components/EnTete'
import Icone from '../components/Icones'
import Pied from '../components/Pied'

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
    <div>
      <EnTete icone="todo" titre="Ma Todo List" texte="Ajoute tes tâches et coche-les au fur et à mesure." />

      <div className="page">
        <div className="conteneur etroit">
          <div className="carte">

            {taches.length > 0 && (
              <div className="progression-bloc">
                <div className="barre"><div className="barre-remplie" style={{ width: `${progression}%` }} /></div>
                <p>{nombreFaites} / {taches.length} tâches complétées ({progression} %)</p>
              </div>
            )}

            <div className="ligne-ajout">
              <input
                type="text"
                value={nouvelle}
                onChange={(e) => setNouvelle(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && ajouterTache()}
                placeholder="Nouvelle tâche..."
                className="champ"
              />
              <button onClick={ajouterTache} className="btn btn-turquoise" aria-label="Ajouter la tâche">+</button>
            </div>

            {taches.length === 0 ? (
              <p className="vide">Aucune tâche pour le moment. Ajoute la première !</p>
            ) : (
              <div className="liste-taches">
                {taches.map(tache => (
                  <div key={tache.id} className={'tache' + (tache.fait ? ' fait' : '')}>
                    <input
                      type="checkbox"
                      checked={tache.fait}
                      onChange={() => toggleTache(tache.id)}
                    />
                    <span>{tache.texte}</span>
                    <button onClick={() => supprimerTache(tache.id)} className="supprimer" aria-label="Supprimer la tâche">
                      <Icone nom="poubelle" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Pied />
    </div>
  )
}

export default TodoList
