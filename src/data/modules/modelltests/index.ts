import type { ModelltestSet } from './types'
import { modelltest1 } from './test1'
import { modelltest2 } from './test2'
import { modelltest3 } from './test3'
import { modelltest4 } from './test4'
import { modelltest5 } from './test5'
import { modelltest6 } from './test6'
import { modelltest7 } from './test7'
import { modelltest8 } from './test8'
import { modelltest9 } from './test9'
import { modelltest10 } from './test10'
import { modelltest11 } from './test11'
import { modelltest12 } from './test12'
import { modelltest13 } from './test13'
import { modelltest14 } from './test14'
import { modelltest15 } from './test15'
import { modelltest16 } from './test16'
import { modelltest17 } from './test17'
import { modelltest18 } from './test18'
import { modelltest19 } from './test19'
import { modelltest20 } from './test20'
import { supplementalModelltests } from './supplemental'
export { modelltestDurations } from './types'
export type { ModelltestModule, ModelltestSet } from './types'

export const numberedModelltests: ModelltestSet[] = [
  modelltest1,
  modelltest2,
  modelltest3,
  modelltest4,
  modelltest5,
  modelltest6,
  modelltest7,
  modelltest8,
  modelltest9,
  modelltest10,
  modelltest11,
  modelltest12,
  modelltest13,
  modelltest14,
  modelltest15,
  modelltest16,
  modelltest17,
  modelltest18,
  modelltest19,
  modelltest20,
]

export const modelltests: ModelltestSet[] = [...numberedModelltests, ...supplementalModelltests]
