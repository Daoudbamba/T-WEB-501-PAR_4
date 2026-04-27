import { useState } from 'react'
import { login } from '../api/auth'

export default function LoginPage({ onLoginSuccess }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState(null)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('submitting')
    setErrorMessage(null)

    try {
      const result = await login(email, password)

      if (!result.ok) {
        setStatus('error')
        const backendMsg = result.data && result.data.message
        setErrorMessage(
          backendMsg ||
            "La connexion a échoué. Veuillez vérifier vos identifiants et réessayer."
        )
        return
      }

      setStatus('success')
      if (onLoginSuccess) {
        onLoginSuccess()
      }
    } catch (err) {
      setStatus('error')
      setErrorMessage("Une erreur est survenue lors de la connexion.")
    }
  }

  return (
    <section>
      <h2>Connexion</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
        </div>
        <div>
          <label>
            Mot de passe
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>
        </div>
        <button type="submit" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Connexion...' : 'Se connecter'}
        </button>
      </form>
      {status === 'success' && (
        <div className="alert alert-success">
          Vous êtes connecté. Redirection vers la page d'accueil.
        </div>
      )}
      {status === 'error' && errorMessage && (
        <div className="alert alert-error">{errorMessage}</div>
      )}
    </section>
  )
}
