import { useCallback, useEffect, useMemo, useState } from 'react'
import { BookOpen, Check, Clock3, Headphones, Play, RotateCcw, Send, Volume2 } from 'lucide-react'
import type { ModelltestAttempt, ModelltestModuleScores, UiLang, UserProgress } from '../types/app'
import { hoerenExercises } from '../data/modules/hoeren'
import { lesenExercises } from '../data/modules/lesen'
import { modelltestDurations, modelltests, numberedModelltests } from '../data/modules/modelltests'
import type { ModelltestModule } from '../data/modules/modelltests'
import { schreibenTasks } from '../data/modules/schreiben'
import { discussionPrompts, presentationTopics, sprechenPlanningTasks } from '../data/modules/sprechen'
import type { ListeningExercise, ReadingExercise } from '../types/modules'
import { speakDialogue, stopSpeech } from '../utils/speech'
import { ClickableGermanText } from './ClickableGermanText'
import { LevelTabs } from './LevelTabs'
import type { LevelFilter } from './LevelTabs'
import { learningText, uiText } from '../utils/language'

type ModelltestSectionProps = {
  lang: UiLang
  progress: UserProgress
  onProgressChange: (update: (current: UserProgress) => UserProgress) => void
}

type ExamPhase = 'intro' | 'running' | 'ready' | 'submitted'

const moduleOrder: ModelltestModule[] = ['lesen', 'hoeren', 'schreiben', 'sprechen']
const moduleNames: Record<ModelltestModule, { en: string; bn: string }> = {
  lesen: { en: 'Reading', bn: 'পড়া' },
  hoeren: { en: 'Listening', bn: 'শোনা' },
  schreiben: { en: 'Writing', bn: 'লেখা' },
  sprechen: { en: 'Speaking', bn: 'কথা বলা' },
}

function bilingual(lang: UiLang, en: string, bn: string): string {
  return uiText(lang, en, bn)
}

function moduleName(lang: UiLang, module: ModelltestModule): string {
  return lang === 'en' ? moduleNames[module].en : moduleNames[module].bn
}

