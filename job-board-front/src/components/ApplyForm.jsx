// Formulaire de candidature pour une offre donnée

import { useState } from 'react'
import { applyToOffer } from '../api/applications'

export default function ApplyForm({ offerId }) {
  const [coverLetter, setCoverLetter] = useState('')
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState(null)

  if (!offerId) {
    return null
  }

  const handleSubmit = async () => {
    if (!coverLetter.trim()) {
      setStatus('error')
      setErrorMessage("Merci d'écrire une lettre de motivation.")
      return
    }

    setStatus('submitting')
    setErrorMessage(null)

    try {
      const result = await applyToOffer(offerId, coverLetter)

      if (result.status === 401) {
        setStatus('error')
        setErrorMessage('Vous devez être connecté pour postuler.')
        return
      }

      if (result.status === 409) {
        setStatus('error')
        setErrorMessage('Vous avez déjà candidaté à cette offre.')
        return
      }

      if (!result.ok) {
        setStatus('error')
        setErrorMessage("Une erreur est survenue lors de l'envoi de la candidature.")
        return
      }

      setStatus('success')
      setCoverLetter('')
    } catch (err) {
      setStatus('error')
      setErrorMessage("Une erreur est survenue lors de l'envoi de la candidature.")
    }
  }

  return (
    <section>
      <h3>Postuler à cette offre</h3>
      <textarea
        placeholder="Écrivez votre lettre de motivation..."
        value={coverLetter}
        onChange={(e) => setCoverLetter(e.target.value)}
        rows={6}
        style={{ width: '100%' }}
      />
      <div style={{ marginTop: '0.5rem' }}>
        <button onClick={handleSubmit} disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Envoi en cours...' : 'Postuler'}
        </button>
      </div>
      {status === 'success' && (
        <div className="alert alert-success">
          Votre candidature a été transmise avec succès au recruteur.
        </div>
      )}
      {status === 'error' && errorMessage && (
        <div className="alert alert-error">{errorMessage}</div>
      )}
    </section>
  )
}
