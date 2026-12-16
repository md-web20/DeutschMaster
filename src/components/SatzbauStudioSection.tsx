import { useMemo, useState } from 'react'
import { AlertTriangle, ArrowRight, BookOpen, Check, ChevronRight, Lightbulb, RotateCcw, Sparkles, Volume2 } from 'lucide-react'
import type { GermanAnalysisResult, GermanErrorCategory, GermanTeacherFeedback } from '../utils/germanErrorAnalyzer'
import { analyzeGermanSentence } from '../utils/germanErrorAnalyzer'
import { contextPassages, errorDrills, satzbauUnits } from '../data/modules/satzbauStudio'
import type { ContextPassage, StudioText } from '../data/modules/satzbauStudio'
import { vocab } from '../data/vocab'
import type { Level, UiLang, UserProgress, VocabCategory, VocabItem } from '../types/app'
import { VOCAB_CATEGORY_META } from '../types/app'
import { speakGerman } from '../utils/speech'
import { createVocabPracticeExercises, createVocabWordFamilyCards } from '../utils/vocabSentenceBuilder'

type StudioTab = 'guided' | 'teacher' | 'context' | 'weaknesses'

type SatzbauStudioSectionProps = {
  lang: UiLang
  progress: UserProgress
  onProgressChange: (update: (current: UserProgress) => UserProgress) => void
}

const categoryLabels: Record<GermanErrorCategory, StudioText> = {
  'nebensatz-verb-position': { bn: 'Nebensatz-এ verb-এর অবস্থান', en: 'Subordinate-clause verb position' },
  'comma-before-subordinate': { bn: 'Subordinate clause-এর আগে কমা', en: 'Comma before a subordinate clause' },
  'denn-verb-position': { bn: 'denn-এর পরে verb-এর ক্রম', en: 'Verb order after denn' },
  'verb-second': { bn: 'Main clause-এর Verb-zweit (V2)', en: 'Main-clause verb-second (V2)' },
  'modal-zu': { bn: 'Modalverb-এর সঙ্গে zu', en: 'zu with modal verbs' },
  'um-zu': { bn: 'um … zu গঠন', en: 'um … zu construction' },
  'verb-case-dative': { bn: 'Dativ verb-এর object', en: 'Dative object with a verb' },
  'verb-case-accusative': { bn: 'Akkusativ verb-এর object', en: 'Accusative object with a verb' },
  'preposition-case-dative': { bn: 'Dativ preposition', en: 'Dative preposition' },
  'preposition-case-accusative': { bn: 'Akkusativ preposition', en: 'Accusative preposition' },
  'separable-verb': { bn: 'Trennbares Verb আলাদা করা', en: 'Separable-verb position' },
  'perfect-auxiliary': { bn: 'Perfekt auxiliary (haben/sein)', en: 'Perfect auxiliary (haben/sein)' },
  'past-haben-sein': { bn: 'অতীতের haben/sein', en: 'haben/sein in the past' },
  negation: { bn: 'nicht নাকি kein', en: 'nicht or kein' },
  'noun-capitalization': { bn: 'Noun-এর বড় হাতের অক্ষর', en: 'Noun capitalization' },
  'sentence-capitalization': { bn: 'বাক্যের শুরুতে বড় হাতের অক্ষর', en: 'Sentence-start capitalization' },
  punctuation: { bn: 'বাক্যের শেষের বিরামচিহ্ন', en: 'Sentence-ending punctuation' },
  'target-words': { bn: 'লক্ষ্য শব্দ ব্যবহার', en: 'Target-word use' },
  'required-pattern': { bn: 'লক্ষ্য Satzbau pattern', en: 'Required sentence pattern' },
}

const retrySentences: Partial<Record<GermanErrorCategory, string>> = {
  'nebensatz-verb-position': 'Ich bleibe zu Hause, weil ich bin krank.',
  'comma-before-subordinate': 'Ich lerne Deutsch weil ich in Berlin wohne.',
  'denn-verb-position': 'Ich gehe nach Hause, denn ich müde bin.',
  'verb-second': 'Heute ich fahre mit dem Bus.',
  'modal-zu': 'Ich muss zu arbeiten.',
  'um-zu': 'Ich spare Geld, um ich ein Auto zu kaufen.',
  'verb-case-dative': 'Kannst du mich bitte helfen?',
  'verb-case-accusative': 'Ich sehe ihm im Bahnhof.',
  'preposition-case-dative': 'Ich fahre mit den Zug nach Berlin.',
  'preposition-case-accusative': 'Das Geschenk ist für dem Lehrer.',
  'separable-verb': 'Ich aufstehe um sieben Uhr.',
  'perfect-auxiliary': 'Wir haben nach Hause gegangen.',
  'past-haben-sein': 'Ich habe gestern krank gewesen.',
  negation: 'Ich habe heute nicht Zeit.',
  'noun-capitalization': 'Ich schreibe eine bewerbung für die stelle.',
  'sentence-capitalization': 'morgen besuche ich meine familie.',
  punctuation: 'Ich lerne heute Deutsch',
}

const defaultRetry = 'Heute schreibe ich einen kurzen Satz.'

function copy(lang: UiLang, en: string, bn: string): string {
  return lang === 'en' ? en : bn
}

function localized(lang: UiLang, text: StudioText): string {
  return lang === 'en' ? text.en : text.bn
}

function translated(lang: UiLang, en: string, bn: string): string {
  if (lang === 'en') return en
  if (lang === 'bn') return bn
  return `${en}\n${bn}`
}

function uiStepNumber(lang: UiLang, index: number): string {
  const number = String(index + 1)
  return lang === 'en' ? number : number.replace(/\d/g, (digit) => '০১২৩৪৫৬৭৮৯'[Number(digit)])
}

function translationBlock(lang: UiLang, en: string, bn: string) {
  return <p className="studio-translation-block">{translated(lang, en, bn)}</p>
}

function AudioButton({ text, lang }: { text: string; lang: UiLang }) {
  return (
    <button type="button" className="studio-audio" onClick={() => speakGerman(text)} aria-label={copy(lang, `Listen to ${text}`, `${text} শুনুন`)} title={copy(lang, 'Listen', 'শুনুন')}>
      <Volume2 size={15} />
    </button>
  )
}

function FeedbackList({ lang, result }: { lang: UiLang; result: GermanAnalysisResult }) {
  if (!result.issues.length) {
    return (
      <div className="studio-success" role="status">
        <Check size={18} />
        <div>
          <strong>{copy(lang, 'No rule errors detected — excellent work!', 'কোনো নিয়মভিত্তিক ভুল ধরা পড়েনি—চমৎকার!')}</strong>
          {result.positiveFeedback.map((message, index) => <p className="studio-translation-block" key={`${index}-${message.en}`}>{translated(lang, message.en, message.bn)}</p>)}
        </div>
      </div>
    )
  }

  return (
    <div className="studio-feedback-list">
      {result.issues.map((issue, index) => <FeedbackCard key={`${issue.errorId}-${index}`} issue={issue} lang={lang} index={index + 1} />)}
    </div>
  )
}

