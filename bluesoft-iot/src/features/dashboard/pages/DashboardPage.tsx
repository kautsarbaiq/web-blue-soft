import { Loader } from '@/components/common/Loader'
import { StatsCard } from '../components/StatsCard'
import { useDashboardStats } from '../hooks/useDashboardStats'

export default function DashboardPage() {
  const { data, isLoading } = useDashboardStats()

  if (isLoading) return <Loader />

  return (
    <section>
      <h1>Dashboard</h1>
      <StatsCard label="Total users" value={data?.totalUsers ?? 0} />
      <StatsCard label="Active sessions" value={data?.activeSessions ?? 0} />
    </section>
  )
}
