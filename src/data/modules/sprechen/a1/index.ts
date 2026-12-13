import type { PlanningTask, SpeakingPhrase, PresentationTopic, DiscussionPrompt } from '../../../../types/modules'
import { sprechenPlanningTasksA1Lesson1_5 } from './lesson1_5'
import { sprechenRedemittelA1Lesson1_5 } from './lesson1_5'
import { presentationTopicsA1Lesson1_5 } from './lesson1_5'
import { discussionPromptsA1Lesson1_5 } from './lesson1_5'
import { sprechenPlanningTasksA1Lesson6_10 } from './lesson6_10'
import { sprechenRedemittelA1Lesson6_10 } from './lesson6_10'
import { presentationTopicsA1Lesson6_10 } from './lesson6_10'
import { discussionPromptsA1Lesson6_10 } from './lesson6_10'

export const sprechenPlanningTasksA1: PlanningTask[] = [
  ...sprechenPlanningTasksA1Lesson1_5,
  ...sprechenPlanningTasksA1Lesson6_10,
]

export const sprechenRedemittelA1: SpeakingPhrase[] = [
  ...sprechenRedemittelA1Lesson1_5,
  ...sprechenRedemittelA1Lesson6_10,
]

export const presentationTopicsA1: PresentationTopic[] = [
  ...presentationTopicsA1Lesson1_5,
  ...presentationTopicsA1Lesson6_10,
]

export const discussionPromptsA1: DiscussionPrompt[] = [
  ...discussionPromptsA1Lesson1_5,
  ...discussionPromptsA1Lesson6_10,
]
