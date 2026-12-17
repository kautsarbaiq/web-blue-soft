import { apiEndpoints } from '@/services/api/apiEndpoints'
import { axiosInstance } from '@/services/api/axiosInstance'
import type { User } from '../types/user.types'

export async function getUsers(): Promise<User[]> {
  const { data } = await axiosInstance.get<User[]>(apiEndpoints.users.list)
  return data
}
