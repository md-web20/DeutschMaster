import type { LearningLevel } from '../types/modules'

export type LessonNavigationItem = {
  id: string
  title: string
  level: LearningLevel
  lessonNumber?: number
  part: number
}

export type LessonGroup<T> = {
  key: string
  level: LearningLevel
  number: number
  items: T[]
}

export function getLessonNumber(item: LessonNavigationItem): number {
  const lessonNumber = item.lessonNumber
  if (typeof lessonNumber === 'number' && Number.isInteger(lessonNumber) && lessonNumber > 0) return lessonNumber
  const titleMatch = item.title.match(/\b(?:Lektion|Lesson)\s+0*(\d+)/i)
  const idMatch = item.id.match(/(?:^|[-_])(?:lesson|lektion|l)[-_]?0*(\d+)(?=$|[-_])/i)
  return Number(titleMatch?.[1] ?? idMatch?.[1] ?? 1)
}

export function groupLessons<T extends LessonNavigationItem>(items: T[]): LessonGroup<T>[] {
  const groups = new Map<string, LessonGroup<T>>()
  items.forEach((item) => {
    const number = getLessonNumber(item)
    const key = `${item.level}-${number}`
    const group = groups.get(key) ?? { key, level: item.level, number, items: [] }
    group.items.push(item)
    groups.set(key, group)
  })
  return [...groups.values()]
}
