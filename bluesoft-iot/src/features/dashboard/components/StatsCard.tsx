interface StatsCardProps {
  label: string
  value: number
}

export function StatsCard({ label, value }: StatsCardProps) {
  return (
    <div className="stats-card">
      <p>{label}</p>
      <strong>{value}</strong>
    </div>
  )
}
