import { useEffect, useState } from 'react'
import { Check, Headphones, Pause, Pencil, Play, RotateCcw, Volume2 } from 'lucide-react'
import type { UiLang, UserProgress, VocabItem } from '../types/app'
import { hoerenExercises } from '../data/modules/hoeren'
import type { ListeningExercise, ListeningQuestion } from '../types/modules'
import { ClickableGermanText } from './ClickableGermanText'
import { speakDialogue, stopSpeech } from '../utils/speech'
import type { SpeechSpeed } from '../utils/speech'
import { learningText, uiText } from '../utils/language'
import { LevelTabs } from './LevelTabs'
import type { LevelFilter } from './LevelTabs'
import { getLessonNumber, groupLessons } from '../utils/lessonNavigation'
import type { LessonGroup } from '../utils/lessonNavigation'

type HoerenSectionProps = {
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

const officialListeningParts = [
  { part: 1, title: 'Kurze Ansage', titleEn: 'Short announcement', format: 'Richtig / Falsch + a / b / c', formatEn: 'True / False + a / b / c', plays: 2 },
  { part: 2, title: 'Vortrag / Präsentation', titleEn: 'Talk / presentation', format: 'a / b / c', formatEn: 'a / b / c', plays: 1 },
  { part: 3, title: 'Alltagsdialog', titleEn: 'Everyday dialogue', format: 'Richtig / Falsch', formatEn: 'True / False', plays: 1 },
  { part: 4, title: 'Radiodiskussion', titleEn: 'Radio discussion', format: 'Moderator / Gast 1 / Gast 2', formatEn: 'Host / Guest 1 / Guest 2', plays: 2 },
]

const listeningDistractorTrap = {
  en: 'A speaker may correct a detail or change the time. Listen for the final information, not only the first keyword.',
  bn: 'বক্তা কোনো তথ্য সংশোধন বা সময় পরিবর্তন করতে পারেন। শুধু প্রথম পরিচিত শব্দ নয়, শেষের তথ্য শুনুন।',
}

export function HoerenSection({ lang, progress, onProgressChange }: HoerenSectionProps) {
  const initialExercise = hoerenExercises.find((item) => item.level === 'B1') ?? hoerenExercises[0]
  const [activeId, setActiveId] = useState(initialExercise.id)
  const [activeLessonKey, setActiveLessonKey] = useState(`${initialExercise.level}-${getLessonNumber(initialExercise)}`)
  const [level, setLevel] = useState<LevelFilter>('All')
  const [speed, setSpeed] = useState<SpeechSpeed>('normal')
  const [playsUsed, setPlaysUsed] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [results, setResults] = useState<Record<string, boolean>>({})
  const [pencilMode, setPencilMode] = useState(false)
  const [clearMarksKey, setClearMarksKey] = useState(0)
  const [focusedEvidence, setFocusedEvidence] = useState('')
  const filteredExercises = hoerenExercises.filter((item) => level === 'All' || item.level === level)
  const lessonGroups = groupLessons(filteredExercises)
  const activeLesson = lessonGroups.find((group) => group.key === activeLessonKey)
    ?? lessonGroups.find((group) => group.items.some((item) => item.id === activeId))
    ?? lessonGroups[0]
  const exercise = activeLesson.items.find((item) => item.id === activeId) ?? activeLesson.items[0]
  const levelCounts: Record<LevelFilter, number> = {
    All: hoerenExercises.length,
    A1: hoerenExercises.filter((item) => item.level === 'A1').length,
    A2: hoerenExercises.filter((item) => item.level === 'A2').length,
    B1: hoerenExercises.filter((item) => item.level === 'B1').length,
  }
  const correctCount = exercise.questions.filter((question) => answers[question.id] === question.answer).length
  const savedWordIds = new Set(progress.customSavedWords.map((item) => item.id))
  const highlightedEvidence = focusedEvidence ? [focusedEvidence] : []
  const strategyTip = exercise.strategyTip ?? {
    en: 'Listen for paraphrases, names, times and contrast words; do not rely on one familiar keyword.',
    bn: 'অন্যভাবে বলা কথা, নাম, সময় ও বিপরীত-ভাবের শব্দ শুনুন; শুধু পরিচিত একটি শব্দের ওপর নির্ভর করবেন না।',
  }

  useEffect(() => () => {
    if ('speechSynthesis' in window) stopSpeech()
  }, [activeId])

  function chooseExercise(item: ListeningExercise) {
    if ('speechSynthesis' in window) stopSpeech()
    setActiveId(item.id)
    setActiveLessonKey(`${item.level}-${getLessonNumber(item)}`)
    setPlaysUsed(0)
    setIsPlaying(false)
    setAnswers({})
    setSubmitted(false)
    setFocusedEvidence('')
  }

  function chooseLesson(group: LessonGroup<ListeningExercise>) {
    if ('speechSynthesis' in window) stopSpeech()
    setActiveLessonKey(group.key)
    setActiveId(group.items[0].id)
    setPlaysUsed(0)
    setIsPlaying(false)
    setAnswers({})
    setSubmitted(false)
    setFocusedEvidence('')
  }

  function playDialogue() {
    if (playsUsed >= exercise.playLimit || isPlaying) return
    setPlaysUsed((count) => count + 1)
    setIsPlaying(true)
    speakDialogue(exercise.dialogue, speed, () => setIsPlaying(false))
  }

  function stopDialogue() {
    stopSpeech()
    setIsPlaying(false)
  }

  function restartAttempt() {
    if ('speechSynthesis' in window) stopSpeech()
    setPlaysUsed(0)
    setIsPlaying(false)
    setAnswers({})
    setSubmitted(false)
    setFocusedEvidence('')
  }

  function saveWord(item: VocabItem) {
    onProgressChange((current) => current.customSavedWords.some((saved) => saved.id === item.id)
      ? current
      : { ...current, customSavedWords: [...current.customSavedWords, item] })
  }

  function submitAnswers() {
    if ('speechSynthesis' in window) stopSpeech()
    setIsPlaying(false)
    const updated = { ...results }
    exercise.questions.forEach((question) => {
      updated[question.id] = answers[question.id] === question.answer
    })
    setResults(updated)
    const outcomes = Object.values(updated)
    const score = Math.round((outcomes.filter(Boolean).length / outcomes.length) * 100)
    onProgressChange((current) => ({
      ...current,
      moduleScores: { ...current.moduleScores, hoeren: score },
    }))
    setSubmitted(true)
  }

  function isCorrect(question: ListeningQuestion): boolean {
    return answers[question.id] === question.answer
  }

  return (
    <main className="module-page page-wrap hoeren-page">
      <section className="module-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-dot" />{bilingual(lang, 'GOETHE B1 LISTENING SIMULATOR', 'গ্যেটে B1 Hören অনুশীলন')}</div>
          <h1>{bilingual(lang, 'Listening Comprehension', 'শ্রবণ দক্ষতা')}<span className="heading-period">.</span></h1>
          <p>{bilingual(lang, 'Listen with exam rules, then read the transcript and trace every answer.', 'পরীক্ষার নিয়মে শুনুন, তারপর প্রতিলিপি পড়ে উত্তরের সূত্র খুঁজুন।')}</p>
        </div>
        <div className="module-count-card listening-count"><Headphones size={17} /><strong>{hoerenExercises.length}</strong><span>{bilingual(lang, 'listening sets', 'টি শ্রবণ অনুশীলন')}</span></div>
      </section>

      <section className="official-exam-overview">
        <div className="exam-info-line"><strong>Goethe-Zertifikat B1 · {bilingual(lang, 'Listening', 'Hören')}</strong><span>40 min</span><span>30 items</span></div>
        <div className="official-part-grid listening-official-grid">{officialListeningParts.map((item) => <div className="official-part-card" key={item.part}><strong>{bilingual(lang, `Part ${item.part}`, `অংশ ${item.part}`)}</strong><span>{lang === 'en' ? item.titleEn : item.title}</span><small>{lang === 'en' ? item.formatEn : item.format} · {item.plays}×</small></div>)}</div>
      </section>

      <LevelTabs lang={lang} value={level} counts={levelCounts} onChange={(nextLevel) => {
        const nextExercises = hoerenExercises.filter((item) => nextLevel === 'All' || item.level === nextLevel)
        setLevel(nextLevel)
        if (nextExercises[0]) {
          setActiveId(nextExercises[0].id)
          setActiveLessonKey(`${nextExercises[0].level}-${getLessonNumber(nextExercises[0])}`)
        }
        setPlaysUsed(0)
        setAnswers({})
        setSubmitted(false)
      }} />
      <section className="module-lesson-navigation" aria-label={bilingual(lang, 'Listening lesson navigation', 'শ্রবণ পাঠ নির্বাচন')}>
        <nav className="module-lesson-pills" aria-label={bilingual(lang, 'Lessons', 'পাঠ')}>
          {lessonGroups.map((group) => {
            const questions = group.items.flatMap((item) => item.questions)
            const completedCount = questions.filter((question) => Object.prototype.hasOwnProperty.call(results, question.id)).length
            const completed = questions.length > 0 && completedCount === questions.length
            return (
              <button type="button" className={`module-lesson-pill ${group.key === activeLesson.key ? 'active' : ''}`} key={group.key} onClick={() => chooseLesson(group)} aria-pressed={group.key === activeLesson.key}>
                <span>{level === 'All' ? `${group.level} · ` : ''}{bilingual(lang, 'Lesson', 'পাঠ')} {String(group.number).padStart(2, '0')}</span>
                <small className={completed ? 'complete' : ''}>{completed && <Check size={12} />}{completedCount}/{questions.length}</small>
              </button>
            )
          })}
        </nav>
        <nav className="module-part-tabs" aria-label={bilingual(lang, 'Parts in selected lesson', 'নির্বাচিত পাঠের অংশ')}>
          {activeLesson.items.map((item) => {
            const title = item.title.replace(/^Teil \d+ · /, '')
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

      <section className="listening-player card">
        <div className="player-exercise-title"><div><span className="section-kicker">{bilingual(lang, `PART ${exercise.part}`, `অংশ ${exercise.part}`)} · {exercise.level}</span><h2>{bilingual(lang, exercise.title.replace(/^Teil \d+ · /, ''), exercise.titleBn.replace(/^Teil \d+ · /, ''))}</h2><p>{learningText(lang, exercise.instruction.en, exercise.instruction.bn)}</p></div><span className="player-icon"><Headphones size={19} /></span></div>
        <aside className="reading-strategy-tip"><strong>{bilingual(lang, '🎯 Strategy tip', '🎯 কৌশল')}</strong><span>{learningText(lang, strategyTip.en, strategyTip.bn)}</span></aside>
        <div className="audio-player">
          <div className="player-controls">
            {isPlaying ? (
              <button type="button" className="player-play stop" onClick={stopDialogue} aria-label={bilingual(lang, 'Stop audio', 'অডিও থামান')}><Pause size={18} fill="currentColor" /></button>
            ) : (
              <button type="button" className="player-play" onClick={playDialogue} disabled={playsUsed >= exercise.playLimit} aria-label={bilingual(lang, 'Play dialogue', 'কথোপকথন চালান')}><Play size={18} fill="currentColor" /></button>
            )}
            <div className="player-track"><span className={isPlaying ? 'playing' : ''} /><span className="player-time">{isPlaying ? bilingual(lang, 'Playing…', 'চলছে…') : bilingual(lang, 'German dialogue', 'জার্মান কথোপকথন')}</span></div>
          </div>
          <div className="player-options">
            <div className="speed-toggle" aria-label={bilingual(lang, 'Playback speed', 'শোনার গতি')}>
              <button type="button" className={speed === 'listeningSlow' ? 'active' : ''} onClick={() => { if (isPlaying) stopDialogue(); setSpeed('listeningSlow') }}>0.75× {bilingual(lang, 'Slow', 'ধীরে')}</button>
              <button type="button" className={speed === 'normal' ? 'active' : ''} onClick={() => { if (isPlaying) stopDialogue(); setSpeed('normal') }}>1.0× {bilingual(lang, 'Normal', 'স্বাভাবিক')}</button>
            </div>
            <div className="play-counter">
              <span className="play-counter-dots">{Array.from({ length: exercise.playLimit }, (_, index) => <i key={index} className={index < playsUsed ? 'used' : ''} />)}</span>
              <strong>{playsUsed} / {exercise.playLimit}×</strong>
              <span>{bilingual(lang, `Exam plays ${exercise.playLimit}×`, `পরীক্ষায় ${exercise.playLimit} বার`)}</span>
            </div>
            <button type="button" className="player-restart" onClick={restartAttempt}><RotateCcw size={14} />{bilingual(lang, 'Restart', 'আবার শুরু')}</button>
          </div>
        </div>
        <div className="player-note"><span className="player-note-dot" />{bilingual(lang, 'Listen first, then answer. The transcript stays hidden until you submit.', 'আগে শুনুন, তারপর উত্তর দিন। জমা না দেওয়া পর্যন্ত প্রতিলিপি ঢাকা থাকবে।')}</div>
      </section>

      <section className="listening-questions">
        <div className="questions-title"><div><span className="section-kicker">{bilingual(lang, 'CHECK YOUR UNDERSTANDING', 'আপনার বোঝা যাচাই করুন')}</span><h2>{bilingual(lang, 'Questions', 'প্রশ্ন')}</h2></div><span>{exercise.questions.length} Q</span></div>
        <div className="listening-question-grid">
          {exercise.questions.map((question, index) => {
            const correct = isCorrect(question)
            return (
              <article className={`listening-question-card card ${submitted ? correct ? 'question-correct' : 'question-incorrect' : ''}`} key={question.id}>
                <div className="question-number">0{index + 1}</div>
                <p className={lang === 'both' ? 'question-prompt-bilingual' : undefined}>
                  {lang === 'both'
                    ? <><span lang="en">{question.prompt.en}</span><span lang="bn">{question.prompt.bn}</span></>
                    : learningText(lang, question.prompt.en, question.prompt.bn)}
                </p>
                <div className="listening-answer-list">
                  {question.choices.map((choice) => (
                    <button
                      type="button"
                      key={choice}
                      disabled={submitted}
                      className={`listening-answer ${answers[question.id] === choice ? 'selected' : ''} ${submitted && choice === question.answer ? 'correct-answer' : ''}`}
                      onClick={() => setAnswers((current) => ({ ...current, [question.id]: choice }))}
                    >
                      <span className="answer-radio">{submitted && choice === question.answer ? <Check size={12} /> : null}</span>{displayAnswer(lang, choice)}
                    </button>
                  ))}
                </div>
                {submitted && <div className="listening-xray"><span className="xray-title"><Volume2 size={13} /> {lang === 'en' ? 'HEAR THE CLUE' : 'শোনার সূত্র'}</span><div className="synonym-pair"><span>{question.keyword}</span><i>↔</i><strong>{question.synonym}</strong></div><p>{learningText(lang, question.xrayEn, question.xrayBn)}</p><p className="distractor-trap"><strong>{bilingual(lang, 'Distractor trap', 'ভুল বিকল্পের ফাঁদ')}:</strong> {learningText(lang, (question.distractorTrap ?? listeningDistractorTrap).en, (question.distractorTrap ?? listeningDistractorTrap).bn)}</p><button type="button" className="evidence-jump-button" onClick={() => setFocusedEvidence(question.evidenceSnippet ?? question.evidence)}>{bilingual(lang, '🔍 Show proof in transcript', '🔍 প্রতিলিপিতে প্রমাণ দেখুন')}</button><span className="question-result">{correct ? bilingual(lang, 'Correct', 'সঠিক') : `${bilingual(lang, 'Correct answer', 'সঠিক উত্তর')}: ${displayAnswer(lang, question.answer)}`}</span></div>}
              </article>
            )
          })}
        </div>
        {!submitted ? (
          <button type="button" className="primary-button submit-module-button" disabled={playsUsed === 0 || exercise.questions.some((question) => !answers[question.id])} onClick={submitAnswers}>
            {bilingual(lang, 'Submit answers & reveal transcript', 'উত্তর জমা দিয়ে প্রতিলিপি দেখুন')} <Check size={15} />
          </button>
        ) : (
          <div className="listening-score-card"><span className="score-check"><Check size={17} /></span><div><strong>{bilingual(lang, 'Listening score', 'শ্রবণ স্কোর')}</strong><span>{correctCount} / {exercise.questions.length} · {Math.round((correctCount / exercise.questions.length) * 100)}%</span></div><span className="score-saved">{bilingual(lang, 'Saved', 'সংরক্ষিত')}</span></div>
        )}
      </section>

      {submitted && <section className="transcript-card card">
        <div className="transcript-heading"><div><span className="section-kicker">{bilingual(lang, 'LISTEN AGAIN WITH THE TEXT', 'লেখা দেখে আবার শুনুন')}</span><h2>{bilingual(lang, 'Transkript', 'প্রতিলিপি')}</h2><p>{bilingual(lang, 'Tap any word for its meaning and pronunciation.', 'অর্থ ও উচ্চারণ দেখতে যেকোনো শব্দে চাপ দিন।')}</p><div className="reading-tools"><button type="button" className={!pencilMode ? 'active' : ''} onClick={() => setPencilMode(false)}><Volume2 size={14} />{bilingual(lang, '📖 Dictionary', '📖 শব্দের অর্থ')}</button><button type="button" className={pencilMode ? 'active' : ''} onClick={() => setPencilMode(true)}><Pencil size={14} />{bilingual(lang, '✏️ Highlight', '✏️ পেন্সিল দাগান')}</button><button type="button" onClick={() => setClearMarksKey((key) => key + 1)}>{bilingual(lang, 'Clear Marks', 'দাগ মুছুন')}</button></div></div><button type="button" className="transcript-play" onClick={() => speakDialogue(exercise.dialogue, speed)}><Volume2 size={15} />{bilingual(lang, 'Play transcript', 'প্রতিলিপি শুনুন')}</button></div>
        <div className="transcript-lines">
          {exercise.dialogue.map((line, index) => <div className="transcript-line" key={`${exercise.id}-${index}`}><span className="transcript-speaker">{line.speaker}</span><ClickableGermanText text={line.text} glossary={exercise.glossary} lang={lang} highlightSentences={highlightedEvidence.filter((evidence) => line.text.includes(evidence))} focusSnippet={focusedEvidence && line.text.includes(focusedEvidence) ? focusedEvidence : undefined} pencilMode={pencilMode} clearMarksKey={clearMarksKey} onSaveWord={saveWord} savedWordIds={savedWordIds} /></div>)}
        </div>
      </section>}
      <aside className="xray-tip listening-tip"><span className="xray-tip-icon"><Headphones size={16} /></span><p><strong>{bilingual(lang, 'Listening strategy', 'শ্রবণ কৌশল')}</strong> {learningText(lang, 'Listen for paraphrases, time changes and contrast words such as aber and trotzdem.', 'সমার্থক বাক্য, সময়ের পরিবর্তন এবং aber ও trotzdem-এর মতো বিপরীত-ভাবের শব্দ শুনুন।')}</p></aside>
    </main>
  )
}
