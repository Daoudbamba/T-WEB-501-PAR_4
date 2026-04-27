// Page d'accueil : liste des offres + détail + formulaire de candidature

import { useEffect, useMemo, useState } from 'react'
import JobList from '../components/JobList'
import JobDetails from '../components/JobDetails'
import ApplyForm from '../components/ApplyForm'
import { getCategories, getOffers } from '../api/offers'

export default function HomePage() {
  const [offers, setOffers] = useState([])
  const [selectedOffer, setSelectedOffer] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [categories, setCategories] = useState([])

  const [searchTerm, setSearchTerm] = useState('')
  // contractFilter : code numérique 0-3 (voir backend), stocké en string pour les selects
  const [contractFilter, setContractFilter] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('') // id de catégorie
  // Mode de combinaison des filtres : AND = tous, OR = au moins un des 3
  const [filterMode, setFilterMode] = useState('AND')
  const [currentPage, setCurrentPage] = useState(1)

  const PAGE_SIZE = 6

  useEffect(() => {
    let cancelled = false

    async function loadData() {
      setIsLoading(true)
      setError(null)

      try {
        const [offersData, categoriesData] = await Promise.all([
          getOffers(),
          getCategories(),
        ])

        if (!cancelled) {
          setOffers(offersData)
          setCategories(categoriesData)
          // On ne présélectionne plus d'offre :
          // les détails ne s'affichent que lorsque
          // l'utilisateur clique sur une offre.
          setSelectedOffer(null)
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Impossible de charger les offres')
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    loadData()

    return () => {
      cancelled = true
    }
  }, [])

  const handleSelectOffer = (offer) => {
    setSelectedOffer(offer)
  }

  const filteredOffers = useMemo(() => {
    return offers.filter((offer) => {
      const matchesSearch = searchTerm
        ? offer.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (offer.location || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
          ((offer.company?.name || '').toLowerCase().includes(searchTerm.toLowerCase()))
        : true

      const matchesContract = contractFilter
        ? String(offer.contract_type) === String(contractFilter)
        : true

      const matchesCategory = categoryFilter
        ? String(offer.category?.id) === String(categoryFilter)
        : true

      // Si aucun filtre actif, on retourne tout
      if (!searchTerm && !contractFilter && !categoryFilter) {
        return true
      }

      if (filterMode === 'OR') {
        // Au moins un critère parmi ceux réellement renseignés doit matcher
        const activeResults = []
        if (searchTerm) activeResults.push(matchesSearch)
        if (contractFilter) activeResults.push(matchesContract)
        if (categoryFilter) activeResults.push(matchesCategory)

        return activeResults.some(Boolean)
      }

      // Mode par défaut : tous les filtres renseignés doivent matcher (ET)
      return matchesSearch && matchesContract && matchesCategory
    })
  }, [offers, searchTerm, contractFilter, categoryFilter, filterMode])

  // Réinitialiser la pagination lorsqu'on change les filtres
  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm, contractFilter, categoryFilter, filterMode])

  const totalPages = useMemo(() => {
    if (filteredOffers.length === 0) return 1
    return Math.ceil(filteredOffers.length / PAGE_SIZE)
  }, [filteredOffers.length])

  const paginatedOffers = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE
    return filteredOffers.slice(start, start + PAGE_SIZE)
  }, [filteredOffers, currentPage])

  return (
    <main>
      <div className="home-hero">
        <div className="home-hero-text">
          <h1>Trouvez votre prochain job en quelques clics</h1>
          <p>
            Parcourez les offres des entreprises partenaires et postulez directement
            en ligne avec un compte candidat.
          </p>
        </div>
        <div className="home-hero-illustration" aria-hidden="true">
          💼
        </div>
      </div>

      {isLoading && <p>Chargement des offres...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!isLoading && !error && (
        <div className="home-layout">
          {/* Colonne filtres */}
          <aside className="home-filters">
            <h2>Filtres</h2>
            <div style={{ marginBottom: '1rem' }}>
              <label>
                Recherche (titre, entreprise, lieu)
                <input
                  type="text"
                  placeholder="Titre, lieu..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </label>
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label>
                Type de contrat
                <select
                  value={contractFilter}
                  onChange={(e) => setContractFilter(e.target.value)}
                >
                  <option value="">Tous</option>
                  <option value="0">CDI</option>
                  <option value="1">CDD</option>
                  <option value="2">Stage</option>
                  <option value="3">Freelance</option>
                  <option value="4">Alternance</option>
                </select>
              </label>
            </div>
            <div>
              <label>
                Catégorie
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                >
                  <option value="">Toutes</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div style={{ marginTop: '1.5rem' }}>
              <p style={{ fontWeight: 600, marginBottom: '0.5rem' }}>
                Mode de recherche
              </p>
              <label style={{ display: 'block', fontSize: '0.9rem' }}>
                <input
                  type="radio"
                  name="filterMode"
                  value="AND"
                  checked={filterMode === 'AND'}
                  onChange={(e) => setFilterMode(e.target.value)}
                />{' '}
                Tous les filtres saisis (ET)
              </label>
              <label style={{ display: 'block', fontSize: '0.9rem' }}>
                <input
                  type="radio"
                  name="filterMode"
                  value="OR"
                  checked={filterMode === 'OR'}
                  onChange={(e) => setFilterMode(e.target.value)}
                />{' '}
                Au moins un des 3 (titre, contrat, catégorie)
              </label>
            </div>
          </aside>

          {/* Colonne offres + détail */}
          <div className="home-offers-column">
            <JobList offers={paginatedOffers} onSelect={handleSelectOffer} />

            {filteredOffers.length > 0 && (
              <div
                style={{
                  marginTop: '1rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.75rem',
                  flexWrap: 'wrap',
                }}
              >
                <span style={{ fontSize: '0.9rem', color: '#555' }}>
                  Offres{' '}
                  {(currentPage - 1) * PAGE_SIZE + 1} -
                  {Math.min(currentPage * PAGE_SIZE, filteredOffers.length)} sur{' '}
                  {filteredOffers.length}
                </span>

                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <button
                    type="button"
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                  >
                    ◀ Précédent
                  </button>
                  <span style={{ fontSize: '0.9rem' }}>
                    Page {currentPage} / {totalPages}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentPage((p) =>
                        Math.min(totalPages, p + 1),
                      )
                    }
                    disabled={currentPage === totalPages}
                  >
                    Suivant ▶
                  </button>
                </div>
              </div>
            )}
          </div>

          {selectedOffer && (
            <div className="home-details-column">
              <JobDetails offer={selectedOffer} />
              <ApplyForm offerId={selectedOffer.id} />
            </div>
          )}
        </div>
      )}
    </main>
  )
}
