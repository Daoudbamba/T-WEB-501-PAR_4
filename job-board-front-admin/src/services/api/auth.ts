import { makeRequest, RequestMethod } from "../utils"
import {API_BASE_URL} from "./common";

export interface LoginCredentials {
  email: string
  password: string
}

export interface LoginResponse {
  message: string
}

export async function login(credentials: LoginCredentials): Promise<LoginResponse> {
  const response = await makeRequest(
    RequestMethod.POST,
    `${API_BASE_URL}/auth/login`,
    credentials
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Login failed")
  }

  const data = await response.json()
  return data
}

export async function logout(): Promise<void> {
  const response = await makeRequest(
    RequestMethod.POST,
    `${API_BASE_URL}/auth/logout`
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Logout failed")
  }
}

export async function checkAuth(): Promise<{ isAuthenticated: boolean; isAdmin: boolean }> {
  try {
    // Test with any route to see if user is authenticated
    const response = await makeRequest(
      RequestMethod.GET,
      `${API_BASE_URL}/admin/user?page=1&limit=1`
    )

    if (response.ok) {
      return { isAuthenticated: true, isAdmin: true }
    }

    return { isAuthenticated: false, isAdmin: false }
  } catch (error) {
    return { isAuthenticated: false, isAdmin: false }
  }
}
