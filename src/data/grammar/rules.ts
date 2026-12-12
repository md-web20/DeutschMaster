import type { GrammarRule } from '../../types/app'
import { a1Grammar } from './a1'
import { a2Grammar } from './a2'
import { b1Grammar } from './b1'

export const grammarRules: GrammarRule[] = [
  ...a1Grammar,
  ...a2Grammar,
  ...b1Grammar,
]