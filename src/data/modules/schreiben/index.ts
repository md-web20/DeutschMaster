import type { WritingTask, WritingPhrase } from '../../../types/modules'
import { schreibenTasksA1 as schreibenTasksA1Data } from './a1'
import { schreibenTasksA2 as schreibenTasksA2Data } from './a2'
import { schreibenTasksB1 as schreibenTasksB1Data } from './b1'
import { schreibenRedemittelA1 as schreibenRedemittelA1Data } from './a1'
import { schreibenRedemittelA2 as schreibenRedemittelA2Data } from './a2'
import { schreibenRedemittelB1 as schreibenRedemittelB1Data } from './b1'

export const schreibenTasks: WritingTask[] = [
  ...schreibenTasksA1Data,
  ...schreibenTasksA2Data,
  ...schreibenTasksB1Data,
]

export const schreibenRedemittel: WritingPhrase[] = [
  ...schreibenRedemittelA1Data,
  ...schreibenRedemittelA2Data,
  ...schreibenRedemittelB1Data,
]
