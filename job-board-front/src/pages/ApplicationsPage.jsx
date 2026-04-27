import { useEffect, useState } from 'react'
import { getMyApplications } from '../api/applications'

export default function ApplicationsPage() {
  const [applications, setApplications] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [unauthorized, setUnauthorized] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function loadApplications() {
      setIsLoading(true)
      setError(null)
      setUnauthorized(false)

      const result = await getMyApplications()

      if (cancelled) return

      if (result.status === 401) {
        setUnauthorized(true)
        setIsLoading(false)
        return
      }

      if (!result.ok) {
        setError('Impossible de charger vos candidatures.')
        setIsLoading(false)
        return
      }

      setApplications(result.result || [])
      setIsLoading(false)
    }

    loadApplications()

    return () => {
      cancelled = true
    }
  }, [])

  if (isLoading) {
    return <p>Chargement de vos candidatures...</p>
  }

  if (unauthorized) {
    return (
      <div className="alert alert-info">
        Vous devez être connecté pour consulter l'historique de vos candidatures.
      </div>
    )
  }

  if (error) {
    return <div className="alert alert-error">{error}</div>
  }

  return (
    <section className="section-card">
      <h2>Mes candidatures</h2>
      {applications.length === 0 ? (
        <p>Vous n'avez pas encore déposé de candidature.</p>
      ) : (
        <div className="application-list">
          {applications.map((app) => {
            const title = app.job_offer?.title || 'Offre inconnue'
            const company = app.job_offer?.company?.name
            const rawDate = app.applied_at
            let formattedDate = rawDate

            if (rawDate) {
              const d = new Date(rawDate)
              if (!isNaN(d.getTime())) {
                formattedDate = d.toLocaleDateString('fr-FR', {
                  year: 'numeric',
                  month: 'short',
                  day: '2-digit',
                })
              }
            }

            const rawStatus = app.status ?? 0
            let statusLabel = 'En cours'
            let statusClass = 'pending'

            if (rawStatus === 1 || rawStatus === '1') {
              statusLabel = 'Acceptée'
              statusClass = 'accepted'
            } else if (rawStatus === 2 || rawStatus === '2') {
              statusLabel = 'Refusée'
              statusClass = 'rejected'
            }

            return (
              <article key={app.id} className="application-card">
                <h3 className="application-card-title">{title}</h3>
                {company && (
                  <p className="application-card-meta">{company}</p>
                )}
                <p className="application-card-meta">
                  Candidature du {formattedDate}
                </p>
                <p className="application-card-meta">
                  Statut :{' '}
                  <span className={`badge-status ${statusClass}`}>
                    {statusLabel}
                  </span>
                </p>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}
