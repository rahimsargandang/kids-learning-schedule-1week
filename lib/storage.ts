import { WeekSchedule, DaySchedule, DayOfWeek, DAYS } from './types'

const STORAGE_KEY = 'kids-learning-schedule'

export function createEmptySchedule(): WeekSchedule {
  const schedule: WeekSchedule = {}
  DAYS.forEach(day => {
    schedule[day] = {
      day,
      topic: null,
      activities: [],
    }
  })
  return schedule
}

export function saveSchedule(schedule: WeekSchedule): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(schedule))
  } catch (error) {
    console.error('Failed to save schedule:', error)
  }
}

export function loadSchedule(): WeekSchedule {
  if (typeof window === 'undefined') return createEmptySchedule()
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      return JSON.parse(saved) as WeekSchedule
    }
  } catch (error) {
    console.error('Failed to load schedule:', error)
  }
  return createEmptySchedule()
}

export function clearSchedule(): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (error) {
    console.error('Failed to clear schedule:', error)
  }
}

export function updateDaySchedule(
  schedule: WeekSchedule,
  day: DayOfWeek,
  update: Partial<DaySchedule>
): WeekSchedule {
  return {
    ...schedule,
    [day]: {
      ...schedule[day],
      ...update,
    },
  }
}
