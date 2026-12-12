import type { VocabItem } from '../types/app'

export type VocabPracticeExercise = {
  id: string
  titleBn: string
  titleEn: string
  sentence: string
  explanationBn: string
  explanationEn: string
}

function nounArticle(item: VocabItem): string {
  if (item.isPlural) return 'die'
  return item.article?.split('/')[0] ?? 'das'
}

export function createVocabPracticeExercises(item: VocabItem): VocabPracticeExercise[] {
  const noun = item.article !== null
  const verb = item.category === 'Verben'

  if (verb) {
    const reflexive = /^sich\s+/iu.test(item.word)
    const infinitive = item.word.replace(/^sich\s+/iu, '').trim()
    const subjectPhrase = reflexive ? `sich ${infinitive}` : infinitive
    const subject = reflexive ? 'Er' : 'Ich'

    return [
      {
        id: `${item.id}-official`,
        titleBn: 'উদাহরণ সাজান',
        titleEn: 'Build the official example',
        sentence: item.exampleDe,
        explanationBn: 'প্রথমে ভোকাবুলারির মূল উদাহরণের শব্দক্রম তৈরি করুন।',
        explanationEn: 'Start by building the vocabulary item’s original example in the right order.',
      },
      {
        id: `${item.id}-modal`,
        titleBn: 'Modalverb দিয়ে প্রসারিত করুন',
        titleEn: 'Expand with a modal verb',
        sentence: `${subject} kann ${subjectPhrase}.`,
        explanationBn: 'Modalverb দ্বিতীয় স্থানে থাকে, আর infinitive বাক্যের শেষে যায়।',
        explanationEn: 'The modal verb stays in second position and the infinitive goes to the end.',
      },
      {
        id: `${item.id}-weil`,
        titleBn: 'weil-clause যোগ করুন',
        titleEn: 'Add a weil-clause',
        sentence: `Heute kann ${reflexive ? 'er' : 'ich'} ${subjectPhrase}, weil heute ein guter Tag ist.`,
        explanationBn: 'সময় সামনে এলে main clause-এ verb দ্বিতীয় স্থানে রাখুন; weil-clause-এ finite verb শেষে বসান।',
        explanationEn: 'Keep the main-clause verb second after a fronted time phrase; put the finite verb last after weil.',
      },
    ]
  }

  if (noun) {
    const article = nounArticle(item)
    const verbForm = item.isPlural ? 'sind' : 'ist'
    const nounPhrase = `${article} ${item.word}`
    const sentenceSubject = `${article[0].toLocaleUpperCase('de-DE')}${article.slice(1)} ${item.word}`

    return [
      {
        id: `${item.id}-official`,
        titleBn: 'উদাহরণ সাজান',
        titleEn: 'Build the official example',
        sentence: item.exampleDe,
        explanationBn: 'প্রথমে ভোকাবুলারির মূল উদাহরণের শব্দক্রম তৈরি করুন।',
        explanationEn: 'Start by building the vocabulary item’s original example in the right order.',
      },
      {
        id: `${item.id}-main-clause`,
        titleBn: 'একটি main clause বানান',
        titleEn: 'Build a main clause',
        sentence: `${sentenceSubject} ${verbForm} wichtig.`,
        explanationBn: 'Noun-এর article ও বড় হাতের অক্ষর ঠিক রেখে সহজ main clause তৈরি করুন।',
        explanationEn: 'Build a simple main clause, keeping the noun’s article and capitalization correct.',
      },
      {
        id: `${item.id}-dass`,
        titleBn: 'dass-clause যোগ করুন',
        titleEn: 'Expand with a dass-clause',
        sentence: `Ich denke, dass ${nounPhrase} wichtig ${item.isPlural ? 'sind' : 'ist'}.`,
        explanationBn: 'dass-clause-এ finite verb শেষে রাখুন এবং subject-এর সঙ্গে verb মিলিয়ে নিন।',
        explanationEn: 'Place the finite verb at the end of the dass-clause and match it to the subject.',
      },
    ]
  }

  const quotedWord = `„${item.word}“`
  return [
    {
      id: `${item.id}-official`,
      titleBn: 'উদাহরণ সাজান',
      titleEn: 'Build the official example',
      sentence: item.exampleDe,
      explanationBn: 'প্রথমে ভোকাবুলারির মূল উদাহরণের শব্দক্রম তৈরি করুন।',
      explanationEn: 'Start by building the vocabulary item’s original example in the right order.',
    },
    {
      id: `${item.id}-weil`,
      titleBn: 'weil-clause-এ ব্যবহার করুন',
      titleEn: 'Use it in a weil-clause',
      sentence: `Ich übe das Wort ${quotedWord}, weil ich es besser verstehen möchte.`,
      explanationBn: 'মূল শব্দটি রেখে weil-clause-এর finite verb শেষে বসান।',
      explanationEn: 'Keep the target word in the sentence and place the finite verb at the end of the weil-clause.',
    },
    {
      id: `${item.id}-obwohl`,
      titleBn: 'obwohl-clause-এ ব্যবহার করুন',
      titleEn: 'Use it in an obwohl-clause',
      sentence: `Ich möchte das Wort ${quotedWord} lernen, obwohl es neu für mich ist.`,
      explanationBn: 'obwohl-clause-এ finite verb শেষে রাখুন; main clause-এর modalverb-এর infinitive-ও শেষে থাকে।',
      explanationEn: 'Put the finite verb last in the obwohl-clause; the modal verb’s infinitive also stays at the end of the main clause.',
    },
  ]
}
