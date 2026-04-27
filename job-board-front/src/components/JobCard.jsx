// Carte individuelle d'une offre
// TODO: afficher titre, entreprise, localisation, type de contrat, etc.

export default function JobCard({ offer, onClick }) {
  if (!offer) return null

  return (
    <article onClick={onClick}>
      <h3>{offer.title}</h3>
      {/* TODO: autres infos (company, location, salary, contract type...) */}
    </article>
  )
}
