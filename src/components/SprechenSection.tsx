import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, Mic, MicOff, Volume2 } from 'lucide-react'
import type { SpeakingCheckIn, UiLang, UserProgress } from '../types/app'
import { discussionPrompts, presentationTopics, sprechenPlanningTasks, sprechenRedemittel } from '../data/modules/sprechen'
import type { PlanningTask, PresentationTopic } from '../types/modules'
import { createGermanSpeechRecognition, speakGerman } from '../utils/speech'
import type { GermanSpeechRecognition, RecognitionErrorEvent, RecognitionEvent } from '../utils/speech'
import { learningText, uiText } from '../utils/language'
import { LevelTabs } from './LevelTabs'
import type { LevelFilter } from './LevelTabs'

type SprechenSectionProps = {
  lang: UiLang
  progress: UserProgress
  onProgressChange: (update: (current: UserProgress) => UserProgress) => void
}

type SpeechComparison = {
  percentage: number
  matched: string[]
  missing: string[]
}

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
    matched,
    missing: targetWords.filter((word) => !spokenWords.has(word)),
  }
}

function recognitionErrorMessage(lang: UiLang, event: RecognitionErrorEvent): string {
  if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
    return bilingual(lang, 'Microphone permission was blocked. Allow microphone access in your browser and try again.', 'মাইক্রোফোনের অনুমতি বন্ধ আছে। ব্রাউজারে মাইক্রোফোন ব্যবহারের অনুমতি দিয়ে আবার চেষ্টা করুন।')
  }
  if (event.error === 'no-speech') {
    return bilingual(lang, 'No speech was detected. Try speaking a little louder and closer to the microphone.', 'কোনো কথা শোনা যায়নি। মাইক্রোফোনের কাছে একটু জোরে বলুন।')
  }
  return bilingual(lang, `Speech recognition stopped (${event.error}). You can still listen to the model audio.`, `কথা শনাক্ত করা যায়নি (${event.error})। নমুনা অডিও শুনে অনুশীলন করতে পারেন।`)
}

