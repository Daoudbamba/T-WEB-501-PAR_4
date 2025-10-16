// Enums matching Python backend
export enum ContractType {
  PERMANENT = "PERMANENT",
  FIXED_TERM = "FIXED_TERM",
  INTERNSHIP = "INTERNSHIP",
  FREELANCE = "FREELANCE",
}

export enum JobOfferStatus {
  ACTIVE = "ACTIVE",
  EXPIRED = "EXPIRED",
  SUSPENDED = "SUSPENDED",
}

export enum ApplicationStatus {
  PENDING = "PENDING",
  ACCEPTED = "ACCEPTED",
  REJECTED = "REJECTED",
}

export enum TokenType {
  PASSWORD_RESET = "PASSWORD_RESET",
}

// Base types
export interface User {
  id: string
  first_name: string
  last_name: string
  email: string
  phone: string
  created_at: string
  modified_at: string
  is_admin: boolean
  bio?: string
  address?: string
  resume: string
  company_id?: number
  company?: Company // Nested company object when populated by API
}

export interface Company {
  id: number
  name: string
  address: string
  siret: string
  website?: string
  logo?: string
  description?: string
  created_at: string
  modified_at: string
}

export interface Category {
  id: number
  name: string
}

export interface JobOffer {
  id: number
  title: string
  description: string
  salary?: number
  location: string
  contract_type: ContractType
  published_at: string
  modified_at: string
  status: JobOfferStatus
  category_id?: number
  company_id: number
  category?: Category
  company?: Company
}

export interface Application {
  id: number
  candidate_id?: string
  cover_letter?: string
  job_offer_id: number
  resume: string
  status: ApplicationStatus
  applied_at: string
  personal_info: Record<string, any>
  candidate?: User
  job_offer?: JobOffer
}

export interface ExpiredToken {
  id: number
  token: string
  created_at: string
  type: TokenType
  user_id?: string
}

// Pagination types
export interface PaginationResponse<T> {
  page: number
  limit: number
  count: number
  result: T[]
}

// API Response types
export interface ApiResponse<T> {
  data: T
  message?: string
}

export interface ApiError {
  error: string
  message: string
}
