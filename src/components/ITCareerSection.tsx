import { useEffect, useMemo, useRef, useState } from 'react'
import { BriefcaseBusiness, Mic, MicOff, Volume2 } from 'lucide-react'
import type { UiLang } from '../types/app'
import { itCareerVocabulary, itInterviewQuestions, workplacePhrases } from '../data/modules/itCareer'
import type { ITCareerWordType, ITInterviewQuestion, WorkplacePhrase } from '../data/modules/itCareer'
import { createGermanSpeechRecognition, isVoiceMode, loadVoiceMode, saveVoiceMode, speakGerman, speakMultilingual, stopSpeech } from '../utils/speech'
import type { GermanSpeechRecognition, RecognitionErrorEvent, RecognitionEvent, VoiceMode } from '../utils/speech'
import { uiText } from '../utils/language'
import { articleColorClass } from '../utils/vocab'
import { analyzeGermanSentence } from '../utils/germanErrorAnalyzer'
import type { GermanAnalysisResult } from '../utils/germanErrorAnalyzer'
import { explainCareerGerman } from '../utils/itGrammarExplainer'
import type { CareerGermanExplanation } from '../utils/itGrammarExplainer'

type ITCareerSectionProps = {
  lang: UiLang
}

type CareerTab = 'vocabulary' | 'interview' | 'workplace'
type VocabularyLevelFilter = 'All' | 'A1' | 'A2' | 'B1' | 'B2'
type VocabularyWordTypeFilter = 'All' | ITCareerWordType
type SpeechComparison = {
  percentage: number
  missing: string[]
}

const voiceModes: { value: VoiceMode; label: string }[] = [
  { value: 'de', label: 'DE' },
  { value: 'de-en', label: 'DE → EN' },
  { value: 'de-bn', label: 'DE → BN' },
  { value: 'de-en-bn', label: 'DE → EN → BN' },
]

const vocabularyLevels: VocabularyLevelFilter[] = ['All', 'A1', 'A2', 'B1', 'B2']
const vocabularyWordTypes: VocabularyWordTypeFilter[] = ['All', 'Nomen', 'Verben', 'Adjektive & Adverbien']
const workplaceGroups: Array<{ id: WorkplacePhrase['group']; en: string; bn: string }> = [
  { id: 'Erster Tag & Smalltalk', en: 'First day & small talk', bn: 'প্রথম দিন ও পরিচিতি' },
  { id: 'Stand-up', en: 'Daily stand-up', bn: 'দৈনিক অগ্রগতি সভা' },
  { id: 'Präsentation', en: 'Presentations', bn: 'উপস্থাপনা' },
  { id: 'Zusammenarbeit', en: 'Working together', bn: 'একসঙ্গে কাজ' },
  { id: 'Planung', en: 'Planning and deadlines', bn: 'পরিকল্পনা ও সময়সীমা' },
  { id: 'E-Mail & Chat', en: 'Email & chat', bn: 'ইমেইল ও চ্যাট' },
]

function bilingual(lang: UiLang, en: string, bn: string): string {
  return uiText(lang, en, bn)
}

function compareWords(target: string, spoken: string): SpeechComparison {
  const normalize = (text: string) => text.toLocaleLowerCase().match(/[\p{L}\p{M}]+/gu) ?? []
  const targetWords = [...new Set(normalize(target))]
  const spokenWords = new Set(normalize(spoken))
  const matched = targetWords.filter((word) => spokenWords.has(word))
  return {
    percentage: targetWords.length ? Math.round((matched.length / targetWords.length) * 100) : 0,
    missing: targetWords.filter((word) => !spokenWords.has(word)),
  }
}

function recognitionError(lang: UiLang, event: RecognitionErrorEvent): string {
  if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
    return bilingual(lang, 'Microphone access was blocked. Allow it in your browser settings and try again.', 'মাইক্রোফোনের অনুমতি বন্ধ আছে। ব্রাউজার সেটিংসে অনুমতি দিয়ে আবার চেষ্টা করুন।')
  }
  if (event.error === 'no-speech') {
    return bilingual(lang, 'No speech was detected. Try again near the microphone.', 'কোনো কথা শনাক্ত হয়নি। মাইক্রোফোনের কাছে থেকে আবার বলুন।')
  }
  return bilingual(lang, `Speech recognition stopped (${event.error}).`, `কথা শনাক্ত করা যায়নি (${event.error})।`)
}

