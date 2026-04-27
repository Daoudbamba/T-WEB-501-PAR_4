import { useEffect, useState } from 'react'
import { getProfile, updateProfile } from '../api/profile'
import { logout, updatePassword } from '../api/auth'

export default function AccountPage({ onLogout }) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [unauthorized, setUnauthorized] = useState(false)

  const [email, setEmail] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [phone, setPhone] = useState('')
  const [bio, setBio] = useState('')
  const [address, setAddress] = useState('')
  const [resume, setResume] = useState('')

  const [saveStatus, setSaveStatus] = useState('idle')
  const [saveMessage, setSaveMessage] = useState(null)

  // Changement de mot de passe
  const [oldPassword, setOldPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [passwordStatus, setPasswordStatus] = useState('idle')
  const [passwordMessage, setPasswordMessage] = useState(null)

  const [showEditProfile, setShowEditProfile] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function loadProfile() {
      setIsLoading(true)
      setError(null)
      setUnauthorized(false)

      const result = await getProfile()

      if (cancelled) return

      if (result.status === 401) {
        setUnauthorized(true)
        setIsLoading(false)
        return
      }

      if (!result.ok || !result.data) {
        setError("Impossible de charger le profil.")
        setIsLoading(false)
        return
      }

      setEmail(result.data.email || '')
      setFirstName(result.data.first_name || '')
      setLastName(result.data.last_name || '')
      setPhone(result.data.phone || '')
      setBio(result.data.bio || '')
      setAddress(result.data.address || '')
      setResume(result.data.resume || '')
      setIsLoading(false)
    }

    loadProfile()

    return () => {
      cancelled = true
    }
  }, [])

  const handleSave = async () => {
    setSaveStatus('submitting')
    setSaveMessage(null)

    const result = await updateProfile({
      email,
      first_name: firstName,
      last_name: lastName,
      phone,
      bio,
      address,
      resume,
    })

    if (!result.ok) {
      setSaveStatus('error')
      setSaveMessage("Impossible d'enregistrer les modifications.")
      return
    }

    setSaveStatus('success')
    setSaveMessage('Profil mis à jour avec succès.')
  }

  const handleChangePassword = async () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      setPasswordStatus('error')
      setPasswordMessage('Merci de renseigner tous les champs.')
      return
    }

    if (newPassword !== confirmPassword) {
      setPasswordStatus('error')
      setPasswordMessage('La confirmation du mot de passe ne correspond pas.')
      return
    }

    setPasswordStatus('submitting')
    setPasswordMessage(null)

    const result = await updatePassword(oldPassword, newPassword)

    if (!result.ok) {
      setPasswordStatus('error')
      setPasswordMessage(
        result.data?.message ||
          'Impossible de mettre à jour le mot de passe. Vérifiez les informations saisies.',
      )
      return
    }

    setPasswordStatus('success')
    setPasswordMessage('Mot de passe mis à jour avec succès.')
    setOldPassword('')
    setNewPassword('')
    setConfirmPassword('')
  }

  const handleLogout = async () => {
    await logout()
    if (onLogout) {
      onLogout()
    }
  }

  if (isLoading) {
    return <p>Chargement de vos informations de profil...</p>
  }

  if (unauthorized) {
    return (
      <div className="alert alert-info">
        Vous devez être connecté pour accéder à votre espace personnel.
      </div>
    )
  }

  if (error) {
    return <div className="alert alert-error">{error}</div>
  }

  const maskedEmail = email
    ? (() => {
        const [localPart, domain] = email.split('@')
        if (!domain) return email
        if (localPart.length <= 2) return `**@${domain}`
        return `${localPart[0]}***${localPart[localPart.length - 1]}@${domain}`
      })()
    : ''

  const maskedPhone = phone
    ? (() => {
        if (phone.length <= 4) return '****'
        const visible = phone.slice(-3)
        return `**** *** ${visible}`
      })()
    : ''

  return (
    <section className="settings-layout">
      <div className="settings-main">
        <div className="section-card">
          <h2>Informations du profil</h2>
          {!showEditProfile && (
            <>
              <p>
                <strong>Nom prénom :</strong> {firstName} {lastName}
              </p>
              <p>
                <strong>Email :</strong> {maskedEmail}
              </p>
              {phone && (
                <p>
                  <strong>Téléphone :</strong> {maskedPhone}
                </p>
              )}
              {bio && (
                <p>
                  <strong>Bio :</strong> {bio}
                </p>
              )}
              {address && (
                <p>
                  <strong>Adresse :</strong> {address}
                </p>
              )}
              {resume && (
                <p>
                  <strong>CV :</strong>{' '}
                  <a href={resume} target="_blank" rel="noreferrer">
                    Consulter mon CV
                  </a>
                </p>
              )}
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setShowEditProfile(true)}
              >
                Modifier mes informations
              </button>
            </>
          )}

          {showEditProfile && (
            <>
              <div>
                <label>
                  Email
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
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
                  />
                </label>
              </div>
              <div>
                <label>
                  Bio
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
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
                  />
                </label>
              </div>
              <div>
                <label>
                  URL du CV
                  <input
                    type="url"
                    value={resume}
                    onChange={(e) => setResume(e.target.value)}
                  />
                </label>
              </div>
              <div style={{ marginTop: '0.5rem' }}>
                <button
                  onClick={handleSave}
                  disabled={saveStatus === 'submitting'}
                >
                  {saveStatus === 'submitting'
                    ? 'Enregistrement...'
                    : 'Enregistrer'}
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  style={{ marginLeft: '0.5rem' }}
                  onClick={() => setShowEditProfile(false)}
                >
                  Annuler
                </button>
              </div>
            </>
          )}

          <div style={{ marginTop: '0.5rem' }}>
            <button
              onClick={handleLogout}
              className="btn-secondary"
              type="button"
            >
              Se déconnecter
            </button>
          </div>
          {saveMessage && (
            <div
              className={
                saveStatus === 'success'
                  ? 'alert alert-success'
                  : 'alert alert-error'
              }
            >
              {saveMessage}
            </div>
          )}
        </div>
      </div>

      <aside className="settings-side">
        <div className="section-card">
          <h2>Sécurité du compte</h2>
          <p style={{ fontSize: '0.85rem', color: '#6b7280' }}>
            Gardez vos informations d'identification confidentielles et
            utilisez un mot de passe unique et complexe.
          </p>
          <div>
            <label>
              Ancien mot de passe
              <input
                type="password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
              />
            </label>
          </div>
          <div>
            <label>
              Nouveau mot de passe
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </label>
          </div>
          <div>
            <label>
              Confirmer le nouveau mot de passe
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </label>
          </div>
          <div style={{ marginTop: '0.5rem' }}>
            <button
              onClick={handleChangePassword}
              disabled={passwordStatus === 'submitting'}
            >
              {passwordStatus === 'submitting'
                ? 'Mise à jour...'
                : 'Mettre à jour le mot de passe'}
            </button>
          </div>
          {passwordMessage && (
            <div
              className={
                passwordStatus === 'success'
                  ? 'alert alert-success'
                  : 'alert alert-error'
              }
            >
              {passwordMessage}
            </div>
          )}
        </div>
      </aside>
    </section>
  )
}
