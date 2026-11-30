import type { VocabItem } from '../../types/app'
import { a1Vocab } from './a1'
import { a2Vocab } from './a2'
import { b1Vocab } from './b1'
import { b2Vocab } from './b2'

export const vocab: VocabItem[] = [
  ...a1Vocab,
  ...a2Vocab,
  ...b1Vocab,
  ...b2Vocab,
]

// Paste new words into the matching level array in a1.ts, a2.ts, b1.ts, or b2.ts.
