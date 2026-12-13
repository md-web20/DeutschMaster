import type { ListeningExercise } from '../../../../types/modules'
import { hoerenExercisesA2Lesson1_5 } from './lesson1_5'
import { hoerenExercisesA2Lesson6_10 } from './lesson6_10'
import { hoerenExercisesA2Lesson11_15 } from './lesson11_15'

export const hoerenExercisesA2: ListeningExercise[] = [
  ...hoerenExercisesA2Lesson1_5,
  ...hoerenExercisesA2Lesson6_10,
  ...hoerenExercisesA2Lesson11_15,
]
