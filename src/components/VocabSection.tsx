import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, BookOpen, Check, ChevronLeft, ChevronRight, Diamond, Headphones, Play, RotateCcw, Search, Sparkles, Square, Volume2, X } from 'lucide-react'
import { VOCAB_CATEGORY_GROUPS, VOCAB_CATEGORY_META } from '../types/app'
import type { Article, Level, UiLang, UserProgress, VocabCategory, VocabItem } from '../types/app'
import { isVoiceMode, loadVoiceMode, saveVoiceMode, speakGerman, speakMultilingual, stopSpeech } from '../utils/speech'
import type { SpeechSpeed, VoiceMode } from '../utils/speech'
import { articleColorClass } from '../utils/vocab'

type VocabSectionProps = {
  lang: UiLang
  progress: UserProgress
  vocabulary: VocabItem[]
  onProgressChange: (update: (current: UserProgress) => UserProgress) => void
}

type StudyMode = 'browse' | 'flashcards' | 'typing' | 'quick-revision'

const vocabularyPageSize = 60
const categories: VocabCategory[] = VOCAB_CATEGORY_META.map(({ id }) => id)
const categoryGroups = (['themen', 'grundlagen'] as const).map((group) => ({
  id: group,
  ...VOCAB_CATEGORY_GROUPS[group],
  categories: VOCAB_CATEGORY_META.filter((item) => item.group === group),
}))
const levels: Level[] = ['A1', 'A2', 'B1', 'B2']
const levelTabs: ('All' | Level)[] = ['All', ...levels]
const chapters = Array.from({ length: 12 }, (_, index) => `Kapitel ${index + 1}`)
const specialChars = ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü']
const voiceModes: { value: VoiceMode; label: string }[] = [
  { value: 'de', label: 'DE' },
  { value: 'de-en', label: 'DE → EN' },
  { value: 'de-bn', label: 'DE → BN' },
  { value: 'de-en-bn', label: 'DE → EN → BN' },
]

function copy(lang: UiLang, en: string, bn: string): string {
  return lang === 'en' ? en : bn
}

function categoryName(lang: UiLang, category: VocabCategory): string {
  const metadata = VOCAB_CATEGORY_META.find((item) => item.id === category)
  if (!metadata) throw new Error(`Missing vocabulary category metadata: ${category}`)
  return lang === 'en' ? metadata.labelEn : metadata.labelBn
}

function grammarTagColor(tag: string): string {
  const normalized = tag.toLocaleLowerCase()
  if (normalized.includes('wechsel')) return 'grammar-tag-wechsel'
  if (normalized.includes('dativ')) return 'grammar-tag-dativ'
  if (normalized.includes('akkusativ')) return 'grammar-tag-akkusativ'
  if (normalized.includes('genitiv')) return 'grammar-tag-genitiv'
  if (normalized.includes('nebensatz') && normalized.includes('verb ende')) return 'grammar-tag-nebensatz'
  return 'grammar-tag-connector'
}

function GrammarTag({ tag }: { tag: string }) {
  return <span className={`grammar-tag ${grammarTagColor(tag)}`}>{tag}</span>
}

function importanceOf(item: VocabItem): 'high' | 'medium' | 'basic' {
  return item.importance ?? (item.isImportant ? 'high' : item.level === 'B1' || item.level === 'B2' ? 'medium' : 'basic')
}

function WordMeaning({ item, lang, className = '' }: { item: VocabItem; lang: UiLang; className?: string }) {
  return (
    <span className={`word-meaning-stack ${className}`}>
      {lang !== 'bn' && <span className="word-meaning-en" lang="en">{item.meaningEn}</span>}
      {lang !== 'en' && <span className="word-meaning-bn" lang="bn">{item.meaningBn}</span>}
    </span>
  )
}

function WordExamples({ item, lang, className = 'word-example' }: { item: VocabItem; lang: UiLang; className?: string }) {
  return (
    <span className={className}>
      <span className="word-example-de" lang="de">{item.exampleDe} <span className="example-audio" role="button" tabIndex={0} aria-label={`Listen: ${item.exampleDe}`} onClick={(event) => { event.stopPropagation(); speakGerman(item.exampleDe) }} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); event.stopPropagation(); speakGerman(item.exampleDe) } }}><Volume2 size={13} /></span></span>
      {lang === 'both' && item.examplePronunciationBn && <span className="pronunciation-pill" lang="bn">🗣️ উচ্চারণ: {item.examplePronunciationBn}</span>}
      {lang !== 'bn' && <span className="example-translation example-en" lang="en">{item.exampleEn}</span>}
      {lang !== 'en' && <span className="example-translation example-bn" lang="bn">{item.exampleBn}</span>}
    </span>
  )
}

function proTip(item: VocabItem, lang: UiLang): string {
  const en = item.proTipEn ?? ''
  const bn = item.proTipBn ?? ''
  return lang === 'bn' ? bn || en : lang === 'both' ? [bn, en].filter(Boolean).join(' · ') : en || bn
}

