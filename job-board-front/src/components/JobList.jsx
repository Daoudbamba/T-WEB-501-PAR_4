// Liste des offres
// Props :
// - offers : tableau d'offres
// - onSelect(offer) : callback lorsqu'on veut voir le détail d'une offre

function formatContractType(type) {
  if (type === null || type === undefined) return ''

  // L'API de liste renvoie un entier (0-3), on gère aussi les chaînes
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

export default function JobList({ offers = [], onSelect }) {
  return (
    <div>
      <h2>Offres d'emploi</h2>
      {offers.length === 0 && <p>Aucune offre ne correspond à vos critères.</p>}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: '1rem',
        }}
      >
        {offers.map((offer) => (
          <article key={offer.id} className="job-card">
            <h3>{offer.title}</h3>
            {offer.company && (
              <p className="job-card-meta">{offer.company.name}</p>
            )}
            {offer.location && (
              <p className="job-card-location job-card-meta">
                📍 {offer.location}
              </p>
            )}

            <div className="job-card-footer">
              {offer.contract_type !== null && offer.contract_type !== undefined && (
                <span className="job-contract-pill">
                  {formatContractType(offer.contract_type)}
                </span>
              )}

              {offer.salary != null && (
                <span className="job-card-meta" style={{ marginLeft: '0.5rem' }}>
                  💰 {offer.salary}
                </span>
              )}

              {onSelect && (
                <button
                  type="button"
                  onClick={() => onSelect(offer)}
                  className="btn-secondary"
                >
                  Voir le détail
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
