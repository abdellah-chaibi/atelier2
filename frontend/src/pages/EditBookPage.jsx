import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getBookById } from '../services/bookService.js'

export default function EditBookPage({ onUpdate }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [book, setBook] = useState(null)
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [price, setPrice] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    async function loadBook() {
      try {
        setLoading(true)
        setError(null)
        setBook(null)
        const data = await getBookById(id, controller.signal)
        if (!controller.signal.aborted) {
          setBook(data)
          setTitle(data.title)
          setAuthor(data.author)
          setPrice(String(data.price))
        }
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

  async function handleSubmit(event) {
    event.preventDefault()
    const amount = Number(price)
    if (!title.trim() || !author.trim() || !Number.isFinite(amount) || amount <= 0) {
      setError('Informations invalides.')
      return
    }
    try {
      setSaving(true)
      setError(null)
      await onUpdate(id, { title: title.trim(), author: author.trim(), price: amount })
      navigate('/books')
    } catch {
      setError('Impossible de modifier le livre.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <p className="loading">Chargement du livre...</p>
  if (error && !book) return <section><p className="error">{error}</p><Link to="/books">Retour au catalogue</Link></section>

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <h1>Modifier le livre</h1>
      <label htmlFor="edit-title">Titre</label>
      <input id="edit-title" value={title} onChange={event => setTitle(event.target.value)} required />
      <label htmlFor="edit-author">Auteur</label>
      <input id="edit-author" value={author} onChange={event => setAuthor(event.target.value)} required />
      <label htmlFor="edit-price">Prix (DH)</label>
      <input id="edit-price" type="number" min="0.01" step="0.01" value={price}
        onChange={event => setPrice(event.target.value)} required />
      {error && <p className="error" role="alert">{error}</p>}
      <button type="submit" disabled={saving}>{saving ? 'Enregistrement...' : 'Enregistrer'}</button>
      {' '}<Link to={`/books/${book?._id}`}>Annuler</Link>
    </form>
  )
}
