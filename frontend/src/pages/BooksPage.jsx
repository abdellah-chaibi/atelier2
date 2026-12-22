import { useState } from 'react'
import BookCard from '../components/BookCard.jsx'
import BookForm from '../components/BookForm.jsx'

export default function BooksPage({ books, onAdd, onDelete }) {
  const [search, setSearch] = useState('')
  const query = search.trim().toLowerCase()
  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(query) || book.author.toLowerCase().includes(query),
  )

  return (
    <>
      <h1>Catalogue des livres</h1>
      <BookForm onAdd={onAdd} />
      <section aria-labelledby="books-heading">
        <h2 id="books-heading">Liste des livres</h2>
        <label htmlFor="search">Rechercher par titre ou auteur</label>
        <input id="search" type="search" value={search}
          onChange={event => setSearch(event.target.value)} />
        <p role="status">Total des livres : {books.length} · Résultats : {filteredBooks.length}</p>
        {filteredBooks.length === 0 && <p>Aucun livre trouvé.</p>}
        <div className="books-grid">
          {filteredBooks.map(book => (
            <BookCard key={book._id} book={book} onDelete={onDelete} />
          ))}
        </div>
      </section>
    </>
  )
}
