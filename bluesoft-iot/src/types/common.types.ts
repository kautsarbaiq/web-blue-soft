export interface ApiResponse<T> {
  data: T
  message?: string
  success: boolean
}

export type Nullable<T> = T | null
