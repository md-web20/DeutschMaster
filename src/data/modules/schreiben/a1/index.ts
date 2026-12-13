import type { WritingTask, WritingPhrase } from '../../../../types/modules'
import { schreibenTasksA1Lesson1_5 } from './lesson1_5'
import { schreibenRedemittelA1Lesson1_5 } from './lesson1_5'
import { schreibenTasksA1Lesson6_10 } from './lesson6_10'
import { schreibenRedemittelA1Lesson6_10 } from './lesson6_10'

export const schreibenTasksA1: WritingTask[] = [
  ...schreibenTasksA1Lesson1_5,
  ...schreibenTasksA1Lesson6_10,
]

export const schreibenRedemittelA1: WritingPhrase[] = [
  ...schreibenRedemittelA1Lesson1_5,
  ...schreibenRedemittelA1Lesson6_10,
]
