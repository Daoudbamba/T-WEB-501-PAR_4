// Espace entreprise / recruteur : gestion des offres de l'entreprise

import { useEffect, useState } from 'react'
import { getProfile } from '../api/profile'
import { getCategories } from '../api/offers'
import {
  listRecruiterOffers,
  createRecruiterOffer,
  updateRecruiterOffer,
} from '../api/recruiter'

function formatContractType(value) {
  switch (value) {
    case 0:
    case '0':
      return 'CDI'
    case 1:
    case '1':
      return 'CDD'
    case 2:
    case '2':
      return 'Stage'
    case 3:
    case '3':
      return 'Freelance'
    case 4:
    case '4':
      return 'Alternance'
    default:
      return 'Non précisé'
  }
}

function formatStatus(value) {
  switch (value) {
    case 0:
    case '0':
      return 'Active'
    case 1:
    case '1':
      return 'Expirée'
    case 2:
    case '2':
      return 'Suspendue'
    default:
      return 'Inconnu'
  }
}

function OfferRow({ offer, onStatusUpdated }) {
  const [status, setStatus] = useState(
    offer.status !== undefined && offer.status !== null
      ? String(offer.status)
      : '0',
  )
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  const handleUpdateStatus = async () => {
    setIsSaving(true)
    setError(null)
    setSuccess(null)

    try {
      const result = await updateRecruiterOffer(offer.id, {
        status: parseInt(status, 10),
      })

      if (!result.ok) {
        setError(
          result.data?.message ||
            "Impossible de mettre à jour le statut de l'offre.",
        )
        return
      }

      setSuccess("Statut de l'offre mis à jour.")
      if (onStatusUpdated) {
        onStatusUpdated()
      }
    } catch (e) {
      setError(e.message || "Erreur lors de la mise à jour de l'offre.")
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <tr>
      <td>{offer.title}</td>
      <td>{offer.location || '-'}</td>
      <td>{formatContractType(offer.contract_type)}</td>
      <td>{offer.category ? offer.category.name : '-'}</td>
      <td>{formatStatus(offer.status)}</td>
      <td>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          disabled={isSaving}
        >
          <option value="0">Active</option>
          <option value="1">Expirée</option>
          <option value="2">Suspendue</option>
        </select>
        <button
          type="button"
          onClick={handleUpdateStatus}
          disabled={isSaving}
          style={{ marginLeft: '0.5rem' }}
        >
          {isSaving ? 'Enregistrement...' : 'Mettre à jour'}
        </button>
        {error && (
          <div className="alert alert-error" style={{ marginTop: '0.25rem' }}>
            {error}
          </div>
        )}
        {success && (
          <div
            className="alert alert-success"
            style={{ marginTop: '0.25rem' }}
          >
            {success}
          </div>
        )}
      </td>
    </tr>
  )
}

export default function CompanyDashboard() {
  const [profile, setProfile] = useState(null)
  const [company, setCompany] = useState(null)
  const [categories, setCategories] = useState([])
  const [offersData, setOffersData] = useState({ count: 0, result: [] })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const [newOffer, setNewOffer] = useState({
    title: '',
    description: '',
    salary: '',
    location: '',
    contract_type: '',
    category_id: '',
  })
  const [createStatus, setCreateStatus] = useState({ type: null, message: '' })

  const loadOffers = async () => {
    const result = await listRecruiterOffers({ page: 1, limit: 50 })

    if (!result.ok) {
      if (result.status === 403) {
        setError(
          "Votre compte n'a pas les permissions recruteur nécessaires pour gérer les offres.",
        )
      } else {
        setError(result.data?.message || 'Impossible de charger vos offres.')
      }
      return
    }

    setOffersData(result.data || { count: 0, result: [] })
  }

  useEffect(() => {
    let cancelled = false

    async function init() {
      setIsLoading(true)
      setError(null)

      try {
        const profileResult = await getProfile()

        if (!profileResult.ok) {
          if (profileResult.status === 401) {
            setError(
              "Vous devez être connecté pour accéder à l'espace entreprise.",
            )
          } else {
            setError(
              profileResult.data?.message ||
                'Impossible de charger votre profil utilisateur.',
            )
          }
          return
        }

        if (cancelled) return

        setProfile(profileResult.data)

        if (!profileResult.data.company) {
          setError(
            "Votre compte n'est associé à aucune entreprise. Contactez un administrateur pour être configuré comme recruteur.",
          )
          return
        }

        setCompany(profileResult.data.company)

        const categoriesData = await getCategories()
        if (cancelled) return
        setCategories(categoriesData || [])

        await loadOffers()
      } catch (e) {
        if (!cancelled) {
          setError(e.message || "Erreur inattendue dans l'espace entreprise.")
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    init()

    return () => {
      cancelled = true
    }
  }, [])

  const handleChangeNewOffer = (field, value) => {
    setNewOffer((prev) => ({ ...prev, [field]: value }))
  }

  const handleCreateOffer = async (event) => {
    event.preventDefault()
    setCreateStatus({ type: null, message: '' })

    const { title, description, salary, location, contract_type, category_id } =
      newOffer

    if (
      !title ||
      !description ||
      !salary ||
      !location ||
      !contract_type ||
      !category_id
    ) {
      setCreateStatus({
        type: 'error',
        message: 'Merci de renseigner tous les champs obligatoires.',
      })
      return
    }

    try {
      const payload = {
        title,
        description,
        salary: Number(salary),
        location,
        contract_type: parseInt(contract_type, 10),
        category_id: parseInt(category_id, 10),
      }

      const result = await createRecruiterOffer(payload)

      if (!result.ok) {
        setCreateStatus({
          type: 'error',
          message:
            result.data?.message ||
            "Impossible de créer l'offre. Vérifiez les champs saisis.",
        })
        return
      }

      setCreateStatus({
        type: 'success',
        message: "L'offre a été créée avec succès.",
      })

      setNewOffer({
        title: '',
        description: '',
        salary: '',
        location: '',
        contract_type: '',
        category_id: '',
      })

      await loadOffers()
    } catch (e) {
      setCreateStatus({
        type: 'error',
        message:
          e.message || "Erreur inattendue lors de la création de l'offre.",
      })
    }
  }

  return (
    <main>
      <h1>Espace entreprise</h1>

      <p style={{ maxWidth: '52rem', fontSize: '0.9rem', color: '#4b5563' }}>
        Cet espace est réservé aux comptes recruteurs associés à une
        entreprise. Après la création de votre compte recruteur (via le
        formulaire "Inscription entreprise"), un administrateur doit vous
        rattacher à votre entreprise pour activer cet espace.
      </p>

      {isLoading && <p>Chargement de vos informations...</p>}
      {error && <div className="alert alert-error">{error}</div>}

      {!isLoading && !error && company && (
        <>
          <section className="section-card">
            <h2>Mon entreprise</h2>
            <p>
              <strong>Nom :</strong> {company.name}
            </p>
            {company.website && (
              <p>
                <strong>Site web :</strong>{' '}
                <a href={company.website} target="_blank" rel="noreferrer">
                  {company.website}
                </a>
              </p>
            )}
          </section>

          <section className="section-card">
            <h2>Créer une nouvelle offre</h2>
            <form onSubmit={handleCreateOffer}>
              <div style={{ display: 'grid', gap: '0.75rem' }}>
                <label>
                  Titre de l'offre
                  <input
                    type="text"
                    value={newOffer.title}
                    onChange={(e) =>
                      handleChangeNewOffer('title', e.target.value)
                    }
                  />
                </label>
                <label>
                  Description
                  <textarea
                    value={newOffer.description}
                    onChange={(e) =>
                      handleChangeNewOffer('description', e.target.value)
                    }
                    rows={4}
                  />
                </label>
                <label>
                  Salaire (en €)
                  <input
                    type="number"
                    value={newOffer.salary}
                    onChange={(e) =>
                      handleChangeNewOffer('salary', e.target.value)
                    }
                  />
                </label>
                <label>
                  Localisation
                  <input
                    type="text"
                    value={newOffer.location}
                    onChange={(e) =>
                      handleChangeNewOffer('location', e.target.value)
                    }
                  />
                </label>
                <label>
                  Type de contrat
                  <select
                    value={newOffer.contract_type}
                    onChange={(e) =>
                      handleChangeNewOffer('contract_type', e.target.value)
                    }
                  >
                    <option value="">Sélectionner...</option>
                    <option value="0">CDI</option>
                    <option value="1">CDD</option>
                    <option value="2">Stage</option>
                    <option value="3">Freelance</option>
                    <option value="4">Alternance</option>
                  </select>
                </label>
                <label>
                  Catégorie
                  <select
                    value={newOffer.category_id}
                    onChange={(e) =>
                      handleChangeNewOffer('category_id', e.target.value)
                    }
                  >
                    <option value="">Sélectionner...</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <button type="submit" style={{ marginTop: '1rem' }}>
                Créer l'offre
              </button>

              {createStatus.type === 'error' && (
                <div className="alert alert-error" style={{ marginTop: '0.75rem' }}>
                  {createStatus.message}
                </div>
              )}
              {createStatus.type === 'success' && (
                <div
                  className="alert alert-success"
                  style={{ marginTop: '0.75rem' }}
                >
                  {createStatus.message}
                </div>
              )}
            </form>
          </section>

          <section className="section-card">
            <h2>Mes offres d'emploi</h2>
            {offersData.result.length === 0 ? (
              <p>Aucune offre pour le moment.</p>
            ) : (
              <div className="data-table-wrapper">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Titre</th>
                      <th>Localisation</th>
                      <th>Contrat</th>
                      <th>Catégorie</th>
                      <th>Statut</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {offersData.result.map((offer) => (
                      <OfferRow
                        key={offer.id}
                        offer={offer}
                        onStatusUpdated={loadOffers}
                      />
                    ))}
                  </tbody>
                </table>
                <p
                  style={{
                    marginTop: '0.5rem',
                    fontSize: '0.9rem',
                    color: '#555',
                  }}
                >
                  {offersData.count} offre(s) au total.
                </p>
              </div>
            )}
          </section>
        </>
      )}
    </main>
  )
}