type SentenceToolsProps = {
  id: string
  german: string
  lang: UiLang
  reusablePattern?: { de: string; bn: string; en: string }
}

function BilingualExplanation({ lang, bn, en }: { lang: UiLang; bn: string; en: string }) {
  return (
    <>
      {lang !== 'en' && <p lang="bn">{bn}</p>}
      {lang !== 'bn' && <p lang="en">{en}</p>}
    </>
  )
}

function SentenceTools({ id, german, lang, reusablePattern }: SentenceToolsProps) {
  const [sentence, setSentence] = useState('')
  const [analysis, setAnalysis] = useState<GermanAnalysisResult | null>(null)
  const explanation: CareerGermanExplanation = useMemo(() => explainCareerGerman(german), [german])

  function checkSentence() {
    if (!sentence.trim()) return
    setAnalysis(analyzeGermanSentence(sentence))
  }

  const patternDe = reusablePattern?.de ?? explanation.patternDe
  const patternBn = reusablePattern?.bn ?? explanation.patternBn
  const patternEn = reusablePattern?.en ?? explanation.patternEn

  return (
    <div className="career-sentence-tools">
      <details className="career-blueprint">
        <summary>{bilingual(lang, '🔍 Sentence Blueprint', '🔍 বাক্যের গঠন ও কানেক্টর')}</summary>
        <div className="career-blueprint-content">
          <section>
            <h4>{bilingual(lang, 'Connectors & verb position', 'কানেক্টর ও verb-এর অবস্থান')}</h4>
            {explanation.connectors.length > 0 ? explanation.connectors.map((connector) => (
              <article className="career-blueprint-item" key={`${id}-${connector.connector}`}>
                <div className="career-blueprint-item-heading">
                  <strong lang="de">{connector.connector}</strong>
                  <span>{bilingual(lang, connector.positionLabelEn, connector.positionLabelBn)}</span>
                </div>
                <BilingualExplanation lang={lang} bn={connector.noteBn} en={connector.noteEn} />
              </article>
            )) : <p className="career-blueprint-empty">{bilingual(lang, 'No listed connector was detected; this sentence uses the regular main-clause pattern.', 'তালিকাভুক্ত কোনো connector পাওয়া যায়নি; বাক্যটি সাধারণ main-clause pattern ব্যবহার করেছে।')}</p>}
          </section>

          <section>
            <h4>{bilingual(lang, 'Grammar features', 'ব্যাকরণগত বৈশিষ্ট্য')}</h4>
            {explanation.features.length > 0 ? explanation.features.map((feature) => (
              <article className="career-blueprint-item" key={`${id}-${feature.id}`}>
                <strong>{bilingual(lang, feature.labelEn, feature.labelBn)}</strong>
                <BilingualExplanation lang={lang} bn={feature.detailBn} en={feature.detailEn} />
              </article>
            )) : <p className="career-blueprint-empty">{bilingual(lang, 'No extra target feature was detected in this sentence.', 'এই বাক্যে অতিরিক্ত নির্দিষ্ট ব্যাকরণগত বৈশিষ্ট্য শনাক্ত হয়নি।')}</p>}
          </section>

          <section className="career-reusable-pattern">
            <h4>🧩 {bilingual(lang, 'Reusable pattern', 'বাক্যের ছাঁচ')}</h4>
            <p lang="de">{patternDe}</p>
            <BilingualExplanation lang={lang} bn={patternBn} en={patternEn} />
          </section>
        </div>
      </details>

      <details className="career-writing-practice">
        <summary>{bilingual(lang, '✍️ Write and check your variation', '✍️ নিজে লিখে যাচাই করুন')}</summary>
        <div className="career-writing-content">
          <p>{bilingual(lang, 'Write your own German sentence inspired by this example. The local teacher checks common grammar patterns.', 'এই উদাহরণ থেকে অনুপ্রাণিত হয়ে নিজের জার্মান বাক্য লিখুন। স্থানীয় শিক্ষক সাধারণ ব্যাকরণগত ভুল পরীক্ষা করবে।')}</p>
          <label className="career-writing-field">
            <span>{bilingual(lang, 'YOUR GERMAN SENTENCE', 'আপনার জার্মান বাক্য')}</span>
            <textarea
              value={sentence}
              onChange={(event) => {
                setSentence(event.target.value)
                setAnalysis(null)
              }}
              placeholder={bilingual(lang, 'Write a sentence…', 'একটি বাক্য লিখুন…')}
              rows={3}
              aria-label={bilingual(lang, 'Write your German sentence', 'আপনার জার্মান বাক্য লিখুন')}
            />
          </label>
          <button type="button" className="primary-button career-writing-check" onClick={checkSentence} disabled={!sentence.trim()}>
            {bilingual(lang, 'Check with teacher', 'শিক্ষকের কাছে যাচাই করুন')}
          </button>

          {analysis && (
            <div className="career-teacher-results" aria-live="polite">
              {analysis.issues.length === 0 ? (
                <div className="career-teacher-success">
                  <strong>{bilingual(lang, 'No common rule-based errors found — great work!', 'সাধারণ নিয়মভিত্তিক কোনো ভুল পাওয়া যায়নি—দারুণ!')}</strong>
                  <p>{bilingual(lang, 'Keep varying the sentence while preserving its structure.', 'বাক্যের গঠন ঠিক রেখে নতুনভাবে বাক্য তৈরি করতে থাকুন।')}</p>
                </div>
              ) : analysis.issues.map((issue, index) => (
                <article className="career-teacher-issue" key={`${issue.errorId}-${index}`}>
                  <h4>{bilingual(lang, `Feedback ${index + 1}: ${issue.category.replaceAll('-', ' ')}`, `শিক্ষকের মতামত ${index + 1}: ${issue.category.replaceAll('-', ' ')}`)}</h4>
                  <ol>
                    <li><strong>{bilingual(lang, 'Where it went wrong', 'কোথায় ভুল হয়েছে')}</strong><span lang="de">{issue.mistakeSnippet}</span></li>
                    <li><strong>{bilingual(lang, 'Why', 'কেন')}</strong><BilingualExplanation lang={lang} bn={issue.whyWrongBn} en={issue.whyWrongEn} /></li>
                    <li><strong>{bilingual(lang, 'Rule', 'সঠিক নিয়ম')}</strong><BilingualExplanation lang={lang} bn={issue.ruleBn} en={issue.ruleEn} /></li>
                    <li>
                      <strong>{bilingual(lang, 'Correction & examples', 'সংশোধন ও উদাহরণ')}</strong>
                      <p lang="de">{issue.correctedSuggestion}<button type="button" className="example-audio" onClick={() => speakGerman(issue.correctedSuggestion)} aria-label={`Listen: ${issue.correctedSuggestion}`}><Volume2 size={13} /></button></p>
                      <div className="career-teacher-examples">{issue.extraExamples.map((example, exampleIndex) => <p lang="de" key={`${exampleIndex}-${example}`}>{example}<button type="button" className="example-audio" onClick={() => speakGerman(example)} aria-label={`Listen: ${example}`}><Volume2 size={13} /></button></p>)}</div>
                    </li>
                    <li><strong>{bilingual(lang, 'Try again', 'আবার চেষ্টা করুন')}</strong><p lang="bn">{issue.retryPromptBn}</p></li>
                  </ol>
                </article>
              ))}
              {analysis.positiveFeedback.map((feedback, index) => <div className="career-teacher-success" key={`${feedback.en}-${index}`}><BilingualExplanation lang={lang} bn={feedback.bn} en={feedback.en} /></div>)}
            </div>
          )}
        </div>
      </details>
    </div>
  )
}

