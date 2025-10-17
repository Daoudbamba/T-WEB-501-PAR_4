import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import {
  createJobOffer,
  fetchJobOffers,
  fetchJobOfferById,
  updateJobOffer,
  deleteJobOffer
} from "@/services/api/jobOffers"
import { JobOffer } from "@/types/database"

export const jobOfferKeys = {
  all: ["jobOffers"] as const,
  lists: () => [...jobOfferKeys.all, "list"] as const,
  list: (params: { page?: number; limit?: number }) =>
    [...jobOfferKeys.lists(), params] as const,
  details: () => [...jobOfferKeys.all, "detail"] as const,
  detail: (id: number) => [...jobOfferKeys.details(), id] as const,
}

export function useJobOffers(params: { page?: number; limit?: number } = {}) {
  return useQuery({
    queryKey: jobOfferKeys.list(params),
    queryFn: () => fetchJobOffers(params),
  })
}

export function useJobOffer(jobOfferId: number) {
  return useQuery({
    queryKey: jobOfferKeys.detail(jobOfferId),
    queryFn: () => fetchJobOfferById(jobOfferId),
    enabled: !!jobOfferId,
  })
}

export function useCreateJobOffer() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: Partial<JobOffer>) => createJobOffer(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: jobOfferKeys.all })
    },
  })
}

export function useUpdateJobOffer() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ jobOfferId, data }: { jobOfferId: number; data: Partial<JobOffer> }) =>
      updateJobOffer(jobOfferId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: jobOfferKeys.all })
    },
  })
}

export function useDeleteJobOffer() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (jobOfferId: number) => deleteJobOffer(jobOfferId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: jobOfferKeys.all })
    },
  })
}