function isArticleAnswerCorrect(answer: Article, expected: Article): boolean {
  return answer !== null && expected !== null && (answer === expected || expected.split('/').includes(answer))
}

function localDate(): string {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

export function VocabSection({ lang, progress, vocabulary, onProgressChange }: VocabSectionProps) {
  const [mode, setMode] = useState<StudyMode>('browse')
  const [level, setLevel] = useState<Level | 'All'>('All')
  const [chapter, setChapter] = useState<string>('All')
  const [category, setCategory] = useState<VocabCategory | 'All'>('All')
  const [search, setSearch] = useState('')
  const [coreOnly, setCoreOnly] = useState(false)
  const [importanceFilter, setImportanceFilter] = useState<'all' | 'high' | 'medium' | 'basic'>('all')
  const [srsFilter, setSrsFilter] = useState<'all' | 'new' | 'learning' | 'mastered'>('all')
  const [visibleItemCount, setVisibleItemCount] = useState(vocabularyPageSize)
  const [flashIndex, setFlashIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [typingIndex, setTypingIndex] = useState(0)
  const [articleAnswer, setArticleAnswer] = useState<Article>(null)
  const [typedWord, setTypedWord] = useState('')
  const [checked, setChecked] = useState(false)
  const [voiceMode, setVoiceMode] = useState<VoiceMode>(loadVoiceMode)
  const [autoListening, setAutoListening] = useState(false)
  const [quickMeaningsHidden, setQuickMeaningsHidden] = useState(false)
  const [revealedQuickMeaningId, setRevealedQuickMeaningId] = useState<string | null>(null)
  const [quickReviewing, setQuickReviewing] = useState(false)
  const [quickActiveWordId, setQuickActiveWordId] = useState<string | null>(null)
  const [speechNotice, setSpeechNotice] = useState('')
  const autoListenId = useRef(0)
  const quickReviewId = useRef(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const filtered = useMemo(() => vocabulary.filter((item) => {
    const query = search.trim().toLocaleLowerCase()
    const matchesSearch = !query || [item.word, item.meaningEn, item.meaningBn, item.exampleDe].some((value) => value.toLocaleLowerCase().includes(query))
    const status = progress.srs[item.id] ?? 'new'
    return matchesSearch
      && (level === 'All' || item.level === level)
      && (chapter === 'All' || item.chapter === chapter)
      && (category === 'All' || item.category === category)
      && (!coreOnly || item.isImportant)
      && (importanceFilter === 'all' || importanceOf(item) === importanceFilter)
      && (srsFilter === 'all' || status === srsFilter)
  }), [category, chapter, coreOnly, importanceFilter, level, progress.srs, search, srsFilter, vocabulary])
  const visibleFiltered = useMemo(() => filtered.slice(0, visibleItemCount), [filtered, visibleItemCount])

  const flashcards = useMemo(() => filtered.filter((item) => (progress.srs[item.id] ?? 'new') !== 'mastered'), [filtered, progress.srs])
  const flashItem = flashcards.length ? flashcards[flashIndex % flashcards.length] : undefined
  const typingItems = useMemo(() => filtered.filter((item) => item.article !== null), [filtered])
  const typingItem = typingItems.length ? typingItems[typingIndex % typingItems.length] : undefined
  const typingCorrect = typingItem !== undefined
    && isArticleAnswerCorrect(articleAnswer, typingItem.article)
    && typedWord.trim().toLocaleLowerCase() === typingItem.word.toLocaleLowerCase()
  const masteredCount = vocabulary.filter((item) => progress.srs[item.id] === 'mastered').length
  const learningCount = vocabulary.filter((item) => progress.srs[item.id] === 'learning').length
  const levelCounts = useMemo(() => ({
    All: vocabulary.length,
    A1: vocabulary.filter((item) => item.level === 'A1').length,
    A2: vocabulary.filter((item) => item.level === 'A2').length,
    B1: vocabulary.filter((item) => item.level === 'B1').length,
    B2: vocabulary.filter((item) => item.level === 'B2').length,
  }), [vocabulary])
  const categoryCounts = useMemo(() => {
    const counts = new Map<VocabCategory | 'All', number>([['All', 0], ...categories.map((item) => [item, 0] as const)])
    vocabulary.forEach((item) => {
      if (level !== 'All' && item.level !== level) return
      counts.set('All', (counts.get('All') ?? 0) + 1)
      counts.set(item.category, (counts.get(item.category) ?? 0) + 1)
    })
    return counts
  }, [level, vocabulary])

  useEffect(() => {
    saveVoiceMode(voiceMode)
  }, [voiceMode])

  useEffect(() => () => {
    autoListenId.current += 1
    quickReviewId.current += 1
    if ('speechSynthesis' in window) stopSpeech()
  }, [])

  function resetStudy() {
    if (quickReviewing) stopQuickRevision()
    setVisibleItemCount(vocabularyPageSize)
    setFlashIndex(0)
    setFlipped(false)
    setTypingIndex(0)
    setChecked(false)
    setArticleAnswer(null)
    setTypedWord('')
  }

  useEffect(() => {
    if (mode !== 'flashcards') return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.code === 'Space' && !(event.target instanceof HTMLInputElement)) {
        event.preventDefault()
        setFlipped((value) => !value)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mode])

  function grade(item: VocabItem, status: 'learning' | 'mastered') {
    const today = localDate()
    onProgressChange((current) => {
      const alreadyReviewedToday = current.lastStudyDate === today
      return {
        ...current,
        srs: { ...current.srs, [item.id]: status },
        xp: current.xp + (status === 'mastered' ? 10 : 3),
        dailyReviews: alreadyReviewedToday ? current.dailyReviews + 1 : 1,
        dailyStreak: alreadyReviewedToday ? current.dailyStreak : current.lastStudyDate ? current.dailyStreak + (Math.round((new Date(`${today}T00:00:00`).getTime() - new Date(`${current.lastStudyDate}T00:00:00`).getTime()) / 86_400_000) === 1 ? 1 : 0) : 1,
        lastStudyDate: today,
        moduleScores: {
          ...current.moduleScores,
          vocab: Math.min(100, Math.round(((Object.values(current.srs).filter((value) => value === 'mastered').length + (status === 'mastered' && current.srs[item.id] !== 'mastered' ? 1 : 0)) / vocabulary.length) * 100)),
        },
      }
    })
  }

  function submitTyping() {
    if (!typingItem) return
    setChecked(true)
    if (typingCorrect) {
      speakWord(typingItem)
      grade(typingItem, 'mastered')
    }
  }

  function insertCharacter(character: string) {
    const input = inputRef.current
    if (!input) {
      setTypedWord((value) => value + character)
      return
    }
    const start = input.selectionStart ?? typedWord.length
    const end = input.selectionEnd ?? typedWord.length
    const next = `${typedWord.slice(0, start)}${character}${typedWord.slice(end)}`
    setTypedWord(next)
    requestAnimationFrame(() => {
      input.focus()
      input.setSelectionRange(start + character.length, start + character.length)
    })
  }

  function nextTyping() {
    setTypingIndex((index) => (index + 1) % Math.max(typingItems.length, 1))
    setArticleAnswer(null)
    setTypedWord('')
    setChecked(false)
  }

  function nextFlashcard() {
    setFlashIndex((index) => (index + 1) % Math.max(flashcards.length, 1))
    setFlipped(false)
  }

  function showSpeechNotice(message: string) {
    autoListenId.current += 1
    setAutoListening(false)
    setSpeechNotice(copy(lang, message, 'অডিও চালানো যায়নি। ব্রাউজারের স্পিচ ভয়েস সেটিংস পরীক্ষা করুন।'))
  }

  function speakWord(item: VocabItem, speed: SpeechSpeed = 'normal', onComplete?: () => void) {
    speakWordWithMode(item, speed, onComplete, voiceMode)
  }

  function speakWordWithMode(
    item: VocabItem,
    speed: SpeechSpeed,
    onComplete: (() => void) | undefined,
    playbackMode: VoiceMode,
    pauseMs = 250,
  ) {
    setSpeechNotice('')
    try {
      speakMultilingual(
        { de: item.word, en: item.meaningEn, bn: item.meaningBn },
        playbackMode,
        speed,
        showSpeechNotice,
        onComplete,
        pauseMs,
      )
    } catch (error) {
      showSpeechNotice(error instanceof Error ? error.message : 'Speech playback could not start.')
    }
  }

  function stopAutoListen() {
    autoListenId.current += 1
    setAutoListening(false)
    if ('speechSynthesis' in window) stopSpeech()
  }

  function stopQuickRevision() {
    quickReviewId.current += 1
    setQuickReviewing(false)
    setQuickActiveWordId(null)
    if ('speechSynthesis' in window) stopSpeech()
  }

  function startQuickRevision() {
    if (filtered.length === 0) return
    stopAutoListen()
    quickReviewId.current += 1
    const runId = quickReviewId.current
    let index = 0
    const reviewVoiceMode: VoiceMode = voiceMode === 'de'
      ? lang === 'en' ? 'de-en' : lang === 'bn' ? 'de-bn' : 'de-en-bn'
      : voiceMode

    setQuickReviewing(true)
    setQuickActiveWordId(null)
    setSpeechNotice('')

    const playNext = () => {
      if (runId !== quickReviewId.current) return
      const item = filtered[index]
      if (!item) {
        setQuickReviewing(false)
        setQuickActiveWordId(null)
        return
      }
      index += 1
      setVisibleItemCount((count) => Math.max(count, index + vocabularyPageSize))
      setQuickActiveWordId(item.id)
      speakWordWithMode(item, 'normal', playNext, reviewVoiceMode, 1500)
    }

    playNext()
  }

  function changeStudyMode(nextMode: StudyMode) {
    if (quickReviewing) stopQuickRevision()
    setMode(nextMode)
  }

  function playAllFiltered() {
    if (filtered.length === 0) return
    autoListenId.current += 1
    const runId = autoListenId.current
    let index = 0
    setAutoListening(true)
    setSpeechNotice('')

    const playNext = () => {
      if (runId !== autoListenId.current) return
      const item = filtered[index]
      if (!item) {
        setAutoListening(false)
        return
      }
      index += 1
      speakWord(item, 'normal', playNext)
    }

    playNext()
  }

  return (
    <main className="vocab-page page-wrap">
      <section className="vocab-heading">
        <div><div className="eyebrow"><span className="eyebrow-dot" />{copy(lang, 'YOUR WORD-BUILDING WORKSHOP', 'আপনার শব্দ শেখার কর্মশালা')}</div><h1>{copy(lang, 'Wortschatz', 'শব্দভাণ্ডার')}<span className="heading-period">.</span></h1><p>{copy(lang, 'Words that take you from everyday moments to your B1 exam.', 'দৈনন্দিন জীবন থেকে B1 পরীক্ষা পর্যন্ত দরকারি শব্দ।')}</p></div>
        <div className="vocab-summary"><div className="summary-gem"><Diamond size={17} fill="currentColor" /></div><div><strong>{masteredCount}<span> / {vocabulary.length}</span></strong><small>{copy(lang, 'words mastered', 'টি শব্দ আয়ত্ত')}</small></div><div className="summary-divider" /><div><strong>{learningCount}</strong><small>{copy(lang, 'in progress', 'চলছে')}</small></div></div>
      </section>

      <nav className="vocab-level-tabs" role="tablist" aria-label={copy(lang, 'Vocabulary levels', 'শব্দভাণ্ডারের স্তর')}>
        {levelTabs.map((tab) => <button type="button" role="tab" aria-selected={level === tab} key={tab} className={`level-tab level-tab-${tab.toLowerCase()} ${level === tab ? 'active' : ''}`} onClick={() => { resetStudy(); setLevel(tab) }}>
          <span>{tab === 'All' ? copy(lang, 'All', 'সব') : tab}</span><small>({levelCounts[tab]})</small>
        </button>)}
      </nav>

      <nav className="vocab-category-pills" aria-label={copy(lang, 'Vocabulary categories', 'শব্দভাণ্ডারের বিষয়')}>
        <button type="button" aria-pressed={category === 'All'} className={`category-pill category-pill-all ${category === 'All' ? 'active' : ''}`} onClick={() => { resetStudy(); setCategory('All') }}>
          <span>{copy(lang, 'All Topics', 'সব বিষয়')}</span><small>{categoryCounts.get('All') ?? 0}</small>
        </button>
        {categoryGroups.map((group) => (
          <section className={`vocab-category-group vocab-category-group-${group.id}`} key={group.id}>
            <h2>{copy(lang, `${group.labelEn} · ${group.labelDe}`, `${group.labelBn} · ${group.labelDe}`)}</h2>
            <div className="vocab-category-group-pills" role="tablist" aria-label={copy(lang, group.labelEn, group.labelBn)}>
              {group.categories.map((item, index) => (
                <button type="button" role="tab" aria-selected={category === item.id} key={item.id} className={`category-pill category-pill-color-${index % 6} ${category === item.id ? 'active' : ''}`} onClick={() => { resetStudy(); setCategory(item.id) }}>
                  <span>{categoryName(lang, item.id)}</span><small>{categoryCounts.get(item.id) ?? 0}</small>
                </button>
              ))}
            </div>
          </section>
        ))}
      </nav>

      <div className="vocab-mode-tabs" role="tablist">
        <button type="button" className={mode === 'browse' ? 'selected' : ''} onClick={() => changeStudyMode('browse')}><BookOpen size={16} />{copy(lang, 'Browse & audio', 'দেখুন ও শুনুন')}<span className="mode-count">{vocabulary.length}</span></button>
        <button type="button" className={mode === 'flashcards' ? 'selected' : ''} onClick={() => changeStudyMode('flashcards')}><RotateCcw size={16} />{copy(lang, 'Flashcards', 'ফ্ল্যাশকার্ড')}<span className="mode-count">{flashcards.length}</span></button>
        <button type="button" className={mode === 'typing' ? 'selected' : ''} onClick={() => changeStudyMode('typing')}><Sparkles size={16} />{copy(lang, 'Typing & artikel', 'লেখা ও আর্টিকেল')}</button>
        <button type="button" className={mode === 'quick-revision' ? 'selected' : ''} onClick={() => changeStudyMode('quick-revision')}>⚡ দ্রুত রিভিশন (Quick Revision)<span className="mode-count">{filtered.length}</span></button>
      </div>

      <section className="card vocab-workspace">
        <div className="vocab-filters">
          <label className="search-field"><Search size={16} /><input value={search} onChange={(event) => { resetStudy(); setSearch(event.target.value) }} placeholder={copy(lang, 'Search a word, meaning or example…', 'শব্দ, অর্থ বা উদাহরণ খুঁজুন…')} /><kbd>/</kbd></label>
          <label className="select-field"><span>{copy(lang, 'CHAPTER', 'অধ্যায়')}</span><select value={chapter} onChange={(event) => { resetStudy(); setChapter(event.target.value) }}><option value="All">{copy(lang, 'All chapters', 'সব অধ্যায়')}</option>{chapters.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="select-field voice-mode-field"><span>{copy(lang, 'VOICE MODE', 'কণ্ঠস্বর')}</span><select value={voiceMode} onChange={(event) => { if (!isVoiceMode(event.target.value)) return; stopAutoListen(); if (quickReviewing) stopQuickRevision(); setVoiceMode(event.target.value) }}>{voiceModes.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select></label>
          <button type="button" className={`core-filter ${coreOnly ? 'on' : ''}`} onClick={() => { resetStudy(); setCoreOnly((value) => !value) }}><Diamond size={14} fill={coreOnly ? 'currentColor' : 'none'} />{copy(lang, 'Core words', 'মূল শব্দ')}</button>
        </div>

        {mode === 'browse' && <>
          <nav className="importance-filter" aria-label={copy(lang, 'Importance filter', 'গুরুত্ব অনুযায়ী বাছাই')}>
            {([
              ['all', 'সব', 'All'],
              ['high', '💎 অতি জরুরি', '💎 Essential'],
              ['medium', '★ মাঝারি', '★ Medium'],
              ['basic', '• সাধারণ', '• Basic'],
            ] as const).map(([value, bn, en]) => (
              <button key={value} type="button" className={`importance-filter-${value} ${importanceFilter === value ? 'active' : ''}`} onClick={() => { resetStudy(); setImportanceFilter(value) }}>
                {lang === 'en' ? en : bn}
              </button>
            ))}
          </nav>
          <div className="browse-meta"><div className="srs-filters">{(['all', 'new', 'learning', 'mastered'] as const).map((filter) => <button key={filter} type="button" className={srsFilter === filter ? 'active' : ''} onClick={() => { resetStudy(); setSrsFilter(filter) }}>{filter === 'all' ? copy(lang, 'All', 'সব') : filter === 'new' ? copy(lang, 'New', 'নতুন') : filter === 'learning' ? copy(lang, 'Learning', 'শিখছি') : copy(lang, 'Mastered', 'আয়ত্ত')}</button>)}</div><span className="result-count">{filtered.length} {copy(lang, 'words', 'টি শব্দ')}</span><div className="auto-listen-actions">{autoListening ? <button type="button" className="secondary-button" onClick={stopAutoListen}><Square size={13} />{copy(lang, 'Stop auto-listen', 'শোনা থামান')}</button> : <button type="button" className="primary-button" onClick={playAllFiltered} disabled={filtered.length === 0}><Play size={13} fill="currentColor" />{copy(lang, 'Play all filtered (Auto-Listen)', 'ফিল্টার করা সব শব্দ শুনুন (স্বয়ংক্রিয়ভাবে)')}</button>}</div></div>
          {speechNotice && <p className="speech-notice" role="status">{speechNotice}</p>}
          <div className="word-list">
            {visibleFiltered.map((item) => {
              const importance = importanceOf(item)
              const importanceLabel = importance === 'high'
                ? (lang === 'en' ? '💎 Essential' : '💎 অতি জরুরি')
                : importance === 'medium'
                  ? (lang === 'en' ? '★ Medium' : '★ মাঝারি')
                  : (lang === 'en' ? '• Basic' : '• সাধারণ')
              return <article className={`word-row importance-${importance}`} key={item.id}>
              <div className={`article-badge ${articleColorClass(item.article)}`}>{item.article ?? '↗'}</div>
              <div className="word-main"><div className="word-title-line"><h3>{item.word}</h3>{item.grammarTag && <GrammarTag tag={item.grammarTag} />}<span className={`importance-tag importance-tag-${importance}`}>{importanceLabel}</span><span className="level-tag">{item.level}</span>{item.chapter && <span className="chapter-tag">{item.chapter}</span>}<button type="button" className="audio-button" onClick={() => speakWord(item)} aria-label={`Pronounce ${item.word} at normal speed`} title={copy(lang, 'Normal speed', 'স্বাভাবিক গতি')}><Volume2 size={15} /></button><button type="button" className="slow-audio-button" onClick={() => speakWord(item, 'slow')} aria-label={`Pronounce ${item.word} slowly`} title={copy(lang, 'Slow speed', 'ধীর গতি')}>0.72×</button>{lang !== 'en' && item.pronunciationBn && <span className="pronunciation-pill">🗣️ উচ্চারণ: {item.pronunciationBn}</span>}</div>{item.wordSplitter && <p className="word-splitter-pill">🧩 {lang === 'en' ? `Word-Splitter: ${item.wordSplitter}` : `শব্দ ভাঙা: ${item.wordSplitter}`}</p>}<WordMeaning item={item} lang={lang} /><WordExamples item={item} lang={lang} />{proTip(item, lang) && <div className="vocab-pro-tip"><strong>💎 {copy(lang, 'Exam / Real-Life Hack', 'পরীক্ষা / বাস্তব জীবনের কৌশল')}</strong><span>{proTip(item, lang)}</span></div>}</div>
              <div className="word-side"><span className="plural-label">{item.pluralOrForms}</span><span className="category-tag">{categoryName(lang, item.category)}</span><div className="grade-buttons"><button type="button" className="grade-learning" onClick={() => grade(item, 'learning')} title={copy(lang, 'Still learning', 'এখনও শিখছি')}>{copy(lang, 'Again', 'আবার')}</button><button type="button" className="grade-mastered" onClick={() => grade(item, 'mastered')} title={copy(lang, 'I know this', 'জানি')}><Check size={13} /> {copy(lang, 'Know it', 'জানি')}</button></div></div>
              </article>
            })}
            {filtered.length === 0 && <div className="empty-state"><Search size={22} /><strong>{copy(lang, 'No words found', 'কোনো শব্দ পাওয়া যায়নি')}</strong><span>{copy(lang, 'Try another search or clear a filter.', 'অন্য শব্দ খুঁজুন অথবা ফিল্টার সরান।')}</span></div>}
          </div>
          {visibleFiltered.length < filtered.length && <div className="vocab-load-more"><span>{copy(lang, `Showing ${visibleFiltered.length} of ${filtered.length} words`, `${filtered.length}টির মধ্যে ${visibleFiltered.length}টি শব্দ দেখানো হচ্ছে`)}</span><button type="button" className="secondary-button" onClick={() => setVisibleItemCount((count) => count + vocabularyPageSize)}>{copy(lang, 'Show 60 more', 'আরও ৬০টি দেখান')} <ChevronRight size={15} /></button></div>}
          <div className="legend-row"><span><i className="legend-dot der-dot" />der</span><span><i className="legend-dot die-dot" />die</span><span><i className="legend-dot das-dot" />das</span><span><i className="legend-dot verb-dot" />{copy(lang, 'verb / other', 'ক্রিয়া / অন্যান্য')}</span><span className="legend-note"><Diamond size={12} fill="currentColor" />{copy(lang, 'Goethe exam core word', 'গ্যেটে পরীক্ষার গুরুত্বপূর্ণ শব্দ')}</span></div>
        </>}

        {mode === 'flashcards' && <div className="practice-panel flash-panel">
          <div className="practice-topline"><span className="practice-label"><RotateCcw size={14} /> {copy(lang, 'RETRIEVAL PRACTICE', 'মনে করার অনুশীলন')}</span><span className="practice-counter">{flashcards.length ? `${flashIndex + 1} / ${flashcards.length}` : '0 / 0'}</span></div>
          {flashItem ? <><button type="button" className={`flashcard ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped((value) => !value)} aria-label={copy(lang, 'Flip flashcard', 'কার্ড উল্টান')}><span className={`article-badge ${articleColorClass(flashItem.article)}`}>{flashItem.article ?? '↗'}</span>{!flipped ? <><span className="flash-word-heading"><strong>{flashItem.word}</strong>{flashItem.grammarTag && <GrammarTag tag={flashItem.grammarTag} />}</span><span className="flash-level">{flashItem.level} · {categoryName(lang, flashItem.category)}</span>{flashItem.wordSplitter && <span className="flash-word-splitter">🧩 {flashItem.wordSplitter}</span>}<span className="flash-hint">{copy(lang, 'Click or press Space to reveal', 'দেখতে ক্লিক করুন বা Space চাপুন')}</span></> : <><WordMeaning item={flashItem} lang={lang} className="flash-meaning" /><span className="flash-answer-word"><span>{flashItem.word}</span>{flashItem.grammarTag && <GrammarTag tag={flashItem.grammarTag} />}<span>· {flashItem.pluralOrForms}</span></span><WordExamples item={flashItem} lang={lang} className="flash-example" />{flashItem.wordSplitter && <span className="flash-word-splitter">🧩 {flashItem.wordSplitter}</span>}</>}<span className="flash-audio" onClick={(event) => { event.stopPropagation(); speakWord(flashItem) }}><Volume2 size={16} /> {copy(lang, 'Listen', 'শুনুন')}</span><span className="flash-slow-audio" onClick={(event) => { event.stopPropagation(); speakWord(flashItem, 'slow') }}>0.72× {copy(lang, 'Slow', 'ধীরে')}</span>{lang !== 'en' && flashItem.pronunciationBn && <span className="flash-pronunciation">🗣️ উচ্চারণ: {flashItem.pronunciationBn}</span>}{proTip(flashItem, lang) && <span className="flash-pro-tip">💎 {copy(lang, 'Exam / Real-Life Hack', 'পরীক্ষা / বাস্তব জীবনের কৌশল')}: {proTip(flashItem, lang)}</span>}</button><div className="flash-controls"><button type="button" className="secondary-button" onClick={nextFlashcard}><ChevronLeft size={16} />{copy(lang, 'Skip', 'এড়িয়ে যান')}</button><span>{copy(lang, 'How well did you remember?', 'কতটা মনে ছিল?')}</span><button type="button" className="grade-learning" onClick={() => { grade(flashItem, 'learning'); nextFlashcard() }}>{copy(lang, 'Still learning', 'শিখছি')}</button><button type="button" className="grade-mastered" onClick={() => grade(flashItem, 'mastered')}><Check size={14} />{copy(lang, 'Got it', 'পেরেছি')}</button></div></> : <div className="empty-state"><Check size={22} /><strong>{copy(lang, 'All caught up!', 'সব রিভিউ শেষ!')}</strong><span>{copy(lang, 'No new or learning words in the current selection.', 'এই নির্বাচনে নতুন বা শেখার মতো শব্দ নেই।')}</span></div>}
        </div>}

        {mode === 'typing' && <div className="practice-panel typing-panel">
          <div className="practice-topline"><span className="practice-label"><Sparkles size={14} /> {copy(lang, 'SPELL IT · SAY THE ARTICLE', 'বানান লিখুন · আর্টিকেল বাছুন')}</span><span className="practice-counter">{typingItems.length ? `${typingIndex + 1} / ${typingItems.length}` : '0 / 0'}</span></div>
          {typingItem ? <><div className="typing-prompt"><span className="typing-level">{typingItem.level} · {categoryName(lang, typingItem.category)}</span><p>{lang === 'bn' ? typingItem.exampleBn : typingItem.exampleEn}</p><small>{copy(lang, 'Complete the German word from this example', 'উদাহরণ দেখে জার্মান শব্দটি লিখুন')}</small></div><div className="article-choice">{(['der', 'die', 'das'] as const).map((article) => <button key={article} type="button" onClick={() => { setArticleAnswer(article); setChecked(false) }} className={`article-choice-${article} ${articleAnswer === article ? 'selected' : ''}`}>{article}</button>)}{typingItem.article?.includes('/') && <button type="button" onClick={() => { setArticleAnswer(typingItem.article); setChecked(false) }} className={`article-choice-dual ${articleAnswer === typingItem.article ? 'selected' : ''}`}>{typingItem.article}</button>}</div><div className="typing-input-row"><input ref={inputRef} value={typedWord} onChange={(event) => { setTypedWord(event.target.value); setChecked(false) }} onKeyDown={(event) => { if (event.key === 'Enter') submitTyping() }} placeholder={copy(lang, 'Type the German word…', 'জার্মান শব্দটি লিখুন…')} autoComplete="off" /><button type="button" className="primary-button" onClick={submitTyping}>{copy(lang, 'Check', 'যাচাই')} <ArrowRight size={15} /></button></div><div className="special-keys">{specialChars.map((character) => <button key={character} type="button" onClick={() => insertCharacter(character)}>{character}</button>)}<span>{copy(lang, 'German characters', 'জার্মান অক্ষর')}</span></div>{checked && <div className={`typing-feedback ${typingCorrect ? 'correct' : 'incorrect'}`}>{typingCorrect ? <><Check size={16} />{copy(lang, 'Richtig! Great work.', 'ঠিক হয়েছে! দারুণ।')}</> : <><X size={16} />{copy(lang, `Not quite — the answer is ${typingItem.article} ${typingItem.word}.`, `ঠিক হয়নি — উত্তর ${typingItem.article} ${typingItem.word}।`)}</>}</div>}<div className="typing-bottom"><button type="button" className="quiet-button" onClick={() => speakWord(typingItem)}><Headphones size={15} />{copy(lang, 'Hear the word', 'শব্দটি শুনুন')}</button><button type="button" className="quiet-button" onClick={nextTyping}>{copy(lang, 'Next word', 'পরের শব্দ')} <ChevronRight size={15} /></button></div></> : <div className="empty-state"><strong>{copy(lang, 'No nouns in this selection', 'এই নির্বাচনে কোনো বিশেষ্য নেই')}</strong><span>{copy(lang, 'Adjust the filters to find words with articles.', 'আর্টিকেলসহ শব্দ পেতে ফিল্টার পরিবর্তন করুন.')}</span></div>}
        </div>}

        {mode === 'quick-revision' && <section className="quick-revision">
          <div className="quick-revision-toolbar">
            <button type="button" className="quick-meaning-toggle" aria-pressed={quickMeaningsHidden} onClick={() => { setQuickMeaningsHidden((hidden) => !hidden); setRevealedQuickMeaningId(null) }}>
              {quickMeaningsHidden ? copy(lang, 'Reveal meanings', 'অর্থ দেখান') : copy(lang, 'Hide meanings', 'অর্থ লুকান')}
            </button>
            <button type="button" className={`quick-run-button ${quickReviewing ? 'running' : ''}`} disabled={!filtered.length} onClick={quickReviewing ? stopQuickRevision : startQuickRevision}>
              {quickReviewing ? copy(lang, 'Stop Auto-Run Review', 'দ্রুত রিভিশন থামান') : copy(lang, 'Auto-Run Review', 'স্বয়ংক্রিয় রিভিশন')}
            </button>
            <span className="quick-revision-count">{filtered.length} {copy(lang, 'words', 'টি শব্দ')}</span>
          </div>
          {speechNotice && <p className="speech-notice" role="status">{speechNotice}</p>}
          <div className="quick-revision-list" role="list">
            {visibleFiltered.map((item) => {
              const status = progress.srs[item.id] ?? 'new'
              const meaningRevealed = !quickMeaningsHidden || revealedQuickMeaningId === item.id
              return (
                <div className={`quick-revision-row ${quickActiveWordId === item.id ? 'active' : ''}`} role="listitem" key={item.id}>
                  <span className={`quick-status-marker quick-status-${status}`} role="img" aria-label={copy(lang, status === 'mastered' ? 'Mastered' : status === 'learning' ? 'Learning' : 'New', status === 'mastered' ? 'আয়ত্ত' : status === 'learning' ? 'শিখছি' : 'নতুন')} />
                  <div className="quick-revision-word">
                    <span className={`article-badge ${articleColorClass(item.article)}`}>{item.article ?? '↗'}</span>
                    <strong>{item.word}</strong>
                    {item.grammarTag && <GrammarTag tag={item.grammarTag} />}
                  </div>
                  <span className="quick-revision-plural">{item.pluralOrForms}</span>
                  <button
                    type="button"
                    className={`quick-revision-meaning ${quickMeaningsHidden ? 'masked' : ''} ${meaningRevealed && quickMeaningsHidden ? 'revealed' : ''}`}
                    aria-pressed={quickMeaningsHidden ? meaningRevealed : undefined}
                    aria-label={meaningRevealed ? copy(lang, 'Meaning revealed', 'অর্থ দেখানো হচ্ছে') : copy(lang, 'Tap to reveal meaning', 'অর্থ দেখতে চাপ দিন')}
                    onClick={() => quickMeaningsHidden && setRevealedQuickMeaningId(meaningRevealed ? null : item.id)}
                  >
                    <span lang="bn">{item.meaningBn}</span>
                    {lang !== 'bn' && <span lang="en">{item.meaningEn}</span>}
                  </button>
                  <button type="button" className="quick-revision-audio" onClick={() => speakWord(item)} aria-label={copy(lang, `Listen to ${item.word}`, `${item.word} শুনুন`)} title={copy(lang, 'Listen', 'শুনুন')}><Volume2 size={17} /></button>
                </div>
              )
            })}
            {filtered.length === 0 && <div className="quick-revision-empty">{copy(lang, 'No words match the current filters.', 'বর্তমান ফিল্টারে কোনো শব্দ নেই।')}</div>}
          </div>
          {visibleFiltered.length < filtered.length && <div className="vocab-load-more"><span>{copy(lang, `Showing ${visibleFiltered.length} of ${filtered.length} words`, `${filtered.length}টির মধ্যে ${visibleFiltered.length}টি শব্দ দেখানো হচ্ছে`)}</span><button type="button" className="secondary-button" onClick={() => setVisibleItemCount((count) => count + vocabularyPageSize)}>{copy(lang, 'Show 60 more', 'আরও ৬০টি দেখান')} <ChevronRight size={15} /></button></div>}
        </section>}
      </section>
      <aside className="vocab-tip"><span className="tip-mark">✳</span><p><strong>{copy(lang, 'A little tip', 'একটি ছোট পরামর্শ')}</strong> {copy(lang, 'Say the article together with every noun — learn “die Wohnung”, not just “Wohnung”.', 'বিশেষ্যের সঙ্গে আর্টিকেলটিও বলুন — শুধু “Wohnung” নয়, শিখুন “die Wohnung”.')}</p><span className="tip-foot">{copy(lang, 'CONSISTENCY > CRAMMING', 'নিয়মিত অনুশীলন > একসাথে মুখস্থ')}</span></aside>
    </main>
  )
}