export function ITCareerSection({ lang }: ITCareerSectionProps) {
  const [activeTab, setActiveTab] = useState<CareerTab>('vocabulary')
  const [vocabularyLevel, setVocabularyLevel] = useState<VocabularyLevelFilter>('All')
  const [vocabularyWordType, setVocabularyWordType] = useState<VocabularyWordTypeFilter>('All')
  const [vocabularySearch, setVocabularySearch] = useState('')
  const [voiceMode, setVoiceMode] = useState<VoiceMode>(loadVoiceMode)
  const [voiceNote, setVoiceNote] = useState('')
  const [recordingId, setRecordingId] = useState<string | null>(null)
  const [recognized, setRecognized] = useState('')
  const [recognizedQuestionId, setRecognizedQuestionId] = useState<string | null>(null)
  const [comparison, setComparison] = useState<SpeechComparison | null>(null)
  const recognitionRef = useRef<GermanSpeechRecognition | null>(null)
  const filteredVocabulary = useMemo(() => {
    const query = vocabularySearch.trim().toLocaleLowerCase()
    return itCareerVocabulary.filter((item) => {
      const wordType = item.wordType ?? 'Nomen'
      const matchesLevel = vocabularyLevel === 'All' || item.level === vocabularyLevel
      const matchesType = vocabularyWordType === 'All' || wordType === vocabularyWordType
      const matchesSearch = !query || [
        item.word,
        item.pluralOrForms,
        item.wordSplitter,
        item.meaningEn,
        item.meaningBn,
        item.exampleDe,
        item.exampleEn,
        item.exampleBn,
      ].filter(Boolean).some((value) => value?.toLocaleLowerCase().includes(query))
      return matchesLevel && matchesType && matchesSearch
    })
  }, [vocabularyLevel, vocabularySearch, vocabularyWordType])

  useEffect(() => {
    saveVoiceMode(voiceMode)
  }, [voiceMode])

  useEffect(() => () => {
    recognitionRef.current?.abort()
    recognitionRef.current = null
    if ('speechSynthesis' in window) stopSpeech()
  }, [])

  function playSpeech(text: { de: string; en: string; bn: string }) {
    setVoiceNote('')
    try {
      speakMultilingual(text, voiceMode, 'normal', (message) => {
        setVoiceNote(message.startsWith('No Bangla voice')
          ? bilingual(lang, message, 'এই ব্রাউজারে বাংলা কণ্ঠস্বর নেই। জার্মান/ইংরেজি অডিও চলবে।')
          : bilingual(lang, message, 'অডিও চালানো যায়নি। ব্রাউজারের স্পিচ ভয়েস সেটিংস পরীক্ষা করুন।'))
      })
    } catch (error) {
      setVoiceNote(error instanceof Error
        ? error.message
        : bilingual(lang, 'Speech playback could not start.', 'অডিও চালু করা যায়নি।'))
    }
  }

  function stopRecognition() {
    const activeRecognition = recognitionRef.current
    recognitionRef.current = null
    setRecordingId(null)
    activeRecognition?.stop()
  }

  function startRecognition(question: ITInterviewQuestion) {
    if (recordingId === question.id) {
      stopRecognition()
      return
    }

    if ('speechSynthesis' in window) stopSpeech()
    const previousRecognition = recognitionRef.current
    recognitionRef.current = null
    previousRecognition?.abort()
    setVoiceNote('')
    setRecognized('')
    setRecognizedQuestionId(null)
    setComparison(null)
    const recognition = createGermanSpeechRecognition()
    if (!recognition) {
      setVoiceNote(bilingual(lang, 'Speech recognition is not available in this browser. You can still listen and practise aloud.', 'এই ব্রাউজারে কথা শনাক্তকরণ নেই। অডিও শুনে নিজে অনুশীলন করতে পারেন।'))
      return
    }

    recognition.lang = 'de-DE'
    recognition.interimResults = false
    recognition.maxAlternatives = 1
    recognition.onresult = (event: RecognitionEvent) => {
      if (recognitionRef.current !== recognition) return
      const result = event.results[event.resultIndex] ?? event.results[0]
      const transcript = result?.[0]?.transcript.trim() ?? ''
      if (!transcript) return
      setRecognized(transcript)
      setRecognizedQuestionId(question.id)
      setComparison(compareWords(question.answerDe, transcript))
    }
    recognition.onerror = (event: RecognitionErrorEvent) => {
      if (recognitionRef.current !== recognition) return
      setVoiceNote(recognitionError(lang, event))
      setRecordingId(null)
      recognitionRef.current = null
    }
    recognition.onend = () => {
      if (recognitionRef.current === recognition) {
        setRecordingId(null)
        recognitionRef.current = null
      }
    }
    recognitionRef.current = recognition
    try {
      recognition.start()
      setRecordingId(question.id)
    } catch (error) {
      recognitionRef.current = null
      setVoiceNote(error instanceof Error
        ? error.message
        : bilingual(lang, 'Could not start speech recognition.', 'কথা শনাক্তকরণ চালু করা যায়নি।'))
    }
  }

  const tabLabels: Record<CareerTab, { en: string; bn: string }> = {
    vocabulary: { en: 'IT & Office Wortschatz', bn: 'আইটি ও অফিসের শব্দ' },
    interview: { en: 'Vorstellungsgespräch', bn: 'চাকরির সাক্ষাৎকার' },
    workplace: { en: 'Am Arbeitsplatz', bn: 'কর্মক্ষেত্রে' },
  }

  return (
    <main className="module-page page-wrap it-career-page">
      <section className="module-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-dot" />AUSBILDUNG · FACHINFORMATIKER</div>
          <h1>IT & Karriere<span className="heading-period">.</span></h1>
          <p>{bilingual(lang, 'German for your software projects, Ausbildung interview, and everyday teamwork.', 'আপনার সফটওয়্যার প্রকল্প, Ausbildung সাক্ষাৎকার ও দৈনন্দিন দলগত কাজের জার্মান।')}</p>
        </div>
        <div className="module-count-card it-career-count"><BriefcaseBusiness size={17} /><strong>3</strong><span>{bilingual(lang, 'practice areas', 'টি অনুশীলনের অংশ')}</span></div>
      </section>

      <section className="career-voice-panel card">
        <div><span className="section-kicker">{bilingual(lang, 'SEQUENTIAL AUDIO', 'ধারাবাহিক অডিও')}</span><strong>{bilingual(lang, 'Play German with translations', 'অনুবাদসহ জার্মান শুনুন')}</strong></div>
        <label className="select-field"><span>{bilingual(lang, 'VOICE MODE', 'কণ্ঠস্বর')}</span><select value={voiceMode} onChange={(event) => { if (isVoiceMode(event.target.value)) { if ('speechSynthesis' in window) stopSpeech(); setVoiceMode(event.target.value) } }}>{voiceModes.map((mode) => <option key={mode.value} value={mode.value}>{mode.label}</option>)}</select></label>
      </section>
      {voiceNote && <p className="career-voice-note" role="status">{voiceNote}</p>}

      <nav className="career-tabs" aria-label={bilingual(lang, 'IT career practice tabs', 'আইটি ক্যারিয়ার অনুশীলনের ট্যাব')}>
        {(Object.keys(tabLabels) as CareerTab[]).map((tab) => <button type="button" key={tab} className={activeTab === tab ? 'active' : ''} onClick={() => { stopRecognition(); if ('speechSynthesis' in window) stopSpeech(); setActiveTab(tab) }}>{bilingual(lang, tabLabels[tab].en, tabLabels[tab].bn)}</button>)}
      </nav>

      {activeTab === 'vocabulary' && <section className="career-vocabulary">
        <div className="career-section-heading"><div><span className="section-kicker">{bilingual(lang, 'TAB A', 'ট্যাব A')}</span><h2>{bilingual(lang, 'IT & Office Wortschatz', 'আইটি ও অফিসের শব্দভাণ্ডার')}</h2></div><span>{filteredVocabulary.length} / {itCareerVocabulary.length} {bilingual(lang, 'words', 'টি শব্দ')}</span></div>
        <div className="career-vocabulary-filters">
          <div className="career-filter-group">
            <span className="career-filter-label">{bilingual(lang, 'LEVEL', 'স্তর')}</span>
            <div className="career-filter-pills" role="group" aria-label={bilingual(lang, 'Filter by level', 'স্তর অনুযায়ী বাছুন')}>
              {vocabularyLevels.map((item) => <button type="button" key={item} className={vocabularyLevel === item ? 'active' : ''} aria-pressed={vocabularyLevel === item} onClick={() => setVocabularyLevel(item)}>{item === 'All' ? bilingual(lang, 'All', 'সব') : item}</button>)}
            </div>
          </div>
          <div className="career-filter-group">
            <span className="career-filter-label">{bilingual(lang, 'WORD TYPE', 'শব্দের ধরন')}</span>
            <div className="career-filter-pills" role="group" aria-label={bilingual(lang, 'Filter by word type', 'শব্দের ধরন অনুযায়ী বাছুন')}>
              {vocabularyWordTypes.map((item) => <button type="button" key={item} className={vocabularyWordType === item ? 'active' : ''} aria-pressed={vocabularyWordType === item} onClick={() => setVocabularyWordType(item)}>{item === 'All' ? bilingual(lang, 'All', 'সব') : item}</button>)}
            </div>
          </div>
          <label className="career-search-field">
            <span>{bilingual(lang, 'SEARCH WORDS', 'শব্দ খুঁজুন')}</span>
            <input type="search" value={vocabularySearch} onChange={(event) => setVocabularySearch(event.target.value)} placeholder={bilingual(lang, 'Search German, English, or Bangla…', 'জার্মান, ইংরেজি বা বাংলায় খুঁজুন…')} />
          </label>
        </div>
        <div className="career-word-grid">
          {filteredVocabulary.map((item) => <article className="career-word-card card" key={item.id}>
            <div className={`article-badge ${articleColorClass(item.article)}`}>{item.article ?? '↗'}</div>
            <div className="career-word-content">
              <div className="career-word-heading"><h3 lang="de">{item.word}</h3><span className="level-tag">{item.level}</span><span className="career-word-type">{item.wordType ?? 'Nomen'}</span><button type="button" className="audio-button" onClick={() => playSpeech({ de: item.word, en: item.meaningEn, bn: item.meaningBn })} aria-label={`Play ${item.word} with translations`}><Volume2 size={15} /></button></div>
              <p className="career-word-splitter">🧩 {item.wordSplitter}</p>
            {lang !== 'en' && item.pronunciationBn && <p className="career-word-pronunciation">🗣️ উচ্চারণ: {item.pronunciationBn}</p>}
            <p className="career-word-meaning">{lang !== 'bn' && <span lang="en">{item.meaningEn}</span>}{lang !== 'en' && <span lang="bn">{item.meaningBn}</span>}</p>
            <p className="career-word-example"><span lang="de">{item.exampleDe} <button type="button" className="example-audio" onClick={() => playSpeech({ de: item.exampleDe, en: item.exampleEn, bn: item.exampleBn })} aria-label={`Listen: ${item.exampleDe}`}><Volume2 size={13} /></button></span>{lang === 'both' && item.examplePronunciationBn && <span className="pronunciation-pill" lang="bn">🗣️ উচ্চারণ: {item.examplePronunciationBn}</span>}{lang !== 'bn' && <span lang="en">{item.exampleEn}</span>}{lang !== 'en' && <span lang="bn">{item.exampleBn}</span>}</p>
            </div>
          </article>)}
        </div>
        {filteredVocabulary.length === 0 && <p className="chapter-empty-note">{bilingual(lang, 'No words match these filters.', 'এই ফিল্টারে কোনো শব্দ নেই।')}</p>}
      </section>}

      {activeTab === 'interview' && <section className="career-interview">
        <div className="career-section-heading"><div><span className="section-kicker">{bilingual(lang, 'TAB B', 'ট্যাব B')}</span><h2>{bilingual(lang, 'Vorstellungsgespräch · Fachinformatiker', 'চাকরির সাক্ষাৎকার · Fachinformatiker')}</h2></div><span>{itInterviewQuestions.length} {bilingual(lang, 'questions', 'টি প্রশ্ন')}</span></div>
        <div className="career-interview-list">
          {itInterviewQuestions.map((question, index) => <article className="career-question-card card" key={question.id}>
            <span className="career-question-number">{index + 1 < 10 ? '0' + (index + 1) : index + 1}</span>
            <div className="career-question-content">
              <h3 lang="de">{question.questionDe}<button type="button" className="example-audio" onClick={() => playSpeech({ de: question.questionDe, en: question.questionEn, bn: question.questionBn })} aria-label={`Listen: ${question.questionDe}`}><Volume2 size={13} /></button></h3>
              {lang === 'both' && question.questionPronunciationBn && <p className="pronunciation-pill" lang="bn">🗣️ উচ্চারণ: {question.questionPronunciationBn}</p>}
              <p className="career-question-translation">{lang !== 'bn' && <span lang="en">{question.questionEn}</span>}{lang !== 'en' && <span lang="bn">{question.questionBn}</span>}</p>
              <div className="career-model-answer"><span className="section-kicker">{bilingual(lang, 'B1 MODEL ANSWER', 'B1 নমুনা উত্তর')}</span><p lang="de">{question.answerDe}<button type="button" className="example-audio" onClick={() => speakGerman(question.answerDe)} aria-label={`Listen: ${question.answerDe}`}><Volume2 size={13} /></button></p>{lang === 'both' && question.answerPronunciationBn && <p className="pronunciation-pill" lang="bn">🗣️ উচ্চারণ: {question.answerPronunciationBn}</p>}{lang !== 'bn' && <p lang="en">{question.answerEn}</p>}{lang !== 'en' && <p lang="bn">{question.answerBn}</p>}</div>
              <SentenceTools id={question.id} german={question.answerDe} reusablePattern={question.reusablePattern} lang={lang} />
              <div className="career-answer-actions">
                <button type="button" className="secondary-button" onClick={() => playSpeech({ de: question.answerDe, en: question.answerEn, bn: question.answerBn })}><Volume2 size={14} />{bilingual(lang, 'Listen to answer', 'উত্তর শুনুন')}</button>
                <button type="button" className={`pronunciation-mic ${recordingId === question.id ? 'listening' : ''}`} onClick={() => startRecognition(question)}>{recordingId === question.id ? <MicOff size={14} /> : <Mic size={14} />}{recordingId === question.id ? bilingual(lang, 'Stop', 'থামান') : bilingual(lang, 'Speak & Check', 'বলুন ও যাচাই করুন')}</button>
              </div>
              {recordingId === question.id && <p className="recognition-status" role="status">{bilingual(lang, 'Listening for German…', 'জার্মান কথা শুনছি…')}</p>}
              {recognizedQuestionId === question.id && recognized && comparison && recordingId === null && <div className="career-recognition-result">
                <span>{bilingual(lang, 'I heard', 'শোনা গেছে')}: <strong lang="de">“{recognized}”</strong></span>
                <span>{bilingual(lang, 'Word match', 'শব্দের মিল')}: <strong>{comparison.percentage}%</strong></span>
                {comparison.missing.length > 0 && <small>{bilingual(lang, `Practise: ${comparison.missing.slice(0, 6).join(', ')}`, `আবার বলুন: ${comparison.missing.slice(0, 6).join(', ')}`)}</small>}
              </div>}
            </div>
          </article>)}
        </div>
      </section>}

      {activeTab === 'workplace' && <section className="career-workplace">
        <div className="career-section-heading"><div><span className="section-kicker">{bilingual(lang, 'TAB C', 'ট্যাব C')}</span><h2>{bilingual(lang, 'Am Arbeitsplatz', 'কর্মক্ষেত্রে')}</h2></div><span>{workplacePhrases.length} {bilingual(lang, 'phrases', 'টি বাক্য')}</span></div>
        {workplaceGroups.map((group) => {
          const phrases = workplacePhrases.filter((phrase) => phrase.group === group.id)
          if (phrases.length === 0) return null
          return <section className="career-phrase-group" key={group.id}>
          <h3>{bilingual(lang, group.en, group.bn)}</h3>
          <div className="career-phrase-grid">{phrases.map((phrase) => <article className="career-phrase-card card" key={phrase.id}>
            <p lang="de">{phrase.german}<button type="button" className="example-audio" onClick={() => playSpeech({ de: phrase.german, en: phrase.en, bn: phrase.bn })} aria-label={`Listen: ${phrase.german}`}><Volume2 size={13} /></button></p>{lang === 'both' && phrase.pronunciationBn && <span className="pronunciation-pill" lang="bn">🗣️ উচ্চারণ: {phrase.pronunciationBn}</span>}{lang !== 'bn' && <span lang="en">{phrase.en}</span>}{lang !== 'en' && <span lang="bn">{phrase.bn}</span>}
            <button type="button" className="audio-button" onClick={() => playSpeech({ de: phrase.german, en: phrase.en, bn: phrase.bn })} aria-label={`Play phrase: ${phrase.german}`}><Volume2 size={15} />{bilingual(lang, 'Listen', 'শুনুন')}</button>
            <SentenceTools id={phrase.id} german={phrase.german} reusablePattern={phrase.reusablePattern} lang={lang} />
          </article>)}</div>
        </section>})}
      </section>}

    </main>
  )
}
