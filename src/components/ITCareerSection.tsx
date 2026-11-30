import { useEffect, useRef, useState } from 'react'
import { BriefcaseBusiness, Mic, MicOff, Volume2 } from 'lucide-react'
import type { UiLang } from '../types/app'
import { itCareerVocabulary, itInterviewQuestions, workplacePhrases } from '../data/modules/itCareer'
import type { ITInterviewQuestion } from '../data/modules/itCareer'
import { createGermanSpeechRecognition, isVoiceMode, loadVoiceMode, saveVoiceMode, speakGerman, speakMultilingual, stopSpeech } from '../utils/speech'
import type { GermanSpeechRecognition, RecognitionErrorEvent, RecognitionEvent, VoiceMode } from '../utils/speech'
import { uiText } from '../utils/language'

type ITCareerSectionProps = {
  lang: UiLang
}

type CareerTab = 'vocabulary' | 'interview' | 'workplace'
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

function careerWordColor(article: string | null): string {
  return article ? `word-${article}` : 'word-neutral'
}

export function ITCareerSection({ lang }: ITCareerSectionProps) {
  const [activeTab, setActiveTab] = useState<CareerTab>('vocabulary')
  const [voiceMode, setVoiceMode] = useState<VoiceMode>(loadVoiceMode)
  const [voiceNote, setVoiceNote] = useState('')
  const [recordingId, setRecordingId] = useState<string | null>(null)
  const [recognized, setRecognized] = useState('')
  const [recognizedQuestionId, setRecognizedQuestionId] = useState<string | null>(null)
  const [comparison, setComparison] = useState<SpeechComparison | null>(null)
  const recognitionRef = useRef<GermanSpeechRecognition | null>(null)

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
        <div className="career-section-heading"><div><span className="section-kicker">{bilingual(lang, 'TAB A', 'ট্যাব A')}</span><h2>{bilingual(lang, 'IT & Office Wortschatz', 'আইটি ও অফিসের শব্দভাণ্ডার')}</h2></div><span>{itCareerVocabulary.length} {bilingual(lang, 'words', 'টি শব্দ')}</span></div>
        <div className="career-word-grid">
          {itCareerVocabulary.map((item) => <article className="career-word-card card" key={item.id}>
            <div className={`article-badge ${careerWordColor(item.article)}`}>{item.article ?? '↗'}</div>
            <div className="career-word-content">
              <div className="career-word-heading"><h3 lang="de">{item.word}</h3><span className="level-tag">{item.level}</span><button type="button" className="audio-button" onClick={() => playSpeech({ de: item.word, en: item.meaningEn, bn: item.meaningBn })} aria-label={`Play ${item.word} with translations`}><Volume2 size={15} /></button></div>
              <p className="career-word-splitter">🧩 {item.wordSplitter}</p>
            {lang !== 'en' && item.pronunciationBn && <p className="career-word-pronunciation">🗣️ উচ্চারণ: {item.pronunciationBn}</p>}
            <p className="career-word-meaning">{lang !== 'bn' && <span lang="en">{item.meaningEn}</span>}{lang !== 'en' && <span lang="bn">{item.meaningBn}</span>}</p>
            <p className="career-word-example"><span lang="de">{item.exampleDe} <button type="button" className="example-audio" onClick={() => playSpeech({ de: item.exampleDe, en: item.exampleEn, bn: item.exampleBn })} aria-label={`Listen: ${item.exampleDe}`}><Volume2 size={13} /></button></span>{lang === 'both' && item.examplePronunciationBn && <span className="pronunciation-pill" lang="bn">🗣️ উচ্চারণ: {item.examplePronunciationBn}</span>}{lang !== 'bn' && <span lang="en">{item.exampleEn}</span>}{lang !== 'en' && <span lang="bn">{item.exampleBn}</span>}</p>
            </div>
          </article>)}
        </div>
      </section>}

      {activeTab === 'interview' && <section className="career-interview">
        <div className="career-section-heading"><div><span className="section-kicker">{bilingual(lang, 'TAB B', 'ট্যাব B')}</span><h2>{bilingual(lang, 'Vorstellungsgespräch · Fachinformatiker', 'চাকরির সাক্ষাৎকার · Fachinformatiker')}</h2></div><span>{itInterviewQuestions.length} {bilingual(lang, 'questions', 'টি প্রশ্ন')}</span></div>
        <div className="career-interview-list">
          {itInterviewQuestions.map((question, index) => <article className="career-question-card card" key={question.id}>
            <span className="career-question-number">0{index + 1}</span>
            <div className="career-question-content">
              <h3 lang="de">{question.questionDe}<button type="button" className="example-audio" onClick={() => playSpeech({ de: question.questionDe, en: question.questionEn, bn: question.questionBn })} aria-label={`Listen: ${question.questionDe}`}><Volume2 size={13} /></button></h3>
              {lang === 'both' && question.questionPronunciationBn && <p className="pronunciation-pill" lang="bn">🗣️ উচ্চারণ: {question.questionPronunciationBn}</p>}
              <p className="career-question-translation">{lang !== 'bn' && <span lang="en">{question.questionEn}</span>}{lang !== 'en' && <span lang="bn">{question.questionBn}</span>}</p>
              <div className="career-model-answer"><span className="section-kicker">{bilingual(lang, 'B1 MODEL ANSWER', 'B1 নমুনা উত্তর')}</span><p lang="de">{question.answerDe}<button type="button" className="example-audio" onClick={() => speakGerman(question.answerDe)} aria-label={`Listen: ${question.answerDe}`}><Volume2 size={13} /></button></p>{lang === 'both' && question.answerPronunciationBn && <p className="pronunciation-pill" lang="bn">🗣️ উচ্চারণ: {question.answerPronunciationBn}</p>}{lang !== 'bn' && <p lang="en">{question.answerEn}</p>}{lang !== 'en' && <p lang="bn">{question.answerBn}</p>}</div>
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
        {(['Stand-up', 'Zusammenarbeit', 'Planung'] as const).map((group) => <section className="career-phrase-group" key={group}>
          <h3>{bilingual(lang, group === 'Stand-up' ? 'Daily stand-up' : group === 'Zusammenarbeit' ? 'Working together' : 'Planning and deadlines', group === 'Stand-up' ? 'দৈনিক অগ্রগতি সভা' : group === 'Zusammenarbeit' ? 'একসঙ্গে কাজ' : 'পরিকল্পনা ও সময়সীমা')}</h3>
          <div className="career-phrase-grid">{workplacePhrases.filter((phrase) => phrase.group === group).map((phrase) => <article className="career-phrase-card card" key={phrase.id}>
            <p lang="de">{phrase.german}<button type="button" className="example-audio" onClick={() => playSpeech({ de: phrase.german, en: phrase.en, bn: phrase.bn })} aria-label={`Listen: ${phrase.german}`}><Volume2 size={13} /></button></p>{lang === 'both' && phrase.pronunciationBn && <span className="pronunciation-pill" lang="bn">🗣️ উচ্চারণ: {phrase.pronunciationBn}</span>}{lang !== 'bn' && <span lang="en">{phrase.en}</span>}{lang !== 'en' && <span lang="bn">{phrase.bn}</span>}
            <button type="button" className="audio-button" onClick={() => playSpeech({ de: phrase.german, en: phrase.en, bn: phrase.bn })} aria-label={`Play phrase: ${phrase.german}`}><Volume2 size={15} />{bilingual(lang, 'Listen', 'শুনুন')}</button>
          </article>)}</div>
        </section>)}
      </section>}

    </main>
  )
}
