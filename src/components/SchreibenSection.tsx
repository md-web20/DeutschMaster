import { useEffect, useState } from 'react'
import { BookOpen, Check, ChevronDown, Clipboard, Clock3, Copy, RotateCcw, Volume2 } from 'lucide-react'
import type { UiLang, UserProgress } from '../types/app'
import { schreibenRedemittel, schreibenTasks } from '../data/modules/schreiben'
import type { WritingTask } from '../types/modules'
import { speakGerman } from '../utils/speech'
import { learningText, uiText } from '../utils/language'
import { analyzeGermanSentence } from '../utils/germanErrorAnalyzer'
import { LevelTabs } from './LevelTabs'
import type { LevelFilter } from './LevelTabs'
import { getLessonNumber, groupLessons } from '../utils/lessonNavigation'
import type { LessonGroup } from '../utils/lessonNavigation'

type SchreibenSectionProps = {
  lang: UiLang
  progress: UserProgress
  onProgressChange: (update: (current: UserProgress) => UserProgress) => void
}

const checklistItems = [
  { id: 'greeting', en: 'Anrede and register are appropriate', bn: 'সম্বোধন ও ভাষার ধরন উপযুক্ত' },
  { id: 'points', en: 'All task points are covered', bn: 'প্রশ্নের সব বিষয় অন্তর্ভুক্ত' },
  { id: 'verb', en: 'Verb position is correct', bn: 'ক্রিয়ার অবস্থান সঠিক' },
  { id: 'connectors', en: 'I used a subordinate-clause connector', bn: 'উপবাক্যের সংযোজক ব্যবহার করেছি' },
  { id: 'closing', en: 'I included the correct closing', bn: 'উপযুক্ত সমাপ্তি লিখেছি' },
]

function bilingual(lang: UiLang, en: string, bn: string): string {
  return uiText(lang, en, bn)
}

