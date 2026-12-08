import { useNavigate, useParams } from 'react-router-dom'

export default function BookDetailsPage({ books }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const book = books.find(item => String(item.id) === id)

  return (
    <section className="book-details">
      <h1>{book ? book.title : 'Livre introuvable'}</h1>
      {book && (
        <>
          <p>Identifiant : {book.id}</p>
          <p>Auteur : {book.author}</p>
          <p>Prix : {book.price} DH</p>
        </>
      )}
      <button type="button" onClick={() => navigate('/books')}>Retour au catalogue</button>
    </section>
  )
}
