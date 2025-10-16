import { createContext, useContext, ReactNode } from "react"
import { useCheckAuth } from "@/hooks/useAuth"

interface AuthContextType {
  isAuthenticated: boolean
  isAdmin: boolean
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const { data, isLoading } = useCheckAuth()

  const value: AuthContextType = {
    isAuthenticated: data?.isAuthenticated ?? false,
    isAdmin: data?.isAdmin ?? false,
    isLoading,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuthContext() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuthContext must be used within an AuthProvider")
  }
  return context
}