function PronunciationPractice({ german, pronunciationBn, en, bn, lang }: { german: string; pronunciationBn?: string; en: string; bn: string; lang: UiLang }) {
  const [isListening, setIsListening] = useState(false)
  const [recognized, setRecognized] = useState('')
  const [comparison, setComparison] = useState<SpeechComparison | null>(null)
  const [notice, setNotice] = useState('')
  const recognitionRef = useRef<GermanSpeechRecognition | null>(null)

  useEffect(() => () => {
    recognitionRef.current?.abort()
  }, [])

  function stopRecognition() {
    recognitionRef.current?.stop()
    recognitionRef.current = null
    setIsListening(false)
  }

  function handleResult(event: RecognitionEvent) {
    const result = event.results[event.resultIndex] ?? event.results[0]
    const transcript = result?.[0]?.transcript.trim() ?? ''
    if (!transcript) return
    setRecognized(transcript)
    setComparison(compareWords(german, transcript))
  }

  function handleRecognitionError(event: RecognitionErrorEvent) {
    setNotice(recognitionErrorMessage(lang, event))
    setIsListening(false)
    recognitionRef.current = null
  }

  function startRecognition() {
    if (isListening) {
      stopRecognition()
      return
    }

    setNotice('')
    setRecognized('')
    setComparison(null)
    const recognition = createGermanSpeechRecognition()
    if (!recognition) {
      setNotice(bilingual(lang, 'Speech recognition is not available in this browser. You can still listen to the German audio and practise aloud.', 'এই ব্রাউজারে কথা শনাক্তকরণ নেই। জার্মান অডিও শুনে নিজে উচ্চারণ অনুশীলন করতে পারেন।'))
      return
    }

    recognition.lang = 'de-DE'
    recognition.interimResults = false
    recognition.maxAlternatives = 1
    recognition.onresult = handleResult
    recognition.onerror = handleRecognitionError
    recognition.onend = () => {
      setIsListening(false)
      recognitionRef.current = null
    }
    recognitionRef.current = recognition
    recognition.start()
    setIsListening(true)
  }

  function playModel() {
    if (isListening) stopRecognition()
    speakGerman(german)
  }

  return (
    <article className="pronunciation-line">
      <div className="pronunciation-text">
        <strong lang="de">{german}</strong><button type="button" className="pronunciation-audio" onClick={playModel} aria-label={bilingual(lang, 'Listen to model sentence', 'নমুনা বাক্য শুনুন')}><Volume2 size={15} /></button>
        {lang === 'both' && pronunciationBn && <span className="pronunciation-pill" lang="bn">🗣️ উচ্চারণ: {pronunciationBn}</span>}
        {lang !== 'bn' && <span lang="en">{en}</span>}
        {lang !== 'en' && <span lang="bn">{bn}</span>}
      </div>
      <div className="pronunciation-actions">
        <button type="button" className={`pronunciation-mic ${isListening ? 'listening' : ''}`} onClick={startRecognition} aria-label={isListening ? bilingual(lang, 'Stop pronunciation recording', 'উচ্চারণ রেকর্ডিং থামান') : bilingual(lang, 'Speak and check pronunciation', 'বলুন ও উচ্চারণ যাচাই করুন')}>
          {isListening ? <MicOff size={15} /> : <Mic size={15} />}
          <span>{isListening ? bilingual(lang, 'Stop', 'থামান') : bilingual(lang, 'Speak & Check', 'বলুন ও যাচাই')}</span>
        </button>
      </div>
      {notice && <p className="recognition-notice" role="status">{notice}</p>}
      {isListening && <p className="recognition-status" role="status">{bilingual(lang, 'Listening for German…', 'জার্মান কথা শুনছি…')}</p>}
      {recognized && comparison && <div className="recognition-result">
        <div className="recognized-transcript"><span>{bilingual(lang, 'I heard', 'শোনা গেছে')}</span><strong lang="de">“{recognized}”</strong></div>
        <div className="similarity-row"><span>{bilingual(lang, 'Word match', 'শব্দের মিল')}</span><strong>{comparison.percentage}%</strong></div>
        <div className="similarity-track"><span style={{ width: `${comparison.percentage}%` }} /></div>
        {comparison.missing.length > 0 && <small>{bilingual(lang, `Words to practise: ${comparison.missing.slice(0, 5).join(', ')}`, `আবার বলুন: ${comparison.missing.slice(0, 5).join(', ')}`)}</small>}
      </div>}
    </article>
  )
}

function phraseGroups(part: 1 | 2 | 3): string[] {
  if (part === 1) return ['Einen Vorschlag machen', 'Meinung sagen', 'Zustimmen', 'Alternative vorschlagen', 'Aufgaben verteilen', 'Abschließen']
  if (part === 2) return ['Einleitung', 'Persönliche Erfahrung', 'Bangladesch', 'Vor- und Nachteile', 'Abschluss']
  return ['Nachfragen', 'Rückmeldung geben', 'Auf eine Frage antworten']
}

function topicPracticeId(part: 1 | 2 | 3, planningId: string, presentationId: string): string {
  if (part === 1) return planningId
  if (part === 2) return presentationId
  return 'sprechen-teil-3-diskussion'
}

