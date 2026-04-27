import { useState } from 'react'
import { signup } from '../api/auth'

export default function RegisterPage({ onRegisterSuccess }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [phone, setPhone] = useState('')
  const [bio, setBio] = useState('')
  const [address, setAddress] = useState('')
  const [resume, setResume] = useState('')
  const [status, setStatus] = useState('idle')
  const [errorMessage, setErrorMessage] = useState(null)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('submitting')
    setErrorMessage(null)

    // validations basiques alignées avec le backend
    if (!phone) {
      setStatus('error')
      setErrorMessage('Le numéro de téléphone est obligatoire.')
      return
    }

    if (!phone.startsWith('+')) {
      setStatus('error')
      setErrorMessage('Le numéro de téléphone doit commencer par + (ex: +330601020304).')
      return
    }

    if (!resume) {
      setStatus('error')
      setErrorMessage("L'URL de votre CV est obligatoire.")
      return
    }

    try {
      const result = await signup({
        email,
        password,
        first_name: firstName,
        last_name: lastName,
        phone,
        bio,
        address,
        resume,
      })

      if (!result.ok) {
        setStatus('error')
        const backendMsg = result.data && result.data.message
        setErrorMessage(
          backendMsg ||
            "La création du compte a échoué. Veuillez vérifier les informations saisies."
        )
        return
      }

      setStatus('success')
      if (onRegisterSuccess) {
        onRegisterSuccess()
      }
    } catch (err) {
      setStatus('error')
      setErrorMessage("Une erreur est survenue lors de l'inscription.")
    }
  }

  return (
    <section>
      <h2>Inscription</h2>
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
        <div>
          <label>
            Prénom
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />
          </label>
        </div>
        <div>
          <label>
            Nom
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
            />
          </label>
        </div>
        <div>
          <label>
            Téléphone
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              placeholder="+330601020304"
            />
          </label>
        </div>
        <div>
          <label>
            Bio
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              required
            />
          </label>
        </div>
        <div>
          <label>
            Adresse
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />
          </label>
        </div>
        <div>
          <label>
            URL de votre CV
            <input
              type="url"
              value={resume}
              onChange={(e) => setResume(e.target.value)}
              required
              placeholder="https://moncv.com/jean-dupont.pdf"
            />
          </label>
        </div>
        <button type="submit" disabled={status === 'submitting'}>
          {status === 'submitting' ? "Création..." : "S'inscrire"}
        </button>
      </form>
      {status === 'success' && (
        <div className="alert alert-success">
          Votre compte a été créé avec succès. Vous pouvez maintenant vous connecter.
        </div>
      )}
      {status === 'error' && errorMessage && (
        <div className="alert alert-error">{errorMessage}</div>
      )}
    </section>
  )
}
