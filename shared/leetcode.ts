export interface PracticeStats {
  total: number
  easy: number
  medium: number
  hard: number
  activeDays: number
  year: number
  badges: string[]
  calendar: Record<string, number>
  checkedAt: string
}

export function isPracticeStats(value: unknown): value is PracticeStats {
  if (!value || typeof value !== 'object') return false
  const data = value as PracticeStats
  const counts = [data.easy, data.medium, data.hard, data.activeDays, data.total]
  return (
    counts.every((n) => Number.isSafeInteger(n) && n >= 0) &&
    data.total === data.easy + data.medium + data.hard &&
    Number.isInteger(data.year) &&
    data.year >= 2020 &&
    Array.isArray(data.badges) &&
    data.badges.every((b) => typeof b === 'string') &&
    !!data.calendar &&
    typeof data.calendar === 'object' &&
    !Array.isArray(data.calendar) &&
    Object.values(data.calendar).every((n) => Number.isSafeInteger(n) && n >= 0) &&
    typeof data.checkedAt === 'string' &&
    Number.isFinite(Date.parse(data.checkedAt))
  )
}
