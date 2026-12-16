import { useState } from 'react'
import { ArrowRight, BookOpen, Check, Diamond, Pencil, ScanSearch } from 'lucide-react'
import type { UiLang, UserProgress, VocabItem } from '../types/app'
import { lesenExercises } from '../data/modules/lesen'
import type { LearningLevel, ModuleQuestion, ReadingExercise } from '../types/modules'
import { ClickableGermanText } from './ClickableGermanText'
import { learningText, uiText } from '../utils/language'
import { LevelTabs } from './LevelTabs'
import type { LevelFilter } from './LevelTabs'

type LesenSectionProps = {
  lang: UiLang
  progress: UserProgress
  onProgressChange: (update: (current: UserProgress) => UserProgress) => void
}

function bilingual(lang: UiLang, en: string, bn: string): string {
  return uiText(lang, en, bn)
}

function displayAnswer(lang: UiLang, answer: string): string {
  if (lang !== 'en') return answer
  if (answer === 'Richtig') return 'True'
  if (answer === 'Falsch') return 'False'
  return answer
}

type OfficialReadingPart = { part: number; title: string; titleEn: string; format: string; formatEn: string }
type ReadingLessonGroup = { key: string; level: LearningLevel; number: number; exercises: ReadingExercise[] }

const officialReadingOverview: Record<LearningLevel, { duration: number; items: number; parts: OfficialReadingPart[] }> = {
  A1: {
    duration: 25,
    items: 15,
    parts: [
      { part: 1, title: 'E-Mail / Brief', titleEn: 'Email / letter', format: 'Richtig / Falsch', formatEn: 'True / False' },
      { part: 2, title: 'Webseiten / Anzeigen', titleEn: 'Websites / ads', format: 'a / b', formatEn: 'a / b' },
      { part: 3, title: 'Schilder / Aushänge', titleEn: 'Signs / notices', format: 'Richtig / Falsch', formatEn: 'True / False' },
    ],
  },
  A2: {
    duration: 30,
    items: 20,
    parts: [
      { part: 1, title: 'E-Mail / Nachricht', titleEn: 'Email / message', format: 'Richtig / Falsch', formatEn: 'True / False' },
      { part: 2, title: 'Webseiten / Anzeigen', titleEn: 'Websites / ads', format: 'a / b', formatEn: 'a / b' },
      { part: 3, title: 'Kurze Texte', titleEn: 'Short texts', format: 'Richtig / Falsch', formatEn: 'True / False' },
      { part: 4, title: 'Informationen', titleEn: 'Information', format: 'a / b / c', formatEn: 'a / b / c' },
    ],
  },
  B1: {
    duration: 65,
    items: 30,
    parts: [
      { part: 1, title: 'Blog / E-Mail', titleEn: 'Blog / email', format: 'Richtig / Falsch', formatEn: 'True / False' },
      { part: 2, title: 'Presseartikel', titleEn: 'Newspaper article', format: 'a / b / c', formatEn: 'a / b / c' },
      { part: 3, title: 'Situationen → Anzeigen a–j', titleEn: 'Situations → ads a–j', format: 'a–j / 0 · passt nicht', formatEn: 'a–j / 0 · no match' },
      { part: 4, title: 'Leserbriefe · Meinungen', titleEn: 'Letters to the editor · opinions', format: 'Ja / Nein', formatEn: 'Yes / No' },
      { part: 5, title: 'Regeln / Hausordnung', titleEn: 'Rules / house regulations', format: 'a / b / c', formatEn: 'a / b / c' },
    ],
  },
}

const lessonPartLabels: Record<LearningLevel, Record<number, string>> = {
  A1: { 1: 'E-Mail', 2: 'Webseiten', 3: 'Schilder' },
  A2: { 1: 'Texte', 2: 'Anzeigen', 3: 'E-Mail', 4: 'Informationen' },
  B1: { 1: 'Blog', 2: 'Presse', 3: 'Anzeigen', 4: 'Meinungen', 5: 'Regeln' },
}

function lessonNumber(exercise: ReadingExercise): number {
  const titleMatch = exercise.title.match(/\bLektion\s+0*(\d+)/i)
  const idMatch = exercise.id.match(/(?:^|-)l0*(\d+)(?:-|$)/i)
  return Number(titleMatch?.[1] ?? idMatch?.[1] ?? 1)
}

function lessonKey(exercise: ReadingExercise): string {
  return `${exercise.level}-${lessonNumber(exercise)}`
}

