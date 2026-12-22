import { useEffect, useState } from 'react'
import { Route, Routes, useNavigate } from 'react-router-dom'
import { createBook, deleteBookById, getBooks, updateBook } from './services/bookService.js'
import Navbar from './components/Navbar.jsx'
import HomePage from './pages/HomePage.jsx'
import BooksPage from './pages/BooksPage.jsx'
import BookDetailsPage from './pages/BookDetailsPage.jsx'
import EditBookPage from './pages/EditBookPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import ErrorPage from './pages/ErrorPage.jsx'
import './App.css'

export default function App() {
  const navigate = useNavigate()
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => Boolean(localStorage.getItem('jwtToken')),
  )
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadBooks() {
      try {
        setLoading(true)
        setError(null)
        const data = await getBooks(controller.signal)
        if (!controller.signal.aborted) setBooks(data)
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError('Impossible de charger les livres.')
          console.error(requestError)
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    loadBooks()
    return () => controller.abort()
  }, [])

  async function addBook(book) {
    const savedBook = await createBook(book)
    setBooks(previousBooks => [...previousBooks, savedBook])
  }

  async function deleteBook(id) {
    await deleteBookById(id)
    setBooks(previousBooks => previousBooks.filter(book => book._id !== id))
  }

  async function editBook(id, changes) {
    const updatedBook = await updateBook(id, changes)
    setBooks(previousBooks => previousBooks.map(book => book._id === id ? updatedBook : book))
    return updatedBook
  }

  function handleLogin(token) {
    localStorage.setItem('jwtToken', token)
    setIsAuthenticated(true)
    navigate('/')
  }

  function handleLogout() {
    localStorage.removeItem('jwtToken')
    setIsAuthenticated(false)
    navigate('/login', { replace: true })
  }

  return (
    <>
      <Navbar isAuthenticated={isAuthenticated} onLogout={handleLogout} />
      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage totalBooks={loading || error ? '--' : books.length} />} />
          <Route path="/books" element={loading
            ? <p className="loading">Chargement des livres...</p>
            : error
              ? <p className="error">{error}</p>
              : <BooksPage books={books} onAdd={addBook} onDelete={deleteBook} />}
          />
          <Route path="/books/:id/edit" element={<EditBookPage onUpdate={editBook} />} />
          <Route path="/books/:id" element={<BookDetailsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<ErrorPage />} />
        </Routes>
      </main>
    </>
  )
}
