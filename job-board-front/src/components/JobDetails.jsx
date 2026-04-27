// Détail d'une offre sélectionnée

import { useEffect, useState } from 'react'
import { getOfferDetails } from '../api/offers'

// Le backend renvoie un entier pour contract_type (0-3) côté liste,
// et un enum côté détail. On normalise ici pour l'affichage.
function formatContractType(type) {
  if (type === null || type === undefined) return ''

  // Valeurs numériques (côté liste / contrat) : 0=PERMANENT, 1=FIXED_TERM, 2=INTERNSHIP, 3=FREELANCE
  if (typeof type === 'number') {
    switch (type) {
      case 0:
        return 'CDI'
      case 1:
        return 'CDD'
      case 2:
        return 'Stage'
      case 3:
        return 'Freelance'
      case 4:
        return 'Alternance'
      default:
        return String(type)
    }
  }

  // Valeurs chaîne éventuelles côté API détaillée
  switch (type) {
    case 'PERMANENT':
      return 'CDI'
    case 'FIXED_TERM':
      return 'CDD'
    case 'INTERNSHIP':
      return 'Stage'
    case 'ALTERNANCE':
      return 'Alternance'
    case 'FREELANCE':
      return 'Freelance'
    default:
      return type
  }
}

export default function JobDetails({ offer }) {
  const [details, setDetails] = useState(offer || null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!offer) {
      setDetails(null)
      return
    }

    let cancelled = false

    async function loadDetails() {
      setIsLoading(true)
      setError(null)

      try {
        const data = await getOfferDetails(offer.id)
        if (!cancelled) {
          setDetails(data)
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Impossible de charger le détail de l'offre")
          // On garde au moins les infos de base déjà connues
          setDetails(offer)
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    loadDetails()

    return () => {
      cancelled = true
    }
  }, [offer])

  if (!details) return null

  return (
    <section>
      <h2>{details.title}</h2>
      {details.company && <p>Entreprise : {details.company.name}</p>}
      {details.location && <p>Lieu : {details.location}</p>}
      {details.salary != null && <p>Salaire : {details.salary}</p>}
      {details.contract_type != null && (
        <p>Type de contrat : {formatContractType(details.contract_type)}</p>
      )}
      {details.published_at && <p>Publiée le : {details.published_at}</p>}

      {isLoading && <p>Chargement du détail...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {details.description && (
        <div style={{ marginTop: '1rem' }}>
          <h3>Description</h3>
          <p>{details.description}</p>
        </div>
      )}
    </section>
  )
}
