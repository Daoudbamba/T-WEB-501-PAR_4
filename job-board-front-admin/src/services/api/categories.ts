import { makeRequest, getParamsStr, RequestMethod } from "../utils"
import type { Category, PaginationResponse } from "@/types/database"
import { API_BASE_URL } from "./common"

export async function fetchCategories(params: {
  page?: number
  limit?: number
}): Promise<PaginationResponse<Category>> {
  const queryString = getParamsStr({
    page: params.page ?? 1,
    limit: params.limit ?? 10,
  })

  const response = await makeRequest(
    RequestMethod.GET,
    `${API_BASE_URL}/admin/category${queryString}`
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to fetch categories")
  }

  return response.json()
}

export async function fetchCategoryById(categoryId: number): Promise<Category> {
  const response = await makeRequest(
    RequestMethod.GET,
    `${API_BASE_URL}/admin/category/${categoryId}`
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to fetch category")
  }

  const data = await response.json()
  return data
}

export async function createCategory(categoryData: Partial<Category>): Promise<void> {
  const response = await makeRequest(
    RequestMethod.POST,
    `${API_BASE_URL}/admin/category`,
    categoryData
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to create category")
  }
}

export async function updateCategory(
  categoryId: number,
  categoryData: Partial<Category>
): Promise<void> {
  const response = await makeRequest(
    RequestMethod.PUT,
    `${API_BASE_URL}/admin/category/${categoryId}`,
    categoryData
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to update category")
  }
}

export async function deleteCategory(categoryId: number): Promise<void> {
  const response = await makeRequest(
    RequestMethod.DELETE,
    `${API_BASE_URL}/admin/category/${categoryId}`
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to delete category")
  }
}
