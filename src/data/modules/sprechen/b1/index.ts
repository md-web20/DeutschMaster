import type { DiscussionPrompt, PlanningTask, PresentationTopic, SpeakingPhrase, SpeakingTaskItem } from '../../../../types/modules'
import { sprechenB1Lesson1 } from './lesson1'
import { sprechenB1Lesson2 } from './lesson2'
import { sprechenB1Lesson3 } from './lesson3'
import { sprechenB1Lesson4 } from './lesson4'
import { sprechenB1Lesson5 } from './lesson5'
import { sprechenB1Lesson6 } from './lesson6'
import { sprechenB1Lesson7 } from './lesson7'
import { sprechenB1Lesson8 } from './lesson8'
import { sprechenB1Lesson9 } from './lesson9'
import { sprechenB1Lesson10 } from './lesson10'
import { sprechenB1Lesson11 } from './lesson11'
import { sprechenB1Lesson12 } from './lesson12'
import { sprechenB1Lesson13 } from './lesson13'
import { sprechenB1Lesson14 } from './lesson14'
import { sprechenB1Lesson15 } from './lesson15'
import { sprechenB1Lesson16 } from './lesson16'
import { sprechenB1Lesson17 } from './lesson17'
import { sprechenB1Lesson18 } from './lesson18'
import { sprechenB1Lesson19 } from './lesson19'
import { sprechenB1Lesson20 } from './lesson20'
import { sprechenRedemittelB1Lesson1 } from './lesson1'
import { sprechenRedemittelB1Lesson6_10 } from './lesson6_10'
import { sprechenRedemittelB1Lesson11_15 } from './lesson11_15'
import { sprechenRedemittelB1Lesson16_20 } from './lesson16_20'

export const sprechenB1Lessons: SpeakingTaskItem[] = [
  ...sprechenB1Lesson1,
  ...sprechenB1Lesson2,
  ...sprechenB1Lesson3,
  ...sprechenB1Lesson4,
  ...sprechenB1Lesson5,
  ...sprechenB1Lesson6,
  ...sprechenB1Lesson7,
  ...sprechenB1Lesson8,
  ...sprechenB1Lesson9,
  ...sprechenB1Lesson10,
  ...sprechenB1Lesson11,
  ...sprechenB1Lesson12,
  ...sprechenB1Lesson13,
  ...sprechenB1Lesson14,
  ...sprechenB1Lesson15,
  ...sprechenB1Lesson16,
  ...sprechenB1Lesson17,
  ...sprechenB1Lesson18,
  ...sprechenB1Lesson19,
  ...sprechenB1Lesson20,
]

export const sprechenPlanningTasksB1: PlanningTask[] = []
export const presentationTopicsB1: PresentationTopic[] = []
export const discussionPromptsB1: DiscussionPrompt[] = []

for (const item of sprechenB1Lessons) {
  if (item.kind === 'planning') sprechenPlanningTasksB1.push(item.task)
  if (item.kind === 'presentation') presentationTopicsB1.push(item.task)
  if (item.kind === 'discussion') discussionPromptsB1.push(item.task)
}

export const sprechenRedemittelB1: SpeakingPhrase[] = [
  ...sprechenRedemittelB1Lesson1,
  ...sprechenRedemittelB1Lesson6_10,
  ...sprechenRedemittelB1Lesson11_15,
  ...sprechenRedemittelB1Lesson16_20,
]
