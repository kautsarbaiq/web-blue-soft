export type StoryCategory =
  | 'IoT Solutions'
  | 'Mobile Apps'
  | 'Custom Software'
  | 'Data & Analytics'
  | 'Cloud & DevOps'
  | 'AI & Machine Learning'

export interface ClientStory {
  id: string
  no: string
  iconKey: string
  industry: string
  category: StoryCategory
  client: string
  location: string
  title: string
  challenge: string
  approach: string
  metrics: { value: string; label: string }[]
  timeline: { discover: number; design: number; build: number; launch: number }
  tags: string[]
  quote: string
  authorInitials: string
  author: string
  role: string
}