export function SprechenSection({ lang, progress, onProgressChange }: SprechenSectionProps) {
  const [activePart, setActivePart] = useState<1 | 2 | 3>(1)
  const [level, setLevel] = useState<LevelFilter>('All')
  const [planningId, setPlanningId] = useState(sprechenPlanningTasks[0].id)
  const [presentationId, setPresentationId] = useState(presentationTopics[0].id)
  const [redemittelOpen, setRedemittelOpen] = useState(true)
  const [practiceCompleted, setPracticeCompleted] = useState(false)
  const [selfScore, setSelfScore] = useState(3)
  const [checkInSaved, setCheckInSaved] = useState(false)
  const filteredPlanningTasks = sprechenPlanningTasks.filter((item) => level === 'All' || item.level === level)
  const filteredPresentationTopics = presentationTopics.filter((item) => level === 'All' || item.level === level)
  const filteredDiscussionPrompts = discussionPrompts.filter((item) => level === 'All' || item.level === level)
  const planningTask = filteredPlanningTasks.find((item) => item.id === planningId) ?? filteredPlanningTasks[0]
  const presentationTopic = filteredPresentationTopics.find((item) => item.id === presentationId) ?? filteredPresentationTopics[0]
  const levelCounts: Record<LevelFilter, number> = {
    All: sprechenPlanningTasks.length + presentationTopics.length + discussionPrompts.length,
    A1: sprechenPlanningTasks.filter((item) => item.level === 'A1').length + presentationTopics.filter((item) => item.level === 'A1').length + discussionPrompts.filter((item) => item.level === 'A1').length,
    A2: sprechenPlanningTasks.filter((item) => item.level === 'A2').length + presentationTopics.filter((item) => item.level === 'A2').length + discussionPrompts.filter((item) => item.level === 'A2').length,
    B1: sprechenPlanningTasks.filter((item) => item.level === 'B1').length + presentationTopics.filter((item) => item.level === 'B1').length + discussionPrompts.filter((item) => item.level === 'B1').length,
  }
  const currentTaskId = topicPracticeId(activePart, planningTask.id, presentationTopic.id)
  const savedCheckIns = progress.speakingCheckIns.filter((item) => item.taskId === currentTaskId)

  function changePart(part: 1 | 2 | 3) {
    setActivePart(part)
    setPracticeCompleted(false)
    setCheckInSaved(false)
  }

  function changePlanningTask(task: PlanningTask) {
    setPlanningId(task.id)
    setPracticeCompleted(false)
    setCheckInSaved(false)
  }

  function changePresentationTopic(topic: PresentationTopic) {
    setPresentationId(topic.id)
    setPracticeCompleted(false)
    setCheckInSaved(false)
  }

  function saveSpeakingCheckIn() {
    if (!practiceCompleted) return
    const checkIn: SpeakingCheckIn = {
      taskId: currentTaskId,
      completedAt: new Date().toISOString(),
      selfScore,
    }
    onProgressChange((current) => {
      const speakingCheckIns = [...current.speakingCheckIns, checkIn]
      const average = speakingCheckIns.reduce((total, item) => total + item.selfScore, 0) / speakingCheckIns.length
      return {
        ...current,
        speakingCheckIns,
        moduleScores: { ...current.moduleScores, sprechen: Math.round((average / 5) * 100) },
      }
    })
    setCheckInSaved(true)
  }

  const groups = phraseGroups(activePart)
  const filteredPhrases = sprechenRedemittel.filter((phrase) => groups.includes(phrase.group))

  return (
    <main className="module-page page-wrap sprechen-page">
      <section className="module-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-dot" />{bilingual(lang, 'GOETHE B1 SPRECHEN COACH', 'গ্যেটে B1 Sprechen অনুশীলন')}</div>
          <h1>{bilingual(lang, 'Sprechen', 'কথা বলা')}<span className="heading-period">.</span></h1>
          <p>{bilingual(lang, 'Plan together, present with a clear structure, and practise your German aloud.', 'একসঙ্গে পরিকল্পনা করুন, গুছিয়ে উপস্থাপন করুন এবং জোরে জার্মান বলার অনুশীলন করুন।')}</p>
        </div>
        <div className="module-count-card sprechen-count"><Mic size={17} /><strong>3</strong><span>{bilingual(lang, 'exam parts', 'টি পরীক্ষার অংশ')}</span></div>
      </section>

      <nav className="speaking-part-tabs" aria-label={bilingual(lang, 'Speaking exam parts', 'কথা বলার পরীক্ষার অংশ')}>
        {([1, 2, 3] as const).map((part) => <button type="button" key={part} className={activePart === part ? 'active' : ''} onClick={() => changePart(part)}>
          <span>TEIL 0{part}</span>
          {bilingual(lang, part === 1 ? 'Gemeinsam planen' : part === 2 ? 'Präsentation' : 'Austausch', part === 1 ? 'একসঙ্গে পরিকল্পনা' : part === 2 ? 'উপস্থাপনা' : 'আলোচনা')}
        </button>)}
      </nav>

      <section className="speaking-scoring-guide card">
        <div><span className="section-kicker">{bilingual(lang, 'OFFICIAL EXAM GUIDE', 'পরীক্ষার নম্বর নির্দেশিকা')}</span><strong>{bilingual(lang, '15 min preparation · 15 min exam', '১৫ মিনিট প্রস্তুতি · ১৫ মিনিট পরীক্ষা')}</strong></div>
        <span><b>Teil 1</b> · 28 pts</span>
        <span><b>Teil 2</b> · 40 pts · 5 Folien incl. Heimatland Bangladesch</span>
        <span><b>Teil 3</b> · 16 pts</span>
        <span><b>{bilingual(lang, 'Pronunciation', 'উচ্চারণ')}</b> · 16 pts</span>
      </section>

      <LevelTabs lang={lang} value={level} counts={levelCounts} onChange={(nextLevel) => {
        const nextPlanning = sprechenPlanningTasks.find((item) => nextLevel === 'All' || item.level === nextLevel)
        const nextPresentation = presentationTopics.find((item) => nextLevel === 'All' || item.level === nextLevel)
        setLevel(nextLevel)
        if (nextPlanning) setPlanningId(nextPlanning.id)
        if (nextPresentation) setPresentationId(nextPresentation.id)
        setPracticeCompleted(false)
        setCheckInSaved(false)
      }} />

      {activePart === 1 && <section className="speaking-part-content">
        <div className="speaking-intro-card card"><div><span className="section-kicker">TEIL 1 · ZUSAMMEN PLANEN</span><h2>{bilingual(lang, 'Make a plan together', 'একসঙ্গে পরিকল্পনা করুন')}</h2><p>{bilingual(lang, 'Take turns suggesting ideas, responding politely, and agreeing on practical details.', 'পালাক্রমে প্রস্তাব দিন, ভদ্রভাবে উত্তর দিন এবং বাস্তবসম্মত বিষয় ঠিক করুন।')}</p></div><span className="speaking-part-icon"><Mic size={20} /></span></div>
        <nav className="speaking-scenario-tabs" aria-label={bilingual(lang, 'Planning scenarios', 'পরিকল্পনার বিষয়')}>
          {filteredPlanningTasks.map((task) => <button type="button" key={task.id} className={planningId === task.id ? 'active' : ''} onClick={() => changePlanningTask(task)}>{bilingual(lang, task.title, task.titleBn)}</button>)}
        </nav>
        <section className="planning-scenario-card card">
          <span className="section-kicker">SITUATION</span>
          <h3>{learningText(lang, planningTask.title, planningTask.titleBn)}</h3>
          <p>{learningText(lang, planningTask.situation.en, planningTask.situation.bn)}</p>
          <div className="planning-steps">
            {planningTask.steps.map((step) => <article className="planning-step" key={step.id}>
              <div className="planning-step-heading"><span>{learningText(lang, step.title.en, step.title.bn)}</span></div>
              <div className="planning-dialogue">
                {step.dialogue.map((line, index) => <div className={`dialogue-turn speaker-${line.speaker.toLowerCase()}`} key={`${step.id}-${index}`}>
                  <span className="dialogue-speaker">{line.speaker}</span>
                  <PronunciationPractice german={line.german} pronunciationBn={line.pronunciationBn} en={line.en} bn={line.bn} lang={lang} />
                </div>)}
              </div>
            </article>)}
          </div>
        </section>
      </section>}

      {activePart === 2 && <section className="speaking-part-content">
        <div className="speaking-intro-card card"><div><span className="section-kicker">TEIL 2 · EIN THEMA PRÄSENTIEREN</span><h2>{bilingual(lang, 'Five-slide presentation coach', 'পাঁচ-স্লাইড উপস্থাপনা')}</h2><p>{bilingual(lang, 'Follow the exam structure: opening, personal experience, Bangladesh, pros and cons, and a clear conclusion.', 'পরীক্ষার গঠন অনুসরণ করুন: ভূমিকা, ব্যক্তিগত অভিজ্ঞতা, বাংলাদেশ, সুবিধা-অসুবিধা এবং উপসংহার।')}</p></div><span className="speaking-part-icon"><Volume2 size={20} /></span></div>
        <nav className="speaking-scenario-tabs" aria-label={bilingual(lang, 'Presentation topics', 'উপস্থাপনার বিষয়')}>
          {filteredPresentationTopics.map((topic) => <button type="button" key={topic.id} className={presentationId === topic.id ? 'active' : ''} onClick={() => changePresentationTopic(topic)}>{bilingual(lang, topic.title, topic.titleBn)}</button>)}
        </nav>
        <section className="presentation-topic-card card">
          <div className="presentation-topic-heading"><div><span className="section-kicker">MUSTERPRÄSENTATION · B1</span><h3>{learningText(lang, presentationTopic.title, presentationTopic.titleBn)}</h3></div><button type="button" className="presentation-audio-all" onClick={() => speakGerman(presentationTopic.slides.flatMap((slide) => slide.sentences.map((sentence) => sentence.german)).join(' '))}><Volume2 size={14} />{bilingual(lang, 'Listen to presentation', 'উপস্থাপনা শুনুন')}</button></div>
          <div className="presentation-slides">
            {presentationTopic.slides.map((slide) => <article className="presentation-slide" key={`${presentationTopic.id}-${slide.number}`}>
              <div className="slide-heading"><span>FOLIE {slide.number}</span><h4>{learningText(lang, slide.title.en, slide.title.bn)}</h4></div>
              <div className="slide-sentences">{slide.sentences.map((sentence, index) => <PronunciationPractice key={`${presentationTopic.id}-${slide.number}-${index}`} german={sentence.german} pronunciationBn={sentence.pronunciationBn} en={sentence.en} bn={sentence.bn} lang={lang} />)}</div>
            </article>)}
          </div>
        </section>
      </section>}

      {activePart === 3 && <section className="speaking-part-content">
        <div className="speaking-intro-card card"><div><span className="section-kicker">TEIL 3 · ÜBER DIE PRÄSENTATION SPRECHEN</span><h2>{bilingual(lang, 'Respond and ask questions', 'উত্তর দিন ও প্রশ্ন করুন')}</h2><p>{bilingual(lang, 'Give friendly feedback, ask a follow-up question, and answer your partner clearly.', 'বন্ধুত্বপূর্ণ প্রতিক্রিয়া দিন, অনুসারী প্রশ্ন করুন এবং সঙ্গীকে স্পষ্টভাবে উত্তর দিন।')}</p></div><span className="speaking-part-icon"><Volume2 size={20} /></span></div>
        <div className="discussion-prompt-grid">
          {filteredDiscussionPrompts.map((item, index) => <article className="discussion-prompt-card card" key={item.id}>
            <span className="discussion-prompt-number">0{index + 1}</span>
            <p>{learningText(lang, item.prompt.en, item.prompt.bn)}</p>
            <PronunciationPractice german={item.sampleAnswer.german} pronunciationBn={item.sampleAnswer.pronunciationBn} en={item.sampleAnswer.en} bn={item.sampleAnswer.bn} lang={lang} />
          </article>)}
        </div>
      </section>}

      <section className={`speaking-redemittel-panel card ${redemittelOpen ? 'open' : ''}`}>
        <button type="button" className="speaking-redemittel-toggle" onClick={() => setRedemittelOpen((open) => !open)} aria-expanded={redemittelOpen}>
          <div><span className="section-kicker">{bilingual(lang, 'SENTENCE BANK', 'বাক্যভাণ্ডার')}</span><h2>{bilingual(lang, 'Redemittel · Say it with confidence', 'Redemittel · আত্মবিশ্বাসের সঙ্গে বলুন')}</h2></div>
          <span className="redemittel-total">{filteredPhrases.length} {bilingual(lang, 'phrases', 'টি বাক্য')} <ChevronDown size={16} className={redemittelOpen ? 'rotated' : ''} /></span>
        </button>
        {redemittelOpen && <div className="speaking-phrase-groups">
          {groups.map((group) => {
            const phrases = filteredPhrases.filter((phrase) => phrase.group === group)
            return phrases.length ? <div className="speaking-phrase-group" key={group}>
              <h3>{group}</h3>
              <div className="speaking-phrase-grid">{phrases.map((phrase) => <PronunciationPractice key={phrase.id} german={phrase.german} pronunciationBn={phrase.pronunciationBn} en={phrase.en} bn={phrase.bn} lang={lang} />)}</div>
            </div> : null
          })}
        </div>}
      </section>

      <section className="speaking-checkin card">
        <div className="speaking-checkin-copy"><span className="section-kicker">{bilingual(lang, 'REFLECT ON YOUR PRACTICE', 'অনুশীলন নিয়ে ভাবুন')}</span><h2>{bilingual(lang, 'How did it feel?', 'কেমন হলো?')}</h2><p>{bilingual(lang, 'Mark this practice complete and save a self-score to your progress.', 'অনুশীলন সম্পন্ন চিহ্নিত করে নিজের স্কোর সংরক্ষণ করুন।')}</p></div>
        <div className="speaking-checkin-controls">
          <label className="speaking-complete-toggle"><input type="checkbox" checked={practiceCompleted} onChange={(event) => { setPracticeCompleted(event.target.checked); setCheckInSaved(false) }} /><span className="self-check-box">{practiceCompleted && <Check size={12} />}</span>{bilingual(lang, 'I completed this practice', 'আমি এই অনুশীলনটি করেছি')}</label>
          <div className="self-score-buttons">{[1, 2, 3, 4, 5].map((score) => <button key={score} type="button" className={selfScore === score ? 'selected' : ''} onClick={() => { setSelfScore(score); setCheckInSaved(false) }} aria-label={`${score} out of 5`}>{score}</button>)}</div>
          <button type="button" className="primary-button save-checkin-button" disabled={!practiceCompleted || checkInSaved} onClick={saveSpeakingCheckIn}>{checkInSaved ? <><Check size={14} />{bilingual(lang, 'Saved', 'সংরক্ষিত')}</> : bilingual(lang, 'Save speaking check-in', 'কথা বলার অনুশীলন সংরক্ষণ')}</button>
        </div>
        <span className="speaking-saved-count">{bilingual(lang, `${savedCheckIns.length} saved check-in${savedCheckIns.length === 1 ? '' : 's'} for this practice`, `এই অনুশীলনের ${savedCheckIns.length}টি সংরক্ষিত চেক-ইন`)}</span>
      </section>
      <p className="speech-recognition-footnote">{bilingual(lang, 'Speech checking uses your browser’s built-in German speech recognition when available. Depending on your browser, microphone access or an internet connection may be required.', 'সমর্থিত ব্রাউজারে বিল্ট-ইন জার্মান স্পিচ রিকগনিশন ব্যবহার হয়। ব্রাউজারভেদে মাইক্রোফোনের অনুমতি বা ইন্টারনেট লাগতে পারে।')}</p>
    </main>
  )
}
