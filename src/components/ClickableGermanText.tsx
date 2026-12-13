import { useEffect, useMemo, useRef, useState } from 'react'
import { BookmarkPlus, Check, Volume2, X } from 'lucide-react'
import type { UiLang, VocabItem } from '../types/app'
import type { GlossaryEntry } from '../types/modules'
import { speakGerman } from '../utils/speech'
import { learningText, uiText } from '../utils/language'
import { articleColorClass } from '../utils/vocab'

type ClickableGermanTextProps = {
  text: string
  glossary: Record<string, GlossaryEntry>
  lang: UiLang
  highlightSentences?: string[]
  focusSnippet?: string
  pencilMode?: boolean
  clearMarksKey?: number
  onSaveWord?: (item: VocabItem) => void
  savedWordIds?: ReadonlySet<string>
}

function bilingual(lang: UiLang, en: string, bn: string): string {
  return uiText(lang, en, bn)
}

function normalizeWord(word: string): string {
  return word.normalize('NFC').toLocaleLowerCase()
}

function exampleSentence(text: string, word: string): string {
  const startOfWord = text.toLocaleLowerCase().indexOf(word.toLocaleLowerCase())
  if (startOfWord < 0) return word

  const sentenceStart = Math.max(
    text.lastIndexOf('.', startOfWord),
    text.lastIndexOf('!', startOfWord),
    text.lastIndexOf('?', startOfWord),
    text.lastIndexOf('\n', startOfWord),
  ) + 1
  const sentenceEndings = ['.', '!', '?', '\n']
    .map((character) => text.indexOf(character, startOfWord))
    .filter((index) => index >= 0)
  const sentenceEnd = sentenceEndings.length ? Math.min(...sentenceEndings) + 1 : text.length
  return text.slice(sentenceStart, sentenceEnd).trim()
}

function savedItem(word: string, entry: GlossaryEntry, example: string): VocabItem {
  const cleanWord = entry.word || word
  const idWord = normalizeWord(cleanWord).replace(/[^\p{L}\p{N}]+/gu, '-')
  return {
    id: `reading-${idWord}`,
    level: 'B1',
    category: 'Alltag & Haus',
    word: cleanWord,
    article: entry.article ?? null,
    pluralOrForms: entry.pluralOrForms ?? 'From a reading passage',
    meaningBn: entry.meaningBn,
    meaningEn: entry.meaningEn,
    exampleDe: example,
    exampleBn: 'পাঠ থেকে সংরক্ষিত শব্দ',
    exampleEn: 'Word saved from a reading passage.',
  }
}

export function ClickableGermanText({
  text,
  glossary,
  lang,
  highlightSentences = [],
  focusSnippet,
  pencilMode = false,
  clearMarksKey = 0,
  onSaveWord,
  savedWordIds,
}: ClickableGermanTextProps) {
  const [selected, setSelected] = useState<{ word: string; entry: GlossaryEntry } | null>(null)
  const [markState, setMarkState] = useState<{ clearKey: number; words: Set<number> }>(() => ({ clearKey: clearMarksKey, words: new Set() }))
  const passageRef = useRef<HTMLDivElement>(null)
  const markedWords = markState.clearKey === clearMarksKey ? markState.words : new Set<number>()

  useEffect(() => {
    if (focusSnippet) passageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [focusSnippet])

  const tokens = useMemo(() => {
    const ranges = [...highlightSentences, ...(focusSnippet ? [focusSnippet] : [])]
      .map((sentence) => {
        const start = text.indexOf(sentence)
        return start < 0 ? null : { start, end: start + sentence.length }
      })
      .filter((range): range is { start: number; end: number } => range !== null)
    const matches = [...text.matchAll(/[\p{L}][\p{L}\p{M}'’-]*|\s+|[^\s\p{L}]+/gu)]

    return matches.map((match, index) => {
      const piece = match[0]
      const start = match.index
      const end = start + piece.length
      const isWord = /\p{L}/u.test(piece)
      const isHighlighted = ranges.some((range) => start < range.end && end > range.start)
      return { piece, index, start, isWord, isHighlighted }
    })
  }, [focusSnippet, highlightSentences, text])

  function selectWord(word: string) {
    const key = normalizeWord(word)
    const entry = glossary[key] ?? {
      word,
      meaningEn: 'Meaning not yet added to this passage glossary',
      meaningBn: 'এই পাঠের শব্দতালিকায় অর্থটি এখনো যোগ করা হয়নি',
    }
    setSelected({ word, entry })
  }

  const selectedItem = selected ? savedItem(selected.word, selected.entry, text) : null
  const alreadySaved = selectedItem ? savedWordIds?.has(selectedItem.id) ?? false : false
  function toggleMark(index: number) {
    const next = new Set(markedWords)
    if (next.has(index)) next.delete(index)
    else next.add(index)
    setMarkState({ clearKey: clearMarksKey, words: next })
  }

  return (
    <div className="clickable-reading">
      <div ref={passageRef} className="clickable-passage" aria-label={bilingual(lang, 'German passage', 'জার্মান অনুচ্ছেদ')}>
        {tokens.map(({ piece, index, isWord, isHighlighted }) => isWord ? (
          <button
            type="button"
            key={`${index}-${piece}`}
            className={`passage-word ${isHighlighted ? 'evidence-highlight' : ''} ${markedWords.has(index) ? 'bg-amber-200 rounded px-0.5' : ''}`}
            onClick={() => pencilMode ? toggleMark(index) : selectWord(piece)}
            aria-label={pencilMode ? `Highlight ${piece}` : `Look up ${piece}`}
          >
            {piece}
          </button>
        ) : (
          <span key={`${index}-${piece}`} className={isHighlighted ? 'passage-punctuation evidence-highlight' : 'passage-punctuation'}>{piece}</span>
        ))}
      </div>
      {selected && selectedItem && (
        <aside className="word-lookup" aria-live="polite">
          <div className="lookup-copy">
            <span className="lookup-word">
              {selected.entry.article && <span className={`article-badge lookup-article-badge ${articleColorClass(selected.entry.article)}`}>{selected.entry.article}</span>}
              {selected.entry.word || selected.word}
            </span>
            <span className="lookup-meaning">{learningText(lang, selected.entry.meaningEn, selected.entry.meaningBn)}</span>
          </div>
          <button type="button" className="lookup-audio" onClick={() => speakGerman(selected.word)} aria-label={`Pronounce ${selected.word}`}>
            <Volume2 size={15} />
          </button>
          {onSaveWord && (
            <button type="button" className={`lookup-save ${alreadySaved ? 'saved' : ''}`} onClick={() => onSaveWord(savedItem(selected.word, selected.entry, exampleSentence(text, selected.word)))} disabled={alreadySaved}>
              {alreadySaved ? <Check size={14} /> : <BookmarkPlus size={14} />}
              {alreadySaved ? bilingual(lang, 'Saved', 'সংরক্ষিত') : bilingual(lang, 'Save to My Review List', 'রিভিউ তালিকায় রাখুন')}
            </button>
          )}
          <button type="button" className="lookup-close" onClick={() => setSelected(null)} aria-label={bilingual(lang, 'Close word definition', 'শব্দের অর্থ বন্ধ করুন')}><X size={14} /></button>
        </aside>
      )}
    </div>
  )
}
