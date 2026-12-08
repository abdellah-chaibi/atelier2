import { useState } from 'react'

export default function BookForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [price, setPrice] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const amount = Number(price)

    if (!title.trim() || !author.trim() || !Number.isFinite(amount) || amount <= 0) {
      setError('Saisissez un titre, un auteur et un prix supérieur à zéro.')
      return
    }

    onAdd({ id: crypto.randomUUID(), title: title.trim(), author: author.trim(), price: amount })
    setTitle('')
    setAuthor('')
    setPrice('')
    setError('')
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <h2>Ajouter un livre</h2>
      <label htmlFor="title">Titre</label>
      <input id="title" value={title} onChange={event => setTitle(event.target.value)} required />
      <label htmlFor="author">Auteur</label>
      <input id="author" value={author} onChange={event => setAuthor(event.target.value)} required />
      <label htmlFor="price">Prix (DH)</label>
      <input id="price" type="number" min="0.01" step="0.01" value={price}
        onChange={event => setPrice(event.target.value)} required />
      {error && <p role="alert">{error}</p>}
      <button type="submit">Ajouter le livre</button>
    </form>
  )
}
