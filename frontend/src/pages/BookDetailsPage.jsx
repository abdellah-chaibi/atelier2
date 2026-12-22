import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getBookById } from '../services/bookService.js'

export default function BookDetailsPage() {
  const { id } = useParams()
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    async function loadBook() {
      try {
        setLoading(true)
        setError(null)
        setBook(null)
        const data = await getBookById(id, controller.signal)
        if (!controller.signal.aborted) setBook(data)
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(requestError.response?.status === 404
            ? 'Livre introuvable.'
            : 'Impossible de charger le livre.')
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }
    loadBook()
    return () => controller.abort()
  }, [id])

  if (loading) return <p className="loading">Chargement du livre...</p>
  if (error) return <section><p className="error">{error}</p><Link to="/books">Retour au catalogue</Link></section>
  if (!book) return <p>Livre introuvable.</p>

  return (
    <section className="book-details">
      <h1>{book.title}</h1>
      <p>Identifiant : {book._id}</p>
      <p>Auteur : {book.author}</p>
      <p>Prix : {book.price} DH</p>
      <Link to="/books">Retour au catalogue</Link>
    </section>
  )
}
