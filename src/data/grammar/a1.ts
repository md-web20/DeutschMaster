import type { GrammarRule } from '../../types/grammar'
import { kapitel1_5Grammar } from './a1/kapitel1_5'
import { kapitel6_10Grammar } from './a1/kapitel6_10'
import { kapitel11_15Grammar } from './a1/kapitel11_15'
import { kapitel16_20Grammar } from './a1/kapitel16_20'
import { kapitel21_25Grammar } from './a1/kapitel21_25'
import { kapitel26_30Grammar } from './a1/kapitel26_30'

export const a1Grammar: GrammarRule[] = [
  ...kapitel1_5Grammar,
  ...kapitel6_10Grammar,
  ...kapitel11_15Grammar,
  ...kapitel16_20Grammar,
  ...kapitel21_25Grammar,
  ...kapitel26_30Grammar,
]
