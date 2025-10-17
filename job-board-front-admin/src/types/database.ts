export enum ContractType {
  PERMANENT = 0,
  FIXED_TERM = 1,
  INTERNSHIP = 2,
  FREELANCE = 3,
}

export enum JobOfferStatus {
  ACTIVE = 0,
  EXPIRED = 1,
  SUSPENDED = 2,
}

export enum ApplicationStatus {
  PENDING = 0,
  ACCEPTED = 1,
  REJECTED = 2,
}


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
  company?: Company // For api only, because it can appears when data requested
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
  category?: Category // For api only, because it can appears when data requested
  company?: Company // For api only, because it can appears when data requested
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
  job_offer?: JobOffer // For api only, because it can appears when data requested
}

// For pagination only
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
