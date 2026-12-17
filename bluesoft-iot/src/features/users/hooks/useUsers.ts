import { useQuery } from '@tanstack/react-query'
import { QUERY_KEYS } from '@/utils/constants'
import { getUsers } from '../services/userService'

export function useUsers() {
  return useQuery({ queryKey: [QUERY_KEYS.users], queryFn: getUsers })
}
