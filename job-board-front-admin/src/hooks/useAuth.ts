import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { login, logout, checkAuth } from "@/services/api/auth"
import type { LoginCredentials } from "@/services/api/auth"
import { useNavigate } from "react-router-dom"

// Query keys
export const authKeys = {
  all: ["auth"] as const,
  check: () => [...authKeys.all, "check"] as const,
}

// Check authentication status
export function useCheckAuth() {
  return useQuery({
    queryKey: authKeys.check(),
    queryFn: checkAuth,
    retry: false,
    staleTime: 1000 * 60 * 5, // 5 minutes
  })
}

// Login mutation
export function useLogin() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (credentials: LoginCredentials) => login(credentials),
    onSuccess: async () => {
      // Invalider et attendre le refetch
      await queryClient.invalidateQueries({ queryKey: authKeys.check() })      
      // Rediriger vers le dashboard
      navigate("/")
    },
  })
}

// Logout mutation
export function useLogout() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      // Clear all queries
      queryClient.clear()
      // Rediriger vers la page de login
      navigate("/login")
    },
  })
}
