import { useEffect, useState } from 'react'
import { Check, Headphones, Pause, Play, RotateCcw, Volume2 } from 'lucide-react'
import type { UiLang, UserProgress, VocabItem } from '../types/app'
import { hoerenExercises } from '../data/modules/hoeren'
import type { ListeningExercise, ListeningQuestion } from '../types/modules'
import { ClickableGermanText } from './ClickableGermanText'
import { speakDialogue, stopSpeech } from '../utils/speech'
import type { SpeechSpeed } from '../utils/speech'
import { learningText, uiText } from '../utils/language'
import { LevelTabs } from './LevelTabs'
import type { LevelFilter } from './LevelTabs'

type HoerenSectionProps = {
  lang: UiLang
  progress: UserProgress
  onProgressChange: (update: (current: UserProgress) => UserProgress) => void
}

function bilingual(lang: UiLang, en: string, bn: string): string {
  return uiText(lang, en, bn)
}

const officialListeningParts = [
  { part: 1, title: 'Kurze Ansage', format: 'Richtig / Falsch + a / b / c', plays: 2 },
  { part: 2, title: 'Vortrag / Präsentation', format: 'a / b / c', plays: 1 },
  { part: 3, title: 'Alltagsdialog', format: 'Richtig / Falsch', plays: 1 },
  { part: 4, title: 'Radiodiskussion', format: 'Moderator / Gast 1 / Gast 2', plays: 2 },
]

