// src/pages/Blagues.jsx
import { useState, useEffect } from 'react'
import EnTete from '../components/EnTete'
import Icone from '../components/Icones'
import Pied from '../components/Pied'

function Blagues() {
  const [blague, setBlague] = useState(null)
  const [chargement, setChargement] = useState(true)

  // Appel à l'API : les états sont mis à jour une fois la réponse reçue
  function recupererBlague() {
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

  function chargerBlague() {
    setChargement(true)
    recupererBlague()
  }

  useEffect(() => {
    recupererBlague()
  }, [])

  return (
    <div>
      <EnTete icone="blague" titre="Blague du jour" texte="Une blague aléatoire à chaque clic, fournie par une API publique." />

      <div className="page">
        <div className="conteneur etroit centre-texte">
          <div className="carte blague-carte flotte-lent">
            {chargement ? (
              <p className="desc">Chargement d'une blague...</p>
            ) : (
              <>
                <p className="blague-setup">{blague?.setup}</p>
                <p className="blague-chute">{blague?.punchline}</p>
              </>
            )}
          </div>

          <button onClick={chargerBlague} className="btn btn-turquoise bouton-icone">
            <Icone nom="actualiser" /> Nouvelle blague
          </button>

          <p className="note">Les blagues sont en anglais : elles viennent de official-joke-api.</p>
        </div>
      </div>

      <Pied />
    </div>
  )
}

export default Blagues
