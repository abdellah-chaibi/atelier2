import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import api from '../services/api.js'

export default function LoginPage({ onLogin }) {
  const location = useLocation()
  const [userName, setUserName] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(location.state?.message || null)

  async function handleSubmit(event) {
    event.preventDefault()
    setError(null)
    setSuccess(null)
    try {
      const response = await api.post('/users/login', { userName: userName.trim(), password })
      onLogin(response.data.token)
      setSuccess('Connexion réussie.')
    } catch (requestError) {
      const responseMessage = requestError.response?.data?.message
        || (typeof requestError.response?.data === 'string' ? requestError.response.data : null)
      if (responseMessage) {
        setError(responseMessage)
      } else if (requestError.response?.status === 401) {
        setError('Nom d’utilisateur ou mot de passe incorrect.')
      } else if (!requestError.response) {
        setError('API inaccessible depuis le navigateur. Redémarrez le backend pour appliquer CORS.')
      } else {
        setError('Connexion impossible. Réessayez.')
      }
    }
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <h1>Connexion</h1>
      <label htmlFor="username">Nom d’utilisateur</label>
      <input id="username" value={userName} onChange={event => setUserName(event.target.value)} required />
      <label htmlFor="password">Mot de passe</label>
      <input id="password" type="password" value={password}
        onChange={event => setPassword(event.target.value)} required />
      {error && <p className="error" role="alert">{error}</p>}
      {success && <p className="success" role="status">{success}</p>}
      <button type="submit">Se connecter</button>
      <p>Pas encore de compte ? <Link to="/register">Créer un compte</Link></p>
    </form>
  )
}
