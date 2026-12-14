import { useMemo, useState } from 'react'
import { ArrowRight, Check, ChevronLeft, ChevronRight, CircleHelp, Volume2 } from 'lucide-react'
import type { GrammarExample, GrammarExercise, GrammarRule } from '../types/grammar'
import type { UiLang, UserProgress } from '../types/app'
import { grammarRules } from '../data/grammar/rules'
import { speakGerman } from '../utils/speech'
import { learningText, uiText } from '../utils/language'
import { LevelTabs } from './LevelTabs'
import type { LevelFilter } from './LevelTabs'
import { LevelRoadmap } from './LevelRoadmap'

type GrammarSectionProps = {
  lang: UiLang
  progress: UserProgress
  onProgressChange: (update: (current: UserProgress) => UserProgress) => void
}

type ExampleFilter = 'all' | NonNullable<GrammarExample['kind']>

const exampleKinds: Array<{ id: ExampleFilter; en: string; bn: string }> = [
  { id: 'all', en: 'All', bn: 'সব' },
  { id: 'affirmative', en: '✅ Affirmative', bn: '✅ হ্যাঁ-বোধক' },
  { id: 'negative', en: '🚫 Negative', bn: '🚫 না-বোধক' },
  { id: 'yesNoQuestion', en: '❓ Yes/no question', bn: '❓ হ্যাঁ-না প্রশ্ন' },
  { id: 'wQuestion', en: '🔎 W-question', bn: '🔎 W-প্রশ্ন' },
]

function bilingual(lang: UiLang, en: string, bn: string): string {
  return uiText(lang, en, bn)
}

function grammarExercises(rule: GrammarRule): GrammarExercise[] {
  if (rule.exercises?.length) return rule.exercises

  const legacy: GrammarExercise[] = []
  if (rule.fillBlank) {
    legacy.push({
      id: `${rule.id}-legacy-fill`,
      type: 'fillBlank',
      promptBn: 'শূন্যস্থানটি পূরণ করুন।',
      promptDe: rule.fillBlank.prompt,
      choices: rule.fillBlank.choices,
      answer: rule.fillBlank.answer,
      explanationBn: rule.fillBlank.explanationBn,
      explanationEn: rule.fillBlank.explanationEn,
    })
  }
  if (rule.wordOrder) {
    const stripEndingPunctuation = (token: string) => token.replace(/[.,!?;:]+$/, '')
    const tokens = rule.wordOrder.tokens.map(stripEndingPunctuation)
    const answerTokens = rule.wordOrder.answer.map(stripEndingPunctuation)
    const lastAnswerToken = rule.wordOrder.answer[rule.wordOrder.answer.length - 1] ?? ''
    const punctuation = lastAnswerToken.match(/[.!?;:]+$/)?.[0] ?? ''
    const finalTokenIndex = tokens.findIndex((token) => token === answerTokens[answerTokens.length - 1])
    if (finalTokenIndex >= 0) tokens[finalTokenIndex] += punctuation
    legacy.push({
      id: `${rule.id}-legacy-order`,
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সঠিক ক্রমে সাজান।',
      promptDe: 'Ordnen Sie die Wörter zu einem Satz.',
      tokens,
      answer: `${answerTokens.join(' ')}${punctuation}`,
      explanationBn: rule.wordOrder.explanationBn,
      explanationEn: rule.wordOrder.explanationEn,
    })
  }
  return legacy
}

function normalizedAnswer(answer: string): string {
  return answer.trim().replace(/\s+([,!?;:.])/g, '$1').replace(/\s+/g, ' ').normalize('NFC')
}

function exerciseResponse(
  exercise: GrammarExercise,
  answers: Record<string, string>,
  tokenOrders: Record<string, number[]>,
): string {
  if (exercise.type !== 'wordOrder') return answers[exercise.id] ?? ''
  return (tokenOrders[exercise.id] ?? [])
    .map((index) => exercise.tokens?.[index] ?? '')
    .join(' ')
    .replace(/\s+([,!?;:.])/g, '$1')
    .trim()
}

function exampleKindLabel(lang: UiLang, kind: GrammarExample['kind']): string {
  const option = exampleKinds.find((item) => item.id === (kind ?? 'all'))
  return option ? bilingual(lang, option.en.replace(/^[^\w]*/, '').replaceAll('-', ' '), option.bn.replace(/^[^\p{L}\p{N}]*/u, '')) : ''
}

