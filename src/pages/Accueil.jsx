// src/pages/Accueil.jsx
import { Link } from 'react-router-dom'
import Icone from '../components/Icones'
import Pied from '../components/Pied'

const outils = [
  { to: '/todo', icone: 'todo', titre: 'Todo List', description: 'Ajoute, complète et supprime tes tâches, avec une barre de progression.' },
  { to: '/meteo', icone: 'meteo', titre: 'Météo', description: 'Consulte la météo de plusieurs villes (données d\'exemple).' },
  { to: '/blagues', icone: 'blague', titre: 'Blagues', description: 'Une blague aléatoire à chaque clic, via une vraie API publique.' },
  { to: '/apropos', icone: 'profil', titre: 'À propos', description: 'Qui je suis et les compétences que j\'ai acquises.' },
]

const apprentissages = [
  { to: '/todo', icone: 'etat', titre: 'Gérer un état avec useState', desc: 'La Todo List garde les tâches en mémoire et met l\'écran à jour à chaque action.' },
  { to: '/blagues', icone: 'api', titre: 'Appeler une API', desc: 'Les blagues arrivent d\'un service externe grâce à fetch et au hook useEffect.' },
  { to: '/meteo', icone: 'recherche', titre: 'Rechercher et afficher', desc: 'La météo traite une recherche et affiche un résultat ou un message d\'erreur.' },
]

function Accueil() {
  return (
    <div>
      {/* ===== Bienvenue ===== */}
      <header className="hero">
        <div className="conteneur hero-grille">
          <div>
            <span className="badge">Bienvenue</span>
            <h1>Bienvenue sur <span>Rebecca App</span></h1>
            <p className="intro">
              Quatre petits outils construits pour pratiquer React : une liste de tâches,
              une météo, un générateur de blagues et une page de présentation.
              Choisis un outil pour commencer.
            </p>
            <div className="hero-cta">
              <a href="#outils" className="btn btn-turquoise">Découvrir les outils</a>
              <Link to="/apropos" className="btn btn-contour">À propos de moi</Link>
            </div>
          </div>

          <div className="mini-stats">
            <div className="carte flotte stat-carte">
              <div className="stat-num">4</div>
              <div className="stat-label">outils</div>
            </div>
            <div className="carte flotte stat-carte">
              <div className="stat-num">1</div>
              <div className="stat-label">API publique (blagues)</div>
            </div>
            <div className="carte flotte stat-carte">
              <div className="stat-num">React 19</div>
              <div className="stat-label">avec React Router</div>
            </div>
          </div>
        </div>
      </header>

      {/* ===== Présentation ===== */}
      <section className="section">
        <div className="conteneur">
          <p className="section-etiquette">À PROPOS</p>
          <h2 className="section-titre">Qu'est-ce que Rebecca App ?</h2>
          <p className="explication">
            Rebecca App est un <strong>projet d'entraînement</strong> : chaque page met en pratique
            une notion de React. C'est une application <strong>multi-pages</strong>, avec une
            navigation fluide entre les outils. La météo utilise des données d'exemple,
            et les blagues viennent d'une vraie API.
          </p>
        </div>
      </section>

      {/* ===== Outils ===== */}
      <section className="section" id="outils">
        <div className="conteneur">
          <p className="section-etiquette">LES OUTILS</p>
          <h2 className="section-titre">Choisis un outil</h2>
          <div className="grille-4">
            {outils.map(o => (
              <Link key={o.to} to={o.to} className="carte flotte carte-lien">
                <div className="pastille"><Icone nom={o.icone} /></div>
                <h3>{o.titre}</h3>
                <p className="desc">{o.description}</p>
                <span className="voir">Ouvrir →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Ce que j'ai pratiqué ===== */}
      <section className="section">
        <div className="conteneur">
          <p className="section-etiquette">APPRENTISSAGE</p>
          <h2 className="section-titre">Ce que j'ai pratiqué</h2>
          <div className="grille-3">
            {apprentissages.map(a => (
              <Link key={a.titre} to={a.to} className="carte flotte carte-lien">
                <div className="pastille"><Icone nom={a.icone} /></div>
                <h3>{a.titre}</h3>
                <p className="desc">{a.desc}</p>
                <span className="voir">Voir l'exemple →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Appel final ===== */}
      <section className="section">
        <div className="conteneur">
          <div className="carte cta-final">
            <h2>Prêt à essayer ?</h2>
            <p>Commence par ajouter une tâche dans ta Todo List.</p>
            <Link to="/todo" className="btn btn-turquoise">Ouvrir la Todo List →</Link>
          </div>
        </div>
      </section>

      <Pied />
    </div>
  )
}

export default Accueil
