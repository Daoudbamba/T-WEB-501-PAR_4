import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import {
  createCompany,
  fetchCompanies,
  fetchCompanyById,
  updateCompany,
  deleteCompany
} from "@/services/api/companies"
import { Company } from "@/types/database"

export const companyKeys = {
  all: ["companies"] as const,
  lists: () => [...companyKeys.all, "list"] as const,
  list: (params: { page?: number; limit?: number }) =>
    [...companyKeys.lists(), params] as const,
  details: () => [...companyKeys.all, "detail"] as const,
  detail: (id: number) => [...companyKeys.details(), id] as const,
}

export function useCompanies(params: { page?: number; limit?: number } = {}) {
  return useQuery({
    queryKey: companyKeys.list(params),
    queryFn: () => fetchCompanies(params),
  })
}

export function useCompany(companyId: number) {
  return useQuery({
    queryKey: companyKeys.detail(companyId),
    queryFn: () => fetchCompanyById(companyId),
    enabled: !!companyId,
  })
}

export function useCreateCompany() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: Partial<Company>) => createCompany(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: companyKeys.all })
    },
  })
}

export function useUpdateCompany() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ companyId, data }: { companyId: number; data: Partial<Company> }) =>
      updateCompany(companyId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: companyKeys.all })
    },
  })
}

export function useDeleteCompany() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (companyId: number) => deleteCompany(companyId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: companyKeys.all })
    },
  })
}
