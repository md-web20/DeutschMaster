import type { ListeningExercise } from '../../../types/modules'
import { hoerenExercisesA1 as hoerenExercisesA1Data } from './a1'
import { hoerenExercisesA2 as hoerenExercisesA2Data } from './a2'
import { hoerenExercisesB1 as hoerenExercisesB1Data } from './b1'

export const hoerenExercises: ListeningExercise[] = [
  ...hoerenExercisesA1Data,
  ...hoerenExercisesA2Data,
  ...hoerenExercisesB1Data,
]
