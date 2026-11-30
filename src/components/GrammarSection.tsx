import { useMemo, useState } from 'react'
import { ArrowRight, Check, CircleHelp, Volume2 } from 'lucide-react'
import type { UiLang, UserProgress } from '../types/app'
import { grammarRules } from '../data/grammar/rules'
import type { GrammarRule } from '../types/app'
import { speakGerman } from '../utils/speech'
import { learningText, uiText } from '../utils/language'
import { LevelTabs } from './LevelTabs'
import type { LevelFilter } from './LevelTabs'
import { LevelRoadmap } from './LevelRoadmap'

type GrammarSectionProps = {
  lang: UiLang
  onProgressChange: (update: (current: UserProgress) => UserProgress) => void
}

function bilingual(lang: UiLang, en: string, bn: string): string {
  return uiText(lang, en, bn)
}

const chapters = Array.from({ length: 12 }, (_, index) => `Kapitel ${index + 1}`)

export function GrammarSection({ lang, onProgressChange }: GrammarSectionProps) {
  const [activeId, setActiveId] = useState(grammarRules[0].id)
  const [chapter, setChapter] = useState('All')
  const [level, setLevel] = useState<LevelFilter>('All')
  const [fillChoice, setFillChoice] = useState('')
  const [fillChecked, setFillChecked] = useState(false)
  const [orderedTokens, setOrderedTokens] = useState<number[]>([])
  const [orderChecked, setOrderChecked] = useState(false)
  const [results, setResults] = useState<Record<string, boolean>>({})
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
  const fillCorrect = fillChoice === activeRule.fillBlank.answer
  const orderedWords = orderedTokens.map((index) => activeRule.wordOrder.tokens[index])
  const orderCorrect = orderedWords.join(' ') === activeRule.wordOrder.answer.join(' ')

  function recordResult(id: string, correct: boolean) {
    const nextResults = { ...results, [id]: correct }
    setResults(nextResults)
    const resultValues = Object.values(nextResults)
    const score = Math.round((resultValues.filter(Boolean).length / resultValues.length) * 100)
    onProgressChange((current) => ({
      ...current,
      moduleScores: { ...current.moduleScores, grammar: score },
    }))
  }

  function selectRule(rule: GrammarRule) {
    setActiveId(rule.id)
    setFillChoice('')
    setFillChecked(false)
    setOrderedTokens([])
    setOrderChecked(false)
  }

  function toggleToken(index: number) {
    setOrderedTokens((selected) => selected.includes(index)
      ? selected.filter((item) => item !== index)
      : [...selected, index])
    setOrderChecked(false)
  }

  return (
    <main className="module-page page-wrap grammar-page">
      <section className="module-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-dot" />{bilingual(lang, 'THE GRAMMAR LAB', 'ব্যাকরণ অনুশীলনাগার')}</div>
          <h1>{bilingual(lang, 'Grammatik', 'ব্যাকরণ')}<span className="heading-period">.</span></h1>
          <p>{bilingual(lang, 'Clear rules, useful examples, and practice that sticks.', 'সহজ নিয়ম, দরকারি উদাহরণ ও মনে রাখার মতো অনুশীলন।')}</p>
        </div>
        <div className="module-count-card"><CircleHelp size={17} /><strong>{grammarRules.length}</strong><span>{bilingual(lang, 'core topics', 'টি মূল বিষয়')}</span></div>
      </section>

      <LevelRoadmap lang={lang} counts={{ A1: levelCounts.A1, A2: levelCounts.A2, B1: levelCounts.B1 }} compact />
      <LevelTabs lang={lang} value={level} counts={levelCounts} onChange={(nextLevel) => { setLevel(nextLevel); const nextRule = grammarRules.find((rule) => (nextLevel === 'All' || rule.level === nextLevel) && (chapter === 'All' || rule.chapter === chapter)); setActiveId(nextRule?.id ?? ''); setFillChoice(''); setFillChecked(false); setOrderedTokens([]); setOrderChecked(false) }} />
      <label className="select-field grammar-chapter-filter"><span>{bilingual(lang, 'BOOK CHAPTER', 'বইয়ের অধ্যায়')}</span><select value={chapter} onChange={(event) => { const nextChapter = event.target.value; setChapter(nextChapter); const nextRule = grammarRules.find((rule) => (level === 'All' || rule.level === level) && (nextChapter === 'All' || rule.chapter === nextChapter)); setActiveId(nextRule?.id ?? ''); setFillChoice(''); setFillChecked(false); setOrderedTokens([]); setOrderChecked(false) }}><option value="All">{bilingual(lang, 'All chapters', 'সব অধ্যায়')}</option>{chapters.map((item) => <option key={item}>{item}</option>)}</select></label>
      <div className="grammar-topic-list" aria-label={bilingual(lang, 'Grammar topics', 'ব্যাকরণের বিষয়')}>
        {filteredRules.map((rule) => (
          <button type="button" key={rule.id} className={`grammar-topic ${activeId === rule.id ? 'active' : ''}`} onClick={() => selectRule(rule)}>
            <span className="grammar-topic-level">{rule.level}</span>
            {rule.chapter && <span className="grammar-topic-level">{rule.chapter}</span>}
            <span>{bilingual(lang, rule.titleEn, rule.titleBn)}</span>
          </button>
        ))}
      </div>

      {filteredRules.length === 0 && <p className="chapter-empty-note">{bilingual(lang, 'No grammar topics are tagged for this chapter yet.', 'এই অধ্যায়ে এখনো কোনো ব্যাকরণের বিষয় যোগ করা হয়নি।')}</p>}
      {filteredRules.length > 0 && <>
      <section className="grammar-lesson card">
        <div className="grammar-lesson-header">
          <div><span className="section-kicker">{activeRule.level} · GRAMMAR NOTE</span><h2>{learningText(lang, activeRule.titleEn, activeRule.titleBn)}</h2></div>
          <span className="grammar-level-pill">{activeRule.level}</span>
        </div>
        <div className="grammar-explanations">
          {lang !== 'bn' && <p>{activeRule.explanationEn}</p>}
          {lang !== 'en' && <p lang="bn">{activeRule.explanationBn}</p>}
        </div>
        <div className="grammar-example-grid">
          {activeRule.examples.map((example, index) => (
            <article className="grammar-example" key={`${activeRule.id}-example-${index}`}>
              <p lang="de">{example.segments.map((segment, segmentIndex) => <span key={`${segmentIndex}-${segment.text}`} className={segment.role ? `grammar-${segment.role}` : ''}>{segment.text}</span>)}</p>
              <button type="button" className="grammar-audio" onClick={() => speakGerman(example.segments.map((segment) => segment.text).join(''))} aria-label={bilingual(lang, 'Listen to German example', 'জার্মান উদাহরণ শুনুন')}><Volume2 size={15} /></button>
              {lang === 'both' && example.pronunciationBn && <span className="pronunciation-pill" lang="bn">🗣️ উচ্চারণ: {example.pronunciationBn}</span>}
              {lang !== 'bn' && <span lang="en">{example.meaningEn}</span>}
              {lang !== 'en' && <span lang="bn">{example.meaningBn}</span>}
            </article>
          ))}
        </div>
      </section>

      <div className="practice-section-heading"><div><span className="section-kicker">{bilingual(lang, 'PRACTICE THE RULE', 'নিয়মটি অনুশীলন করুন')}</span><h2>{bilingual(lang, 'Your turn', 'এবার আপনার পালা')}</h2></div><span className="practice-hint">{bilingual(lang, 'Both activities count toward your Grammar score.', 'দুই অনুশীলনই ব্যাকরণ স্কোরে যোগ হবে।')}</span></div>
      <section className="grammar-practice-grid">
        <article className="grammar-practice-card card">
          <div className="practice-card-heading"><span className="practice-number">01</span><div><h3>{bilingual(lang, 'Fill in the blank', 'শূন্যস্থান পূরণ')}</h3><span>{bilingual(lang, 'Choose the correct form', 'সঠিক রূপটি বেছে নিন')}</span></div><span className="grammar-practice-icon">✳</span></div>
          <p className="grammar-question" lang="de">{activeRule.fillBlank.prompt}</p>
          <div className="grammar-choice-list">
            {activeRule.fillBlank.choices.map((choice) => <button type="button" key={choice} onClick={() => { setFillChoice(choice); setFillChecked(false) }} className={`grammar-choice ${fillChoice === choice ? 'selected' : ''}`} aria-pressed={fillChoice === choice}>{choice}</button>)}
          </div>
          <button type="button" className="primary-button grammar-check-button" disabled={!fillChoice} onClick={() => { setFillChecked(true); recordResult(`${activeRule.id}-fill`, fillCorrect) }}>{bilingual(lang, 'Check answer', 'উত্তর যাচাই')} <ArrowRight size={14} /></button>
          {fillChecked && <div className={`grammar-feedback ${fillCorrect ? 'correct' : 'incorrect'}`}><strong>{fillCorrect ? bilingual(lang, 'Richtig!', 'ঠিক হয়েছে!') : bilingual(lang, `Answer: ${activeRule.fillBlank.answer}`, `উত্তর: ${activeRule.fillBlank.answer}`)}</strong><span>{learningText(lang, activeRule.fillBlank.explanationEn, activeRule.fillBlank.explanationBn)}</span></div>}
        </article>

        <article className="grammar-practice-card card">
          <div className="practice-card-heading"><span className="practice-number">02</span><div><h3>{bilingual(lang, 'Satzbau · Word order', 'Satzbau · শব্দের ক্রম')}</h3><span>{bilingual(lang, 'Tap the words to build a sentence', 'শব্দে চাপ দিয়ে বাক্য তৈরি করুন')}</span></div><span className="grammar-practice-icon">↗</span></div>
          <p className="sentence-builder-label">{bilingual(lang, 'YOUR SENTENCE', 'আপনার বাক্য')}</p>
          <div className="sentence-drop-zone" aria-live="polite">
            {orderedTokens.length ? orderedTokens.map((tokenIndex, position) => <button type="button" className="sentence-chip chosen" key={`${tokenIndex}-${position}`} onClick={() => toggleToken(tokenIndex)}>{activeRule.wordOrder.tokens[tokenIndex]}</button>) : <span>{bilingual(lang, 'Choose the first word…', 'প্রথম শব্দটি বেছে নিন…')}</span>}
          </div>
          <div className="sentence-token-bank">
            {activeRule.wordOrder.tokens.map((token, index) => !orderedTokens.includes(index) && <button type="button" className="sentence-chip" key={`${index}-${token}`} onClick={() => toggleToken(index)}>{token}</button>)}
          </div>
          <button type="button" className="primary-button grammar-check-button" disabled={orderedTokens.length !== activeRule.wordOrder.tokens.length} onClick={() => { setOrderChecked(true); recordResult(`${activeRule.id}-order`, orderCorrect) }}>{bilingual(lang, 'Check sentence', 'বাক্য যাচাই')} <ArrowRight size={14} /></button>
          {orderChecked && <div className={`grammar-feedback ${orderCorrect ? 'correct' : 'incorrect'}`}><strong>{orderCorrect ? bilingual(lang, 'Sehr gut!', 'খুব ভালো!') : `${bilingual(lang, 'Correct order', 'সঠিক ক্রম')}: ${activeRule.wordOrder.answer.join(' ')}`}</strong><span>{learningText(lang, activeRule.wordOrder.explanationEn, activeRule.wordOrder.explanationBn)}</span></div>}
        </article>
      </section>
      <div className="grammar-score-note"><Check size={14} /><span>{bilingual(lang, 'Practice results update your saved Grammar score on the Dashboard.', 'অনুশীলনের ফল ড্যাশবোর্ডে আপনার ব্যাকরণ স্কোর আপডেট করবে।')}</span></div>
      </>}
    </main>
  )
}
