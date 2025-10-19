import { makeRequest, getParamsStr, RequestMethod } from "../utils"
import type { JobOffer, PaginationResponse } from "@/types/database"
import { API_BASE_URL } from "./common"

export async function createJobOffer(jobOfferData: Partial<JobOffer>): Promise<void> {
  const response = await makeRequest(
    RequestMethod.POST,
    `${API_BASE_URL}/admin/job-offer`,
    jobOfferData
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to create job offer")
  }
}

export async function fetchJobOffers(params: {
  page?: number
  limit?: number
}): Promise<PaginationResponse<JobOffer>> {
  const queryString = getParamsStr({
    page: params.page ?? 1,
    limit: params.limit ?? 10,
  })

  const response = await makeRequest(
    RequestMethod.GET,
    `${API_BASE_URL}/admin/job-offer${queryString}`
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to fetch job offers")
  }

  return response.json()
}

export async function fetchJobOfferById(jobOfferId: number): Promise<JobOffer> {
  const response = await makeRequest(
    RequestMethod.GET,
    `${API_BASE_URL}/admin/job-offer/${jobOfferId}`
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to fetch job offer")
  }

  const data = await response.json()
  return data
}

export async function updateJobOffer(
  jobOfferId: number,
  jobOfferData: Partial<JobOffer>
): Promise<void> {
  const response = await makeRequest(
    RequestMethod.PUT,
    `${API_BASE_URL}/admin/job-offer/${jobOfferId}`,
    jobOfferData
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to update job offer")
  }
}

export async function deleteJobOffer(jobOfferId: number): Promise<void> {
  const response = await makeRequest(
    RequestMethod.DELETE,
    `${API_BASE_URL}/admin/job-offer/${jobOfferId}`
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to delete job offer")
  }
}
