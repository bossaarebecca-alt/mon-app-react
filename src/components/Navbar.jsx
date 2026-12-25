// src/components/Navbar.jsx
import { Link, NavLink } from 'react-router-dom'

const liens = [
  { to: '/accueil-app', texte: 'Accueil' },
  { to: '/todo', texte: 'Todo List' },
  { to: '/meteo', texte: 'Météo' },
  { to: '/blagues', texte: 'Blagues' },
  { to: '/apropos', texte: 'À propos' },
]

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-inner">
        <Link to="/" className="logo">Rebecca <span>App</span></Link>
        <div className="nav-liens">
          {liens.map(l => (
            <NavLink key={l.to} to={l.to} className="lien">{l.texte}</NavLink>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
