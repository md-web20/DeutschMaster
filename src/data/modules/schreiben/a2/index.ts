import type { WritingTask, WritingPhrase } from '../../../../types/modules'
import { schreibenTasksA2Lesson1_5 } from './lesson1_5'
import { schreibenRedemittelA2Lesson1_5 } from './lesson1_5'
import { schreibenTasksA2Lesson6_10 } from './lesson6_10'
import { schreibenRedemittelA2Lesson6_10 } from './lesson6_10'
import { schreibenTasksA2Lesson11_15 } from './lesson11_15'
import { schreibenRedemittelA2Lesson11_15 } from './lesson11_15'

export const schreibenTasksA2: WritingTask[] = [
  ...schreibenTasksA2Lesson1_5,
  ...schreibenTasksA2Lesson6_10,
  ...schreibenTasksA2Lesson11_15,
]

export const schreibenRedemittelA2: WritingPhrase[] = [
  ...schreibenRedemittelA2Lesson1_5,
  ...schreibenRedemittelA2Lesson6_10,
  ...schreibenRedemittelA2Lesson11_15,
]
