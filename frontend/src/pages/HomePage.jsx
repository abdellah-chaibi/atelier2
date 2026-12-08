import { Link } from 'react-router-dom'

export default function HomePage({ totalBooks }) {
  return (
    <section className="hero">
      <h1>Bienvenue dans Book Store</h1>
      <div className="stat-card">
        <strong>{totalBooks}</strong>
        <div>Livres disponibles</div>
      </div>
      <Link to="/books">Consulter le catalogue</Link>
    </section>
  )
}