export function HoerenSection({ lang, progress, onProgressChange }: HoerenSectionProps) {
  const [activeId, setActiveId] = useState(hoerenExercises.find((item) => item.level === 'B1')?.id ?? hoerenExercises[0].id)
  const [level, setLevel] = useState<LevelFilter>('All')
  const [speed, setSpeed] = useState<SpeechSpeed>('normal')
  const [playsUsed, setPlaysUsed] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [results, setResults] = useState<Record<string, boolean>>({})
  const filteredExercises = hoerenExercises.filter((item) => level === 'All' || item.level === level)
  const exercise = filteredExercises.find((item) => item.id === activeId) ?? filteredExercises[0]
  const levelCounts: Record<LevelFilter, number> = {
    All: hoerenExercises.length,
    A1: hoerenExercises.filter((item) => item.level === 'A1').length,
    A2: hoerenExercises.filter((item) => item.level === 'A2').length,
    B1: hoerenExercises.filter((item) => item.level === 'B1').length,
  }
  const correctCount = exercise.questions.filter((question) => answers[question.id] === question.answer).length
  const savedWordIds = new Set(progress.customSavedWords.map((item) => item.id))
  const highlightedEvidence = submitted ? exercise.questions.map((question) => question.evidence) : []

  useEffect(() => () => {
    if ('speechSynthesis' in window) stopSpeech()
  }, [activeId])

  function chooseExercise(item: ListeningExercise) {
    if ('speechSynthesis' in window) stopSpeech()
    setActiveId(item.id)
    setPlaysUsed(0)
    setIsPlaying(false)
    setAnswers({})
    setSubmitted(false)
  }

  function playDialogue() {
    if (playsUsed >= exercise.playLimit || isPlaying) return
    setPlaysUsed((count) => count + 1)
    setIsPlaying(true)
    speakDialogue(exercise.dialogue.map((line) => line.text), speed, () => setIsPlaying(false))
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
          <div className="eyebrow"><span className="eyebrow-dot" />{bilingual(lang, 'GOETHE B1 HÖREN SIMULATOR', 'গ্যেটে B1 Hören অনুশীলন')}</div>
          <h1>{bilingual(lang, 'Hörverstehen', 'শ্রবণ দক্ষতা')}<span className="heading-period">.</span></h1>
          <p>{bilingual(lang, 'Listen with exam rules, then read the transcript and trace every answer.', 'পরীক্ষার নিয়মে শুনুন, তারপর প্রতিলিপি পড়ে উত্তরের সূত্র খুঁজুন।')}</p>
        </div>
        <div className="module-count-card listening-count"><Headphones size={17} /><strong>{hoerenExercises.length}</strong><span>{bilingual(lang, 'listening sets', 'টি শ্রবণ অনুশীলন')}</span></div>
      </section>

      <section className="official-exam-overview">
        <div className="exam-info-line"><strong>Goethe-Zertifikat B1 · Hören</strong><span>40 min</span><span>30 items</span></div>
        <div className="official-part-grid listening-official-grid">{officialListeningParts.map((item) => <div className="official-part-card" key={item.part}><strong>Teil {item.part}</strong><span>{item.title}</span><small>{item.format} · {item.plays}×</small></div>)}</div>
      </section>

      <LevelTabs lang={lang} value={level} counts={levelCounts} onChange={(nextLevel) => {
        const nextExercises = hoerenExercises.filter((item) => nextLevel === 'All' || item.level === nextLevel)
        setLevel(nextLevel)
        setActiveId(nextExercises[0]?.id ?? '')
        setPlaysUsed(0)
        setAnswers({})
        setSubmitted(false)
      }} />
      <nav className="exercise-selector listening-selector" aria-label={bilingual(lang, 'Listening exercises', 'শ্রবণ অনুশীলন')}>
        {filteredExercises.map((item) => (
          <button type="button" className={`exercise-select-card ${item.id === activeId ? 'active' : ''}`} key={item.id} onClick={() => chooseExercise(item)}>
            <span className="exercise-part">TEIL {item.part} <i /> {item.level}</span>
            <strong>{bilingual(lang, item.title.replace(/^Teil \d+ · /, ''), item.titleBn.replace(/^Teil \d+ · /, ''))}</strong>
          </button>
        ))}
      </nav>

      <section className="listening-player card">
        <div className="player-exercise-title"><div><span className="section-kicker">TEIL {exercise.part} · {exercise.level}</span><h2>{bilingual(lang, exercise.title.replace(/^Teil \d+ · /, ''), exercise.titleBn.replace(/^Teil \d+ · /, ''))}</h2><p>{learningText(lang, exercise.instruction.en, exercise.instruction.bn)}</p></div><span className="player-icon"><Headphones size={19} /></span></div>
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
        <div className="questions-title"><div><span className="section-kicker">{bilingual(lang, 'CHECK YOUR UNDERSTANDING', 'আপনার বোঝা যাচাই করুন')}</span><h2>{bilingual(lang, 'Aufgaben', 'প্রশ্ন')}</h2></div><span>{exercise.questions.length} Q</span></div>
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
                      <span className="answer-radio">{submitted && choice === question.answer ? <Check size={12} /> : null}</span>{choice}
                    </button>
                  ))}
                </div>
                {submitted && <div className="listening-xray"><span className="xray-title"><Volume2 size={13} /> {lang === 'en' ? 'HEAR THE CLUE' : 'শোনার সূত্র'}</span><div className="synonym-pair"><span>{question.keyword}</span><i>↔</i><strong>{question.synonym}</strong></div><p>{learningText(lang, question.xrayEn, question.xrayBn)}</p><span className="question-result">{correct ? bilingual(lang, 'Correct', 'সঠিক') : `${bilingual(lang, 'Correct answer', 'সঠিক উত্তর')}: ${question.answer}`}</span></div>}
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
        <div className="transcript-heading"><div><span className="section-kicker">{bilingual(lang, 'LISTEN AGAIN WITH THE TEXT', 'লেখা দেখে আবার শুনুন')}</span><h2>{bilingual(lang, 'Transkript', 'প্রতিলিপি')}</h2><p>{bilingual(lang, 'Tap any word for its meaning and pronunciation.', 'অর্থ ও উচ্চারণ দেখতে যেকোনো শব্দে চাপ দিন।')}</p></div><button type="button" className="transcript-play" onClick={() => speakDialogue(exercise.dialogue.map((line) => line.text), speed)}><Volume2 size={15} />{bilingual(lang, 'Play transcript', 'প্রতিলিপি শুনুন')}</button></div>
        <div className="transcript-lines">
          {exercise.dialogue.map((line, index) => <div className="transcript-line" key={`${exercise.id}-${index}`}><span className="transcript-speaker">{line.speaker}</span><ClickableGermanText text={line.text} glossary={exercise.glossary} lang={lang} highlightSentences={highlightedEvidence.filter((evidence) => line.text.includes(evidence))} onSaveWord={saveWord} savedWordIds={savedWordIds} /></div>)}
        </div>
      </section>}
      <aside className="xray-tip listening-tip"><span className="xray-tip-icon"><Headphones size={16} /></span><p><strong>{bilingual(lang, 'Listening strategy', 'শ্রবণ কৌশল')}</strong> {learningText(lang, 'Listen for paraphrases, time changes and contrast words such as aber and trotzdem.', 'সমার্থক বাক্য, সময়ের পরিবর্তন এবং aber ও trotzdem-এর মতো বিপরীত-ভাবের শব্দ শুনুন।')}</p></aside>
    </main>
  )
}
