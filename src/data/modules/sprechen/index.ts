import type { PlanningTask, SpeakingPhrase, PresentationTopic, DiscussionPrompt } from '../../../types/modules'
import { sprechenPlanningTasksA1 as sprechenPlanningTasksA1Data } from './a1'
import { sprechenPlanningTasksA2 as sprechenPlanningTasksA2Data } from './a2'
import { sprechenPlanningTasksB1 as sprechenPlanningTasksB1Data } from './b1'
import { sprechenRedemittelA1 as sprechenRedemittelA1Data } from './a1'
import { sprechenRedemittelA2 as sprechenRedemittelA2Data } from './a2'
import { sprechenRedemittelB1 as sprechenRedemittelB1Data } from './b1'
import { presentationTopicsA1 as presentationTopicsA1Data } from './a1'
import { presentationTopicsA2 as presentationTopicsA2Data } from './a2'
import { presentationTopicsB1 as presentationTopicsB1Data } from './b1'
import { discussionPromptsA1 as discussionPromptsA1Data } from './a1'
import { discussionPromptsA2 as discussionPromptsA2Data } from './a2'
import { discussionPromptsB1 as discussionPromptsB1Data } from './b1'
export { sprechenB1Lessons } from './b1'

export const sprechenPlanningTasks: PlanningTask[] = [
  ...sprechenPlanningTasksB1Data,
  ...sprechenPlanningTasksA2Data,
  ...sprechenPlanningTasksA1Data,
]

export const sprechenRedemittel: SpeakingPhrase[] = [
  ...sprechenRedemittelA1Data,
  ...sprechenRedemittelA2Data,
  ...sprechenRedemittelB1Data,
]

export const presentationTopics: PresentationTopic[] = [
  ...presentationTopicsB1Data,
  ...presentationTopicsA2Data,
  ...presentationTopicsA1Data,
]

export const discussionPrompts: DiscussionPrompt[] = [
  ...discussionPromptsB1Data,
  ...discussionPromptsA1Data,
  ...discussionPromptsA2Data,
]
