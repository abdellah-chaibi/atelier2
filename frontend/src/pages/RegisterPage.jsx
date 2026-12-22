import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../services/api.js'

export default function RegisterPage() {
  const navigate = useNavigate()
  const [userName, setUserName] = useState('')
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [error, setError] = useState(null)
  const [saving, setSaving] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const name = userName.trim()

    if (!name || password.length < 8) {
      setError('Le nom d’utilisateur est obligatoire et le mot de passe doit contenir au moins 8 caractères.')
      return
    }

    if (password !== confirmation) {
      setError('Les mots de passe ne correspondent pas.')
      return
    }

    try {
      setSaving(true)
      setError(null)
      await api.post('/users/register', { userName: name, password })
      navigate('/login', { state: { message: 'Compte créé. Vous pouvez maintenant vous connecter.' } })
    } catch (requestError) {
      const message = requestError.response?.data?.message
        || (typeof requestError.response?.data === 'string' ? requestError.response.data : null)
      setError(message || 'Impossible de créer le compte.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <h1>Créer un compte</h1>
      <label htmlFor="register-username">Nom d’utilisateur</label>
      <input
        id="register-username"
        type="text"
        value={userName}
        onChange={event => setUserName(event.target.value)}
        required
      />
      <label htmlFor="register-password">Mot de passe</label>
      <input
        id="register-password"
        type="password"
        minLength="8"
        value={password}
        onChange={event => setPassword(event.target.value)}
        required
      />
      <label htmlFor="register-confirmation">Confirmer le mot de passe</label>
      <input
        id="register-confirmation"
        type="password"
        minLength="8"
        value={confirmation}
        onChange={event => setConfirmation(event.target.value)}
        required
      />
      {error && <p className="error" role="alert">{error}</p>}
      <button type="submit" disabled={saving}>
        {saving ? 'Création...' : 'Créer le compte'}
      </button>
      <p>Vous avez déjà un compte ? <Link to="/login">Se connecter</Link></p>
    </form>
  )
}