function countGermanWords(text: string): number {
  return text.match(/[\p{L}\p{M}]+(?:[-'][\p{L}\p{M}]+)*/gu)?.length ?? 0
}

function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`
}

function tryFallbackCopy(text: string): boolean {
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  const copied = document.execCommand('copy')
  textarea.remove()
  return copied
}

async function copyToClipboard(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return
    } catch (error) {
      if (tryFallbackCopy(text)) return
      throw new Error('Clipboard access was denied by the browser.', { cause: error })
    }
  }
  if (!tryFallbackCopy(text)) {
    throw new Error('This browser could not copy the essay to the clipboard.')
  }
}

export function SchreibenSection({ lang, progress, onProgressChange }: SchreibenSectionProps) {
  const initialTask = schreibenTasks[0]
  const [activeId, setActiveId] = useState(initialTask.id)
  const [activeLessonKey, setActiveLessonKey] = useState(`${initialTask.level}-${getLessonNumber(initialTask)}`)
  const [level, setLevel] = useState<LevelFilter>('All')
  const [drafts, setDrafts] = useState<Record<string, string>>({})
  const [checks, setChecks] = useState<Record<string, string[]>>({})
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [showModel, setShowModel] = useState(false)
  const [timerEnabled, setTimerEnabled] = useState(true)
  const [timerRunning, setTimerRunning] = useState(false)
  const [timerSeconds, setTimerSeconds] = useState(schreibenTasks[0].minutes * 60)
  const [selfScore, setSelfScore] = useState(3)
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle')
  const [checkInSaved, setCheckInSaved] = useState(false)
  const [saveError, setSaveError] = useState('')
  const [blueprintOpen, setBlueprintOpen] = useState(false)
  const [teacherFeedback, setTeacherFeedback] = useState<ReturnType<typeof analyzeGermanSentence> | null>(null)
  const filteredTasks = schreibenTasks.filter((item) => level === 'All' || item.level === level)
  const lessonGroups = groupLessons(filteredTasks)
  const activeLesson = lessonGroups.find((group) => group.key === activeLessonKey)
    ?? lessonGroups.find((group) => group.items.some((item) => item.id === activeId))
    ?? lessonGroups[0]
  const task = activeLesson.items.find((item) => item.id === activeId) ?? activeLesson.items[0]
  const levelCounts: Record<LevelFilter, number> = {
    All: schreibenTasks.length,
    A1: schreibenTasks.filter((item) => item.level === 'A1').length,
    A2: schreibenTasks.filter((item) => item.level === 'A2').length,
    B1: schreibenTasks.filter((item) => item.level === 'B1').length,
  }
  const draft = drafts[task.id] ?? ''
  const wordCount = countGermanWords(draft)
  const selectedChecks = checks[task.id] ?? []
  const wordTarget = wordCount >= task.minWords && wordCount <= task.maxWords
    ? 'on-target'
    : wordCount > task.maxWords
      ? 'over-target'
      : 'under-target'
  const savedSessions = progress.writingCheckIns.filter((item) => item.taskId === task.id)
  const blueprintSteps = task.stepByStepGuide ?? task.points.map((point, index) => ({
    stepTitle: { en: `Step ${index + 1}`, bn: `ধাপ ${index + 1}` },
    instruction: point,
    starterPhrase: index === 0 ? 'Zuerst ...' : undefined,
  }))
  const mustInclude = task.mustInclude ?? task.points
  const avoidMistakes = task.avoidMistakes ?? [
    { en: 'Keep the greeting and closing suitable for the relationship.', bn: 'সম্পর্ক অনুযায়ী সম্বোধন ও সমাপ্তি লিখুন।' },
    { en: 'Check verb position, capitalization, and final punctuation.', bn: 'ক্রিয়ার অবস্থান, বড় হাতের অক্ষর ও শেষের বিরামচিহ্ন যাচাই করুন।' },
  ]

  useEffect(() => {
    if (!timerEnabled || !timerRunning || timerSeconds <= 0) return
    const timeout = window.setTimeout(() => {
      if (timerSeconds <= 1) {
        setTimerSeconds(0)
        setTimerRunning(false)
      } else {
        setTimerSeconds(timerSeconds - 1)
      }
    }, 1000)
    return () => window.clearTimeout(timeout)
  }, [timerEnabled, timerRunning, timerSeconds])

  function chooseTask(nextTask: WritingTask) {
    setActiveId(nextTask.id)
    setActiveLessonKey(`${nextTask.level}-${getLessonNumber(nextTask)}`)
    setTimerSeconds(nextTask.minutes * 60)
    setTimerRunning(false)
    setShowModel(false)
    setCopyState('idle')
    setCheckInSaved(false)
    setSaveError('')
  }

  function chooseLesson(group: LessonGroup<WritingTask>) {
    setActiveLessonKey(group.key)
    chooseTask(group.items[0])
  }

  function updateDraft(value: string) {
    setDrafts((current) => ({ ...current, [task.id]: value }))
    setTeacherFeedback(null)
    setShowModel(false)
    setCopyState('idle')
    setCheckInSaved(false)
  }

  function toggleChecklist(id: string) {
    setChecks((current) => {
      const currentTaskChecks = current[task.id] ?? []
      const nextTaskChecks = currentTaskChecks.includes(id)
        ? currentTaskChecks.filter((item) => item !== id)
        : [...currentTaskChecks, id]
      return { ...current, [task.id]: nextTaskChecks }
    })
  }

  async function copyEssayAndPrompt() {
    const content = [
      `DeutschMaster · Goethe-Zertifikat B1 Schreiben · Teil ${task.part}`,
      '',
      `TASK / AUFGABE:\n${task.prompt.en}\n${task.prompt.bn}`,
      '',
      `MY GERMAN TEXT (${wordCount} words):\n${draft}`,
      '',
      'REVIEW PROMPT:',
      'Please review my German B1 writing practice. Check whether I covered every task point, whether the register is appropriate, word order and verb position, articles and cases, subordinate-clause connectors, spelling, and whether the text is within the requested word range.',
      'Give me: (1) a short overall assessment, (2) corrections in a table with my version, corrected version, and a clear explanation in English and Bangla, (3) one improved model version that preserves my ideas. Do not invent missing task details.',
    ].join('\n')
    setCopyState('idle')
    try {
      await copyToClipboard(content)
      setCopyState('copied')
    } catch (error) {
      console.error('Could not copy the writing review prompt.', error)
      setCopyState('error')
    }
  }

  function saveCheckIn() {
    if (!draft.trim()) return
    setSaveError('')
    const checkIn = {
      taskId: task.id,
      completedAt: new Date().toISOString(),
      wordCount,
      selfScore,
    }
    onProgressChange((current) => {
      const writingCheckIns = [...current.writingCheckIns, checkIn]
      const average = writingCheckIns.reduce((total, item) => total + item.selfScore, 0) / writingCheckIns.length
      return {
        ...current,
        writingCheckIns,
        moduleScores: { ...current.moduleScores, schreiben: Math.round((average / 5) * 100) },
      }
    })
    setCheckInSaved(true)
  }

  return (
    <main className="module-page page-wrap schreiben-page">
      <section className="module-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-dot" />{bilingual(lang, 'GOETHE B1 WRITING STUDIO', 'গ্যেটে B1 Schreiben অনুশীলন')}</div>
          <h1>{bilingual(lang, 'Writing', 'লেখা')}<span className="heading-period">.</span></h1>
          <p>{bilingual(lang, 'Practise real exam formats, check your structure, and build confidence one draft at a time.', 'পরীক্ষার আসল ধরনে লিখুন, গঠন যাচাই করুন এবং ধাপে ধাপে আত্মবিশ্বাস বাড়ান।')}</p>
        </div>
        <div className="module-count-card schreiben-count"><BookOpen size={17} /><strong>{schreibenTasks.length}</strong><span>{bilingual(lang, 'exam tasks', 'টি পরীক্ষার কাজ')}</span></div>
      </section>

      <LevelTabs lang={lang} value={level} counts={levelCounts} onChange={(nextLevel) => {
        const nextTasks = schreibenTasks.filter((item) => nextLevel === 'All' || item.level === nextLevel)
        setLevel(nextLevel)
        if (nextTasks[0]) chooseTask(nextTasks[0])
      }} />
      <section className="module-lesson-navigation" aria-label={bilingual(lang, 'Writing lesson navigation', 'লেখার পাঠ নির্বাচন')}>
        <nav className="module-lesson-pills" aria-label={bilingual(lang, 'Lessons', 'পাঠ')}>
          {lessonGroups.map((group) => {
            const completedCount = group.items.filter((item) => progress.writingCheckIns.some((checkIn) => checkIn.taskId === item.id)).length
            const completed = group.items.length > 0 && completedCount === group.items.length
            return (
              <button type="button" className={`module-lesson-pill ${group.key === activeLesson.key ? 'active' : ''}`} key={group.key} onClick={() => chooseLesson(group)} aria-pressed={group.key === activeLesson.key}>
                <span>{level === 'All' ? `${group.level} · ` : ''}{bilingual(lang, 'Lesson', 'পাঠ')} {String(group.number).padStart(2, '0')}</span>
                <small className={completed ? 'complete' : ''}>{completed && <Check size={12} />}{completedCount}/{group.items.length}</small>
              </button>
            )
          })}
        </nav>
        <nav className="module-part-tabs" aria-label={bilingual(lang, 'Parts in selected lesson', 'নির্বাচিত পাঠের অংশ')}>
          {activeLesson.items.map((item) => {
            const completed = progress.writingCheckIns.some((checkIn) => checkIn.taskId === item.id)
            return (
              <button type="button" className={`module-part-tab part-${item.part} ${item.id === task.id ? 'active' : ''}`} key={item.id} onClick={() => chooseTask(item)} aria-pressed={item.id === task.id}>
                <span>{bilingual(lang, `Part ${item.part}`, `অংশ ${item.part}`)} · {item.title.replace(/^Teil \d+ · /, '')}</span>
                {completed && <Check size={13} aria-label={bilingual(lang, 'Completed', 'সম্পন্ন')} />}
              </button>
            )
          })}
        </nav>
      </section>

      <section className="writing-task-card card">
        <div className="writing-task-header">
          <div>
            <span className="section-kicker">{bilingual(lang, `TASK ${task.part}`, `কাজ ${task.part}`)} · {bilingual(lang, task.format.en, task.format.bn)}</span>
            <h2>{bilingual(lang, task.title.replace(/^Teil \d+ · /, ''), task.titleBn.replace(/^Teil \d+ · /, ''))}</h2>
          </div>
          <div className={`exam-timer ${timerSeconds === 0 ? 'timer-expired' : ''}`}>
            <Clock3 size={16} />
            <strong>{formatTime(timerSeconds)}</strong>
            <label className="timer-toggle">
              <input type="checkbox" checked={timerEnabled} onChange={(event) => { setTimerEnabled(event.target.checked); if (!event.target.checked) setTimerRunning(false) }} />
              <span>{bilingual(lang, 'Exam timer', 'পরীক্ষার টাইমার')}</span>
            </label>
            {timerEnabled && <div className="timer-actions">
              <button type="button" onClick={() => setTimerRunning((running) => !running)} disabled={timerSeconds === 0}>{timerRunning ? bilingual(lang, 'Pause', 'বিরতি') : bilingual(lang, 'Start', 'শুরু')}</button>
              <button type="button" onClick={() => { setTimerSeconds(task.minutes * 60); setTimerRunning(false) }} aria-label={bilingual(lang, 'Reset timer', 'টাইমার রিসেট')}><RotateCcw size={12} /></button>
            </div>}
          </div>
        </div>

        <div className="writing-prompt-box">
          <span className="writing-prompt-label">{bilingual(lang, 'YOUR TASK', 'আপনার কাজ')}</span>
          <p>{learningText(lang, task.prompt.en, task.prompt.bn)}</p>
          <div className="writing-points">
            {task.points.map((point, index) => <div className="writing-point" key={`${task.id}-point-${index}`}><span>{index + 1}</span><p>{learningText(lang, point.en, point.bn)}</p></div>)}
          </div>
        </div>

        <section className="writing-blueprint-panel">
          <button type="button" className="writing-blueprint-toggle" onClick={() => setBlueprintOpen((open) => !open)} aria-expanded={blueprintOpen}>
            <span>📋 {bilingual(lang, 'Step-by-step rules (A–Z Blueprint)', 'ধাপে ধাপে নিয়ম (A–Z Blueprint)')}</span><ChevronDown size={15} className={blueprintOpen ? 'rotated' : ''} />
          </button>
          {blueprintOpen && <div className="writing-blueprint-content">
            <div><h3>{bilingual(lang, 'Build your answer', 'উত্তর সাজান')}</h3>{blueprintSteps.map((step, index) => <article className="blueprint-step" key={`${task.id}-blueprint-${index}`}><strong>{learningText(lang, step.stepTitle.en, step.stepTitle.bn)}</strong><p>{learningText(lang, step.instruction.en, step.instruction.bn)}</p>{step.starterPhrase && <button type="button" onClick={() => updateDraft(`${draft}${draft && !draft.endsWith(' ') ? ' ' : ''}${step.starterPhrase}`)}>{step.starterPhrase}</button>}</article>)}</div>
            <div><h3>{bilingual(lang, 'Must include', 'অবশ্যই রাখুন')}</h3><ul>{mustInclude.map((item, index) => <li key={`${task.id}-include-${index}`}>{learningText(lang, item.en, item.bn)}</li>)}</ul></div>
            <div><h3>{bilingual(lang, 'Avoid these mistakes', 'এই ভুলগুলো এড়ান')}</h3><ul>{avoidMistakes.map((item, index) => <li key={`${task.id}-avoid-${index}`}>{learningText(lang, item.en, item.bn)}</li>)}</ul></div>
          </div>}
        </section>

        <div className="writing-editor-heading">
          <label htmlFor="writing-draft">{bilingual(lang, 'YOUR TEXT IN GERMAN', 'জার্মানে আপনার লেখা')}</label>
          <span className={`word-counter ${wordTarget}`}><strong>{wordCount}</strong> / {task.minWords}–{task.maxWords} {bilingual(lang, 'words', 'শব্দ')}</span>
        </div>
        <div className={`writing-textarea-wrap ${wordTarget}`}>
          <textarea
            id="writing-draft"
            value={draft}
            onChange={(event) => updateDraft(event.target.value)}
            placeholder={bilingual(lang, 'Start writing in German here…', 'এখানে জার্মান ভাষায় লেখা শুরু করুন…')}
            spellCheck
            lang="de"
          />
          <div className="word-target-track"><span style={{ width: `${Math.min(100, (wordCount / task.maxWords) * 100)}%` }} /></div>
        </div>

        <div className="writing-actions">
          <button type="button" className="model-toggle" disabled={!draft.trim()} onClick={() => setTeacherFeedback(analyzeGermanSentence(draft))}><BookOpen size={14} />{bilingual(lang, '🔬 Check like a teacher', '🔬 শিক্ষকের মতো ব্যাকরণ চেক করুন')}</button>
          <button type="button" className="redemittel-toggle" onClick={() => setDrawerOpen((open) => !open)} aria-expanded={drawerOpen}>
            <Volume2 size={15} />{bilingual(lang, 'Useful phrases', 'দরকারি বাক্য')}<ChevronDown size={14} className={drawerOpen ? 'rotated' : ''} />
          </button>
          <button type="button" className="model-toggle" onClick={() => setShowModel((visible) => !visible)} disabled={!draft.trim()}><BookOpen size={14} />{showModel ? bilingual(lang, 'Hide model answer', 'নমুনা উত্তর লুকান') : bilingual(lang, 'Model answer', 'নমুনা উত্তর')}</button>
          <button type="button" className="copy-review-button" onClick={copyEssayAndPrompt} disabled={!draft.trim()}><Copy size={14} />{bilingual(lang, 'Copy Essay + Review Prompt', 'লেখা ও পর্যালোচনা কপি করুন')}</button>
        </div>

        {teacherFeedback && <section className="teacher-feedback-panel card" aria-live="polite">
          <h3>{bilingual(lang, 'Teacher grammar check', 'শিক্ষকের ব্যাকরণ যাচাই')}</h3>
          {teacherFeedback.isCorrect ? <p className="teacher-feedback-success">{bilingual(lang, 'No tracked grammar issues found. Excellent work!', 'চিহ্নিত ব্যাকরণগত ভুল পাওয়া যায়নি। দারুণ!')}</p> : teacherFeedback.issues.map((issue, index) => <article className="teacher-feedback-issue" key={`${issue.errorId}-${index}`}>
            <span className="feedback-step">{bilingual(lang, 'Mistake', 'ভুল')}: <strong>{issue.mistakeSnippet}</strong></span>
            <p><b>2 · {bilingual(lang, 'Why', 'কেন')}</b> {learningText(lang, issue.whyWrongEn, issue.whyWrongBn)}</p>
            <p><b>3 · {bilingual(lang, 'Rule', 'নিয়ম')}</b> {learningText(lang, issue.ruleEn, issue.ruleBn)}</p>
            <p><b>4 · {bilingual(lang, 'Correction', 'সংশোধন')}</b> <span lang="de">{issue.correctedSuggestion}</span></p>
            <div className="teacher-extra-examples">{issue.extraExamples.map((example, exampleIndex) => <span key={`${issue.errorId}-example-${exampleIndex}`}><span lang="de">{example}</span><button type="button" onClick={() => speakGerman(example)} aria-label={bilingual(lang, 'Play example', 'উদাহরণ শুনুন')}><Volume2 size={13} /></button></span>)}</div>
            <p><b>5 · {bilingual(lang, 'Try again', 'আবার চেষ্টা')}</b> {issue.retryPromptBn}</p>
          </article>)}
          {teacherFeedback.positiveFeedback.map((item, index) => <p className="teacher-feedback-success" key={`feedback-positive-${index}`}>{learningText(lang, item.en, item.bn)}</p>)}
        </section>}

        {copyState === 'copied' && <p className="writing-status success"><Check size={14} />{bilingual(lang, 'Essay and review prompt copied. Paste it into any AI chat when you choose.', 'লেখা ও পর্যালোচনার নির্দেশনা কপি হয়েছে। ইচ্ছামতো যেকোনো AI চ্যাটে পেস্ট করুন।')}</p>}
        {copyState === 'error' && <p className="writing-status error">{bilingual(lang, 'Copy failed. Select and copy your essay manually, then use the review checklist.', 'কপি হয়নি। লেখা নিজে নির্বাচন করে কপি করুন এবং পর্যালোচনার তালিকা ব্যবহার করুন।')}</p>}

        {drawerOpen && <section className="redemittel-drawer">
          <div className="drawer-heading"><div><span className="section-kicker">{bilingual(lang, 'PHRASE BANK', 'বাক্যভাণ্ডার')}</span><h3>{bilingual(lang, 'Useful phrases for B1 writing', 'B1 লেখার জন্য দরকারি বাক্য')}</h3></div><span>{schreibenRedemittel.length}</span></div>
          {(['Opening', 'Transition', 'Opinion', 'Closing'] as const).map((group) => (
            <div className="phrase-group" key={group}>
              <h4>{bilingual(lang, group, group === 'Opening' ? 'শুরু' : group === 'Transition' ? 'সংযোগ' : group === 'Opinion' ? 'মতামত' : 'সমাপ্তি')}</h4>
              {schreibenRedemittel.filter((phrase) => phrase.group === group).map((phrase) => (
                <div className="writing-phrase" key={phrase.id}>
                  <div><strong lang="de">{phrase.german}</strong><span>{learningText(lang, phrase.en, phrase.bn)}</span></div>
                  <button type="button" onClick={() => speakGerman(phrase.german)} aria-label={bilingual(lang, 'Listen to phrase', 'বাক্যটি শুনুন')}><Volume2 size={14} /></button>
                </div>
              ))}
            </div>
          ))}
        </section>}

        <section className="self-check-panel">
          <div className="self-check-heading"><div><span className="section-kicker">{bilingual(lang, 'BEFORE YOU FINISH', 'শেষ করার আগে')}</span><h3>{bilingual(lang, 'Self-check checklist', 'নিজে যাচাই করুন')}</h3></div><span>{selectedChecks.length}/{checklistItems.length}</span></div>
          <div className="self-check-list">
            {checklistItems.map((item) => (
              <label className={`self-check-item ${selectedChecks.includes(item.id) ? 'checked' : ''}`} key={item.id}>
                <input type="checkbox" checked={selectedChecks.includes(item.id)} onChange={() => toggleChecklist(item.id)} />
                <span className="self-check-box">{selectedChecks.includes(item.id) && <Check size={12} />}</span>
                <span>{learningText(lang, item.en, item.bn)}</span>
              </label>
            ))}
          </div>
        </section>

        {showModel && <section className="model-answer-panel">
          <div className="drawer-heading"><div><span className="section-kicker">{bilingual(lang, 'MODEL ANSWER', 'নমুনা উত্তর')}</span><h3>{bilingual(lang, 'Sample model answer', 'নমুনা উত্তর')}</h3></div><button type="button" onClick={() => speakGerman(task.modelAnswer.replace(/\n/g, '. '))} aria-label={bilingual(lang, 'Listen to model answer', 'নমুনা উত্তর শুনুন')}><Volume2 size={15} /></button></div>
          <pre lang="de">{task.modelAnswer}</pre>
          <p>{learningText(lang, task.modelTranslation.en, task.modelTranslation.bn)}</p>
        </section>}

        <div className="writing-save-row">
          <label className="self-score-label">{bilingual(lang, 'How confident are you? Self-score', 'নিজের আত্মবিশ্বাসের স্কোর')} <div className="self-score-buttons">{[1, 2, 3, 4, 5].map((score) => <button key={score} type="button" className={selfScore === score ? 'selected' : ''} onClick={() => { setSelfScore(score); setCheckInSaved(false) }}>{score}</button>)}</div></label>
          <button type="button" className="primary-button save-checkin-button" disabled={!draft.trim()} onClick={saveCheckIn}>{checkInSaved ? <><Check size={14} />{bilingual(lang, 'Check-in saved', 'অনুশীলন সংরক্ষিত')}</> : bilingual(lang, 'Save writing check-in', 'লেখার অনুশীলন সংরক্ষণ')}</button>
        </div>
        {checkInSaved && <p className="writing-status success"><Check size={14} />{bilingual(lang, `Saved with your ${wordCount}-word draft and self-score ${selfScore}/5.`, `${wordCount} শব্দের লেখা ও ${selfScore}/5 স্কোর সংরক্ষিত হয়েছে।`)}</p>}
        {saveError && <p className="writing-status error">{saveError}</p>}
        <div className="writing-history-note"><Clipboard size={13} />{bilingual(lang, `${savedSessions.length} saved practice check-in${savedSessions.length === 1 ? '' : 's'} for this task`, `এই কাজের ${savedSessions.length}টি সংরক্ষিত অনুশীলন`)}</div>
      </section>
    </main>
  )
}