function groupByLesson(exercises: ReadingExercise[]): ReadingLessonGroup[] {
  const groups = new Map<string, ReadingLessonGroup>()
  exercises.forEach((exercise) => {
    const number = lessonNumber(exercise)
    const key = lessonKey(exercise)
    const group = groups.get(key) ?? { key, level: exercise.level, number, exercises: [] }
    group.exercises.push(exercise)
    groups.set(key, group)
  })
  return [...groups.values()]
}

const readingDistractorTrap = {
  en: 'A familiar keyword can appear in a false statement. Check the full claim: who did what, where, and when?',
  bn: 'ভুল বক্তব্যেও পরিচিত শব্দ থাকতে পারে। পুরো দাবিটি মিলিয়ে দেখুন—কে কী করেছে, কোথায় ও কখন?',
}

const evidenceStopWords = new Set([
  'aber', 'alle', 'also', 'als', 'am', 'an', 'auf', 'aus', 'bei', 'bin', 'bis', 'das', 'dass', 'dem', 'den',
  'der', 'des', 'die', 'doch', 'dort', 'durch', 'ein', 'eine', 'einem', 'einen', 'einer', 'er', 'es', 'für',
  'hat', 'haben', 'ich', 'im', 'in', 'ist', 'man', 'mit', 'nach', 'nicht', 'noch', 'oder', 'sein', 'sich',
  'sie', 'sind', 'um', 'und', 'uns', 'vom', 'von', 'war', 'was', 'weil', 'wie', 'wir', 'zu', 'zur', 'the',
  'and', 'for', 'from', 'have', 'has', 'into', 'its', 'not', 'that', 'the', 'their', 'they', 'this', 'was',
  'were', 'with',
])

function evidenceKeywords(question: ModuleQuestion): string[] {
  const normalize = (word: string) => word.normalize('NFC').toLocaleLowerCase()
  const tokenize = (value: string) => value.match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}'’-]*/gu) ?? []
  const explicitKeywords = (question.evidenceKeywords ?? []).flatMap(tokenize)
  const candidates = explicitKeywords.length ? explicitKeywords : [
    ...tokenize(question.synonym).filter((word) => !evidenceStopWords.has(normalize(word))),
    ...tokenize(question.evidenceSnippet ?? question.evidence)
      .filter((word) => !evidenceStopWords.has(normalize(word)) && word.length >= 4),
  ]
  const uniqueCandidates = new Set<string>()
  return candidates.filter((word) => {
    const normalized = normalize(word)
    if (!/\p{Script=Latin}/u.test(word) || uniqueCandidates.has(normalized)) return false
    uniqueCandidates.add(normalized)
    return true
  })
}

