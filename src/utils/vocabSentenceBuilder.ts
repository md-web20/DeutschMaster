import type { VocabItem } from '../types/app'

export type VocabPracticeExercise = {
  id: string
  level: number
  titleBn: string
  titleEn: string
  pattern: string
  sentence: string
  explanationBn: string
  explanationEn: string
}

export type VocabWordFamilyCard = {
  id: string
  titleBn: string
  titleEn: string
  term: string
  meaningBn: string
  meaningEn: string
  exampleDe: string
  exampleBn: string
  exampleEn: string
  details: Array<{ labelBn: string; labelEn: string; value: string }>
}

type FamilyCardContent = Omit<VocabWordFamilyCard, 'details'> & {
  details?: VocabWordFamilyCard['details']
}

const ladderStages: Array<Pick<VocabPracticeExercise, 'titleBn' | 'titleEn' | 'pattern' | 'explanationBn' | 'explanationEn'>> = [
  {
    titleBn: 'স্তর ১ · A1 ভিত্তি',
    titleEn: 'Level 1 · A1 foundation',
    pattern: 'A1 · Subject + Verb + Word',
    explanationBn: 'কর্তা দিয়ে শুরু করুন, conjugated verb দ্বিতীয় স্থানে রাখুন এবং লক্ষ্য শব্দটি বাক্যে ব্যবহার করুন।',
    explanationEn: 'Start with the subject, keep the conjugated verb in position two, and use the target word.',
  },
  {
    titleBn: 'স্তর ২ · সময় ও স্থান',
    titleEn: 'Level 2 · Time and place',
    pattern: 'A1–A2 · Time/Place + Verb + Subject',
    explanationBn: 'সময় বা স্থান সামনে এলে finite verb দ্বিতীয় স্থানে থাকে; তাই verb-এর পরে subject বসে।',
    explanationEn: 'When a time or place phrase comes first, the finite verb stays second and the subject follows it.',
  },
  {
    titleBn: 'স্তর ৩ · কারণ বা শর্ত',
    titleEn: 'Level 3 · Reason or condition',
    pattern: 'A2–B1 · weil / dass / wenn + verb-final clause',
    explanationBn: 'weil, dass বা wenn subordinate clause শুরু করে; সেই clause-এর finite verb শেষে যায়।',
    explanationEn: 'weil, dass, or wenn introduces a subordinate clause and sends its finite verb to the end.',
  },
  {
    titleBn: 'স্তর ৪ · মতামত',
    titleEn: 'Level 4 · Opinion',
    pattern: 'B1 · Ich denke, dass … / Meiner Meinung nach …',
    explanationBn: 'dass-clause-এ finite verb শেষে থাকে। Meiner Meinung nach দিয়ে শুরু করলে main-clause V2 বজায় রাখুন।',
    explanationEn: 'Keep the finite verb at the end of a dass-clause; use main-clause V2 after Meiner Meinung nach.',
  },
  {
    titleBn: 'স্তর ৫ · দ্বৈত সংযোজক',
    titleEn: 'Level 5 · Paired connectors',
    pattern: 'B1 · nicht nur … sondern auch / sowohl … als auch',
    explanationBn: 'দুই অংশকে সমান্তরাল রাখুন: প্রথম তথ্যটি nicht nur এবং দ্বিতীয়টি sondern auch দিয়ে যোগ করুন।',
    explanationEn: 'Keep both parts parallel: introduce the first with nicht nur and the second with sondern auch.',
  },
  {
    titleBn: 'স্তর ৬ · উদ্দেশ্য',
    titleEn: 'Level 6 · Purpose',
    pattern: 'B1 · um … zu + infinitive',
    explanationBn: 'একই subject-এর উদ্দেশ্য বোঝাতে um … zu ব্যবহার করুন; infinitive-এর আগে zu বসে।',
    explanationEn: 'Use um … zu for a purpose with the same subject, placing zu before the infinitive.',
  },
  {
    titleBn: 'স্তর ৭ · Konjunktiv II',
    titleEn: 'Level 7 · Konjunktiv II',
    pattern: 'B1–B2 · Wenn … hätte/wäre, würde …',
    explanationBn: 'কাল্পনিক পরিস্থিতিতে hätte/wäre দিয়ে শর্ত বলুন এবং মূল বাক্যে würde + infinitive ব্যবহার করুন।',
    explanationEn: 'Use hätte/wäre for the hypothetical condition and würde + infinitive in the result clause.',
  },
]

