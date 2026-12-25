// src/pages/Couverture.jsx
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { IMAGE_COUVERTURE } from '../utils/theme'

function Couverture() {
  const [photoAbsente, setPhotoAbsente] = useState(false)

  return (
    <div className="couverture">
      <div className="conteneur couverture-grille">
        <div>
          <span className="badge">BOSSA'A Rebecca — Développeuse Web</span>
          <h1>Rebecca <span>App</span></h1>
          <p className="intro">
            Une application multi-pages construite avec React pour pratiquer les hooks,
            la gestion d'état et les appels API : une todo list, une météo, un générateur
            de blagues et une page de présentation.
          </p>
          <div className="hero-cta">
            <Link to="/accueil-app" className="btn btn-turquoise">Commencer →</Link>
            <Link to="/apropos" className="btn btn-contour">Qui suis-je ?</Link>
          </div>
        </div>

        {!photoAbsente && (
          <div className="carte flotte-lent photo-couverture">
            <img
              src={IMAGE_COUVERTURE}
              alt="Poste de travail de développeuse"
              onError={() => setPhotoAbsente(true)}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default Couverture
