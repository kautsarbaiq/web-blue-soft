import { Loader } from '@/components/common/Loader'
import { useUsers } from '../hooks/useUsers'

export function UserList() {
  const { data, isLoading } = useUsers()

  if (isLoading) return <Loader />

  return (
    <ul>
      {data?.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  )
}