function nounArticle(item: VocabItem): string {
  if (item.isPlural) return 'die'
  return item.article?.split('/')[0]?.trim() || 'das'
}

function isNoun(item: VocabItem): boolean {
  return item.article !== null || item.isPlural === true
}

function nounLemma(item: VocabItem): string {
  return item.word.replace(/^(der|die|das)\s+/iu, '').trim()
}

function nonEmpty(value: string | undefined, fallback: string): string {
  return value?.trim() || fallback
}

function makeCard(content: FamilyCardContent): VocabWordFamilyCard {
  return { ...content, details: content.details ?? [] }
}

function createNounFamily(item: VocabItem): VocabWordFamilyCard[] {
  const word = nounLemma(item)
  const article = nounArticle(item)
  const plural = nonEmpty(item.pluralOrForms, article === 'die' ? `die ${word}` : `Pluralform zu ${word}`)
  const splitter = nonEmpty(item.wordSplitter, `${word} · Grundwort`)
  const accusativeArticle = item.isPlural ? 'die' : article === 'der' ? 'den' : article
  const accusativePhrase = `${accusativeArticle} ${word}`
  const nominativePhrase = `${article} ${word}`
  const predicate = item.isPlural ? 'sind' : 'ist'
  const fixedSentence = `${nominativePhrase[0].toLocaleUpperCase('de-DE')}${nominativePhrase.slice(1)} ${predicate} wichtig.`
  const key = word.toLocaleLowerCase('de-DE')
  const details = [
    { labelBn: 'Article / লিঙ্গ', labelEn: 'Article / gender', value: article },
    { labelBn: 'বহুবচন / রূপ', labelEn: 'Plural / forms', value: plural },
    { labelBn: 'শব্দ-বিভাজক', labelEn: 'Word splitter', value: splitter },
  ]
  const cards: VocabWordFamilyCard[] = [
    makeCard({
      id: 'base',
      titleBn: 'কার্ড ১ · মূল রূপ ও ব্যাকরণ',
      titleEn: 'Card 1 · Base form and grammar',
      term: `${article} ${word}`,
      meaningBn: item.meaningBn,
      meaningEn: item.meaningEn,
      exampleDe: item.exampleDe,
      exampleBn: item.exampleBn,
      exampleEn: item.exampleEn,
      details,
    }),
  ]

  if (key === 'hose') {
    cards.push(
      makeCard({
        id: 'verb',
        titleBn: 'কার্ড ২ · সম্পর্কিত ক্রিয়া',
        titleEn: 'Card 2 · Related verbs',
        term: 'anziehen / tragen',
        meaningBn: 'পোশাক পরা / পরে থাকা',
        meaningEn: 'to put on / to wear',
        exampleDe: 'Ich ziehe heute eine neue Hose an.',
        exampleBn: 'আজ আমি একটি নতুন প্যান্ট পরছি।',
        exampleEn: 'I am putting on a new pair of trousers today.',
      }),
      makeCard({
        id: 'construction',
        titleBn: 'কার্ড ৩ · প্রিপোজিশন / ব্যবহারিক রূপ',
        titleEn: 'Card 3 · Preposition / practical form',
        term: 'in die Hose passen',
        meaningBn: 'প্যান্টের মধ্যে ধরে / মাপসই হয়',
        meaningEn: 'to fit in / fit the trousers',
        exampleDe: 'Das Handy passt in die Hosentasche.',
        exampleBn: 'মোবাইলটি প্যান্টের পকেটে ধরে।',
        exampleEn: 'The phone fits in the trouser pocket.',
      }),
      makeCard({
        id: 'chunk',
        titleBn: 'কার্ড ৪ · স্বাভাবিক শব্দবন্ধ',
        titleEn: 'Card 4 · Natural fixed chunk',
        term: 'eine neue Hose kaufen',
        meaningBn: 'একটি নতুন প্যান্ট কেনা',
        meaningEn: 'to buy a new pair of trousers',
        exampleDe: 'Morgen kaufe ich eine neue Hose.',
        exampleBn: 'আগামীকাল আমি একটি নতুন প্যান্ট কিনব।',
        exampleEn: 'Tomorrow I am buying a new pair of trousers.',
      }),
    )
    return cards
  }

  if (key === 'reise') {
    cards.push(
      makeCard({
        id: 'verb',
        titleBn: 'কার্ড ২ · সম্পর্কিত ক্রিয়া',
        titleEn: 'Card 2 · Related verbs',
        term: 'reisen / buchen',
        meaningBn: 'ভ্রমণ করা / বুক করা',
        meaningEn: 'to travel / to book',
        exampleDe: 'Ich buche eine Reise für den Sommer.',
        exampleBn: 'আমি গ্রীষ্মের জন্য একটি ভ্রমণ বুক করছি।',
        exampleEn: 'I am booking a trip for the summer.',
      }),
      makeCard({
        id: 'construction',
        titleBn: 'কার্ড ৩ · প্রিপোজিশন / ব্যবহারিক রূপ',
        titleEn: 'Card 3 · Preposition / practical form',
        term: 'auf die Reise mitnehmen',
        meaningBn: 'ভ্রমণে সঙ্গে নিয়ে যাওয়া',
        meaningEn: 'to take along on a trip',
        exampleDe: 'Ich nehme mein Wörterbuch auf die Reise mit.',
        exampleBn: 'আমি আমার অভিধানটি ভ্রমণে সঙ্গে নিয়ে যাই।',
        exampleEn: 'I take my dictionary along on the trip.',
      }),
      makeCard({
        id: 'chunk',
        titleBn: 'কার্ড ৪ · স্বাভাবিক শব্দবন্ধ',
        titleEn: 'Card 4 · Natural fixed chunk',
        term: 'eine lange Reise machen',
        meaningBn: 'দীর্ঘ ভ্রমণ করা',
        meaningEn: 'to take a long journey',
        exampleDe: 'Wir machen im Sommer eine lange Reise.',
        exampleBn: 'আমরা গ্রীষ্মে একটি দীর্ঘ ভ্রমণ করব।',
        exampleEn: 'We are taking a long trip in the summer.',
      }),
    )
    return cards
  }

  cards.push(
    makeCard({
      id: 'verb',
      titleBn: 'কার্ড ২ · সম্পর্কিত ক্রিয়া',
      titleEn: 'Card 2 · Related verb',
      term: 'brauchen + Akkusativ',
      meaningBn: 'কোনো কিছু প্রয়োজন হওয়া',
      meaningEn: 'to need something',
      exampleDe: `Ich brauche ${accusativePhrase}.`,
      exampleBn: `আমার ${item.meaningBn} দরকার।`,
      exampleEn: `I need ${item.meaningEn}.`,
    }),
    makeCard({
      id: 'construction',
      titleBn: 'কার্ড ৩ · প্রিপোজিশন / ব্যবহারিক রূপ',
      titleEn: 'Card 3 · Preposition / practical form',
      term: 'über + Akkusativ sprechen',
      meaningBn: 'কোনো বিষয় নিয়ে কথা বলা',
      meaningEn: 'to talk about something',
      exampleDe: `Ich spreche über ${accusativePhrase}.`,
      exampleBn: `আমি ${item.meaningBn} সম্পর্কে কথা বলি।`,
      exampleEn: `I talk about ${item.meaningEn}.`,
    }),
    makeCard({
      id: 'chunk',
      titleBn: 'কার্ড ৪ · স্বাভাবিক শব্দবন্ধ',
      titleEn: 'Card 4 · Natural fixed chunk',
      term: 'wichtig sein',
      meaningBn: 'গুরুত্বপূর্ণ হওয়া',
      meaningEn: 'to be important',
      exampleDe: fixedSentence,
      exampleBn: `${item.meaningBn} গুরুত্বপূর্ণ।`,
      exampleEn: `${item.meaningEn} is important.`,
    }),
  )
  return cards
}

