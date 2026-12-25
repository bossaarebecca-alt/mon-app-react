// src/pages/Meteo.jsx
import { useState } from 'react'
import EnTete from '../components/EnTete'
import Icone from '../components/Icones'
import Pied from '../components/Pied'
import { ambianceMeteo } from '../utils/theme'

// Données d'exemple. « noms » : les mots que l'on peut taper pour trouver la ville
// (sans accents ni espaces : « Lomé », « lome » et « Togo » trouvent tous Lomé).
const villes = [
  { ville: 'Lomé', noms: ['lome', 'togo'], temp: '32°C', condition: 'Ensoleillé' },
  { ville: "N'Djamena", noms: ['ndjamena', 'tchad', 'chad'], temp: '36°C', condition: 'Ensoleillé' },
  { ville: 'Abidjan', noms: ['abidjan', 'cotedivoire'], temp: '31°C', condition: 'Partiellement nuageux' },
  { ville: 'Accra', noms: ['accra', 'ghana'], temp: '30°C', condition: 'Nuageux' },
  { ville: 'Paris', noms: ['paris', 'france'], temp: '18°C', condition: 'Nuageux' },
  { ville: 'Londres', noms: ['londres', 'london'], temp: '12°C', condition: 'Pluvieux' },
  { ville: 'Tokyo', noms: ['tokyo', 'japon'], temp: '22°C', condition: 'Partiellement nuageux' },
  { ville: 'New York', noms: ['newyork', 'nyc'], temp: '15°C', condition: 'Venteux' },
]

// Met le texte en minuscules, enlève les accents, les espaces et les apostrophes
function normaliser(texte) {
  return texte
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z]/g, '')
}

function Meteo() {
  const [recherche, setRecherche] = useState('')
  const [meteo, setMeteo] = useState(null)
  const [erreur, setErreur] = useState('')

  function chercherMeteo(texte = recherche) {
    const cle = normaliser(texte)
    const resultat = villes.find(v => v.noms.includes(cle))
    if (resultat) {
      setMeteo(resultat)
      setErreur('')
    } else {
      setMeteo(null)
      setErreur("Ville non trouvée. Essaie : Lomé, N'Djamena (Tchad), Abidjan, Accra, Paris, Londres, Tokyo, New York")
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
              placeholder="Tape une ville ou un pays..."
              className="champ"
            />
            <button onClick={() => chercherMeteo()} className="btn btn-turquoise">Chercher</button>
          </div>

          <div className="filtres">
            {villes.map(v => (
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