function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60)
  return `${String(minutes).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
}

function wordCount(text: string): number {
  return text.match(/[\p{L}\p{M}]+(?:[-'][\p{L}\p{M}]+)*/gu)?.length ?? 0
}

function answerCount(questions: { id: string }[], answers: Record<string, string>): number {
  return questions.filter((question) => answers[question.id]).length
}

function exerciseById<T extends { id: string }>(items: T[], id: string): T | undefined {
  const item = items.find((candidate) => candidate.id === id)
  if (!item) console.warn(`Skipping missing Modelltest content item "${id}".`)
  return item
}

function PlainPassage({ exercise }: { exercise: ReadingExercise }) {
  return <p className="modelltest-passage" lang="de">{exercise.passage}</p>
}

export function ModelltestSection({ lang, progress, onProgressChange }: ModelltestSectionProps) {
  const [testId, setTestId] = useState(modelltests[0].id)
  const [level, setLevel] = useState<LevelFilter>('All')
  const test = modelltests.find((item) => item.id === testId) ?? modelltests[0]
  const contentTest = test.isLocked ? modelltests[0] : test
  const filteredTests = modelltests.filter((item) => level === 'All' || item.level === level)
  const levelCounts: Record<LevelFilter, number> = {
    All: modelltests.length,
    A1: modelltests.filter((item) => item.level === 'A1').length,
    A2: modelltests.filter((item) => item.level === 'A2').length,
    B1: modelltests.filter((item) => item.level === 'B1').length,
  }
  const reading = useMemo(() => contentTest.readingExerciseIds.flatMap((id) => {
    const exercise = exerciseById(lesenExercises, id)
    return exercise ? [exercise] : []
  }), [contentTest])
  const listening = useMemo(() => contentTest.listeningExerciseIds.flatMap((id) => {
    const exercise = exerciseById(hoerenExercises, id)
    return exercise ? [exercise] : []
  }), [contentTest])
  const writing = useMemo(() => contentTest.writingTaskIds.flatMap((id) => {
    const task = exerciseById(schreibenTasks, id)
    return task ? [task] : []
  }), [contentTest])
  const planning = exerciseById(sprechenPlanningTasks, contentTest.speakingPlanningTaskId)
  const presentation = exerciseById(presentationTopics, contentTest.speakingPresentationTopicId)
  const discussions = contentTest.speakingDiscussionIds.flatMap((id) => {
    const prompt = exerciseById(discussionPrompts, id)
    return prompt ? [prompt] : []
  })

  const [phase, setPhase] = useState<ExamPhase>('intro')
  const [moduleIndex, setModuleIndex] = useState(0)
  const [secondsLeft, setSecondsLeft] = useState(contentTest.durations?.lesen ?? modelltestDurations.lesen)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [drafts, setDrafts] = useState<Record<string, string>>({})
  const [speakingNotes, setSpeakingNotes] = useState('')
  const [writingSelfScore, setWritingSelfScore] = useState(3)
  const [speakingSelfScore, setSpeakingSelfScore] = useState(3)
  const [playsUsed, setPlaysUsed] = useState<Record<string, number>>({})
  const [isPlaying, setIsPlaying] = useState(false)
  const [attempt, setAttempt] = useState<ModelltestAttempt | null>(null)

  const currentModule = moduleOrder[moduleIndex]
  const readingQuestions = reading.flatMap((exercise) => exercise.questions)
  const listeningQuestions = listening.flatMap((exercise) => exercise.questions)
  const savedHistory = progress.modelltestHistory

  useEffect(() => () => stopSpeech(), [])

  function startExam() {
    if (test.isLocked) return
    setModuleIndex(0)
    setSecondsLeft(contentTest.durations?.lesen ?? modelltestDurations.lesen)
    setPhase('running')
  }

  const finishModule = useCallback(() => {
    stopSpeech()
    setIsPlaying(false)
    if (moduleIndex >= moduleOrder.length - 1) {
      setPhase('ready')
      return
    }
    const nextIndex = moduleIndex + 1
    setModuleIndex(nextIndex)
    const nextModule = moduleOrder[nextIndex]
    setSecondsLeft(contentTest.durations?.[nextModule] ?? modelltestDurations[nextModule])
  }, [contentTest, moduleIndex])

  useEffect(() => {
    if (phase !== 'running') return
    const timer = window.setTimeout(() => {
      if (secondsLeft <= 1) {
        finishModule()
      } else {
        setSecondsLeft((remaining) => remaining - 1)
      }
    }, 1000)
    return () => window.clearTimeout(timer)
  }, [finishModule, phase, secondsLeft])

  function changeAnswer(questionId: string, answer: string) {
    setAnswers((current) => ({ ...current, [questionId]: answer }))
  }

  function playListening(exercise: ListeningExercise) {
    const used = playsUsed[exercise.id] ?? 0
    if (phase !== 'running' || currentModule !== 'hoeren' || used >= exercise.playLimit || isPlaying) return
    setPlaysUsed((current) => ({ ...current, [exercise.id]: used + 1 }))
    setIsPlaying(true)
    speakDialogue(exercise.dialogue, 'normal', () => setIsPlaying(false))
  }

  function calculateScores(): ModelltestModuleScores {
    const correctReading = readingQuestions.filter((question) => answers[question.id] === question.answer).length
    const correctListening = listeningQuestions.filter((question) => answers[question.id] === question.answer).length
    const writingAttempted = writing.length > 0 && writing.every((task) => (drafts[task.id] ?? '').trim().length > 0)
    const speakingAttempted = speakingNotes.trim().length > 0
    return {
      lesen: readingQuestions.length ? Math.round((correctReading / readingQuestions.length) * 25) : 0,
      hoeren: listeningQuestions.length ? Math.round((correctListening / listeningQuestions.length) * 25) : 0,
      schreiben: writingAttempted ? writingSelfScore * 5 : 0,
      sprechen: speakingAttempted ? speakingSelfScore * 5 : 0,
    }
  }

  function submitExam() {
    const moduleScores = calculateScores()
    const score = Object.values(moduleScores).reduce((total, points) => total + points, 0)
    const nextAttempt: ModelltestAttempt = {
      id: `${test.id}-${progress.modelltestHistory.length + 1}`,
      testId: test.id,
      title: test.title,
      completedAt: new Date().toISOString(),
      score,
      passed: score >= 60,
      moduleScores,
    }
    onProgressChange((current) => ({
      ...current,
      modelltestHistory: [...current.modelltestHistory, nextAttempt],
      moduleScores: {
        ...current.moduleScores,
        lesen: moduleScores.lesen * 4,
        hoeren: moduleScores.hoeren * 4,
        schreiben: moduleScores.schreiben * 4,
        sprechen: moduleScores.sprechen * 4,
      },
    }))
    setAttempt(nextAttempt)
    setPhase('submitted')
  }

  function resetExam() {
    stopSpeech()
    setPhase('intro')
    setModuleIndex(0)
    setSecondsLeft(contentTest.durations?.lesen ?? modelltestDurations.lesen)
    setAnswers({})
    setDrafts({})
    setSpeakingNotes('')
    setWritingSelfScore(3)
    setSpeakingSelfScore(3)
    setPlaysUsed({})
    setIsPlaying(false)
    setAttempt(null)
  }

  function renderQuestions(exercises: (ReadingExercise | ListeningExercise)[]) {
    return exercises.map((exercise) => (
      <section className="modelltest-exercise card" key={exercise.id}>
        <div className="modelltest-exercise-heading"><span className="section-kicker">{bilingual(lang, `PART ${exercise.part}`, `অংশ ${exercise.part}`)}</span><h3>{exercise.title.replace(/^Teil \d+ · /, '')}</h3></div>
        <p className="reading-instruction">{learningText(lang, exercise.instruction.en, exercise.instruction.bn)}</p>
        {'passage' in exercise
          ? <PlainPassage exercise={exercise} />
          : <div className="modelltest-audio">
            <button type="button" className="player-play" onClick={() => playListening(exercise)} disabled={isPlaying || (playsUsed[exercise.id] ?? 0) >= exercise.playLimit}><Play size={16} fill="currentColor" /></button>
            <span>{bilingual(lang, 'Audio · plays', 'অডিও · চালানো হয়েছে')} {playsUsed[exercise.id] ?? 0} / {exercise.playLimit}</span>
            {isPlaying && <button type="button" className="quiet-button" onClick={() => { stopSpeech(); setIsPlaying(false) }}>{bilingual(lang, 'Stop', 'থামান')}</button>}
          </div>}
        <div className="modelltest-question-grid">
          {exercise.questions.map((question, index) => (
            <article className="modelltest-question" key={question.id}>
              <span className="question-number">0{index + 1}</span>
              <p>{learningText(lang, question.prompt.en, question.prompt.bn)}</p>
              <div className="modelltest-choices">{question.choices.map((choice) => <button type="button" key={choice} disabled={phase !== 'running'} className={answers[question.id] === choice ? 'selected' : ''} onClick={() => changeAnswer(question.id, choice)}>{choice}</button>)}</div>
            </article>
          ))}
        </div>
      </section>
    ))
  }

  const resultScores = attempt?.moduleScores ?? calculateScores()
  const listeningNeedsPlayback = currentModule === 'hoeren' && listening.some((exercise) => (playsUsed[exercise.id] ?? 0) === 0)

  return (
    <main className="module-page page-wrap modelltest-page">
      <section className="module-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-dot" />GOETHE-ZERTIFIKAT B1 · EXAM SIMULATOR</div>
          <h1>Modelltest<span className="heading-period">.</span></h1>
          <p>{bilingual(lang, 'A full-length, timed practice exam. Answer without hints; review explanations after submitting.', 'সময় ধরে পূর্ণাঙ্গ অনুশীলন পরীক্ষা দিন। ইঙ্গিত ছাড়া উত্তর দিন; জমার পর ব্যাখ্যা দেখুন।')}</p>
        </div>
        <div className="module-count-card modelltest-count"><Clock3 size={17} /><strong>{numberedModelltests.length}</strong><span>{bilingual(lang, 'numbered tests', 'টি ধারাবাহিক পরীক্ষা')}</span></div>
      </section>

      <section className="modelltest-overview card">
        <div><span className="section-kicker">{test.title.toUpperCase()}</span><h2>{test.title}</h2><p>{learningText(lang, test.description, test.descriptionBn)}</p></div>
        {phase === 'intro' && <label className="modelltest-test-picker">{bilingual(lang, 'EXAM SET', 'পরীক্ষার সেট')}<select value={test.id} onChange={(event) => setTestId(event.target.value)}>{filteredTests.map((item) => <option key={item.id} value={item.id}>{item.title}{item.isLocked ? ' · Soon' : ''}</option>)}</select></label>}
        {!test.isLocked && <div className="modelltest-duration-grid">{moduleOrder.map((module) => <span key={module}><strong>{moduleName(lang, module)}</strong>{Math.round((contentTest.durations?.[module] ?? modelltestDurations[module]) / 60)} min</span>)}</div>}
        {test.isLocked && <div className="modelltest-locked-note" role="status">🔒 {bilingual(lang, 'Unseen Exam · Coming soon', 'নতুন পরীক্ষা · শীঘ্রই আসছে')}</div>}
        {phase === 'intro' && !test.isLocked && <button type="button" className="primary-button" onClick={startExam}><Play size={15} fill="currentColor" />{bilingual(lang, 'Start timed exam', 'সময়-নির্ধারিত পরীক্ষা শুরু')}</button>}
        {phase !== 'intro' && phase !== 'submitted' && <div className="modelltest-live-status"><span>{phase === 'ready' ? bilingual(lang, 'All sections complete', 'সব অংশ শেষ') : `${moduleName(lang, currentModule)} · ${bilingual(lang, 'Section', 'অংশ')} ${moduleIndex + 1} / 4`}</span><strong><Clock3 size={15} />{phase === 'running' ? formatTime(secondsLeft) : '00:00'}</strong></div>}
        {phase === 'running' && <button type="button" className="secondary-button" disabled={listeningNeedsPlayback} onClick={finishModule}>{bilingual(lang, 'Finish section', 'অংশ শেষ করুন')} <Check size={14} /></button>}
        {phase === 'ready' && <button type="button" className="primary-button" onClick={submitExam}><Send size={14} />{bilingual(lang, 'Submit Exam & reveal explanations', 'পরীক্ষা জমা দিয়ে ব্যাখ্যা দেখুন')}</button>}
        {phase === 'submitted' && <button type="button" className="secondary-button" onClick={resetExam}><RotateCcw size={14} />{bilingual(lang, 'New attempt', 'নতুন চেষ্টা')}</button>}
      </section>

      {phase === 'intro' && <LevelTabs lang={lang} value={level} counts={levelCounts} onChange={(nextLevel) => {
        const nextTests = modelltests.filter((item) => nextLevel === 'All' || item.level === nextLevel)
        setLevel(nextLevel)
        if (nextTests[0]) setTestId(nextTests[0].id)
      }} />}

      {phase === 'intro' && !test.isLocked && <div className="modelltest-intro-note"><strong>{bilingual(lang, 'Exam conditions', 'পরীক্ষার নিয়ম')}</strong><span>{bilingual(lang, `Sections run in order with independent countdowns. The clock keeps running if you leave this tab. This set contains ${readingQuestions.length} Reading items and ${listeningQuestions.length} Listening items. Listening play limits are enforced. Transcripts, word lookups and X-Ray answers stay hidden until you submit the full exam.`, `প্রতিটি অংশের আলাদা টাইমার ধারাবাহিকভাবে চলবে। এই ট্যাব ছেড়ে গেলেও সময় চলবে। এই সেটে ${readingQuestions.length}টি পড়া এবং ${listeningQuestions.length}টি শোনার প্রশ্ন রয়েছে। শোনার অডিও সীমা মানা হবে। পুরো পরীক্ষা জমা না দেওয়া পর্যন্ত প্রতিলিপি, শব্দের অর্থ ও X-Ray উত্তর লুকানো থাকবে।`)}</span></div>}

      {phase === 'running' && currentModule === 'lesen' && <>
        <div className="modelltest-section-heading"><BookOpen size={18} /> <div><span className="section-kicker">{bilingual(lang, 'READING · 65 MIN', 'পড়া · ৬৫ মিনিট')}</span><h2>{bilingual(lang, 'Complete all reading parts', 'সব পড়ার অংশ সম্পন্ন করুন')}</h2><small>{answerCount(readingQuestions, answers)} / {readingQuestions.length} {bilingual(lang, 'answered', 'উত্তর দেওয়া')}</small></div></div>
        {renderQuestions(reading)}
      </>}

      {phase === 'running' && currentModule === 'hoeren' && <>
        <div className="modelltest-section-heading"><Headphones size={18} /> <div><span className="section-kicker">{bilingual(lang, 'LISTENING · 40 MIN', 'শোনা · ৪০ মিনিট')}</span><h2>{bilingual(lang, 'Listen and answer', 'শুনুন ও উত্তর দিন')}</h2><small>{answerCount(listeningQuestions, answers)} / {listeningQuestions.length} {bilingual(lang, 'answered', 'উত্তর দেওয়া')}</small></div></div>
        {renderQuestions(listening)}
      </>}

      {phase === 'running' && currentModule === 'schreiben' && <>
        <div className="modelltest-section-heading"><Volume2 size={18} /> <div><span className="section-kicker">{bilingual(lang, 'WRITING · 60 MIN', 'লেখা · ৬০ মিনিট')}</span><h2>{bilingual(lang, 'Complete all three writing tasks', 'লেখার তিনটি কাজ সম্পন্ন করুন')}</h2><small>{bilingual(lang, 'Self-assessment counts only when all three drafts are attempted.', 'তিনটি খসড়াই লিখলে কেবল তখনই নিজের মূল্যায়ন স্কোরে গণ্য হবে।')}</small></div></div>
        {writing.map((task) => {
          const draft = drafts[task.id] ?? ''
          return <section className="modelltest-writing-task card" key={task.id}>
            <span className="section-kicker">{bilingual(lang, `PART ${task.part} · ${task.minutes} MIN · APPROX. ${task.minWords === 35 ? 40 : 80} WORDS`, `অংশ ${task.part} · ${task.minutes} মিনিট · প্রায় ${task.minWords === 35 ? 40 : 80} শব্দ`)}</span>
            <h3>{task.title.replace(/^Teil \d+ · /, '')}</h3>
              <p>{learningText(lang, task.prompt.en, task.prompt.bn)}</p>
              <ul>{task.points.map((point, index) => <li key={`${task.id}-${index}`}>{learningText(lang, point.en, point.bn)}</li>)}</ul>
            <label className="modelltest-writing-label" htmlFor={`modelltest-${task.id}`}>{bilingual(lang, `German response · ${wordCount(draft)} words`, `জার্মান উত্তর · ${wordCount(draft)} শব্দ`)}</label>
            <textarea id={`modelltest-${task.id}`} lang="de" value={draft} disabled={phase !== 'running'} onChange={(event) => setDrafts((current) => ({ ...current, [task.id]: event.target.value }))} />
          </section>
        })}
        <label className="modelltest-self-score">{bilingual(lang, 'Self-score for your complete Writing module', 'সম্পূর্ণ লেখার অংশের নিজের স্কোর')}
          <select value={writingSelfScore} onChange={(event) => setWritingSelfScore(Number(event.target.value))}>{[1, 2, 3, 4, 5].map((score) => <option key={score} value={score}>{score} / 5</option>)}</select>
        </label>
      </>}

      {phase === 'running' && currentModule === 'sprechen' && <>
        <div className="modelltest-section-heading"><Volume2 size={18} /> <div><span className="section-kicker">{bilingual(lang, 'SPEAKING · 15 MIN', 'কথা বলা · ১৫ মিনিট')}</span><h2>{bilingual(lang, 'Prepare and present aloud', 'প্রস্তুতি নিন ও জোরে উপস্থাপন করুন')}</h2><small>{bilingual(lang, 'Use the prompts without reading a model answer.', 'নমুনা উত্তর না দেখে নির্দেশনা অনুযায়ী বলুন।')}</small></div></div>
        {planning && <section className="modelltest-speaking-task card">
          <span className="section-kicker">{bilingual(lang, 'PART 1 · PLAN TOGETHER', 'অংশ ১ · একসঙ্গে পরিকল্পনা')}</span><h3>{planning.title}</h3><p>{learningText(lang, planning.situation.en, planning.situation.bn)}</p>
          <ul>{planning.steps.map((step) => <li key={step.id}>{learningText(lang, step.title.en, step.title.bn)}</li>)}</ul>
        </section>}
        {presentation && <section className="modelltest-speaking-task card">
          <span className="section-kicker">{bilingual(lang, 'PART 2 · 5 SLIDES', 'অংশ ২ · ৫টি স্লাইড')}</span><h3>{presentation.title}</h3>
          <div className="modelltest-slide-list">{presentation.slides.map((slide) => <span key={slide.number}><b>Folie {slide.number}</b> · {learningText(lang, slide.title.en, slide.title.bn)}</span>)}</div>
        </section>}
        <section className="modelltest-speaking-task card">
          <span className="section-kicker">{bilingual(lang, 'PART 3 · DISCUSSION', 'অংশ ৩ · আলোচনা')}</span><h3>{bilingual(lang, 'Feedback and questions', 'মতামত ও প্রশ্ন')}</h3>
          {discussions.map((item) => <p key={item.id}>{learningText(lang, item.prompt.en, item.prompt.bn)}</p>)}
          <label className="modelltest-writing-label" htmlFor="modelltest-speaking-notes">{bilingual(lang, 'Speaking notes / short response', 'কথার নোট / সংক্ষিপ্ত উত্তর')}</label>
          <textarea id="modelltest-speaking-notes" lang="de" value={speakingNotes} disabled={phase !== 'running'} onChange={(event) => setSpeakingNotes(event.target.value)} />
        </section>
        <label className="modelltest-self-score">{bilingual(lang, 'Self-score for your complete Speaking module', 'সম্পূর্ণ কথা বলার অংশের নিজের স্কোর')}
          <select value={speakingSelfScore} onChange={(event) => setSpeakingSelfScore(Number(event.target.value))}>{[1, 2, 3, 4, 5].map((score) => <option key={score} value={score}>{score} / 5</option>)}</select>
        </label>
      </>}

      {phase === 'submitted' && attempt && <section className="modelltest-result card">
        <span className="section-kicker">{bilingual(lang, 'MODELLTEST RESULT', 'মডেল পরীক্ষার ফল')}</span>
        <h2>{attempt.score} / 100 · {attempt.passed ? bilingual(lang, 'Bestanden ✅', 'পাস ✅') : bilingual(lang, 'Nicht bestanden ❌', 'পাস হয়নি ❌')}</h2>
        <p>{learningText(lang, 'Scoring: Reading and Listening are based on correct answers (25 points each). Writing and Speaking use a 1–5 self-assessment (5 points per rating point) and require an attempted response.', 'স্কোর: পড়া ও শোনায় সঠিক উত্তরের ভিত্তিতে ২৫ করে পয়েন্ট। লেখা ও বলা ১–৫ নিজের মূল্যায়নে (প্রতি স্কোর পয়েন্টে ৫), তবে উত্তর দিতে হবে।')}</p>
        <div className="modelltest-result-grid">{moduleOrder.map((module) => <div key={module}><span>{moduleName(lang, module)}</span><strong>{resultScores[module]} / 25</strong></div>)}</div>
        {reading.map((exercise) => <section className="modelltest-review-card" key={`review-${exercise.id}`}>
          <div className="modelltest-exercise-heading"><span className="section-kicker">{bilingual(lang, `READING · PART ${exercise.part}`, `পড়া · অংশ ${exercise.part}`)}</span><h3>{exercise.title.replace(/^Teil \d+ · /, '')}</h3></div>
          <ClickableGermanText text={exercise.passage} glossary={exercise.glossary} lang={lang} highlightSentences={exercise.questions.map((question) => question.evidence)} />
          {exercise.questions.map((question) => <div className="modelltest-xray" key={question.id}><p>{learningText(lang, question.prompt.en, question.prompt.bn)}</p><p>{bilingual(lang, 'Your answer', 'আপনার উত্তর')}: <b>{answers[question.id] || '—'}</b> · {bilingual(lang, 'Correct answer', 'সঠিক উত্তর')}: <strong>{question.answer}</strong></p><span>{question.keyword} ↔ {question.synonym}</span><p>{learningText(lang, question.xrayEn, question.xrayBn)}</p></div>)}
        </section>)}
        {listening.map((exercise) => <section className="modelltest-review-card" key={`review-${exercise.id}`}>
          <div className="modelltest-exercise-heading"><span className="section-kicker">{bilingual(lang, `LISTENING · PART ${exercise.part}`, `শোনা · অংশ ${exercise.part}`)}</span><h3>{exercise.title.replace(/^Teil \d+ · /, '')}</h3></div>
          <button type="button" className="transcript-play" onClick={() => speakDialogue(exercise.dialogue, 'normal')}><Volume2 size={14} />{bilingual(lang, 'Play transcript', 'প্রতিলিপি শুনুন')}</button>
          {exercise.dialogue.map((line, index) => <div className="transcript-line" key={`${exercise.id}-${index}`}><span className="transcript-speaker">{line.speaker}</span><ClickableGermanText text={line.text} glossary={exercise.glossary} lang={lang} highlightSentences={exercise.questions.map((question) => question.evidence).filter((evidence) => line.text.includes(evidence))} /></div>)}
          {exercise.questions.map((question) => <div className="modelltest-xray" key={question.id}><p>{learningText(lang, question.prompt.en, question.prompt.bn)}</p><p>{bilingual(lang, 'Your answer', 'আপনার উত্তর')}: <b>{answers[question.id] || '—'}</b> · {bilingual(lang, 'Correct answer', 'সঠিক উত্তর')}: <strong>{question.answer}</strong></p><span>{question.keyword} ↔ {question.synonym}</span><p>{learningText(lang, question.xrayEn, question.xrayBn)}</p></div>)}
        </section>)}
        {writing.map((task) => <section className="modelltest-review-card" key={`writing-review-${task.id}`}>
          <div className="modelltest-exercise-heading"><span className="section-kicker">{bilingual(lang, `WRITING · PART ${task.part}`, `লেখা · অংশ ${task.part}`)}</span><h3>{task.title.replace(/^Teil \d+ · /, '')}</h3></div>
          <p className="modelltest-review-label">{bilingual(lang, `Your response · ${wordCount(drafts[task.id] ?? '')} words`, `আপনার উত্তর · ${wordCount(drafts[task.id] ?? '')} শব্দ`)}</p>
          <pre className="modelltest-response" lang="de">{drafts[task.id] || bilingual(lang, 'No response entered.', 'কোনো উত্তর লেখা হয়নি।')}</pre>
          <p className="modelltest-review-label">{bilingual(lang, 'Model answer', 'নমুনা উত্তর')}</p>
          <pre className="modelltest-response" lang="de">{task.modelAnswer}</pre>
          <p className="modelltest-review-translation">{learningText(lang, task.modelTranslation.en, task.modelTranslation.bn)}</p>
        </section>)}
        <section className="modelltest-review-card">
          <div className="modelltest-exercise-heading"><span className="section-kicker">{bilingual(lang, 'SPEAKING', 'কথা বলা')}</span><h3>{bilingual(lang, 'Speaking task review', 'কথা বলার কাজ পর্যালোচনা')}</h3></div>
          {planning && <>
            <h4>{planning.title}</h4>
            {planning.steps.map((step) => <div className="modelltest-speaking-review" key={step.id}><strong>{learningText(lang, step.title.en, step.title.bn)}</strong>{step.dialogue.map((line, index) => <p key={`${step.id}-${index}`}><b>{line.speaker}:</b> {line.german}</p>)}</div>)}
          </>}
          {presentation && <>
            <h4>{presentation.title}</h4>
            {presentation.slides.map((slide) => <div className="modelltest-speaking-review" key={slide.number}><strong>Folie {slide.number} · {learningText(lang, slide.title.en, slide.title.bn)}</strong>{slide.sentences.map((sentence, index) => <p key={`${slide.number}-${index}`}>{sentence.german}</p>)}</div>)}
          </>}
          {discussions.map((item) => <div className="modelltest-speaking-review" key={item.id}><strong>{learningText(lang, item.prompt.en, item.prompt.bn)}</strong><p>{item.sampleAnswer.german}</p></div>)}
          <p className="modelltest-review-label">{bilingual(lang, 'Your speaking notes', 'আপনার বলার নোট')}</p>
          <pre className="modelltest-response" lang="de">{speakingNotes || bilingual(lang, 'No response entered.', 'কোনো উত্তর লেখা হয়নি।')}</pre>
        </section>
      </section>}

      {phase === 'submitted' && <div className="modelltest-history-summary"><Clock3 size={15} />{savedHistory.length} {bilingual(lang, 'saved mock test attempt(s) — full history is on the Dashboard.', 'টি মডেল পরীক্ষা সংরক্ষিত — সম্পূর্ণ ইতিহাস ড্যাশবোর্ডে রয়েছে।')}</div>}
    </main>
  )
}
