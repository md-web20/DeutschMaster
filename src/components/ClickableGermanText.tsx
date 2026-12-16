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
  focusKeywords?: string[]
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

function evidenceSentenceRange(text: string, snippet: string): { start: number; end: number } | null {
  const snippetStart = text.indexOf(snippet)
  if (snippetStart < 0 || !snippet) return null

  let start = snippetStart
  while (start > 0 && !/[.!?\n]/u.test(text[start - 1])) start -= 1
  while (start < snippetStart && /\s/u.test(text[start])) start += 1

  let end = snippetStart + snippet.length
  if (end === 0 || !/[.!?\n]/u.test(text[end - 1] ?? '')) {
    while (end < text.length && !/[.!?\n]/u.test(text[end])) end += 1
    if (end < text.length && /[.!?]/u.test(text[end])) end += 1
  }

  return { start, end }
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
  focusKeywords,
  pencilMode = false,
  clearMarksKey = 0,
  onSaveWord,
  savedWordIds,
}: ClickableGermanTextProps) {
  const [selected, setSelected] = useState<{ word: string; entry: GlossaryEntry; text: string } | null>(null)
  const [markState, setMarkState] = useState<{ clearKey: number; text: string; words: Set<number> }>(() => ({ clearKey: clearMarksKey, text, words: new Set() }))
  const passageRef = useRef<HTMLDivElement>(null)
  const evidenceWordRef = useRef<HTMLButtonElement>(null)
  const markedWords = markState.clearKey === clearMarksKey && markState.text === text ? markState.words : new Set<number>()

  useEffect(() => {
    if (focusSnippet) (evidenceWordRef.current ?? passageRef.current)?.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' })
  }, [focusKeywords, focusSnippet])

  const tokens = useMemo(() => {
    const activeSentence = focusKeywords === undefined || !focusSnippet
      ? null
      : evidenceSentenceRange(text, focusSnippet)
    const ranges = [...highlightSentences, ...(focusSnippet && focusKeywords === undefined ? [focusSnippet] : [])]
      .map((sentence) => {
        const start = text.indexOf(sentence)
        return start < 0 ? null : { start, end: start + sentence.length }
      })
      .filter((range): range is { start: number; end: number } => range !== null)
    const matches = [...text.matchAll(/[\p{L}][\p{L}\p{M}'’-]*|\s+|[^\s\p{L}]+/gu)]
    const sentenceWords = matches
      .filter((match) => {
        const start = match.index
        const end = start + match[0].length
        return activeSentence !== null
          && start < activeSentence.end
          && end > activeSentence.start
          && /\p{L}/u.test(match[0])
      })
      .map((match) => normalizeWord(match[0]))
    const sentenceWordSet = new Set(sentenceWords)
    const keywordSet = new Set((focusKeywords ?? [])
      .map(normalizeWord)
      .filter((word, index, words) => sentenceWordSet.has(word) && words.indexOf(word) === index)
      .slice(0, 4))

    return matches.map((match, index) => {
      const piece = match[0]
      const start = match.index
      const end = start + piece.length
      const isWord = /\p{L}/u.test(piece)
      const isHighlighted = ranges.some((range) => start < range.end && end > range.start)
      const isWithinEvidenceSentence = activeSentence !== null && start < activeSentence.end && end > activeSentence.start
      const isEvidenceKeyword = isWord && isWithinEvidenceSentence && keywordSet.has(normalizeWord(piece))
      return { piece, index, isWord, isHighlighted, isEvidenceKeyword, isWithinEvidenceSentence }
    })
  }, [focusKeywords, focusSnippet, highlightSentences, text])

  function selectWord(word: string) {
    const key = normalizeWord(word)
    const entry = glossary[key] ?? {
      word,
      meaningEn: 'Meaning not yet added to this passage glossary',
      meaningBn: 'এই পাঠের শব্দতালিকায় অর্থটি এখনো যোগ করা হয়নি',
    }
    setSelected({ word, entry, text })
  }

  const activeSelection = selected?.text === text ? selected : null
  const selectedItem = activeSelection ? savedItem(activeSelection.word, activeSelection.entry, text) : null
  const alreadySaved = selectedItem ? savedWordIds?.has(selectedItem.id) ?? false : false
  const evidenceTargetIndex = tokens.find((token) => token.isEvidenceKeyword)?.index
    ?? tokens.find((token) => token.isWithinEvidenceSentence && token.isWord)?.index
  const tokenSegments: { isEvidenceSentence: boolean; tokens: (typeof tokens)[number][] }[] = []
  for (const token of tokens) {
    const previous = tokenSegments[tokenSegments.length - 1]
    if (previous?.isEvidenceSentence === token.isWithinEvidenceSentence) {
      previous.tokens.push(token)
    } else {
      tokenSegments.push({ isEvidenceSentence: token.isWithinEvidenceSentence, tokens: [token] })
    }
  }

  function toggleMark(index: number) {
    const next = new Set(markedWords)
    if (next.has(index)) next.delete(index)
    else next.add(index)
    setMarkState({ clearKey: clearMarksKey, text, words: next })
  }

  function renderToken({ piece, index, isWord, isHighlighted, isEvidenceKeyword }: (typeof tokens)[number]) {
    return isWord ? (
      <button
        type="button"
        key={`${index}-${piece}`}
        ref={index === evidenceTargetIndex ? evidenceWordRef : undefined}
        className={`passage-word ${isHighlighted ? 'evidence-highlight' : ''} ${isEvidenceKeyword ? 'evidence-keyword-highlight' : ''} ${markedWords.has(index) ? 'pencil-mark' : ''}`}
        onClick={() => {
          if (pencilMode) {
            setSelected(null)
            toggleMark(index)
          } else {
            selectWord(piece)
          }
        }}
        aria-label={pencilMode ? `Highlight ${piece}` : `Look up ${piece}`}
        aria-pressed={pencilMode ? markedWords.has(index) : undefined}
      >
        {piece}
      </button>
    ) : (
      <span key={`${index}-${piece}`} className={isHighlighted ? 'passage-punctuation evidence-highlight' : 'passage-punctuation'}>{piece}</span>
    )
  }

  return (
    <div className="clickable-reading">
      <div ref={passageRef} className="clickable-passage" aria-label={bilingual(lang, 'German passage', 'জার্মান অনুচ্ছেদ')}>
        {tokenSegments.map((segment, segmentIndex) => segment.isEvidenceSentence
          ? <span className="active-evidence-sentence" key={`evidence-${segmentIndex}`}>{segment.tokens.map(renderToken)}</span>
          : segment.tokens.map(renderToken))}
      </div>
      {activeSelection && selectedItem && !pencilMode && (
        <aside className="word-lookup" aria-live="polite">
          <div className="lookup-copy">
            <span className="lookup-word">
              {activeSelection.entry.article && <span className={`article-badge lookup-article-badge ${articleColorClass(activeSelection.entry.article)}`}>{activeSelection.entry.article}</span>}
              {activeSelection.entry.word || activeSelection.word}
            </span>
            <span className="lookup-meaning">{learningText(lang, activeSelection.entry.meaningEn, activeSelection.entry.meaningBn)}</span>
          </div>
          <button type="button" className="lookup-audio" onClick={() => speakGerman(activeSelection.word)} aria-label={`Pronounce ${activeSelection.word}`}>
            <Volume2 size={15} />
          </button>
          {onSaveWord && (
            <button type="button" className={`lookup-save ${alreadySaved ? 'saved' : ''}`} onClick={() => onSaveWord(savedItem(activeSelection.word, activeSelection.entry, exampleSentence(text, activeSelection.word)))} disabled={alreadySaved}>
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
