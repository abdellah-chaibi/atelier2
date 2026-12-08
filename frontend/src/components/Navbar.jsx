import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="navbar" aria-label="Navigation principale">
      <span className="brand">Book Store</span>
      <div className="nav-links">
        <NavLink to="/" end>Accueil</NavLink>
        <NavLink to="/books">Livres</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/login">Connexion</NavLink>
      </div>
    </nav>
  )
}
