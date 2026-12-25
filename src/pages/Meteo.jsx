// src/pages/Meteo.jsx
import { useState } from 'react'
import EnTete from '../components/EnTete'
import Icone from '../components/Icones'
import Pied from '../components/Pied'
import { ambianceMeteo } from '../utils/theme'

const meteoVilles = {
  paris: { ville: 'Paris', temp: '18°C', condition: 'Nuageux' },
  lome: { ville: 'Lomé', temp: '32°C', condition: 'Ensoleillé' },
  london: { ville: 'Londres', temp: '12°C', condition: 'Pluvieux' },
  tokyo: { ville: 'Tokyo', temp: '22°C', condition: 'Partiellement nuageux' },
  newyork: { ville: 'New York', temp: '15°C', condition: 'Venteux' },
}

function Meteo() {
  const [recherche, setRecherche] = useState('')
  const [meteo, setMeteo] = useState(null)
  const [erreur, setErreur] = useState('')

  function chercherMeteo(texte = recherche) {
    const cle = texte.toLowerCase().replace(/\s/g, '')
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
    <div>
      <EnTete icone="meteo" titre="Météo" texte="Choisis une ville pour voir sa météo (données d'exemple)." />

      <div className="page">
        <div className="conteneur etroit">

          <div className="ligne-ajout">
            <input
              type="text"
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && chercherMeteo()}
              placeholder="Tape une ville..."
              className="champ"
            />
            <button onClick={() => chercherMeteo()} className="btn btn-turquoise">Chercher</button>
          </div>

          <div className="filtres">
            {Object.values(meteoVilles).map(v => (
              <button
                key={v.ville}
                className={'filtre' + (meteo?.ville === v.ville ? ' actif' : '')}
                onClick={() => { setRecherche(v.ville); chercherMeteo(v.ville) }}
              >
                {v.ville}
              </button>
            ))}
          </div>

          {erreur && <div className="erreur">{erreur}</div>}

          {meteo && (
            <div className="carte meteo-carte flotte-lent" style={{ '--accent': ambiance.couleur }}>
              <div className="meteo-icone"><Icone nom={ambiance.icone} /></div>
              <h2>{meteo.ville}</h2>
              <p className="meteo-temp">{meteo.temp}</p>
              <p className="meteo-condition">{meteo.condition}</p>
            </div>
          )}

          {!meteo && !erreur && (
            <p className="indice">Clique sur une ville ou tape son nom.</p>
          )}

          <p className="note">Les données météo de cette page sont des exemples, pas des mesures en temps réel.</p>
        </div>
      </div>

      <Pied />
    </div>
  )
}

export default Meteo
