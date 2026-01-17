export type DayOfWeek = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday'

export type TopicId =
  | 'numbers'
  | 'animals'
  | 'food'
  | 'colors'
  | 'shapes'
  | 'letters'
  | 'nature'
  | 'music'

export interface Topic {
  id: TopicId
  name: string
  icon: string
  color: string
  bgColor: string
}

export interface Activity {
  id: string
  title: string
  description: string
  duration: number // in minutes
  type: 'game' | 'craft' | 'video' | 'worksheet' | 'physical' | 'story'
  icon: string
}

export interface DaySchedule {
  day: DayOfWeek
  topic: TopicId | null
  activities: Activity[]
}

export interface WeekSchedule {
  [key: string]: DaySchedule
}

export const DAYS: DayOfWeek[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

export const TOPICS: Topic[] = [
  { id: 'numbers', name: 'Numbers', icon: '🔢', color: 'text-sky', bgColor: 'bg-sky' },
  { id: 'animals', name: 'Animals', icon: '🦁', color: 'text-peach', bgColor: 'bg-peach' },
  { id: 'food', name: 'Food', icon: '🍎', color: 'text-coral', bgColor: 'bg-coral' },
  { id: 'colors', name: 'Colors', icon: '🎨', color: 'text-lavender', bgColor: 'bg-lavender' },
  { id: 'shapes', name: 'Shapes', icon: '⭐', color: 'text-sunshine', bgColor: 'bg-sunshine' },
  { id: 'letters', name: 'Letters', icon: '📚', color: 'text-mint', bgColor: 'bg-mint' },
  { id: 'nature', name: 'Nature', icon: '🌻', color: 'text-mint', bgColor: 'bg-mint' },
  { id: 'music', name: 'Music', icon: '🎵', color: 'text-bubblegum', bgColor: 'bg-bubblegum' },
]

export const getTopicById = (id: TopicId): Topic | undefined => {
  return TOPICS.find(topic => topic.id === id)
}
