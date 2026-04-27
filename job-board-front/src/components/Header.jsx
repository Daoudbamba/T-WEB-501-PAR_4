// Header / Navbar principal

export default function Header({ currentPage, onNavigate, hasCompany }) {
  const navButtonStyle = (page) => ({
    fontWeight: currentPage === page ? 'bold' : 'normal',
    marginRight: '0.5rem',
  })

  return (
    <header
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '1rem',
      }}
    >
      <div>
        <h1>JobBoard</h1>
        <p style={{ margin: 0, fontSize: '0.85rem', color: '#6b7280' }}>
          Candidats & entreprises, réunis sur une même plateforme
        </p>
      </div>
      <nav>
        <button
          onClick={() => onNavigate && onNavigate('home')}
          style={navButtonStyle('home')}
        >
          Accueil
        </button>
        {hasCompany && (
          <button
            onClick={() => onNavigate && onNavigate('company')}
            style={navButtonStyle('company')}
          >
            Espace entreprise
          </button>
        )}
        <button
          onClick={() => onNavigate && onNavigate('applications')}
          style={navButtonStyle('applications')}
        >
          Mes candidatures
        </button>
        <button
          onClick={() => onNavigate && onNavigate('account')}
          style={navButtonStyle('account')}
        >
          Mon compte
        </button>
        <button
          onClick={() => onNavigate && onNavigate('login')}
          style={navButtonStyle('login')}
        >
          Connexion
        </button>
        <button
          onClick={() => onNavigate && onNavigate('register')}
          style={navButtonStyle('register')}
        >
          Inscription
        </button>
        <button
          onClick={() => onNavigate && onNavigate('company-register')}
          style={navButtonStyle('company-register')}
        >
          Inscription entreprise
        </button>
      </nav>
    </header>
  )
}
