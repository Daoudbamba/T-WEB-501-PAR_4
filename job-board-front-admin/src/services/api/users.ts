import { makeRequest, getParamsStr, RequestMethod } from "../utils"
import type {User, PaginationResponse} from "@/types/database";
import {API_BASE_URL} from "./common";


export async function createUser(userData: Partial<User> & { password: string }): Promise<void> {
  const response = await makeRequest(
    RequestMethod.POST,
    `${API_BASE_URL}/admin/user`,
    userData
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to create user")
  }
}

export async function fetchUsers(params: {
  page?: number
  limit?: number
}): Promise<PaginationResponse<User>> {
  const queryString = getParamsStr({
    page: params.page ?? 1,
    limit: params.limit ?? 10,
  })

  const response = await makeRequest(
    RequestMethod.GET,
    `${API_BASE_URL}/admin/user${queryString}`
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to fetch users")
  }

  return response.json()
}

export async function fetchUserById(userId: string): Promise<User> {
  const response = await makeRequest(
    RequestMethod.GET,
    `${API_BASE_URL}/admin/user/${userId}`
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to fetch user")
  }

  const data = await response.json()
  return data.data || data
}

export async function updateUser(
  userId: string,
  userData: Partial<User>
): Promise<void> {
  const response = await makeRequest(
    RequestMethod.PUT,
    `${API_BASE_URL}/admin/user/${userId}`,
    userData
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to update user")
  }
}

export async function deleteUser(userId: string): Promise<void> {
  const response = await makeRequest(
    RequestMethod.DELETE,
    `${API_BASE_URL}/admin/user/${userId}`
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to delete user")
  }
}
