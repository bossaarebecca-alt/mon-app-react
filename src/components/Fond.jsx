import { useState } from 'react'
import { IMAGE_FOND_PAGE } from '../utils/theme'

// Arrière-plan : photo + voile bleu marine + lueurs qui brillent + étoiles qui scintillent
const etoiles = Array.from({ length: 45 }, (_, i) => ({
  top: (i * 37 + 11) % 100,
  left: (i * 53 + 7) % 100,
  delai: (i % 7) * 0.45,
  duree: 2 + (i % 5) * 0.7,
}))

function Fond() {
  const [photo, setPhoto] = useState('attente') // 'attente' | 'ok' | 'absente'

  return (
    <div className="fond">
      {photo !== 'absente' && (
        <img
          src={IMAGE_FOND_PAGE}
          alt=""
          className={'fond-photo' + (photo === 'ok' ? ' visible' : '')}
          onLoad={() => setPhoto('ok')}
          onError={() => setPhoto('absente')}
        />
      )}
      {photo === 'ok' && <div className="fond-voile" />}
      <div className="lueur l1" />
      <div className="lueur l2" />
      <div className="lueur l3" />
      {etoiles.map((e, i) => (
        <div
          key={i}
          className="etoile"
          style={{ top: e.top + '%', left: e.left + '%', animationDelay: e.delai + 's', animationDuration: e.duree + 's' }}
        />
      ))}
    </div>
  )
}

export default Fond
