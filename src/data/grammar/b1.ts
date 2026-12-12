import type { GrammarRule } from '../../types/grammar'
import { b1Kapitel1_3 } from './b1/kapitel1_3'
import { b1Kapitel4_6 } from './b1/kapitel4_6'
import { b1Kapitel7_9 } from './b1/kapitel7_9'
import { b1Kapitel10_12 } from './b1/kapitel10_12'
import { b1Kapitel13_15 } from './b1/kapitel13_15'
import { b1Kapitel16_18 } from './b1/kapitel16_18'
import { b1Kapitel19_21 } from './b1/kapitel19_21'
import { b1Kapitel22_24 } from './b1/kapitel22_24'
import { b1Kapitel25_27 } from './b1/kapitel25_27'
import { b1Kapitel28_30 } from './b1/kapitel28_30'

export const b1Grammar: GrammarRule[] = [
  ...b1Kapitel1_3,
  ...b1Kapitel4_6,
  ...b1Kapitel7_9,
  ...b1Kapitel10_12,
  ...b1Kapitel13_15,
  ...b1Kapitel16_18,
  ...b1Kapitel19_21,
  ...b1Kapitel22_24,
  ...b1Kapitel25_27,
  ...b1Kapitel28_30,
]