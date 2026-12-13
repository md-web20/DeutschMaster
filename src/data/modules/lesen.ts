import type { ReadingExercise } from '../../types/modules'
import { lesenExercisesA1 } from './lesen/a1'
import { lesenExercisesA2 } from './lesen/a2'
import { lesenExercisesB1 } from './lesen/b1'

export const lesenExercises: ReadingExercise[] = [
  ...lesenExercisesA1,
  ...lesenExercisesA2,
  ...lesenExercisesB1,
]

export { commonGlossary } from './lesen/glossary'
