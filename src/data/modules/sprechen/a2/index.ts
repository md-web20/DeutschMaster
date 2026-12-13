import type { PlanningTask, SpeakingPhrase, PresentationTopic, DiscussionPrompt } from '../../../../types/modules'
import { sprechenPlanningTasksA2Lesson1_5 } from './lesson1_5'
import { sprechenRedemittelA2Lesson1_5 } from './lesson1_5'
import { presentationTopicsA2Lesson1_5 } from './lesson1_5'
import { discussionPromptsA2Lesson1_5 } from './lesson1_5'
import { sprechenPlanningTasksA2Lesson6_10 } from './lesson6_10'
import { sprechenRedemittelA2Lesson6_10 } from './lesson6_10'
import { presentationTopicsA2Lesson6_10 } from './lesson6_10'
import { discussionPromptsA2Lesson6_10 } from './lesson6_10'
import { sprechenPlanningTasksA2Lesson11_15 } from './lesson11_15'
import { sprechenRedemittelA2Lesson11_15 } from './lesson11_15'
import { presentationTopicsA2Lesson11_15 } from './lesson11_15'
import { discussionPromptsA2Lesson11_15 } from './lesson11_15'

export const sprechenPlanningTasksA2: PlanningTask[] = [
  ...sprechenPlanningTasksA2Lesson1_5,
  ...sprechenPlanningTasksA2Lesson6_10,
  ...sprechenPlanningTasksA2Lesson11_15,
]

export const sprechenRedemittelA2: SpeakingPhrase[] = [
  ...sprechenRedemittelA2Lesson1_5,
  ...sprechenRedemittelA2Lesson6_10,
  ...sprechenRedemittelA2Lesson11_15,
]

export const presentationTopicsA2: PresentationTopic[] = [
  ...presentationTopicsA2Lesson1_5,
  ...presentationTopicsA2Lesson6_10,
  ...presentationTopicsA2Lesson11_15,
]

export const discussionPromptsA2: DiscussionPrompt[] = [
  ...discussionPromptsA2Lesson1_5,
  ...discussionPromptsA2Lesson6_10,
  ...discussionPromptsA2Lesson11_15,
]
