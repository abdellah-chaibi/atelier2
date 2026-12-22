import { NavLink } from 'react-router-dom'

export default function Navbar({ isAuthenticated, onLogout }) {
  return (
    <nav className="navbar" aria-label="Navigation principale">
      <span className="brand">Book Store</span>
      <div className="nav-links">
        <NavLink to="/" end>Accueil</NavLink>
        <NavLink to="/books">Livres</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        {!isAuthenticated && <NavLink to="/login">Connexion</NavLink>}
        {!isAuthenticated && <NavLink to="/register">Inscription</NavLink>}
        {isAuthenticated && (
          <button type="button" className="nav-logout" onClick={onLogout}>
            Déconnexion
          </button>
        )}
      </div>
    </nav>
  )
}
