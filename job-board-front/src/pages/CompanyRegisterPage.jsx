import { useState } from 'react'
import { signup } from '../api/auth'

// Inscription dédiée aux recruteurs / entreprises
// Techniquement, elle crée un compte utilisateur classique, mais
// avec un wording adapté et en invitant à renseigner les infos entreprise
export default function CompanyRegisterPage({ onRegisterSuccess }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [phone, setPhone] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [companyWebsite, setCompanyWebsite] = useState('')
  const [companyDescription, setCompanyDescription] = useState('')
  const [address, setAddress] = useState('')
  const [resume, setResume] = useState('')
  const [status, setStatus] = useState('idle')
  const [errorMessage, setErrorMessage] = useState(null)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('submitting')
    setErrorMessage(null)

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
      setErrorMessage("L'URL de votre CV ou profil professionnel est obligatoire.")
      return
    }

    // Pour les entreprises, on utilise le champ bio pour transmettre
    // les informations de l'entreprise à l'administrateur.
    const bio = `Entreprise: ${companyName || ''}\nSite: ${companyWebsite || ''}\nDescription: ${companyDescription || ''}`.trim()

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
            "La création du compte entreprise a échoué. Veuillez vérifier les informations saisies.",
        )
        return
      }

      setStatus('success')
      if (onRegisterSuccess) {
        onRegisterSuccess()
      }
    } catch (err) {
      setStatus('error')
      setErrorMessage("Une erreur est survenue lors de l'inscription entreprise.")
    }
  }

  return (
    <section>
      <h2>Inscription entreprise</h2>
      <p>
        Ce formulaire permet de créer un compte recruteur. Un administrateur
        associera ensuite votre compte à votre entreprise afin de vous donner
        accès à l'espace entreprise.
      </p>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Email professionnel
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
            Prénom du contact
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
            Nom du contact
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
        <hr />
        <div>
          <label>
            Nom de l'entreprise
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              required
            />
          </label>
        </div>
        <div>
          <label>
            Site web de l'entreprise
            <input
              type="url"
              value={companyWebsite}
              onChange={(e) => setCompanyWebsite(e.target.value)}
              placeholder="https://votre-entreprise.com"
            />
          </label>
        </div>
        <div>
          <label>
            Description de l'entreprise
            <textarea
              value={companyDescription}
              onChange={(e) => setCompanyDescription(e.target.value)}
              placeholder="Secteur, taille, SIRET, etc."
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
            URL de votre CV ou profil (LinkedIn, dossier de présentation, ...)
            <input
              type="url"
              value={resume}
              onChange={(e) => setResume(e.target.value)}
              required
            />
          </label>
        </div>
        <button type="submit" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Création...' : "Créer mon compte recruteur"}
        </button>
      </form>
      {status === 'success' && (
        <div className="alert alert-success">
          Votre compte recruteur a été créé. Un administrateur vous associera à
          votre entreprise avant l'activation de l'espace entreprise.
        </div>
      )}
      {status === 'error' && errorMessage && (
        <div className="alert alert-error">{errorMessage}</div>
      )}
    </section>
  )
}