function createOtherFamily(item: VocabItem): VocabWordFamilyCard[] {
  const quotedWord = `„${item.word}“`
  const isVerb = item.category === 'Verben'
  const infinitive = item.word.replace(/^sich\s+/iu, '').trim()
  const reflexivePhrase = /^sich\s+/iu.test(item.word) ? `mich ${infinitive}` : infinitive
  const relatedVerbExample = isVerb
    ? `Ich kann ${reflexivePhrase}.`
    : `Ich verwende das Wort ${quotedWord} oft.`
  const relatedVerbMeaningBn = isVerb
    ? `আমি “${item.meaningBn}” কাজটি করতে পারি।`
    : `আমি “${item.meaningBn}” শব্দটি প্রায়ই ব্যবহার করি।`
  const relatedVerbMeaningEn = isVerb
    ? `I can ${item.meaningEn.replace(/^to\s+/iu, '')}.`
    : `I often use the word “${item.meaningEn}”.`

  return [
    makeCard({
      id: 'base',
      titleBn: 'কার্ড ১ · মূল রূপ ও ব্যাকরণ',
      titleEn: 'Card 1 · Base form and grammar',
      term: item.word,
      meaningBn: item.meaningBn,
      meaningEn: item.meaningEn,
      exampleDe: item.exampleDe,
      exampleBn: item.exampleBn,
      exampleEn: item.exampleEn,
      details: [
        { labelBn: 'শব্দের ধরন', labelEn: 'Word type', value: item.grammarTag || item.category },
        { labelBn: 'রূপ / ব্যবহার', labelEn: 'Forms / use', value: nonEmpty(item.pluralOrForms, item.word) },
        { labelBn: 'শব্দ-বিভাজক', labelEn: 'Word splitter', value: nonEmpty(item.wordSplitter, `${item.word} · মূল রূপ`) },
      ],
    }),
    makeCard({
      id: 'verb',
      titleBn: 'কার্ড ২ · সম্পর্কিত ক্রিয়া',
      titleEn: 'Card 2 · Related verb',
      term: isVerb ? 'können + Infinitiv' : 'benutzen / verwenden',
      meaningBn: isVerb ? 'কোনো কাজ করতে পারা' : 'ব্যবহার করা',
      meaningEn: isVerb ? 'to be able to do something' : 'to use',
      exampleDe: relatedVerbExample,
      exampleBn: relatedVerbMeaningBn,
      exampleEn: relatedVerbMeaningEn,
    }),
    makeCard({
      id: 'construction',
      titleBn: 'কার্ড ৩ · প্রিপোজিশন / ব্যবহারিক রূপ',
      titleEn: 'Card 3 · Preposition / practical form',
      term: 'mit + Dativ · über + Akkusativ',
      meaningBn: 'কোনো শব্দ নিয়ে কারও সঙ্গে কথা বলা',
      meaningEn: 'to talk with someone about a word',
      exampleDe: `Ich spreche mit meiner Lehrerin über das Wort ${quotedWord}.`,
      exampleBn: `আমি আমার শিক্ষিকার সঙ্গে “${item.meaningBn}” শব্দটি নিয়ে কথা বলি।`,
      exampleEn: `I talk with my teacher about the word “${item.meaningEn}”.`,
    }),
    makeCard({
      id: 'chunk',
      titleBn: 'কার্ড ৪ · স্বাভাবিক শব্দবন্ধ',
      titleEn: 'Card 4 · Natural fixed chunk',
      term: 'ein Wort im Alltag verwenden',
      meaningBn: 'দৈনন্দিন জীবনে কোনো শব্দ ব্যবহার করা',
      meaningEn: 'to use a word in everyday life',
      exampleDe: `Ich verwende das Wort ${quotedWord} im Alltag.`,
      exampleBn: `আমি দৈনন্দিন জীবনে “${item.meaningBn}” শব্দটি ব্যবহার করি।`,
      exampleEn: `I use the word “${item.meaningEn}” in everyday life.`,
    }),
  ]
}