function chapterNumber(chapter: string): number {
  return Number(chapter.match(/\d+/)?.[0] ?? 0)
}

function chapterLabel(lang: UiLang, chapter: string): string {
  return lang === 'en' ? chapter.replace(/^Kapitel\b/, 'Chapter') : chapter
}

function tableContainsBengali(table: NonNullable<GrammarRule['tables']>[number]): boolean {
  const content = [table.title, ...table.headers, ...table.rows.flat()]
  return content.some((value) => /[\u0980-\u09FF]/.test(value))
}

export function GrammarSection({ lang, progress, onProgressChange }: GrammarSectionProps) {
  const [activeId, setActiveId] = useState(grammarRules[0]?.id ?? '')
  const [chapter, setChapter] = useState('All')
  const [level, setLevel] = useState<LevelFilter>('All')
  const [exampleFilter, setExampleFilter] = useState<ExampleFilter>('all')
  const [positionChartEnabled, setPositionChartEnabled] = useState(true)
  const [quizIndex, setQuizIndex] = useState(0)
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({})
  const [quizTokenOrders, setQuizTokenOrders] = useState<Record<string, number[]>>({})
  const [quizChecked, setQuizChecked] = useState<Record<string, boolean>>({})
  const [quizSubmitted, setQuizSubmitted] = useState(false)
  const [quizXpEarned, setQuizXpEarned] = useState(0)

  const chapterOptions = useMemo(() => [...new Set(
    grammarRules
      .filter((rule) => level === 'All' || rule.level === level)
      .map((rule) => rule.chapter)
      .filter(Boolean),
  )].sort((first, second) => chapterNumber(first) - chapterNumber(second)), [level])
  const filteredRules = useMemo(
    () => grammarRules.filter((rule) => (chapter === 'All' || rule.chapter === chapter) && (level === 'All' || rule.level === level)),
    [chapter, level],
  )
  const levelCounts: Record<LevelFilter, number> = {
    All: grammarRules.filter((rule) => chapter === 'All' || rule.chapter === chapter).length,
    A1: grammarRules.filter((rule) => rule.level === 'A1' && (chapter === 'All' || rule.chapter === chapter)).length,
    A2: grammarRules.filter((rule) => rule.level === 'A2' && (chapter === 'All' || rule.chapter === chapter)).length,
    B1: grammarRules.filter((rule) => rule.level === 'B1' && (chapter === 'All' || rule.chapter === chapter)).length,
  }
  const activeRule = filteredRules.find((rule) => rule.id === activeId) ?? filteredRules[0] ?? grammarRules[0]
  const exercises = useMemo(() => activeRule ? grammarExercises(activeRule) : [], [activeRule])
  const currentExercise = exercises[quizIndex]
  const currentResponse = currentExercise ? exerciseResponse(currentExercise, quizAnswers, quizTokenOrders) : ''
  const currentChecked = currentExercise ? quizChecked[currentExercise.id] ?? false : false
  const currentCorrect = !!currentExercise && normalizedAnswer(currentResponse) === normalizedAnswer(currentExercise.answer)
  const liveScore = exercises.filter((exercise) => (
    quizChecked[exercise.id]
    && normalizedAnswer(exerciseResponse(exercise, quizAnswers, quizTokenOrders)) === normalizedAnswer(exercise.answer)
  )).length
  const visibleExamples = activeRule?.examples.filter((example) => exampleFilter === 'all' || example.kind === exampleFilter) ?? []
  const visibleTables = activeRule?.tables?.filter((table) => lang !== 'en' || !tableContainsBengali(table)) ?? []
  const hiddenBengaliTables = (activeRule?.tables?.length ?? 0) - visibleTables.length

  function resetQuiz() {
    setQuizIndex(0)
    setQuizAnswers({})
    setQuizTokenOrders({})
    setQuizChecked({})
    setQuizSubmitted(false)
    setQuizXpEarned(0)
  }

  function selectRule(rule: GrammarRule) {
    setActiveId(rule.id)
    setExampleFilter('all')
    resetQuiz()
  }

  function selectLevel(nextLevel: LevelFilter) {
    const levelChapters = grammarRules
      .filter((rule) => nextLevel === 'All' || rule.level === nextLevel)
      .map((rule) => rule.chapter)
    const nextChapter = chapter !== 'All' && levelChapters.includes(chapter) ? chapter : 'All'
    const nextRule = grammarRules.find((rule) => (
      (nextLevel === 'All' || rule.level === nextLevel)
      && (nextChapter === 'All' || rule.chapter === nextChapter)
    ))
    setLevel(nextLevel)
    setChapter(nextChapter)
    if (nextRule) selectRule(nextRule)
    else {
      setActiveId('')
      resetQuiz()
    }
  }

  function selectChapter(nextChapter: string) {
    const nextRule = grammarRules.find((rule) => (
      (level === 'All' || rule.level === level)
      && (nextChapter === 'All' || rule.chapter === nextChapter)
    ))
    setChapter(nextChapter)
    if (nextRule) selectRule(nextRule)
    else {
      setActiveId('')
      resetQuiz()
    }
  }

  function finishQuiz(score: number, total: number) {
    if (!activeRule || total < 1) return
    const alreadyCompleted = !!progress.completedGrammarRules?.[activeRule.id]
    const xpEarned = alreadyCompleted ? 0 : Math.max(1, Math.round((score / total) * 10))
    setQuizXpEarned(xpEarned)
    setQuizSubmitted(true)
    onProgressChange((current) => {
      const completedGrammarRules = {
        ...(current.completedGrammarRules ?? {}),
        [activeRule.id]: { score, total },
      }
      const completions = Object.values(completedGrammarRules)
      const completedScore = completions.reduce((sum, item) => sum + item.score, 0)
      const completedTotal = completions.reduce((sum, item) => sum + item.total, 0)
      return {
        ...current,
        completedGrammarRules,
        xp: current.xp + xpEarned,
        moduleScores: {
          ...current.moduleScores,
          grammar: completedTotal ? Math.round((completedScore / completedTotal) * 100) : current.moduleScores.grammar,
        },
      }
    })
  }

  function checkCurrentQuestion() {
    if (!currentExercise || currentChecked || !currentResponse.trim()) return
    const nextAnswers = currentExercise.type === 'wordOrder'
      ? quizAnswers
      : { ...quizAnswers, [currentExercise.id]: currentResponse }
    const nextChecked = { ...quizChecked, [currentExercise.id]: true }
    setQuizAnswers(nextAnswers)
    setQuizChecked(nextChecked)
    if (exercises.every((exercise) => nextChecked[exercise.id])) {
      const score = exercises.filter((exercise) => (
        normalizedAnswer(exerciseResponse(exercise, nextAnswers, quizTokenOrders)) === normalizedAnswer(exercise.answer)
      )).length
      finishQuiz(score, exercises.length)
    }
  }

  function toggleQuizToken(index: number) {
    if (!currentExercise || currentChecked) return
    const current = quizTokenOrders[currentExercise.id] ?? []
    setQuizTokenOrders((orders) => ({
      ...orders,
      [currentExercise.id]: current.includes(index)
        ? current.filter((tokenIndex) => tokenIndex !== index)
        : [...current, index],
    }))
  }

  const chapterCompletion = (name: string) => {
    const rules = grammarRules.filter((rule) => rule.chapter === name && (level === 'All' || rule.level === level))
    const done = rules.filter((rule) => progress.completedGrammarRules?.[rule.id]).length
    return { done, total: rules.length }
  }

  return (
    <main className="module-page page-wrap grammar-page">
      <section className="module-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-dot" />{bilingual(lang, 'THE GRAMMAR LAB', 'ব্যাকরণ অনুশীলনাগার')}</div>
          <h1>{bilingual(lang, 'Grammar', 'ব্যাকরণ')}<span className="heading-period">.</span></h1>
          <p>{bilingual(lang, 'Clear rules, useful examples, and practice that sticks.', 'সহজ নিয়ম, দরকারি উদাহরণ ও মনে রাখার মতো অনুশীলন।')}</p>
        </div>
        <div className="module-count-card"><CircleHelp size={17} /><strong>{grammarRules.length}</strong><span>{bilingual(lang, 'core topics', 'টি মূল বিষয়')}</span></div>
      </section>

      <LevelRoadmap lang={lang} counts={{ A1: levelCounts.A1, A2: levelCounts.A2, B1: levelCounts.B1 }} compact />
      <LevelTabs lang={lang} value={level} counts={levelCounts} onChange={selectLevel} />

      <label className="select-field grammar-chapter-filter">
        <span>{bilingual(lang, 'BOOK CHAPTER', 'বইয়ের অধ্যায়')}</span>
        <select value={chapter} onChange={(event) => selectChapter(event.target.value)}>
          <option value="All">{bilingual(lang, 'All populated chapters', 'সব যুক্ত অধ্যায়')}</option>
          {chapterOptions.map((item) => {
            const completion = chapterCompletion(item)
            const badge = completion.total ? ` · ✓ ${completion.done}/${completion.total}` : ''
            return <option value={item} key={item}>{chapterLabel(lang, item)}{badge}</option>
          })}
        </select>
      </label>

      <div className="grammar-topic-list" aria-label={bilingual(lang, 'Grammar topics', 'ব্যাকরণের বিষয়')}>
        {filteredRules.map((rule) => (
          <button type="button" key={rule.id} className={`grammar-topic ${activeRule?.id === rule.id ? 'active' : ''}`} onClick={() => selectRule(rule)}>
            <span className="grammar-topic-level">{rule.level}</span>
            {rule.chapter && <span className="grammar-topic-level">{chapterLabel(lang, rule.chapter)}</span>}
            <span>{bilingual(lang, rule.titleEn, rule.titleBn)}</span>
            {progress.completedGrammarRules?.[rule.id] && <span className="grammar-completion-badge">✓</span>}
          </button>
        ))}
      </div>

      {filteredRules.length === 0 && <p className="chapter-empty-note">{bilingual(lang, 'No grammar topics are populated for this level and chapter yet.', 'এই স্তর ও অধ্যায়ে এখনো ব্যাকরণের বিষয় যোগ করা হয়নি।')}</p>}
      {filteredRules.length > 0 && activeRule && (
        <>
          <section className="grammar-lesson card">
            <div className="grammar-lesson-header">
              <div><span className="section-kicker">{activeRule.level} · {bilingual(lang, 'GRAMMAR NOTE', 'ব্যাকরণ নোট')}</span><h2>{learningText(lang, activeRule.titleEn, activeRule.titleBn)}</h2></div>
              <span className="grammar-level-pill">{activeRule.level} · {chapterLabel(lang, activeRule.chapter)}</span>
            </div>

            <section className="grammar-content-section">
              <div className="grammar-content-heading"><span>01</span><div><h3>{bilingual(lang, 'Deep, simple explanation', 'অংশ ১ — গভীর ও সহজ ব্যাখ্যা')}</h3></div></div>
              <div className="grammar-formula" aria-label={bilingual(lang, 'Grammar formula', 'ব্যাকরণের সূত্র')}><code>{activeRule.formula}</code></div>
              <div className="grammar-explanations">
                {lang !== 'bn' && <p lang="en">{activeRule.explanationEn}</p>}
                {lang !== 'en' && <p lang="bn">{activeRule.explanationBn}</p>}
              </div>
              {visibleTables.length > 0 && (
                <div className="grammar-tables">
                  {visibleTables.map((table, tableIndex) => (
                    <section className="grammar-table-card" key={`${activeRule.id}-table-${tableIndex}`}>
                      <h3>{table.title}</h3>
                      <div className="grammar-table-scroll">
                        <table>
                          <thead><tr>{table.headers.map((header, index) => <th key={`${index}-${header}`} scope="col">{header}</th>)}</tr></thead>
                          <tbody>{table.rows.map((row, rowIndex) => <tr key={`${tableIndex}-${rowIndex}`}>{row.map((cell, cellIndex) => cellIndex === 0
                            ? <th scope="row" key={`${cellIndex}-${cell}`}>{cell}</th>
                            : <td key={`${cellIndex}-${cell}`}>{cell}</td>)}</tr>)}</tbody>
                        </table>
                      </div>
                    </section>
                  ))}
                </div>
              )}
              {hiddenBengaliTables > 0 && <p className="chapter-empty-note">{bilingual(lang, `${hiddenBengaliTables} reference table(s) are available in Bengali only.`, `${hiddenBengaliTables}টি রেফারেন্স টেবিল শুধু বাংলায় পাওয়া যায়।`)}</p>}
              {lang !== 'en' && activeRule.rulesBreakdownBn.length > 0 && (
                <section className="grammar-breakdown" lang="bn">
                  <h3>{bilingual(lang, 'Rule breakdown', 'নিয়মের বিস্তারিত')}</h3>
                  <ul>{activeRule.rulesBreakdownBn.map((rule, index) => <li key={`${index}-${rule}`}><Check size={16} aria-hidden="true" /><span>{rule}</span></li>)}</ul>
                </section>
              )}
              {lang !== 'en' && activeRule.examTrapsBn.length > 0 && (
                <aside className="grammar-exam-alert" lang="bn">
                  <h3><span aria-hidden="true">⚠️</span>{bilingual(lang, 'Goethe Exam Alert', 'গ্যোটে পরীক্ষার সতর্কতা')}</h3>
                  <ul>{activeRule.examTrapsBn.map((trap, index) => <li key={`${index}-${trap}`}>{trap}</li>)}</ul>
                </aside>
              )}
            </section>

            <section className="grammar-content-section grammar-sentences-section">
              <div className="grammar-content-heading">
                <span>02</span>
                <div><h3>{bilingual(lang, `${activeRule.examples.length} practice sentences · 4 types + position chart`, `অংশ ২ — ${activeRule.examples.length}টি অনুশীলন বাক্য · ৪ ধরন ও পজিশন চার্ট`)}</h3><p>{bilingual(lang, 'Listen, read the translations, and inspect each sentence slot.', 'শুনুন, অনুবাদ পড়ুন এবং বাক্যের প্রতিটি পজিশন দেখুন।')}</p></div>
              </div>
              <div className="grammar-sentence-controls">
                <div className="grammar-example-filters" role="group" aria-label={bilingual(lang, 'Filter sentence type', 'বাক্যের ধরন বাছুন')}>
                  {exampleKinds.map((kind) => <button type="button" key={kind.id} className={exampleFilter === kind.id ? 'active' : ''} aria-pressed={exampleFilter === kind.id} onClick={() => setExampleFilter(kind.id)}>{bilingual(lang, kind.en, kind.bn)}</button>)}
                </div>
                <button type="button" className={`grammar-position-toggle ${positionChartEnabled ? 'active' : ''}`} aria-pressed={positionChartEnabled} onClick={() => setPositionChartEnabled((enabled) => !enabled)}>
                  📊 {bilingual(lang, `Position chart ${positionChartEnabled ? 'ON' : 'OFF'} (Pos 1 · 2 · 3 · Ende)`, `পজিশন চার্ট ${positionChartEnabled ? 'চালু' : 'বন্ধ'} (Pos 1 · 2 · 3 · Ende)`)}
                </button>
              </div>
              <div className="grammar-example-grid">
                {visibleExamples.map((example, index) => (
                  <article className="grammar-example" key={`${activeRule.id}-example-${index}`}>
                    {example.kind && <span className="grammar-example-kind">{bilingual(lang, exampleKindLabel(lang, example.kind), exampleKindLabel('bn', example.kind))}</span>}
                    <div className="grammar-example-sentence">
                      <p lang="de">{example.german}</p>
                      <button type="button" className="grammar-audio" onClick={() => speakGerman(example.german)} aria-label={bilingual(lang, `Listen to ${example.german}`, `${example.german} শুনুন`)}><Volume2 size={15} /></button>
                    </div>
                    {lang !== 'en' && <span className="pronunciation-pill" lang="bn">🗣️ {bilingual(lang, 'Pronunciation', 'উচ্চারণ')}: {example.pronunciationBn}</span>}
                    <div className="grammar-example-meanings">
                      <span lang="en"><b>{bilingual(lang, 'English meaning', 'ইংরেজি অর্থ')}:</b> {example.meaningEn}</span>
                      {lang !== 'en' && <span lang="bn"><b>{bilingual(lang, 'Bangla meaning', 'বাংলা অর্থ')}:</b> {example.meaningBn}</span>}
                    </div>
                    {lang !== 'en' && example.noteBn && <p className="grammar-example-note" lang="bn">{example.noteBn}</p>}
                    {positionChartEnabled && (example.positionGrid ? (
                      <div className="grammar-position-scroll">
                        <div className="grammar-position-grid" aria-label={bilingual(lang, 'Four sentence positions', 'চারটি বাক্য পজিশন')}>
                          {([
                            ['Pos 1', 'পজিশন ১', example.positionGrid.pos1, 'pos1'],
                            ['Pos 2', 'পজিশন ২', example.positionGrid.pos2, 'pos2'],
                            ['Pos 3 / middle', 'পজিশন ৩ / মাঝখানে', example.positionGrid.pos3, 'pos3'],
                            ['Ende / end', 'Ende / শেষে', example.positionGrid.ende, 'ende'],
                          ] as const).map(([en, bn, value, slot]) => <div className={`grammar-position-slot ${slot}`} key={slot}><span>{bilingual(lang, en, bn)}</span><strong>{value || '—'}</strong></div>)}
                        </div>
                      </div>
                    ) : <p className="grammar-position-unavailable">{bilingual(lang, 'A position breakdown has not been added for this legacy example.', 'এই পুরোনো উদাহরণটির পজিশন চার্ট এখনো যোগ করা হয়নি।')}</p>)}
                  </article>
                ))}
              </div>
              {visibleExamples.length === 0 && <p className="chapter-empty-note">{bilingual(lang, 'No sentences match this filter.', 'এই ফিল্টারে কোনো বাক্য নেই।')}</p>}
            </section>
          </section>

          <section className="grammar-quiz-section">
            <div className="practice-section-heading">
              <div><span className="section-kicker">{bilingual(lang, 'SELF-SOLVE QUIZ', 'নিজে সমাধান করুন')}</span><h2>{bilingual(lang, `${exercises.length}-question grammar quiz`, `অংশ ৩ — ${exercises.length}টি পরীক্ষার অনুশীলন`)}</h2></div>
              <div className="grammar-quiz-score"><span>{bilingual(lang, 'Live score', 'বর্তমান স্কোর')}</span><strong>{liveScore} / {exercises.length}</strong></div>
            </div>
            {exercises.length === 0 ? (
              <p className="chapter-empty-note">{bilingual(lang, 'No exercises are available for this rule yet.', 'এই নিয়মের জন্য এখনো কোনো অনুশীলন নেই।')}</p>
            ) : (
              <article className="grammar-quiz-card card">
                <div className="grammar-quiz-navigation" role="group" aria-label={bilingual(lang, 'Quiz questions', 'পরীক্ষার প্রশ্ন')}>
                  {exercises.map((exercise, index) => {
                    const checked = quizChecked[exercise.id] ?? false
                    const correct = normalizedAnswer(exerciseResponse(exercise, quizAnswers, quizTokenOrders)) === normalizedAnswer(exercise.answer)
                    return <button type="button" key={exercise.id} className={`${quizIndex === index ? 'active' : ''} ${checked ? correct ? 'correct' : 'incorrect' : ''}`} onClick={() => setQuizIndex(index)} aria-label={bilingual(lang, `Question ${index + 1}`, `প্রশ্ন ${index + 1}`)}>{index + 1}</button>
                  })}
                </div>

                {currentExercise && (
                  <div className="grammar-quiz-question">
                    <div className="grammar-quiz-question-title">
                      <span className="practice-number">{String(quizIndex + 1).padStart(2, '0')}</span>
                      <div><span>{bilingual(lang, `${quizIndex + 1} of ${exercises.length}`, `${quizIndex + 1} / ${exercises.length}`)}</span><h3>{bilingual(lang, currentExercise.type === 'fillBlank' ? 'Fill in the blank' : currentExercise.type === 'transform' ? 'Transform the sentence' : 'Build the word order', currentExercise.type === 'fillBlank' ? 'শূন্যস্থান পূরণ' : currentExercise.type === 'transform' ? 'বাক্য রূপান্তর করুন' : 'শব্দের ক্রম সাজান')}</h3></div>
                    </div>
                    <p className="grammar-question" lang="de">{currentExercise.promptDe}</p>
                    {lang !== 'en' && <p className="grammar-quiz-prompt-bn" lang="bn">{currentExercise.promptBn}</p>}

                    {currentExercise.type === 'wordOrder' && (
                      <>
                        <p className="sentence-builder-label">{bilingual(lang, 'YOUR SENTENCE', 'আপনার বাক্য')}</p>
                        <div className="sentence-drop-zone" aria-live="polite">
                          {(quizTokenOrders[currentExercise.id] ?? []).length
                            ? (quizTokenOrders[currentExercise.id] ?? []).map((tokenIndex, position) => <button type="button" className="sentence-chip chosen" key={`${tokenIndex}-${position}`} disabled={currentChecked} onClick={() => toggleQuizToken(tokenIndex)}>{currentExercise.tokens?.[tokenIndex]}</button>)
                            : <span>{bilingual(lang, 'Choose the first word…', 'প্রথম শব্দটি বেছে নিন…')}</span>}
                        </div>
                        <div className="sentence-token-bank">
                          {(currentExercise.tokens ?? []).map((token, index) => !(quizTokenOrders[currentExercise.id] ?? []).includes(index) && <button type="button" className="sentence-chip" key={`${index}-${token}`} disabled={currentChecked} onClick={() => toggleQuizToken(index)}>{token}</button>)}
                        </div>
                      </>
                    )}

                    {(currentExercise.type === 'fillBlank' || currentExercise.type === 'transform') && (
                      currentExercise.choices?.length ? (
                        <div className="grammar-choice-list">
                          {currentExercise.choices.map((choice, index) => <button type="button" key={`${index}-${choice}`} onClick={() => !currentChecked && setQuizAnswers((answers) => ({ ...answers, [currentExercise.id]: choice }))} className={`grammar-choice ${quizAnswers[currentExercise.id] === choice ? 'selected' : ''}`} aria-pressed={quizAnswers[currentExercise.id] === choice} disabled={currentChecked}>{choice}</button>)}
                        </div>
                      ) : <input className="grammar-answer-input" value={quizAnswers[currentExercise.id] ?? ''} disabled={currentChecked} onChange={(event) => setQuizAnswers((answers) => ({ ...answers, [currentExercise.id]: event.target.value }))} aria-label={bilingual(lang, 'Your answer', 'আপনার উত্তর')} />
                    )}

                    <div className="grammar-quiz-actions">
                      <button type="button" className="secondary-button" disabled={quizIndex === 0} onClick={() => setQuizIndex((index) => index - 1)}><ChevronLeft size={15} />{bilingual(lang, 'Previous', 'আগেরটি')}</button>
                      <button type="button" className="primary-button grammar-check-button" disabled={!currentResponse.trim() || currentChecked} onClick={checkCurrentQuestion}>{bilingual(lang, 'Check answer', 'উত্তর যাচাই')} <ArrowRight size={14} /></button>
                      <button type="button" className="secondary-button" disabled={quizIndex === exercises.length - 1} onClick={() => setQuizIndex((index) => index + 1)}>{bilingual(lang, 'Next', 'পরেরটি')} <ChevronRight size={15} /></button>
                    </div>

                    {currentChecked && (
                      <div className={`grammar-feedback ${currentCorrect ? 'correct' : 'incorrect'}`}>
                        <strong>{currentCorrect ? bilingual(lang, 'Correct — well done!', 'সঠিক — খুব ভালো!') : `${bilingual(lang, 'Correct answer', 'সঠিক উত্তর')}: ${currentExercise.answer}`}</strong>
                        <span>{learningText(lang, currentExercise.explanationEn, currentExercise.explanationBn)}</span>
                      </div>
                    )}
                  </div>
                )}

                {quizSubmitted && (
                  <div className="grammar-quiz-complete" role="status">
                    <Check size={18} />
                    <span>{bilingual(lang, `Quiz complete: ${liveScore}/${exercises.length}. Saved to your progress.`, `পরীক্ষা শেষ: ${liveScore}/${exercises.length}। আপনার অগ্রগতিতে সংরক্ষিত হয়েছে।`)}</span>
                    {quizXpEarned > 0 && <strong>+{quizXpEarned} XP</strong>}
                    {quizXpEarned === 0 && <span>{bilingual(lang, 'This rule was already completed; no repeat XP was added.', 'এই নিয়মটি আগেই সম্পন্ন, তাই পুনরায় XP যোগ হয়নি।')}</span>}
                  </div>
                )}
              </article>
            )}
          </section>
          <div className="grammar-score-note"><Check size={14} /><span>{bilingual(lang, 'Completing the quiz saves the rule score and awards XP once.', 'পরীক্ষা শেষ করলে নিয়মের স্কোর সংরক্ষিত হবে এবং একবার XP যোগ হবে।')}</span></div>
        </>
      )}
    </main>
  )
}
