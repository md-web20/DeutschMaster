import { useState } from 'react'
import { ArrowRight, BookOpen, Check, Diamond, ScanSearch } from 'lucide-react'
import type { UiLang, UserProgress, VocabItem } from '../types/app'
import { lesenExercises } from '../data/modules/lesen'
import type { ModuleQuestion, ReadingExercise } from '../types/modules'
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

const officialReadingParts = [
  { part: 1, title: 'Blog / E-Mail', format: 'Richtig / Falsch' },
  { part: 2, title: 'Presseartikel', format: 'a / b / c' },
  { part: 3, title: 'Situationen → Anzeigen a–j', format: 'a–j / 0 · passt nicht' },
  { part: 4, title: 'Leserbriefe · Meinungen', format: 'Ja / Nein' },
  { part: 5, title: 'Regeln / Hausordnung', format: 'a / b / c' },
]

export function LesenSection({ lang, progress, onProgressChange }: LesenSectionProps) {
  const [activeId, setActiveId] = useState(lesenExercises.find((item) => item.level === 'B1')?.id ?? lesenExercises[0].id)
  const [level, setLevel] = useState<LevelFilter>('All')
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [results, setResults] = useState<Record<string, boolean>>({})
  const filteredExercises = lesenExercises.filter((item) => level === 'All' || item.level === level)
  const exercise = filteredExercises.find((item) => item.id === activeId) ?? filteredExercises[0]
  const levelCounts: Record<LevelFilter, number> = {
    All: lesenExercises.length,
    A1: lesenExercises.filter((item) => item.level === 'A1').length,
    A2: lesenExercises.filter((item) => item.level === 'A2').length,
    B1: lesenExercises.filter((item) => item.level === 'B1').length,
  }
  const correctCount = exercise.questions.filter((question) => answers[question.id] === question.answer).length
  const savedWordIds = new Set(progress.customSavedWords.map((item) => item.id))
  const highlightedEvidence = submitted ? exercise.questions.map((question) => question.evidence) : []

  function chooseExercise(item: ReadingExercise) {
    setActiveId(item.id)
    setAnswers({})
    setSubmitted(false)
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
          <h1>{bilingual(lang, 'Leseverstehen', 'পড়ার দক্ষতা')}<span className="heading-period">.</span></h1>
          <p>{bilingual(lang, 'Read for meaning, click any word, and uncover the evidence behind every answer.', 'অর্থ বুঝে পড়ুন, যেকোনো শব্দে চাপ দিন, উত্তরের প্রমাণ খুঁজে নিন।')}</p>
        </div>
        <div className="module-count-card xray-count"><ScanSearch size={17} /><strong>{lesenExercises.length}</strong><span>{bilingual(lang, 'exam-style sets', 'টি পরীক্ষাভিত্তিক অনুশীলন')}</span></div>
      </section>

      <section className="official-exam-overview">
        <div className="exam-info-line"><strong>Goethe-Zertifikat B1 · Lesen</strong><span>65 min</span><span>30 items</span><span>Pass mark: 60 / 100</span></div>
        <div className="official-part-grid">{officialReadingParts.map((item) => <div className="official-part-card" key={item.part}><strong>Teil {item.part}</strong><span>{item.title}</span><small>{item.format}</small></div>)}</div>
      </section>

      <LevelTabs lang={lang} value={level} counts={levelCounts} onChange={(nextLevel) => {
        const nextExercises = lesenExercises.filter((item) => nextLevel === 'All' || item.level === nextLevel)
        setLevel(nextLevel)
        setActiveId(nextExercises[0]?.id ?? '')
        setAnswers({})
        setSubmitted(false)
      }} />
      <nav className="exercise-selector" aria-label={bilingual(lang, 'Reading exercises', 'পড়ার অনুশীলন')}>
        {filteredExercises.map((item) => (
          <button type="button" className={`exercise-select-card ${item.id === activeId ? 'active' : ''}`} key={item.id} onClick={() => chooseExercise(item)}>
            <span className="exercise-part">TEIL {item.part} <i /> {item.level}</span>
            <strong>{bilingual(lang, item.title.replace(/^Teil \d+ · /, ''), item.titleBn.replace(/^Teil \d+ · /, ''))}</strong>
          </button>
        ))}
      </nav>

      <section className="lesen-grid">
        <article className="reading-card card">
          <div className="reading-card-heading">
            <div><span className="section-kicker">TEIL {exercise.part} · {exercise.level}</span><h2>{bilingual(lang, exercise.title.replace(/^Teil \d+ · /, ''), exercise.titleBn.replace(/^Teil \d+ · /, ''))}</h2></div>
            <span className="reading-bookmark"><BookOpen size={17} /></span>
          </div>
          <p className="reading-instruction">{learningText(lang, exercise.instruction.en, exercise.instruction.bn)}</p>
          <div className="reading-text-wrap">
            <ClickableGermanText
              text={exercise.passage}
              glossary={exercise.glossary}
              lang={lang}
              highlightSentences={highlightedEvidence}
              onSaveWord={saveWord}
              savedWordIds={savedWordIds}
            />
          </div>
          {submitted && <div className="evidence-legend"><span className="evidence-swatch" />{bilingual(lang, 'Text evidence for the correct answers', 'সঠিক উত্তরের পাঠ্যপ্রমাণ')}</div>}
        </article>

        <aside className="reading-questions">
          <div className="questions-title"><div><span className="section-kicker">{bilingual(lang, 'SHOW WHAT YOU UNDERSTOOD', 'আপনি কী বুঝেছেন দেখুন')}</span><h2>{bilingual(lang, 'Your questions', 'আপনার প্রশ্ন')}</h2></div><span>{exercise.questions.length} Q</span></div>
          {exercise.questions.map((question, index) => {
            const correct = isCorrect(question)
            return (
              <article className={`reading-question card ${submitted ? correct ? 'question-correct' : 'question-incorrect' : ''}`} key={question.id}>
                <div className="question-number">0{index + 1}</div>
                <p className={lang === 'both' ? 'question-prompt-bilingual' : undefined}>
                  {lang === 'both'
                    ? <><span lang="en">{question.prompt.en}</span><span lang="bn">{question.prompt.bn}</span></>
                    : learningText(lang, question.prompt.en, question.prompt.bn)}
                </p>
                <div className="reading-answer-list">
                  {question.choices.map((choice) => (
                    <button
                      type="button"
                      key={choice}
                      disabled={submitted}
                      className={`reading-answer ${answers[question.id] === choice ? 'selected' : ''} ${submitted && choice === question.answer ? 'correct-answer' : ''}`}
                      onClick={() => setAnswers((current) => ({ ...current, [question.id]: choice }))}
                    >
                      <span className="answer-radio">{submitted && choice === question.answer ? <Check size={12} /> : null}</span>{choice}
                    </button>
                  ))}
                </div>
                {submitted && <div className="xray-breakdown">
                  <div className="xray-title"><Diamond size={13} /> {lang === 'en' ? 'SYNONYM X-RAY' : 'সমার্থক শব্দ এক্স-রে'}</div>
                  <div className="synonym-pair"><span>{question.keyword}</span><ArrowRight size={13} /><strong>{question.synonym}</strong></div>
                  <p>{learningText(lang, question.xrayEn, question.xrayBn)}</p>
                  <span className="question-result">{correct ? bilingual(lang, 'Correct', 'সঠিক') : `${bilingual(lang, 'Correct answer', 'সঠিক উত্তর')}: ${question.answer}`}</span>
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
