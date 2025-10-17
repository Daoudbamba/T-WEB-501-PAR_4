import { makeRequest, getParamsStr, RequestMethod } from "../utils"
import type { Application, PaginationResponse } from "@/types/database"
import { API_BASE_URL } from "./common"

export async function createApplication(applicationData: Partial<Application> & {
  user_id?: string
  send_notification?: boolean
}): Promise<void> {
  const response = await makeRequest(
    RequestMethod.POST,
    `${API_BASE_URL}/admin/application`,
    applicationData
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to create application")
  }
}

export async function fetchApplications(params: {
  page?: number
  limit?: number
}): Promise<PaginationResponse<Application>> {
  const queryString = getParamsStr({
    page: params.page ?? 1,
    limit: params.limit ?? 10,
  })

  const response = await makeRequest(
    RequestMethod.GET,
    `${API_BASE_URL}/admin/application${queryString}`
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to fetch applications")
  }

  return response.json()
}

export async function fetchApplicationById(applicationId: number): Promise<Application> {
  const response = await makeRequest(
    RequestMethod.GET,
    `${API_BASE_URL}/admin/application/${applicationId}`
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to fetch application")
  }

  const data = await response.json()
  return data
}

export async function updateApplication(
  applicationId: number,
  applicationData: Partial<Application>
): Promise<void> {
  const response = await makeRequest(
    RequestMethod.PUT,
    `${API_BASE_URL}/admin/application/${applicationId}`,
    applicationData
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to update application")
  }
}

export async function deleteApplication(applicationId: number): Promise<void> {
  const response = await makeRequest(
    RequestMethod.DELETE,
    `${API_BASE_URL}/admin/application/${applicationId}`
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to delete application")
  }
}