export function createVocabWordFamilyCards(item: VocabItem): VocabWordFamilyCard[] {
  return isNoun(item) ? createNounFamily(item) : createOtherFamily(item)
}

function nounLadder(item: VocabItem): string[] {
  const word = nounLemma(item)
  const normalized = word.toLocaleLowerCase('de-DE')
  if (normalized === 'hose' && !item.isPlural) {
    return [
      'Ich trage die Hose.',
      'Heute trage ich die Hose.',
      'Ich trage die Hose, weil sie mir gut passt.',
      'Ich denke, dass die Hose sehr bequem ist.',
      'Ich finde die Hose nicht nur bequem, sondern auch praktisch.',
      'Ich probiere die Hose an, um die richtige Größe zu finden.',
      'Wenn ich genug Geld hätte, würde ich mir eine neue Hose kaufen.',
    ]
  }
  if (normalized === 'reise' && !item.isPlural) {
    return [
      'Ich plane eine Reise.',
      'Morgen buche ich eine Reise.',
      'Ich mache eine Reise, weil ich neue Orte sehen möchte.',
      'Ich denke, dass die Reise sehr spannend ist.',
      'Die Reise ist nicht nur spannend, sondern auch lehrreich.',
      'Ich buche eine Reise, um neue Orte zu entdecken.',
      'Wenn ich mehr Urlaub hätte, würde ich eine lange Reise machen.',
    ]
  }

  const article = nounArticle(item)
  const accusativeArticle = item.isPlural ? 'die' : article === 'der' ? 'den' : article
  const accusativePhrase = `${accusativeArticle} ${word}`
  const nominativePhrase = `${article} ${word}`
  const pronoun = item.isPlural ? 'sie' : article === 'der' ? 'er' : article === 'die' ? 'sie' : 'es'
  const predicate = item.isPlural ? 'sind' : 'ist'
  const dativeArticle = item.isPlural ? 'den' : article === 'der' ? 'dem' : article === 'die' ? 'der' : 'dem'
  const dativeNoun = item.isPlural && !/[ns]$/iu.test(word) ? `${word}n` : word

  return [
    `Ich brauche ${accusativePhrase}.`,
    `Heute brauche ich ${accusativePhrase}.`,
    `Ich brauche ${accusativePhrase}, weil ${pronoun} wichtig ${predicate}.`,
    `Ich denke, dass ${nominativePhrase} wichtig ${predicate}.`,
    `Ich finde ${accusativePhrase} nicht nur wichtig, sondern auch interessant.`,
    `Ich informiere mich über ${accusativePhrase}, um mehr darüber zu erfahren.`,
    `Wenn ich mehr Zeit hätte, würde ich mich mit ${dativeArticle} ${dativeNoun} beschäftigen.`,
  ]
}

function otherWordLadder(item: VocabItem): string[] {
  const quotedWord = `„${item.word}“`
  return [
    `Ich benutze das Wort ${quotedWord}.`,
    `Heute benutze ich das Wort ${quotedWord}.`,
    `Ich übe das Wort ${quotedWord}, weil ich es oft brauche.`,
    `Ich denke, dass ich das Wort ${quotedWord} oft benutze.`,
    `Ich benutze das Wort ${quotedWord} nicht nur im Gespräch, sondern auch in meinen Texten.`,
    `Ich übe das Wort ${quotedWord}, um es im Alltag richtig zu verwenden.`,
    `Wenn ich mehr Zeit hätte, würde ich das Wort ${quotedWord} jeden Tag üben.`,
  ]
}

export function createVocabPracticeExercises(item: VocabItem): VocabPracticeExercise[] {
  const sentences = isNoun(item) ? nounLadder(item) : otherWordLadder(item)
  return ladderStages.map((stage, index) => ({
    id: `${item.id}-level-${index + 1}`,
    level: index + 1,
    ...stage,
    sentence: sentences[index],
  }))
}
