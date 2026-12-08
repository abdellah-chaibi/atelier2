import { Link } from 'react-router-dom'

export default function BookCard({ book, onDelete }) {
  function confirmDeletion() {
    if (window.confirm(`Supprimer « ${book.title} » du catalogue ?`)) {
      onDelete(book.id)
    }
  }

  return (
    <article className="book-card">
      <h3>{book.title}</h3>
      <p>Auteur : {book.author}</p>
      <p>Prix : {book.price} DH</p>
      <div className="card-actions">
        <Link to={`/books/${book.id}`}>Voir les détails</Link>
        <button type="button" className="danger" onClick={confirmDeletion}>Supprimer</button>
      </div>
    </article>
  )
}
