import { makeRequest, getParamsStr, RequestMethod } from "../utils"
import type { Company, PaginationResponse } from "@/types/database"
import { API_BASE_URL } from "./common"

export async function fetchCompanies(params: {
  page?: number
  limit?: number
}): Promise<PaginationResponse<Company>> {
  const queryString = getParamsStr({
    page: params.page ?? 1,
    limit: params.limit ?? 10,
  })

  const response = await makeRequest(
    RequestMethod.GET,
    `${API_BASE_URL}/admin/company${queryString}`
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to fetch companies")
  }

  return response.json()
}

export async function fetchCompanyById(companyId: number): Promise<Company> {
  const response = await makeRequest(
    RequestMethod.GET,
    `${API_BASE_URL}/admin/company/${companyId}`
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to fetch company")
  }

  const data = await response.json()
  return data.data || data
}

export async function createCompany(companyData: Partial<Company>): Promise<void> {
  const response = await makeRequest(
    RequestMethod.POST,
    `${API_BASE_URL}/admin/company`,
    companyData
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to create company")
  }
}

export async function updateCompany(
  companyId: number,
  companyData: Partial<Company>
): Promise<void> {
  const response = await makeRequest(
    RequestMethod.PUT,
    `${API_BASE_URL}/admin/company/${companyId}`,
    companyData
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to update company")
  }
}

export async function deleteCompany(companyId: number): Promise<void> {
  const response = await makeRequest(
    RequestMethod.DELETE,
    `${API_BASE_URL}/admin/company/${companyId}`
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to delete company")
  }
}
