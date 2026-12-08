import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import HomePage from './pages/HomePage.jsx'
import BooksPage from './pages/BooksPage.jsx'
import BookDetailsPage from './pages/BookDetailsPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import ErrorPage from './pages/ErrorPage.jsx'
import './App.css'

const initialBooks = [
  { id: 1, title: 'Clean Code', author: 'Robert C. Martin', price: 250 },
  { id: 2, title: 'Learning React', author: 'Alex Banks', price: 180 },
  { id: 3, title: 'Effective Java', author: 'Joshua Bloch', price: 300 },
  { id: 4, title: 'Refactoring', author: 'Martin Fowler', price: 280 },
]

export default function App() {
  const [books, setBooks] = useState(initialBooks)

  function addBook(book) {
    setBooks(previousBooks => [...previousBooks, book])
  }

  function deleteBook(id) {
    setBooks(previousBooks => previousBooks.filter(book => book.id !== id))
  }

  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage totalBooks={books.length} />} />
          <Route path="/books" element={<BooksPage books={books} onAdd={addBook} onDelete={deleteBook} />} />
          <Route path="/books/:id" element={<BookDetailsPage books={books} />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="*" element={<ErrorPage />} />
        </Routes>
      </main>
    </>
  )
}
