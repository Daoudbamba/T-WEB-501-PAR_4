import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import {
  createApplication,
  fetchApplications,
  fetchApplicationById,
  updateApplication,
  deleteApplication
} from "@/services/api/applications"
import type {Application} from "@/types/database";

export const applicationKeys = {
  all: ["applications"] as const,
  lists: () => [...applicationKeys.all, "list"] as const,
  list: (params: { page?: number; limit?: number }) =>
    [...applicationKeys.lists(), params] as const,
  details: () => [...applicationKeys.all, "detail"] as const,
  detail: (id: number) => [...applicationKeys.details(), id] as const,
}

export function useApplications(params: { page?: number; limit?: number } = {}) {
  return useQuery({
    queryKey: applicationKeys.list(params),
    queryFn: () => fetchApplications(params),
  })
}

export function useApplication(applicationId: number) {
  return useQuery({
    queryKey: applicationKeys.detail(applicationId),
    queryFn: () => fetchApplicationById(applicationId),
    enabled: !!applicationId,
  })
}

export function useCreateApplication() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: Partial<Application> & { user_id?: string; send_notification?: boolean }) =>
      createApplication(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: applicationKeys.all })
    },
  })
}

export function useUpdateApplication() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ applicationId, data }: { applicationId: number; data: Partial<Application> }) =>
      updateApplication(applicationId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: applicationKeys.all })
    },
  })
}

export function useDeleteApplication() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (applicationId: number) => deleteApplication(applicationId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: applicationKeys.all })
    },
  })
}