function FeedbackCard({ issue, lang, index }: { issue: GermanTeacherFeedback; lang: UiLang; index: number }) {
  return (
    <article className="studio-feedback-card">
      <div className="studio-feedback-title">
        <span className="studio-feedback-index">{index}</span>
        <strong>{localized(lang, categoryLabels[issue.category])}</strong>
      </div>
      <ol className="studio-teacher-points">
        <li><span>{copy(lang, 'Where it went wrong', 'কোথায় ভুল হয়েছে')}</span><code>{issue.mistakeSnippet}</code></li>
        <li><span>{copy(lang, 'Why', 'কেন ভুল')}</span>{translationBlock(lang, issue.whyWrongEn, issue.whyWrongBn)}</li>
        <li><span>{copy(lang, 'The rule', 'সঠিক নিয়ম')}</span>{translationBlock(lang, issue.ruleEn, issue.ruleBn)}</li>
        <li>
          <span>{copy(lang, 'Correction + examples', 'সংশোধন + উদাহরণ')}</span>
          <strong className="studio-correction" lang="de">{issue.correctedSuggestion}<AudioButton text={issue.correctedSuggestion} lang={lang} /></strong>
          <div className="studio-extra-examples">
            {issue.extraExamples.map((example) => <p lang="de" key={example}>{example}<AudioButton text={example} lang={lang} /></p>)}
          </div>
        </li>
        <li><span>{copy(lang, 'Try again', 'আবার চেষ্টা করুন')}</span><p lang="bn">{issue.retryPromptBn}</p></li>
      </ol>
    </article>
  )
}

function passageDetails(passage: ContextPassage, lang: UiLang) {
  return (
    <details className="studio-passage-answer">
      <summary>{copy(lang, 'Reveal the meaning and clues', 'অর্থ ও সূত্র দেখুন')}</summary>
      <p><strong>{copy(lang, 'Likely meaning', 'সম্ভাব্য অর্থ')}:</strong> {translated(lang, passage.inference.en, passage.inference.bn)}</p>
      <p><strong>{copy(lang, 'Context clue', 'প্রসঙ্গের সূত্র')}:</strong> {translated(lang, passage.clue.en, passage.clue.bn)}</p>
    </details>
  )
}

