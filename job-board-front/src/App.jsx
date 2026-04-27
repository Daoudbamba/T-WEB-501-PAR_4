import { useEffect, useState } from 'react'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import AccountPage from './pages/AccountPage'
import ApplicationsPage from './pages/ApplicationsPage'
import CompanyDashboard from './pages/CompanyDashboard'
import CompanyRegisterPage from './pages/CompanyRegisterPage'
import Header from './components/Header'
import { getProfile } from './api/profile'

// Shell principal : bascule entre les différentes pages
export default function App() {
  const [page, setPage] = useState('home')
  const [hasCompany, setHasCompany] = useState(false)

  // Charge le profil pour savoir si l'utilisateur est associé à une entreprise
  const refreshProfile = async () => {
    try {
      const result = await getProfile()

      if (!result.ok || !result.data) {
        setHasCompany(false)
        return
      }

      setHasCompany(!!result.data.company)
    } catch {
      setHasCompany(false)
    }
  }

  useEffect(() => {
    // tentative silencieuse au chargement : si non connecté, hasCompany restera false
    refreshProfile()
  }, [])

  const goHome = () => setPage('home')

  const handleLoginSuccess = async () => {
    await refreshProfile()
    goHome()
  }

  return (
    <div className="app-container">
      <Header
        currentPage={page}
        onNavigate={setPage}
        hasCompany={hasCompany}
      />

      {page === 'home' && <HomePage />}
      {page === 'login' && <LoginPage onLoginSuccess={handleLoginSuccess} />}
      {page === 'register' && (
        <RegisterPage
          onRegisterSuccess={() => {
            // après inscription, on peut rediriger vers la connexion
            setPage('login')
          }}
        />
      )}
      {page === 'company-register' && (
        <CompanyRegisterPage
          onRegisterSuccess={() => {
            setPage('login')
          }}
        />
      )}
      {page === 'account' && (
        <AccountPage
          onLogout={() => {
            // après déconnexion, retour à l'accueil
            setHasCompany(false)
            setPage('home')
          }}
        />
      )}
      {page === 'applications' && <ApplicationsPage />}
      {page === 'company' && <CompanyDashboard />}
    </div>
  )
}
