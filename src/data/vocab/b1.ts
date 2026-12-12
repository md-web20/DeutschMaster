import type { VocabItem } from '../../types/app'
import { b1Tier1 } from './b1-tier1'
import { b1Tier2 } from './b1-tier2'
import { b1Tier3 } from './b1-tier3'

export const b1Vocab: VocabItem[] = [
  ...b1Tier1,
  ...b1Tier2,
  ...b1Tier3,
]