function lessonTokens(sentence: string): string[] {
  return sentence.match(/[\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*|[0-9]+|[^\s\p{L}\p{N}]/gu) ?? []
}

function formatTokens(tokens: string[]): string {
  const closingPunctuation = new Set([',', '.', '!', '?', ';', ':', '…', ')', ']', '}', '»', '”', '“'])
  const openingPunctuation = new Set(['(', '[', '{', '„', '«'])
  return tokens.reduce((sentence, token, index) => {
    if (!sentence) return token
    return closingPunctuation.has(token) || openingPunctuation.has(tokens[index - 1])
      ? `${sentence}${token}`
      : `${sentence} ${token}`
  }, '')
}

function filterVocabulary(level: Level | 'all', category: VocabCategory | 'all', searchText: string): VocabItem[] {
  const search = searchText.trim().toLocaleLowerCase('de-DE')
  return vocab.filter((item) =>
    (level === 'all' || item.level === level)
    && (category === 'all' || item.category === category)
    && (!search || [
      item.word,
      item.meaningBn,
      item.meaningEn,
      item.exampleDe,
      item.category,
    ].some((value) => value.toLocaleLowerCase('de-DE').includes(search))),
  )
}

function trackIssues(
  issues: GermanTeacherFeedback[],
  onProgressChange: SatzbauStudioSectionProps['onProgressChange'],
): void {
  if (!issues.length) return
  onProgressChange((current) => {
    const tutorWeaknesses = { ...current.tutorWeaknesses }
    const lastSeen = new Date().toISOString()
    for (const issue of issues) {
      const currentWeakness = tutorWeaknesses[issue.errorId]
      tutorWeaknesses[issue.errorId] = {
        count: (currentWeakness?.count ?? 0) + 1,
        lastSeen,
        labelBn: categoryLabels[issue.category].bn,
        labelEn: categoryLabels[issue.category].en,
      }
    }
    return { ...current, tutorWeaknesses }
  })
}

export function SatzbauStudioSection({ lang, progress, onProgressChange }: SatzbauStudioSectionProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('guided')
  const [guidedMode, setGuidedMode] = useState<'masters' | 'vocabulary'>('masters')
  const [unitIndex, setUnitIndex] = useState(0)
  const [guidedStep, setGuidedStep] = useState(0)
  const [ladderIndex, setLadderIndex] = useState(0)
  const [builtTokens, setBuiltTokens] = useState<number[]>([])
  const [freeWrite, setFreeWrite] = useState('')
  const [freeWriteChecked, setFreeWriteChecked] = useState(false)
  const [vocabLevel, setVocabLevel] = useState<Level | 'all'>('all')
  const [vocabCategory, setVocabCategory] = useState<VocabCategory | 'all'>('all')
  const [vocabSearch, setVocabSearch] = useState('')
  const [selectedVocabIndex, setSelectedVocabIndex] = useState(0)
  const [vocabExerciseIndex, setVocabExerciseIndex] = useState(0)
  const [vocabBuiltTokens, setVocabBuiltTokens] = useState<number[]>([])
  const [showVocabModel, setShowVocabModel] = useState(false)
  const [completedVocabExercises, setCompletedVocabExercises] = useState<string[]>([])
  const [vocabFreeWrite, setVocabFreeWrite] = useState('')
  const [vocabFreeWriteResult, setVocabFreeWriteResult] = useState<GermanAnalysisResult | null>(null)
  const [sandboxText, setSandboxText] = useState('')
  const [sandboxResult, setSandboxResult] = useState<GermanAnalysisResult | null>(null)
  const [selectedDrill, setSelectedDrill] = useState(0)
  const [drillResult, setDrillResult] = useState<GermanAnalysisResult | null>(null)
  const [selectedPassage, setSelectedPassage] = useState(0)
  const [retryCategory, setRetryCategory] = useState<GermanErrorCategory | null>(null)
  const [retryText, setRetryText] = useState('')
  const [retryResult, setRetryResult] = useState<GermanAnalysisResult | null>(null)
  const [retryMessage, setRetryMessage] = useState('')

  const filteredVocabulary = useMemo(
    () => filterVocabulary(vocabLevel, vocabCategory, vocabSearch),
    [vocabCategory, vocabLevel, vocabSearch],
  )
  const currentVocab = filteredVocabulary.find((item) => vocab.indexOf(item) === selectedVocabIndex) ?? filteredVocabulary[0]
  const currentVocabArticle = currentVocab?.article ?? (currentVocab?.isPlural ? 'die' : null)
  const vocabExercises = useMemo(
    () => currentVocab ? createVocabPracticeExercises(currentVocab) : [],
    [currentVocab],
  )
  const vocabWordFamilyCards = useMemo(
    () => currentVocab ? createVocabWordFamilyCards(currentVocab) : [],
    [currentVocab],
  )
  const vocabExercise = vocabExercises[vocabExerciseIndex]
  const vocabModelTokens = useMemo(
    () => vocabExercise ? lessonTokens(vocabExercise.sentence) : [],
    [vocabExercise],
  )
  const shuffledVocabTokenIndexes = useMemo(
    () => vocabModelTokens.map((_, index) => index).reverse(),
    [vocabModelTokens],
  )
  const vocabBuiltSentence = formatTokens(vocabBuiltTokens.map((index) => vocabModelTokens[index]))
  const vocabBuiltCorrect = !!vocabExercise
    && vocabBuiltSentence.toLocaleLowerCase('de-DE') === vocabExercise.sentence.toLocaleLowerCase('de-DE')
  const unit = satzbauUnits[unitIndex]
  const level = unit.ladder[ladderIndex]
  const modelTokens = useMemo(() => lessonTokens(level.sentence), [level.sentence])
  const shuffledTokenIndexes = useMemo(
    () => modelTokens.map((_, index) => index).reverse(),
    [modelTokens],
  )
  const builtSentence = formatTokens(builtTokens.map((index) => modelTokens[index]))
  const builtCorrect = builtSentence.toLocaleLowerCase('de-DE') === level.sentence.toLocaleLowerCase('de-DE')
  const targetContext = useMemo(() => ({
    targetWords: unit.challenge.targetWords,
    requiredPattern: unit.challenge.requiredPattern,
  }), [unit])
  const liveFreeWriteResult = useMemo(
    () => analyzeGermanSentence(freeWrite, targetContext),
    [freeWrite, targetContext],
  )
  const liveSandboxResult = useMemo(() => analyzeGermanSentence(sandboxText), [sandboxText])
  const weaknesses = Object.entries(progress.tutorWeaknesses)
    .filter(([category, weakness]) => category in categoryLabels && weakness.count > 0)
    .sort(([, first], [, second]) => second.count - first.count || second.lastSeen.localeCompare(first.lastSeen))

  function resetVocabPractice() {
    setGuidedStep(0)
    setVocabExerciseIndex(0)
    setVocabBuiltTokens([])
    setShowVocabModel(false)
    setCompletedVocabExercises([])
    setVocabFreeWrite('')
    setVocabFreeWriteResult(null)
  }

  function chooseUnit(index: number) {
    setUnitIndex(index)
    setGuidedStep(0)
    setLadderIndex(0)
    setBuiltTokens([])
    setFreeWrite('')
    setFreeWriteChecked(false)
  }

  function chooseVocab(item: VocabItem) {
    setSelectedVocabIndex(vocab.indexOf(item))
    resetVocabPractice()
  }

  function keepSelectedWordOrChooseFirst(items: VocabItem[]) {
    if (items.some((item) => vocab.indexOf(item) === selectedVocabIndex)) return
    setSelectedVocabIndex(items.length ? vocab.indexOf(items[0]) : -1)
    resetVocabPractice()
  }

  function changeVocabLevel(level: Level | 'all') {
    setVocabLevel(level)
    keepSelectedWordOrChooseFirst(filterVocabulary(level, vocabCategory, vocabSearch))
  }

  function changeVocabCategory(category: VocabCategory | 'all') {
    setVocabCategory(category)
    keepSelectedWordOrChooseFirst(filterVocabulary(vocabLevel, category, vocabSearch))
  }

  function changeVocabSearch(search: string) {
    setVocabSearch(search)
    keepSelectedWordOrChooseFirst(filterVocabulary(vocabLevel, vocabCategory, search))
  }

  function chooseRandomVocab() {
    if (!filteredVocabulary.length) return
    const candidates = filteredVocabulary.filter((item) => item !== currentVocab)
    const pool = candidates.length ? candidates : filteredVocabulary
    chooseVocab(pool[Math.floor(Math.random() * pool.length)])
  }

  function addVocabToken(tokenIndex: number) {
    if (!vocabExercise) return
    const nextTokens = [...vocabBuiltTokens, tokenIndex]
    setVocabBuiltTokens(nextTokens)
    const sentence = formatTokens(nextTokens.map((index) => vocabModelTokens[index]))
    if (sentence.toLocaleLowerCase('de-DE') === vocabExercise.sentence.toLocaleLowerCase('de-DE')) {
      setCompletedVocabExercises((completed) => completed.includes(vocabExercise.id)
        ? completed
        : [...completed, vocabExercise.id])
    } else {
      setCompletedVocabExercises((completed) => completed.filter((id) => id !== vocabExercise.id))
    }
  }

  function removeVocabToken(position: number) {
    setVocabBuiltTokens((current) => current.filter((_, index) => index !== position))
    if (vocabExercise) {
      setCompletedVocabExercises((completed) => completed.filter((id) => id !== vocabExercise.id))
    }
  }

  function resetVocabExercise() {
    if (vocabExercise) {
      setCompletedVocabExercises((completed) => completed.filter((id) => id !== vocabExercise.id))
    }
    setVocabBuiltTokens([])
    setShowVocabModel(false)
  }

  function checkVocabFreeWrite() {
    const result = analyzeGermanSentence(vocabFreeWrite, currentVocab ? { targetWords: [currentVocab.word] } : undefined)
    setVocabFreeWriteResult(result)
    trackIssues(result.issues, onProgressChange)
  }

  function checkFreeWrite() {
    setFreeWriteChecked(true)
    trackIssues(liveFreeWriteResult.issues, onProgressChange)
  }

  function checkSandbox() {
    const result = analyzeGermanSentence(sandboxText)
    setSandboxResult(result)
    trackIssues(result.issues, onProgressChange)
  }

  function checkDrill() {
    const result = analyzeGermanSentence(errorDrills[selectedDrill].sentence)
    setDrillResult(result)
    trackIssues(result.issues, onProgressChange)
  }

  function beginRetry(category: GermanErrorCategory) {
    setRetryCategory(category)
    setRetryText(retrySentences[category] ?? errorDrills.find((drill) => drill.category === category)?.sentence ?? defaultRetry)
    setRetryResult(null)
    setRetryMessage('')
  }

  function checkRetry() {
    if (!retryCategory) return
    const result = analyzeGermanSentence(retryText)
    setRetryResult(result)
    const stillHasTrackedError = result.issues.some((issue) => issue.category === retryCategory)
    if (stillHasTrackedError) {
      trackIssues(result.issues, onProgressChange)
      setRetryMessage(copy(lang, 'That rule still needs a little practice. Use the correction and try again.', 'এই নিয়মটি আরেকটু অনুশীলন করুন। সংশোধন দেখে আবার লিখুন।'))
      return
    }
    onProgressChange((current) => {
      const tutorWeaknesses = { ...current.tutorWeaknesses }
      delete tutorWeaknesses[retryCategory]
      return { ...current, tutorWeaknesses }
    })
    setRetryMessage(copy(lang, 'Rule cleared from your active weakness list — well done!', 'সঠিক হয়েছে—সক্রিয় দুর্বলতার তালিকা থেকে নিয়মটি সরানো হয়েছে!'))
  }

  return (
    <main className="module-page page-wrap studio-page">
      <section className="module-heading studio-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-dot" />{copy(lang, 'NO TOKENS · RULE-BASED TEACHER', 'কোনো API টোকেন নয় · নিয়মভিত্তিক শিক্ষক')}</div>
          <h1>{lang === 'en' ? 'Tutor Lab' : 'বাক্য ল্যাব'}<span className="heading-period">.</span></h1>
          <p>{copy(lang, 'Build German sentences, hear every model, and get actionable feedback from a deterministic grammar teacher.', 'জার্মান বাক্য গড়ুন, প্রতিটি নমুনা শুনুন এবং নিয়মভিত্তিক শিক্ষকের কাছ থেকে নির্দিষ্ট পরামর্শ পান।')}</p>
        </div>
        <div className="studio-count-card"><Sparkles size={18} /><strong>12</strong>        <span>{copy(lang, 'guided units', 'টি নির্দেশিত ইউনিট')}</span></div>
      </section>

      <nav className="studio-tabs" role="tablist" aria-label={copy(lang, 'Tutor Lab sections', 'বাক্য ল্যাবের বিভাগ')}>
        {([
          ['guided', '🎯', 'Guided words · 12', 'গাইডেড শব্দ-যাত্রা · ১২'],
          ['teacher', '🔬', 'Teacher · 20 drills', 'শিক্ষক · ২০টি ড্রিল'],
          ['context', '🧠', 'Context clues', 'অর্থ অনুমান ল্যাব'],
          ['weaknesses', '🔁', 'Mistake tracker', 'দুর্বলতা রি-ড্রিল'],
        ] as const).map(([id, icon, en, bn]) => (
          <button type="button" role="tab" aria-selected={activeTab === id} className={`studio-tab ${activeTab === id ? 'active' : ''}`} key={id} onClick={() => setActiveTab(id)}>
            <span aria-hidden="true">{icon}</span>{copy(lang, en, bn)}
          </button>
        ))}
      </nav>

      {activeTab === 'guided' && (
        <section className="studio-panel">
          <div className="studio-guided-mode" role="tablist" aria-label={copy(lang, 'Guided practice modes', 'নির্দেশিত অনুশীলনের ধরন')}>
            <button type="button" role="tab" aria-selected={guidedMode === 'masters'} className={guidedMode === 'masters' ? 'active' : ''} onClick={() => { setGuidedMode('masters'); setGuidedStep(0) }}>{copy(lang, '12 master units', '১২টি মাস্টার ইউনিট')}</button>
            <button type="button" role="tab" aria-selected={guidedMode === 'vocabulary'} className={guidedMode === 'vocabulary' ? 'active' : ''} onClick={() => { setGuidedMode('vocabulary'); setGuidedStep(0) }}>{copy(lang, 'My vocabulary (A1–B2)', 'আমার ভোকাবুলারি থেকে (A1–B2)')}</button>
          </div>
          {guidedMode === 'masters' && <>
          <div className="studio-section-heading">
            <div><span className="section-kicker">{copy(lang, 'STEP-BY-STEP WORD MASTERY', 'ধাপে ধাপে শব্দ শেখা')}</span><h2>{copy(lang, 'From word family to your own sentence', 'শব্দ পরিবার থেকে নিজের বাক্য')}</h2></div>
            <label className="studio-unit-picker"><span>{copy(lang, 'Unit', 'ইউনিট')}</span><select value={unitIndex} onChange={(event) => chooseUnit(Number(event.target.value))}>{satzbauUnits.map((item, index) => <option value={index} key={item.id}>{index + 1}. {item.title}</option>)}</select></label>
          </div>
          <div className="studio-unit-rail" aria-label={copy(lang, 'Guided units', 'Guided unit')}>
            {satzbauUnits.map((item, index) => <button type="button" key={item.id} className={`studio-unit-chip ${unitIndex === index ? 'active' : ''}`} onClick={() => chooseUnit(index)}><span>{String(index + 1).padStart(2, '0')}</span>{item.title.split(' / ')[0]}</button>)}
          </div>
          <div className="studio-stepper">
            {[
              copy(lang, 'Word family', 'শব্দ পরিবার'),
              copy(lang, 'Sentence practice', 'বাক্য অনুশীলন'),
              copy(lang, 'Write on your own', 'নিজে লিখুন'),
            ].map((label, index) => {
              const complete = index === 0 ? guidedStep > 0 : index === 1 ? builtCorrect : freeWriteChecked
              const number = uiStepNumber(lang, index)
              return <button type="button" className={guidedStep === index ? 'active' : ''} key={label} onClick={() => setGuidedStep(index)}><span>{complete ? '✓' : number}</span>{copy(lang, `Step ${index + 1}`, `ধাপ ${number}`)} · {label}<ChevronRight size={15} /></button>
            })}
          </div>

          <article className="studio-unit-title card">
            <div><span className="grammar-level-pill">{unit.level}</span><h3>{unit.title}</h3></div>
            <p>{copy(lang, 'Word family, natural chunks, and sentence patterns used in Goethe writing and speaking.', 'Wortfamilie, স্বাভাবিক বাক্যাংশ এবং Goethe লেখা ও বলার উপযোগী Satzbau.')}</p>
          </article>

          {guidedStep === 0 && (
            <section className="studio-step-panel">
              <div className="studio-subheading"><div><span className="section-kicker">{copy(lang, 'STEP 1', 'ধাপ ১')}</span><h3>{copy(lang, 'Word family & collocations', 'শব্দ পরিবার ও স্বাভাবিক শব্দবন্ধ')}</h3></div><BookOpen size={20} /></div>
              <div className="studio-word-family">
                {([
                  ['Noun', 'বিশেষ্য', unit.wordFamily.noun],
                  ['Verb', 'ক্রিয়া', unit.wordFamily.verb],
                  ['Construction', 'প্রিপোজিশন / রিফ্লেক্সিভ রূপ', unit.wordFamily.construction],
                  ['Fixed collocation', 'স্থির বাক্যাংশ', unit.wordFamily.collocation],
                ] as const).map(([enTitle, bnTitle, term]) => (
                  <article className="studio-family-card" key={term.text}>
                    <span>{copy(lang, enTitle, bnTitle)}</span>
                    <h4 lang="de">{term.text}<AudioButton text={term.text} lang={lang} /></h4>
                    <p>{copy(lang, term.meaningEn, term.meaningBn)}</p>
                  </article>
                ))}
              </div>
              <div className="studio-example-list">
                {unit.examples.map((example) => <article className="studio-example-row" key={example.german}>
                  <p lang="de"><strong>{example.german}</strong><AudioButton text={example.german} lang={lang} /></p>
                  <span className="studio-translation-block">{translated(lang, example.meaningEn, example.meaningBn)}</span>
                </article>)}
              </div>
              <button type="button" className="primary-button studio-next" onClick={() => setGuidedStep(1)}>{copy(lang, 'Build with the 7 levels', '৭টি স্তরে বাক্য গড়ুন')} <ArrowRight size={15} /></button>
            </section>
          )}

          {guidedStep === 1 && (
            <section className="studio-step-panel">
              <div className="studio-subheading"><div><span className="section-kicker">{copy(lang, 'STEP 2 · 7 LEVELS', 'ধাপ ২ · ৭টি স্তর')}</span><h3>{copy(lang, 'Sentence expansion ladder', 'বাক্য গঠনের ৭ ধাপ')}</h3></div><span className="grammar-level-pill">{level.pattern}</span></div>
              <div className="studio-ladder-layout">
                <nav className="studio-ladder-levels" aria-label={copy(lang, 'Sentence expansion levels', 'বাক্য সম্প্রসারণের স্তর')}>
                  {unit.ladder.map((item, index) => <button type="button" className={ladderIndex === index ? 'active' : ''} key={item.level} onClick={() => { setLadderIndex(index); setBuiltTokens([]) }}><span>{item.level}</span><small>{localized(lang, item.title).split(' · ')[0]}</small></button>)}
                </nav>
                <div className="studio-ladder-content">
                  <div className="studio-pattern-note"><Lightbulb size={17} /><span className="studio-translation-block">{translated(lang, level.explanation.en, level.explanation.bn)}</span></div>
                  <p className="studio-builder-label">{copy(lang, 'Tap the word tokens to build the model sentence', 'শব্দের টোকেনে চাপ দিয়ে নমুনা বাক্য তৈরি করুন')}</p>
                  <div className="studio-built-zone" aria-live="polite">
                    {builtTokens.length
                      ? builtTokens.map((tokenIndex, position) => <button type="button" className="studio-token selected" key={`${tokenIndex}-${position}`} onClick={() => setBuiltTokens((current) => current.filter((_, index) => index !== position))}>{modelTokens[tokenIndex]}</button>)
                      : <span>{copy(lang, 'Your sentence will appear here…', 'আপনার বাক্য এখানে দেখা যাবে…')}</span>}
                  </div>
                  <div className="studio-token-bank">
                    {shuffledTokenIndexes.map((tokenIndex) => builtTokens.includes(tokenIndex) ? null : <button type="button" className="studio-token" key={`${tokenIndex}-${modelTokens[tokenIndex]}`} onClick={() => setBuiltTokens((current) => [...current, tokenIndex])}>{modelTokens[tokenIndex]}</button>)}
                  </div>
                  <div className="studio-builder-actions">
                    <button type="button" className="secondary-button" onClick={() => setBuiltTokens([])}><RotateCcw size={14} />{copy(lang, 'Reset', 'আবার শুরু')}</button>
                    <button type="button" className="quiet-button" onClick={() => setBuiltTokens(modelTokens.map((_, index) => index))}>{copy(lang, 'Show model sentence', 'নমুনা বাক্য দেখুন')}</button>
                  </div>
                  {builtTokens.length === modelTokens.length && <div className={`studio-model-answer ${builtCorrect ? 'correct' : 'incorrect'}`}><p lang="de"><strong>{builtSentence}</strong><AudioButton text={level.sentence} lang={lang} /></p><span>{builtCorrect ? copy(lang, 'Correct sentence order!', 'বাক্যের শব্দক্রম সঠিক!') : copy(lang, `Compare your order with the model: ${level.sentence}`, `নমুনার সঙ্গে শব্দক্রম মিলিয়ে দেখুন: ${level.sentence}`)}</span></div>}
                </div>
              </div>
              <div className="studio-ladder-controls"><button type="button" className="secondary-button" disabled={ladderIndex === 0} onClick={() => { setLadderIndex((index) => index - 1); setBuiltTokens([]) }}>{copy(lang, 'Previous level', 'আগের স্তর')}</button><button type="button" className="primary-button" disabled={ladderIndex === unit.ladder.length - 1} onClick={() => { setLadderIndex((index) => index + 1); setBuiltTokens([]) }}>{copy(lang, 'Next level', 'পরের স্তর')} <ArrowRight size={15} /></button></div>
              {builtCorrect
                ? <button type="button" className="studio-practice-complete" onClick={() => setGuidedStep(2)}>{copy(lang, 'Great work! Write your own sentence in Step 3 →', 'চমৎকার! এবার ধাপ ৩-এ নিজে একা বাক্য লিখুন →')}</button>
                : <button type="button" className="primary-button studio-next" onClick={() => setGuidedStep(2)}>{copy(lang, 'Continue to Step 3', 'ধাপ ৩-এ যান')} <ArrowRight size={15} /></button>}
            </section>
          )}

          {guidedStep === 2 && (
            <section className="studio-step-panel studio-write-panel">
              <div className="studio-subheading"><div><span className="section-kicker">{copy(lang, 'STEP 3 · TEACHER CHECK', 'ধাপ ৩ · শিক্ষক যাচাই')}</span><h3>{copy(lang, 'Write your own 1–2 sentences', 'নিজের ১–২টি বাক্য লিখুন')}</h3></div><Sparkles size={20} /></div>
              <div className="studio-prompt-card"><strong>{copy(lang, 'Writing challenge', 'লেখার চ্যালেঞ্জ')}</strong><p className="studio-translation-block">{translated(lang, unit.challenge.prompt.en, unit.challenge.prompt.bn)}</p><span>{copy(lang, 'Target words', 'লক্ষ্য শব্দ')}: {unit.challenge.targetWords.join(' · ')} · {copy(lang, 'Pattern', 'গঠন')}: {unit.challenge.requiredPattern}</span></div>
              <label className="studio-textarea-label" htmlFor="studio-guided-write">{copy(lang, 'Your German sentence(s)', 'আপনার জার্মান বাক্য')}</label>
              <textarea id="studio-guided-write" className="studio-textarea" value={freeWrite} onChange={(event) => { setFreeWrite(event.target.value); setFreeWriteChecked(false) }} placeholder={copy(lang, 'Write in German…', 'জার্মান ভাষায় লিখুন…')} rows={4} />
              {freeWrite.trim() && <div className="studio-live-note">{copy(lang, `${liveFreeWriteResult.issues.length} suggestion(s) detected live.`, `লাইভে ${liveFreeWriteResult.issues.length}টি পরামর্শ পাওয়া গেছে।`)}</div>}
              <button type="button" className="primary-button" disabled={!freeWrite.trim()} onClick={checkFreeWrite}>{copy(lang, 'Check with teacher & track errors', 'শিক্ষকের কাছে যাচাই ও ভুল ট্র্যাক করুন')} <ArrowRight size={15} /></button>
              {freeWriteChecked && <FeedbackList lang={lang} result={liveFreeWriteResult} />}
            </section>
          )}
          </>}

          {guidedMode === 'vocabulary' && (
            <section className="studio-vocab-practice">
              <div className="studio-section-heading">
                <div>
                  <span className="section-kicker">{copy(lang, 'PRACTISE ANY VOCABULARY WORD', 'যেকোনো ভোকাবুলারি শব্দ অনুশীলন')}</span>
                  <h2>{copy(lang, 'Choose a word and build your own sentence', 'শব্দ বেছে ধাপে ধাপে নিজের বাক্য তৈরি করুন')}</h2>
                  <p>{copy(lang, `${vocab.length.toLocaleString()} vocabulary items available · A1 to B2`, `A1 থেকে B2 পর্যন্ত ${vocab.length.toLocaleString('bn-BD')}টি ভোকাবুলারি শব্দ আছে`)}</p>
                </div>
              </div>

              <div className="studio-vocab-filters">
                <label className="studio-unit-picker">
                  <span>{copy(lang, 'Level', 'স্তর')}</span>
                  <select value={vocabLevel} onChange={(event) => changeVocabLevel(event.target.value as Level | 'all')}>
                    <option value="all">{copy(lang, 'All levels', 'সব স্তর')}</option>
                    {(['A1', 'A2', 'B1', 'B2'] as const).map((levelOption) => <option value={levelOption} key={levelOption}>{levelOption}</option>)}
                  </select>
                </label>
                <label className="studio-unit-picker">
                  <span>{copy(lang, 'Category', 'বিষয়')}</span>
                  <select value={vocabCategory} onChange={(event) => changeVocabCategory(event.target.value as VocabCategory | 'all')}>
                    <option value="all">{copy(lang, 'All categories', 'সব বিষয়')}</option>
                    {VOCAB_CATEGORY_META.map((category) => <option value={category.id} key={category.id}>{copy(lang, category.labelEn, category.labelBn)}</option>)}
                  </select>
                </label>
                <label className="studio-unit-picker">
                  <span>{copy(lang, 'Search word or meaning', 'শব্দ বা অর্থ খুঁজুন')}</span>
                  <input className="studio-vocab-search" type="search" value={vocabSearch} onChange={(event) => changeVocabSearch(event.target.value)} placeholder={copy(lang, 'Type a German or translated word…', 'জার্মান বা অনুবাদ করা শব্দ লিখুন…')} />
                </label>
                <label className="studio-unit-picker">
                  <span>{copy(lang, 'Vocabulary word', 'ভোকাবুলারি শব্দ')}</span>
                  <select value={currentVocab ? String(vocab.indexOf(currentVocab)) : ''} onChange={(event) => {
                    const item = vocab[Number(event.target.value)]
                    if (item && filteredVocabulary.includes(item)) chooseVocab(item)
                  }}>
                    {!filteredVocabulary.length && <option value="">{copy(lang, 'No matching words', 'কোনো মিলে যাওয়া শব্দ নেই')}</option>}
                    {filteredVocabulary.map((item) => {
                      const index = vocab.indexOf(item)
                      return <option value={index} key={`${item.id}-${index}`}>{item.article ? `${item.article} ` : ''}{item.word} · {item.level}</option>
                    })}
                  </select>
                </label>
                <div className="studio-vocab-picker-actions">
                  <span>{copy(lang, `${filteredVocabulary.length} of ${vocab.length} words`, `${vocab.length.toLocaleString('bn-BD')}টির মধ্যে ${filteredVocabulary.length.toLocaleString('bn-BD')}টি শব্দ`)}</span>
                  <button type="button" className="secondary-button" disabled={!filteredVocabulary.length} onClick={chooseRandomVocab}>🎲 {copy(lang, 'Random word', 'র‍্যান্ডম শব্দ নিন')}</button>
                </div>
              </div>

              {!currentVocab ? (
                <div className="studio-empty-state card"><BookOpen size={24} /><h3>{copy(lang, 'No words found', 'কোনো শব্দ পাওয়া যায়নি')}</h3><p>{copy(lang, 'Try another search or filter.', 'অন্য শব্দ বা ফিল্টার দিয়ে চেষ্টা করুন।')}</p></div>
              ) : (
                <>
                  <div className="studio-stepper">
                    {[
                      copy(lang, 'Word family', 'শব্দ পরিবার'),
                      copy(lang, '7-level sentence ladder', '৭-স্তরের বাক্য গঠন'),
                      copy(lang, 'Write & teacher check', 'নিজে লিখুন · শিক্ষক যাচাই'),
                    ].map((label, index) => {
                      const complete = index === 0 ? guidedStep > 0
                        : index === 1 ? vocabExercises.length > 0 && completedVocabExercises.length === vocabExercises.length
                          : vocabFreeWriteResult !== null
                      const number = uiStepNumber(lang, index)
                      return <button type="button" className={guidedStep === index ? 'active' : ''} key={label} onClick={() => setGuidedStep(index)}>
                        <span>{complete ? '✓' : number}</span>{copy(lang, `Step ${index + 1}`, `ধাপ ${number}`)} · {label}<ChevronRight size={15} />
                      </button>
                    })}
                  </div>

                  {guidedStep === 0 && (
                    <section className="studio-step-panel">
                      <div className="studio-subheading"><div><span className="section-kicker">{copy(lang, 'STEP 1', 'ধাপ ১')}</span><h3>{copy(lang, 'Word family & natural chunks', 'শব্দ পরিবার ও স্বাভাবিক শব্দবন্ধ')}</h3></div><BookOpen size={20} /></div>
                      <div className="studio-vocab-word-card">
                        <div className="studio-vocab-word-heading">
                          {currentVocabArticle && <span className={`studio-vocab-article ${currentVocabArticle.toLocaleLowerCase('de-DE').startsWith('der') ? 'article-der' : currentVocabArticle.toLocaleLowerCase('de-DE').startsWith('die') ? 'article-die' : 'article-das'}`}>{currentVocabArticle}</span>}
                          <h3 lang="de">{currentVocab.word}<AudioButton text={currentVocab.word} lang={lang} /></h3>
                          <span className="grammar-level-pill">{currentVocab.level}</span>
                        </div>
                        <span className="studio-vocab-category">{copy(lang, VOCAB_CATEGORY_META.find((category) => category.id === currentVocab.category)?.labelEn ?? currentVocab.category, VOCAB_CATEGORY_META.find((category) => category.id === currentVocab.category)?.labelBn ?? currentVocab.category)}</span>
                        <div className="studio-vocab-meanings">
                          <strong>{copy(lang, 'Meaning', 'অর্থ')}</strong>
                          <p lang="bn">{currentVocab.meaningBn}</p>
                          <p lang="en">{currentVocab.meaningEn}</p>
                          {currentVocab.pronunciationBn && <p className="studio-vocab-pronunciation" lang="bn">🗣️ {currentVocab.pronunciationBn}</p>}
                        </div>
                      </div>
                      <div className="studio-word-family">
                        {vocabWordFamilyCards.map((card) => (
                          <article className="studio-family-card studio-vocab-family-card" key={card.id}>
                            <span>{copy(lang, card.titleEn, card.titleBn)}</span>
                            <h4 lang="de">{card.term}<AudioButton text={card.term} lang={lang} /></h4>
                            <p>{translated(lang, card.meaningEn, card.meaningBn)}</p>
                            {card.details.length > 0 && <div className="studio-vocab-card-details">
                              {card.details.map((detail) => <div key={detail.labelEn}><strong>{copy(lang, detail.labelEn, detail.labelBn)}</strong><span lang="de">{detail.value}</span></div>)}
                            </div>}
                            <div className="studio-vocab-card-example">
                              <p lang="de"><strong>{card.exampleDe}</strong><AudioButton text={card.exampleDe} lang={lang} /></p>
                              <span className="studio-translation-block">{translated(lang, card.exampleEn, card.exampleBn)}</span>
                            </div>
                          </article>
                        ))}
                      </div>
                      <button type="button" className="primary-button studio-next" onClick={() => setGuidedStep(1)}>{copy(lang, 'Continue to the 7-level ladder', '৭ স্তরের বাক্য-সিঁড়িতে যান')} <ArrowRight size={15} /></button>
                    </section>
                  )}

                  {guidedStep === 1 && vocabExercise && (
                    <section className="studio-step-panel">
                      <div className="studio-subheading">
                        <div><span className="section-kicker">{copy(lang, 'STEP 2 · 7 LEVELS', 'ধাপ ২ · ৭টি স্তর')}</span><h3>{copy(lang, 'Sentence expansion ladder · Satzbau-Treppe', 'বাক্য গঠনের ৭টি স্তর · Satzbau-Treppe')}</h3></div>
                        <span className="grammar-level-pill">{completedVocabExercises.length} / {vocabExercises.length}</span>
                      </div>
                      <div className="studio-ladder-layout">
                        <nav className="studio-ladder-levels" aria-label={copy(lang, 'Sentence expansion levels', 'বাক্য সম্প্রসারণের স্তর')}>
                          {vocabExercises.map((exercise, index) => <button type="button" className={vocabExerciseIndex === index ? 'active' : ''} key={exercise.id} onClick={() => { setVocabExerciseIndex(index); setVocabBuiltTokens([]); setShowVocabModel(false) }}>
                            <span>{completedVocabExercises.includes(exercise.id) ? '✓' : exercise.level}</span><small>{copy(lang, exercise.titleEn, exercise.titleBn)}</small>
                          </button>)}
                        </nav>
                        <div className="studio-ladder-content">
                          <div className="studio-pattern-note"><Lightbulb size={17} /><span className="studio-translation-block">{translated(lang, vocabExercise.explanationEn, vocabExercise.explanationBn)}</span></div>
                          <div className="studio-ladder-pattern"><strong>{copy(lang, 'Grammar pattern', 'ব্যাকরণ কাঠামো')}</strong><code>{vocabExercise.pattern}</code><AudioButton text={vocabExercise.sentence} lang={lang} /></div>
                          <p className="studio-builder-label">{copy(lang, 'Tap the word tokens to build the model sentence', 'শব্দের টোকেনে চাপ দিয়ে নমুনা বাক্য তৈরি করুন')}</p>
                          <div className="studio-built-zone" aria-live="polite">
                            {vocabBuiltTokens.length
                              ? vocabBuiltTokens.map((tokenIndex, position) => <button type="button" className="studio-token selected" key={`${tokenIndex}-${position}`} onClick={() => removeVocabToken(position)}>{vocabModelTokens[tokenIndex]}</button>)
                              : <span>{copy(lang, 'Your sentence will appear here…', 'আপনার বাক্য এখানে দেখা যাবে…')}</span>}
                          </div>
                          <div className="studio-token-bank">
                            {shuffledVocabTokenIndexes.map((tokenIndex) => vocabBuiltTokens.includes(tokenIndex) ? null : <button type="button" className="studio-token" key={`${tokenIndex}-${vocabModelTokens[tokenIndex]}`} onClick={() => addVocabToken(tokenIndex)}>{vocabModelTokens[tokenIndex]}</button>)}
                          </div>
                          <div className="studio-builder-actions">
                            <button type="button" className="secondary-button" onClick={resetVocabExercise}><RotateCcw size={14} />{copy(lang, 'Reset', 'আবার শুরু')}</button>
                            <button type="button" className="quiet-button" aria-expanded={showVocabModel} onClick={() => setShowVocabModel((visible) => !visible)}>{copy(lang, showVocabModel ? 'Hide model sentence' : 'Show model sentence', showVocabModel ? 'নমুনা বাক্য লুকান' : 'নমুনা বাক্য দেখুন')}</button>
                          </div>
                          {showVocabModel && <div className="studio-model-answer">
                            <p lang="de"><strong>{vocabExercise.sentence}</strong><AudioButton text={vocabExercise.sentence} lang={lang} /></p>
                            <span>{vocabExercise.pattern}</span>
                          </div>}
                          {vocabBuiltTokens.length === vocabModelTokens.length && <div className={`studio-model-answer ${vocabBuiltCorrect ? 'correct' : 'incorrect'}`}>
                            <p lang="de"><strong>{vocabBuiltSentence}</strong></p>
                            <span>{vocabBuiltCorrect ? copy(lang, 'Correct sentence order!', 'বাক্যের শব্দক্রম সঠিক!') : copy(lang, `Compare your order with the model: ${vocabExercise.sentence}`, `নমুনার সঙ্গে শব্দক্রম মিলিয়ে দেখুন: ${vocabExercise.sentence}`)}</span>
                          </div>}
                        </div>
                      </div>
                      <div className="studio-ladder-controls">
                        <button type="button" className="secondary-button" disabled={vocabExerciseIndex === 0} onClick={() => { setVocabExerciseIndex((index) => index - 1); setVocabBuiltTokens([]); setShowVocabModel(false) }}>{copy(lang, 'Previous level', 'আগের স্তর')}</button>
                        <button type="button" className="primary-button" disabled={vocabExerciseIndex === vocabExercises.length - 1} onClick={() => { setVocabExerciseIndex((index) => index + 1); setVocabBuiltTokens([]); setShowVocabModel(false) }}>{copy(lang, 'Next level', 'পরের স্তর')} <ArrowRight size={15} /></button>
                      </div>
                      {vocabExercises.length > 0 && completedVocabExercises.length === vocabExercises.length && (
                        <button type="button" className="studio-practice-complete" onClick={() => setGuidedStep(2)}>{copy(lang, 'Excellent! Write your own sentence in Step 3 →', 'চমৎকার! এবার ধাপ ৩-এ নিজে একা বাক্য লিখুন →')}</button>
                      )}
                      {completedVocabExercises.length !== vocabExercises.length && <button type="button" className="primary-button studio-next" onClick={() => setGuidedStep(2)}>{copy(lang, 'Continue to Step 3', 'ধাপ ৩-এ যান')} <ArrowRight size={15} /></button>}
                    </section>
                  )}

                  {guidedStep === 2 && (
                    <section className="studio-step-panel studio-write-panel">
                      <div className="studio-subheading"><div><span className="section-kicker">{copy(lang, 'STEP 3 · WRITE ON YOUR OWN', 'ধাপ ৩ · নিজে বাক্য লিখুন')}</span><h3>{copy(lang, 'Use this exact word in an original sentence', 'এই শব্দটি দিয়ে নিজের জার্মান বাক্য লিখুন')}</h3></div><Sparkles size={20} /></div>
                      <label className="studio-textarea-label" htmlFor="studio-vocab-write">{copy(lang, 'Your German sentence', 'আপনার জার্মান বাক্য')}</label>
                      <textarea id="studio-vocab-write" className="studio-textarea" value={vocabFreeWrite} onChange={(event) => { setVocabFreeWrite(event.target.value); setVocabFreeWriteResult(null) }} placeholder={copy(lang, 'Write an original German sentence…', 'নিজের একটি জার্মান বাক্য লিখুন…')} rows={4} />
                      <button type="button" className="primary-button" disabled={!vocabFreeWrite.trim()} onClick={checkVocabFreeWrite}>{copy(lang, 'Check with teacher', 'শিক্ষকের কাছে যাচাই করুন')} <ArrowRight size={15} /></button>
                      {vocabFreeWriteResult && <FeedbackList lang={lang} result={vocabFreeWriteResult} />}
                    </section>
                  )}
                </>
              )}
            </section>
          )}
        </section>
      )}

      {activeTab === 'teacher' && (
        <section className="studio-panel">
          <div className="studio-section-heading"><div><span className="section-kicker">{copy(lang, 'RULE-BASED ANALYZER', 'নিয়মভিত্তিক বিশ্লেষক')}</span><h2>{copy(lang, 'Write any German sentence & check like a teacher', 'জার্মান বাক্য লিখুন, শিক্ষকের মতো যাচাই করুন')}</h2><p>{copy(lang, 'Every detected issue includes the location, reason, rule, correction with audio examples, and a retry prompt.', 'প্রতিটি ভুলের সঙ্গে স্থান, কারণ, নিয়ম, অডিওসহ সংশোধন ও আবার চেষ্টা করার নির্দেশনা পাবেন।')}</p></div><span className="studio-count-card"><AlertTriangle size={17} /><strong>20</strong><small>{copy(lang, 'drills', 'টি ড্রিল')}</small></span></div>
          <article className="studio-sandbox card">
            <label className="studio-textarea-label" htmlFor="studio-sandbox">{copy(lang, 'Your German sentence', 'আপনার জার্মান বাক্য')}</label>
            <textarea id="studio-sandbox" className="studio-textarea" value={sandboxText} onChange={(event) => { setSandboxText(event.target.value); setSandboxResult(null) }} placeholder="Ich lerne Deutsch, weil …" rows={4} />
            {sandboxText.trim() && <div className="studio-live-note">{copy(lang, `Live teacher scan: ${liveSandboxResult.issues.length} rule(s) to review.`, `লাইভ শিক্ষক বিশ্লেষণ: ${liveSandboxResult.issues.length}টি নিয়ম যাচাই করুন।`)}</div>}
            <button type="button" className="primary-button" disabled={!sandboxText.trim()} onClick={checkSandbox}>{copy(lang, 'Analyze & save weak areas', 'বিশ্লেষণ ও দুর্বলতা সংরক্ষণ')} <ArrowRight size={15} /></button>
            {sandboxResult && <FeedbackList lang={lang} result={sandboxResult} />}
          </article>
          <div className="studio-drills-heading"><div><span className="section-kicker">{copy(lang, 'ERROR TRAINING', 'ভুল-সংশোধন অনুশীলন')}</span><h3>{copy(lang, '20 error-spotting & correction drills', '২০টি ভুল-ধরা ও সংশোধন ড্রিল')}</h3></div><span>{selectedDrill + 1} / {errorDrills.length}</span></div>
          <div className="studio-drill-selector">
            {errorDrills.map((drill, index) => <button type="button" className={selectedDrill === index ? 'active' : ''} key={drill.id} onClick={() => { setSelectedDrill(index); setDrillResult(null) }} aria-label={`${index + 1}. ${localized(lang, drill.title)}`}>{index + 1}</button>)}
          </div>
          <article className="studio-drill-card card">
            <span className="studio-drill-tag">{localized(lang, categoryLabels[errorDrills[selectedDrill].category])}</span>
            <h3>{localized(lang, errorDrills[selectedDrill].title)}</h3>
            <p className="studio-drill-sentence" lang="de">{errorDrills[selectedDrill].sentence}<AudioButton text={errorDrills[selectedDrill].sentence} lang={lang} /></p>
            <p>{copy(lang, 'Find the mistake, then ask the teacher to check the sentence.', 'ভুলটি খুঁজে বাক্যটি শিক্ষককে দিয়ে যাচাই করুন।')}</p>
            <button type="button" className="primary-button" onClick={checkDrill}>{copy(lang, 'Check this drill', 'এই ড্রিল যাচাই')} <ArrowRight size={15} /></button>
            {drillResult && <FeedbackList lang={lang} result={drillResult} />}
          </article>
        </section>
      )}

      {activeTab === 'context' && (
        <section className="studio-panel">
          <div className="studio-section-heading"><div><span className="section-kicker">{copy(lang, 'CONTEXT COMPREHENSION', 'প্রসঙ্গ বুঝে অর্থ অনুমান')}</span><h2>{copy(lang, 'Infer meaning from context, not memorization', 'মুখস্থ নয়, প্রসঙ্গ থেকে অর্থ অনুমান করুন')}</h2><p>{copy(lang, 'Use prefixes, compound parts, and grammar clues to make a reasoned guess.', 'Prefix, compound-এর অংশ ও ব্যাকরণের সূত্র কাজে লাগিয়ে যুক্তিসঙ্গত অনুমান করুন।')}</p></div><span className="studio-count-card"><Lightbulb size={18} /><strong>8</strong><small>{copy(lang, 'passages', 'টি passage')}</small></span></div>
          <div className="studio-passage-layout">
            <nav className="studio-passage-list" aria-label={copy(lang, 'Context passages', 'প্রসঙ্গভিত্তিক passage')}>
              {contextPassages.map((passage, index) => <button type="button" className={selectedPassage === index ? 'active' : ''} key={passage.id} onClick={() => setSelectedPassage(index)}><span>{index + 1}</span><strong>{localized(lang, passage.title)}</strong></button>)}
            </nav>
            <article className="studio-passage-card card">
              <span className="section-kicker">{copy(lang, 'READ THE CLUES', 'সূত্রগুলো পড়ুন')}</span>
              <h3>{localized(lang, contextPassages[selectedPassage].title)}</h3>
              <p className="studio-passage-text" lang="de">{contextPassages[selectedPassage].text}<AudioButton text={contextPassages[selectedPassage].text} lang={lang} /></p>
              <div className="studio-prompt-card"><strong>{copy(lang, 'Strategy', 'কৌশল')}</strong><p className="studio-translation-block">{translated(lang, contextPassages[selectedPassage].strategy.en, contextPassages[selectedPassage].strategy.bn)}</p><span>{copy(lang, 'Unknown word', 'অজানা শব্দ')}: <b lang="de">{contextPassages[selectedPassage].targetWord}</b></span></div>
              {passageDetails(contextPassages[selectedPassage], lang)}
            </article>
          </div>
        </section>
      )}

      {activeTab === 'weaknesses' && (
        <section className="studio-panel">
          <div className="studio-section-heading"><div><span className="section-kicker">{copy(lang, 'MISTAKE TRACKER', 'ভুলের অগ্রগতি')}</span><h2>{copy(lang, 'Target the rules you miss most often', 'যে নিয়মে বেশি ভুল হয় সেটিই আবার অনুশীলন করুন')}</h2><p>{copy(lang, 'Your sentence checks are stored with your existing progress. A weakness clears only after you pass its retry.', 'আপনার বাক্য যাচাইয়ের ফল আগের progress-এর সঙ্গেই সংরক্ষিত হয়। Retry-তে সঠিক হলে দুর্বলতা সরে যাবে।')}</p></div><span className="studio-count-card"><RotateCcw size={17} /><strong>{weaknesses.length}</strong><small>{copy(lang, 'active', 'সক্রিয়')}</small></span></div>
          {weaknesses.length === 0 ? (
            <div className="studio-empty-state card"><Check size={24} /><h3>{copy(lang, 'No active weak areas', 'এখনো কোনো সক্রিয় দুর্বলতা নেই')}</h3><p>{copy(lang, 'Complete a teacher check or an error drill and your missed rules will appear here.', 'শিক্ষক যাচাই বা ভুলের ড্রিল সম্পন্ন করলে যেসব নিয়মে ভুল হয়েছে সেগুলো এখানে দেখা যাবে।')}</p></div>
          ) : (
            <div className="studio-weakness-list">
              {weaknesses.map(([category, weakness]) => {
                const id = category as GermanErrorCategory
                return <article className="studio-weakness-card card" key={category}>
                  <div className="studio-weakness-copy"><span className="studio-drill-tag">{copy(lang, 'Triggered', 'ভুল হয়েছে')} {weakness.count}×</span><h3>{copy(lang, weakness.labelEn, weakness.labelBn)}</h3><small>{copy(lang, 'Last seen', 'সর্বশেষ')}: {new Date(weakness.lastSeen).toLocaleDateString(lang === 'en' ? 'en' : 'bn-BD')}</small></div>
                  <button type="button" className="primary-button" onClick={() => beginRetry(id)}>{copy(lang, 'Retry this rule', 'নিয়মটি আবার করুন')} <ArrowRight size={14} /></button>
                </article>
              })}
            </div>
          )}
          {retryCategory && (
            <article className="studio-retry-panel card">
              <div className="studio-subheading"><div><span className="section-kicker">{copy(lang, 'TARGETED RETRY', 'লক্ষ্যভিত্তিক পুনরাবৃত্তি')}</span><h3>{copy(lang, categoryLabels[retryCategory].en, categoryLabels[retryCategory].bn)}</h3></div><button type="button" className="quiet-button" onClick={() => { setRetryCategory(null); setRetryResult(null); setRetryMessage('') }}>{copy(lang, 'Close', 'বন্ধ')}</button></div>
              <label className="studio-textarea-label" htmlFor="studio-retry">{copy(lang, 'Correct the sentence', 'বাক্যটি সংশোধন করুন')}</label>
              <textarea id="studio-retry" className="studio-textarea" value={retryText} onChange={(event) => setRetryText(event.target.value)} rows={3} />
              <button type="button" className="primary-button" disabled={!retryText.trim()} onClick={checkRetry}>{copy(lang, 'Check retry', 'Retry যাচাই')} <Check size={15} /></button>
              {retryMessage && <p className={`studio-retry-message ${retryResult?.issues.some((issue) => issue.category === retryCategory) ? 'needs-work' : 'cleared'}`} role="status">{retryMessage}</p>}
              {retryResult && <FeedbackList lang={lang} result={retryResult} />}
            </article>
          )}
        </section>
      )}
    </main>
  )
}
