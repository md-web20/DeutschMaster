import { useEffect, useState } from 'react'
import { BookOpen, Check, ChevronDown, Clipboard, Clock3, Copy, RotateCcw, Volume2 } from 'lucide-react'
import type { UiLang, UserProgress } from '../types/app'
import { schreibenRedemittel, schreibenTasks } from '../data/modules/schreiben'
import type { WritingTask } from '../types/modules'
import { speakGerman } from '../utils/speech'
import { learningText, uiText } from '../utils/language'
import { LevelTabs } from './LevelTabs'
import type { LevelFilter } from './LevelTabs'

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
  const [activeId, setActiveId] = useState(schreibenTasks[0].id)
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
  const filteredTasks = schreibenTasks.filter((item) => level === 'All' || item.level === level)
  const task = filteredTasks.find((item) => item.id === activeId) ?? filteredTasks[0]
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
    setTimerSeconds(nextTask.minutes * 60)
    setTimerRunning(false)
    setShowModel(false)
    setCopyState('idle')
    setCheckInSaved(false)
    setSaveError('')
  }

  function updateDraft(value: string) {
    setDrafts((current) => ({ ...current, [task.id]: value }))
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
          <div className="eyebrow"><span className="eyebrow-dot" />{bilingual(lang, 'GOETHE B1 SCHREIBEN STUDIO', 'গ্যেটে B1 Schreiben অনুশীলন')}</div>
          <h1>{bilingual(lang, 'Schreiben', 'লেখা')}<span className="heading-period">.</span></h1>
          <p>{bilingual(lang, 'Practise real exam formats, check your structure, and build confidence one draft at a time.', 'পরীক্ষার আসল ধরনে লিখুন, গঠন যাচাই করুন এবং ধাপে ধাপে আত্মবিশ্বাস বাড়ান।')}</p>
        </div>
        <div className="module-count-card schreiben-count"><BookOpen size={17} /><strong>{schreibenTasks.length}</strong><span>{bilingual(lang, 'exam tasks', 'টি পরীক্ষার কাজ')}</span></div>
      </section>

      <LevelTabs lang={lang} value={level} counts={levelCounts} onChange={(nextLevel) => {
        const nextTasks = schreibenTasks.filter((item) => nextLevel === 'All' || item.level === nextLevel)
        setLevel(nextLevel)
        if (nextTasks[0]) chooseTask(nextTasks[0])
      }} />
      <nav className="writing-task-selector" aria-label={bilingual(lang, 'Writing tasks', 'লেখার অনুশীলন')}>
        {filteredTasks.map((item) => (
          <button type="button" className={`writing-task-tab ${activeId === item.id ? 'active' : ''}`} key={item.id} onClick={() => chooseTask(item)}>
            <span>AUFGABE {item.part} <i /> {item.minutes} MIN</span>
            <strong>{bilingual(lang, item.title.replace(/^Teil \d+ · /, ''), item.titleBn.replace(/^Teil \d+ · /, ''))}</strong>
            <small>{item.minWords}–{item.maxWords} {bilingual(lang, 'words', 'শব্দ')}</small>
          </button>
        ))}
      </nav>

      <section className="writing-task-card card">
        <div className="writing-task-header">
          <div>
            <span className="section-kicker">AUFGABE {task.part} · {bilingual(lang, task.format.en, task.format.bn)}</span>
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
          <span className="writing-prompt-label">{bilingual(lang, 'DEINE AUFGABE · YOUR TASK', 'আপনার কাজ')}</span>
          <p>{learningText(lang, task.prompt.en, task.prompt.bn)}</p>
          <div className="writing-points">
            {task.points.map((point, index) => <div className="writing-point" key={`${task.id}-point-${index}`}><span>{index + 1}</span><p>{learningText(lang, point.en, point.bn)}</p></div>)}
          </div>
        </div>

        <div className="writing-editor-heading">
          <label htmlFor="writing-draft">{bilingual(lang, 'YOUR TEXT AUF DEUTSCH', 'জার্মানে আপনার লেখা')}</label>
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
          <button type="button" className="redemittel-toggle" onClick={() => setDrawerOpen((open) => !open)} aria-expanded={drawerOpen}>
            <Volume2 size={15} />{bilingual(lang, 'Redemittel · Useful phrases', 'Redemittel · দরকারি বাক্য')}<ChevronDown size={14} className={drawerOpen ? 'rotated' : ''} />
          </button>
          <button type="button" className="model-toggle" onClick={() => setShowModel((visible) => !visible)} disabled={!draft.trim()}><BookOpen size={14} />{showModel ? bilingual(lang, 'Hide model answer', 'নমুনা উত্তর লুকান') : bilingual(lang, 'Musterlösung', 'নমুনা উত্তর')}</button>
          <button type="button" className="copy-review-button" onClick={copyEssayAndPrompt} disabled={!draft.trim()}><Copy size={14} />{bilingual(lang, 'Copy Essay + Review Prompt', 'লেখা ও পর্যালোচনা কপি করুন')}</button>
        </div>

        {copyState === 'copied' && <p className="writing-status success"><Check size={14} />{bilingual(lang, 'Essay and review prompt copied. Paste it into any AI chat when you choose.', 'লেখা ও পর্যালোচনার নির্দেশনা কপি হয়েছে। ইচ্ছামতো যেকোনো AI চ্যাটে পেস্ট করুন।')}</p>}
        {copyState === 'error' && <p className="writing-status error">{bilingual(lang, 'Copy failed. Select and copy your essay manually, then use the review checklist.', 'কপি হয়নি। লেখা নিজে নির্বাচন করে কপি করুন এবং পর্যালোচনার তালিকা ব্যবহার করুন।')}</p>}

        {drawerOpen && <section className="redemittel-drawer">
          <div className="drawer-heading"><div><span className="section-kicker">{bilingual(lang, 'PHRASE BANK', 'বাক্যভাণ্ডার')}</span><h3>{bilingual(lang, 'Redemittel for B1 writing', 'B1 লেখার জন্য Redemittel')}</h3></div><span>{schreibenRedemittel.length}</span></div>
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
          <div className="drawer-heading"><div><span className="section-kicker">MUSTERLÖSUNG</span><h3>{bilingual(lang, 'Sample model answer', 'নমুনা উত্তর')}</h3></div><button type="button" onClick={() => speakGerman(task.modelAnswer.replace(/\n/g, '. '))} aria-label={bilingual(lang, 'Listen to model answer', 'নমুনা উত্তর শুনুন')}><Volume2 size={15} /></button></div>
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