export function LesenSection({ lang, progress, onProgressChange }: LesenSectionProps) {
  const [activeId, setActiveId] = useState(lesenExercises.find((item) => item.level === 'B1')?.id ?? lesenExercises[0].id)
  const [activeLessonKey, setActiveLessonKey] = useState('B1-1')
  const [level, setLevel] = useState<LevelFilter>('All')
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [results, setResults] = useState<Record<string, boolean>>({})
  const [pencilMode, setPencilMode] = useState(false)
  const [clearMarksKey, setClearMarksKey] = useState(0)
  const [focusedEvidence, setFocusedEvidence] = useState('')
  const [focusedEvidenceKeywords, setFocusedEvidenceKeywords] = useState<string[]>([])
  const [focusedQuestionId, setFocusedQuestionId] = useState('')
  const filteredExercises = lesenExercises.filter((item) => level === 'All' || item.level === level)
  const lessonGroups = groupByLesson(filteredExercises)
  const activeLesson = lessonGroups.find((group) => group.key === activeLessonKey)
    ?? lessonGroups.find((group) => group.exercises.some((item) => item.id === activeId))
    ?? lessonGroups[0]
  const exercise = activeLesson.exercises.find((item) => item.id === activeId) ?? activeLesson.exercises[0]
  const activeOverview = officialReadingOverview[exercise.level]
  const levelCounts: Record<LevelFilter, number> = {
    All: lesenExercises.length,
    A1: lesenExercises.filter((item) => item.level === 'A1').length,
    A2: lesenExercises.filter((item) => item.level === 'A2').length,
    B1: lesenExercises.filter((item) => item.level === 'B1').length,
  }
  const correctCount = exercise.questions.filter((question) => answers[question.id] === question.answer).length
  const savedWordIds = new Set(progress.customSavedWords.map((item) => item.id))
  const strategyTip = exercise.strategyTip ?? {
    en: 'Match the meaning, not just an identical word. Check the surrounding sentence for proof.',
    bn: 'শুধু একই শব্দ নয়, অর্থের মিল খুঁজুন। প্রমাণের জন্য আশপাশের বাক্য পড়ুন।',
  }

  function chooseExercise(item: ReadingExercise) {
    setActiveId(item.id)
    setActiveLessonKey(lessonKey(item))
    setAnswers({})
    setSubmitted(false)
    setFocusedEvidence('')
    setFocusedEvidenceKeywords([])
    setFocusedQuestionId('')
  }

  function chooseLesson(group: ReadingLessonGroup) {
    setActiveLessonKey(group.key)
    setActiveId(group.exercises[0].id)
    setAnswers({})
    setSubmitted(false)
    setFocusedEvidence('')
    setFocusedEvidenceKeywords([])
    setFocusedQuestionId('')
  }

  function showEvidence(question: ModuleQuestion) {
    const snippet = question.evidenceSnippet ?? question.evidence
    setFocusedEvidence(snippet)
    setFocusedEvidenceKeywords(evidenceKeywords(question))
    setFocusedQuestionId(question.id)
  }

  function saveWord(item: VocabItem) {
    onProgressChange((current) => current.customSavedWords.some((saved) => saved.id === item.id)
      ? current
      : { ...current, customSavedWords: [...current.customSavedWords, item] })
  }

  function submitAnswers() {
    const updated = { ...results }
    exercise.questions.forEach((question) => {
      updated[question.id] = answers[question.id] === question.answer
    })
    setResults(updated)
    const outcomes = Object.values(updated)
    const score = Math.round((outcomes.filter(Boolean).length / outcomes.length) * 100)
    onProgressChange((current) => ({
      ...current,
      moduleScores: { ...current.moduleScores, lesen: score },
    }))
    setSubmitted(true)
  }

  function isCorrect(question: ModuleQuestion): boolean {
    return answers[question.id] === question.answer
  }

  return (
    <main className="module-page page-wrap lesen-page">
      <section className="module-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-dot" />{bilingual(lang, 'LESEN X-RAY LAB', 'Lesen এক্স-রে ল্যাব')}</div>
          <h1>{bilingual(lang, 'Reading Comprehension', 'পড়ার দক্ষতা')}<span className="heading-period">.</span></h1>
          <p>{bilingual(lang, 'Read for meaning, click any word, and uncover the evidence behind every answer.', 'অর্থ বুঝে পড়ুন, যেকোনো শব্দে চাপ দিন, উত্তরের প্রমাণ খুঁজে নিন।')}</p>
        </div>
        <div className="module-count-card xray-count"><ScanSearch size={17} /><strong>{lesenExercises.length}</strong><span>{bilingual(lang, 'exam-style sets', 'টি পরীক্ষাভিত্তিক অনুশীলন')}</span></div>
      </section>

      <section className="official-exam-overview">
        <div className="exam-info-line"><strong>Goethe-Zertifikat {exercise.level} · {bilingual(lang, 'Reading', 'Lesen')} ({activeOverview.duration} min | {activeOverview.items} items | Pass: 60%)</strong></div>
        <div className="official-part-grid">{activeOverview.parts.map((item) => <div className="official-part-card" key={item.part}><strong>{bilingual(lang, `Part ${item.part}`, `অংশ ${item.part}`)}</strong><span>{lang === 'en' ? item.titleEn : item.title}</span><small>{lang === 'en' ? item.formatEn : item.format}</small></div>)}</div>
      </section>

      <LevelTabs lang={lang} value={level} counts={levelCounts} onChange={(nextLevel) => {
        const nextExercises = lesenExercises.filter((item) => nextLevel === 'All' || item.level === nextLevel)
        setLevel(nextLevel)
        if (nextExercises[0]) {
          setActiveId(nextExercises[0].id)
          setActiveLessonKey(lessonKey(nextExercises[0]))
        }
        setAnswers({})
        setSubmitted(false)
        setFocusedEvidence('')
        setFocusedEvidenceKeywords([])
        setFocusedQuestionId('')
      }} />
      <section className="module-lesson-navigation" aria-label={bilingual(lang, 'Reading lesson navigation', 'পড়ার পাঠ নির্বাচন')}>
        <nav className="module-lesson-pills" aria-label={bilingual(lang, 'Lessons', 'পাঠ')}>
          {lessonGroups.map((group) => {
            const questions = group.exercises.flatMap((item) => item.questions)
            const completedCount = questions.filter((question) => Object.prototype.hasOwnProperty.call(results, question.id)).length
            const completed = questions.length > 0 && completedCount === questions.length
            const label = `${level === 'All' ? `${group.level} · ` : ''}${bilingual(lang, 'Lesson', 'পাঠ')} ${String(group.number).padStart(2, '0')}`
            return (
              <button type="button" className={`module-lesson-pill ${group.key === activeLesson.key ? 'active' : ''}`} key={group.key} onClick={() => chooseLesson(group)} aria-pressed={group.key === activeLesson.key}>
                <span>{label}</span>
                <small className={completed ? 'complete' : ''}>{completed && <Check size={12} />}{completedCount}/{questions.length}</small>
              </button>
            )
          })}
        </nav>
        <nav className="module-part-tabs" aria-label={bilingual(lang, 'Parts in selected lesson', 'নির্বাচিত পাঠের অংশ')}>
          {activeLesson.exercises.map((item) => {
            const title = lessonPartLabels[item.level][item.part] ?? `Teil ${item.part}`
            const completed = item.questions.length > 0 && item.questions.every((question) => Object.prototype.hasOwnProperty.call(results, question.id))
            return (
              <button type="button" className={`module-part-tab part-${item.part} ${item.id === exercise.id ? 'active' : ''}`} key={item.id} onClick={() => chooseExercise(item)} aria-pressed={item.id === exercise.id}>
                <span>{bilingual(lang, `Part ${item.part}`, `অংশ ${item.part}`)} · {title}</span>
                {completed && <Check size={13} aria-label={bilingual(lang, 'Completed', 'সম্পন্ন')} />}
              </button>
            )
          })}
        </nav>
      </section>

      <section className="lesen-grid">
        <article className="reading-card card">
          <div className="reading-card-heading">
            <div><span className="section-kicker">{bilingual(lang, `PART ${exercise.part}`, `অংশ ${exercise.part}`)} · {exercise.level}</span><h2>{bilingual(lang, exercise.title.replace(/^Teil \d+ · /, ''), exercise.titleBn.replace(/^Teil \d+ · /, ''))}</h2></div>
            <span className="reading-bookmark"><BookOpen size={17} /></span>
          </div>
          <div className="reading-tools">
            <button type="button" className={!pencilMode ? 'active' : ''} onClick={() => setPencilMode(false)}><BookOpen size={14} />{bilingual(lang, '📖 Dictionary', '📖 শব্দের অর্থ')}</button>
            <button type="button" className={pencilMode ? 'active' : ''} onClick={() => setPencilMode(true)}><Pencil size={14} />{bilingual(lang, '✏️ Highlight', '✏️ পেন্সিল দাগান')}</button>
            <button type="button" onClick={() => setClearMarksKey((key) => key + 1)}>{bilingual(lang, 'Clear Marks', 'দাগ মুছুন')}</button>
          </div>
          <p className="reading-instruction">{learningText(lang, exercise.instruction.en, exercise.instruction.bn)}</p>
          <aside className="reading-strategy-tip"><strong>{bilingual(lang, '🎯 Strategy tip', '🎯 কৌশল')}</strong><span>{learningText(lang, strategyTip.en, strategyTip.bn)}</span></aside>
          <div className="reading-text-wrap">
            <ClickableGermanText
              text={exercise.passage}
              glossary={exercise.glossary}
              lang={lang}
              focusSnippet={focusedEvidence}
              focusKeywords={focusedEvidenceKeywords}
              pencilMode={pencilMode}
              clearMarksKey={clearMarksKey}
              onSaveWord={saveWord}
              savedWordIds={savedWordIds}
            />
          </div>
          {focusedEvidence && <div className="evidence-legend"><span className="evidence-swatch" />{bilingual(lang, 'Selected evidence is highlighted', 'নির্বাচিত প্রমাণটি দাগানো হয়েছে')}</div>}
        </article>

        <aside className="reading-questions">
          <div className="questions-title"><div><span className="section-kicker">{bilingual(lang, 'SHOW WHAT YOU UNDERSTOOD', 'আপনি কী বুঝেছেন দেখুন')}</span><h2>{bilingual(lang, 'Your questions', 'আপনার প্রশ্ন')}</h2></div><span>{exercise.questions.length} Q</span></div>
          {exercise.questions.map((question, index) => {
            const correct = isCorrect(question)
            const targetClue = question.targetClue
              ? learningText(lang, question.targetClue.en, question.targetClue.bn)
              : question.keyword
            return (
              <article className={`reading-question card ${submitted ? correct ? 'question-correct' : 'question-incorrect' : ''}`} key={question.id}>
                <div className="question-number">0{index + 1}</div>
                <p className={lang === 'both' ? 'question-prompt-bilingual' : undefined}>
                  {lang === 'both'
                    ? <><span lang="en">{question.prompt.en}</span><span lang="bn">{question.prompt.bn}</span></>
                    : learningText(lang, question.prompt.en, question.prompt.bn)}
                </p>
                <div className="reading-clue-card">
                  <div className="reading-clue-item">
                    <strong>{bilingual(lang, '🎯 Target clue', '🎯 নির্দিষ্ট লক্ষ্য (Target Clue)')}</strong>
                    <span>{targetClue}</span>
                  </div>
                  <div className="reading-clue-item">
                    <strong>{bilingual(lang, '🔑 Signal words to scan for', '🔑 সিগন্যাল শব্দ (Signal Words to Hunt)')}</strong>
                    <span lang="de">{question.synonym || question.evidenceSnippet || question.evidence}</span>
                  </div>
                </div>
                <div className="reading-answer-list">
                  {question.choices.map((choice) => (
                    <button
                      type="button"
                      key={choice}
                      disabled={submitted}
                      className={`reading-answer ${answers[question.id] === choice ? 'selected' : ''} ${submitted && choice === question.answer ? 'correct-answer' : ''}`}
                      onClick={() => setAnswers((current) => ({ ...current, [question.id]: choice }))}
                    >
                      <span className="answer-radio">{submitted && choice === question.answer ? <Check size={12} /> : null}</span>{displayAnswer(lang, choice)}
                    </button>
                  ))}
                </div>
                {submitted && <div className="xray-breakdown">
                  <div className="xray-title"><Diamond size={13} /> {lang === 'en' ? 'GOETHE EXAM X-RAY' : 'গ্যেটে পরীক্ষার এক্স-রে'}</div>
                  <button type="button" className="evidence-jump-button" onClick={() => showEvidence(question)}>{bilingual(lang, '🔍 Show proof in passage', '🔍 গল্পে প্রমাণ দেখুন')}</button>
                  {focusedQuestionId === question.id && <div className="exam-breakdown-card" role="status">
                    <div className="exam-breakdown-part">
                      <strong>{bilingual(lang, '📌 Question keyword', '📌 প্রশ্নের কি-ওয়ার্ড (Question Keyword)')}</strong>
                      <span>{question.keyword}</span>
                    </div>
                    <div className="exam-breakdown-part">
                      <strong>{bilingual(lang, '🔍 Evidence words in the text', '🔍 টেক্সটের আসল শব্দ/সিনোনিম (Evidence in Text)')}</strong>
                      <span>{question.synonym}</span>
                    </div>
                    <div className="exam-breakdown-part exam-breakdown-trap">
                      <strong>{bilingual(lang, '⚠️ Goethe trap & logic', '⚠️ পরীক্ষকের ফাঁদ ও যুক্তি (Goethe Trap & Logic)')}</strong>
                      <p>{learningText(lang, (question.distractorTrap ?? readingDistractorTrap).en, (question.distractorTrap ?? readingDistractorTrap).bn)}</p>
                      <p>{learningText(lang, question.xrayEn, question.xrayBn)}</p>
                    </div>
                  </div>}
                  <span className="question-result">{correct ? bilingual(lang, 'Correct', 'সঠিক') : `${bilingual(lang, 'Correct answer', 'সঠিক উত্তর')}: ${displayAnswer(lang, question.answer)}`}</span>
                </div>}
              </article>
            )
          })}
          {!submitted ? (
            <button type="button" className="primary-button submit-module-button" disabled={exercise.questions.some((question) => !answers[question.id])} onClick={submitAnswers}>
              {bilingual(lang, 'Submit answers', 'উত্তর জমা দিন')} <ArrowRight size={15} />
            </button>
          ) : (
            <div className="reading-score-card"><span className="score-check"><Check size={17} /></span><div><strong>{bilingual(lang, 'Reading score', 'পড়ার স্কোর')}</strong><span>{correctCount} / {exercise.questions.length} · {Math.round((correctCount / exercise.questions.length) * 100)}%</span></div><span className="score-saved">{bilingual(lang, 'Saved', 'সংরক্ষিত')}</span></div>
          )}
        </aside>
      </section>

      <aside className="xray-tip"><span className="xray-tip-icon"><ScanSearch size={16} /></span><p><strong>{bilingual(lang, 'X-Ray strategy', 'এক্স-রে কৌশল')}</strong> {learningText(lang, 'Goethe questions often paraphrase the text. Find the matching idea, not just the same word.', 'গ্যেটে পরীক্ষার প্রশ্নে প্রায়ই লেখার কথা অন্যভাবে বলা হয়। একই শব্দ নয়, একই ধারণা খুঁজুন।')}</p></aside>
    </main>
  )
}
