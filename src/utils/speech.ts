export type SpeechSpeed = 'normal' | 'slow' | 'listeningSlow'
export type VoiceMode = 'de' | 'de-en' | 'de-bn' | 'de-en-bn'

export type MultilingualSpeechText = {
  de: string
  en?: string
  bn?: string
}

export type RecognitionAlternative = { transcript: string }
export type RecognitionResult = ArrayLike<RecognitionAlternative>
export type RecognitionEvent = {
  resultIndex: number
  results: ArrayLike<RecognitionResult>
}
export type RecognitionErrorEvent = { error: string }

export type GermanSpeechRecognition = {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  onresult: ((event: RecognitionEvent) => void) | null
  onerror: ((event: RecognitionErrorEvent) => void) | null
  onend: (() => void) | null
  start(): void
  stop(): void
  abort(): void
}

type RecognitionConstructor = new () => GermanSpeechRecognition
type SpeechRecognitionWindow = Window & {
  SpeechRecognition?: RecognitionConstructor
  webkitSpeechRecognition?: RecognitionConstructor
}

type SpeechStep = {
  text: string
  lang: string
  rate: number
  pitch?: number
  voice?: SpeechSynthesisVoice
  audioUrl?: string
}

export const VOICE_MODE_STORAGE_KEY = 'deutschmaster.voiceMode.v1'

let activeSequence = 0
let pauseTimer: number | undefined
let activeAudio: HTMLAudioElement | undefined

function speechRate(speed: SpeechSpeed): number {
  if (speed === 'slow') return 0.72
  if (speed === 'listeningSlow') return 0.75
  return 1
}

function getSpeechSynthesis(): SpeechSynthesis {
  if (!('speechSynthesis' in window)) {
    throw new Error('Speech synthesis is not available in this browser.')
  }
  return window.speechSynthesis
}

function cancelCurrentSequence(): void {
  activeSequence += 1
  if (pauseTimer !== undefined) {
    window.clearTimeout(pauseTimer)
    pauseTimer = undefined
  }
  if (activeAudio) {
    activeAudio.onended = null
    activeAudio.onerror = null
    activeAudio.pause()
    activeAudio = undefined
  }
  getSpeechSynthesis().cancel()
}

function startSequence(
  steps: SpeechStep[],
  onComplete?: () => void,
  onError?: () => void,
  pauseMs = 250,
): void {
  cancelCurrentSequence()
  const sequenceId = activeSequence
  const synthesis = getSpeechSynthesis()

  function playStep(index: number): void {
    if (sequenceId !== activeSequence) return
    const step = steps[index]
    if (!step) {
      onComplete?.()
      return
    }

    const advance = () => {
      if (sequenceId !== activeSequence) return
      if (index === steps.length - 1) {
        onComplete?.()
        return
      }
      pauseTimer = window.setTimeout(() => {
        pauseTimer = undefined
        playStep(index + 1)
      }, pauseMs)
    }

    if (step.audioUrl) {
      const audio = new Audio(step.audioUrl)
      activeAudio = audio
      const playback = new Promise<void>((resolve, reject) => {
        audio.onended = () => resolve()
        audio.onerror = () => reject(new Error('Bengali audio could not be played.'))
        audio.play().catch(reject)
      })
      void playback.then(() => {
        if (sequenceId !== activeSequence) return
        activeAudio = undefined
        advance()
      }).catch(() => {
        if (sequenceId !== activeSequence) return
        activeAudio = undefined
        activeSequence += 1
        onError?.()
        onComplete?.()
      })
      return
    }

    const utterance = new SpeechSynthesisUtterance(step.text)
    utterance.lang = step.lang
    utterance.rate = step.rate
    if (step.pitch !== undefined) utterance.pitch = step.pitch
    if (step.voice) utterance.voice = step.voice
    utterance.onend = () => {
      if (sequenceId !== activeSequence) return
      advance()
    }
    utterance.onerror = () => {
      if (sequenceId !== activeSequence) return
      activeSequence += 1
      onError?.()
      onComplete?.()
    }
    synthesis.speak(utterance)
  }

  playStep(0)
}

export function isVoiceMode(value: string | null): value is VoiceMode {
  return value === 'de' || value === 'de-en' || value === 'de-bn' || value === 'de-en-bn'
}

export function loadVoiceMode(): VoiceMode {
  const saved = window.localStorage.getItem(VOICE_MODE_STORAGE_KEY)
  return isVoiceMode(saved) ? saved : 'de'
}

export function saveVoiceMode(mode: VoiceMode): void {
  window.localStorage.setItem(VOICE_MODE_STORAGE_KEY, mode)
}

export function createGermanSpeechRecognition(): GermanSpeechRecognition | null {
  const speechWindow = window as SpeechRecognitionWindow
  const Recognition = speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition
  return Recognition ? new Recognition() : null
}

export function stopSpeech(): void {
  cancelCurrentSequence()
}

export function speakGerman(text: string, speed: SpeechSpeed = 'normal'): void {
  startSequence([{ text, lang: 'de-DE', rate: speechRate(speed) }], undefined, undefined, 0)
}

export function speakMultilingual(
  text: MultilingualSpeechText,
  mode: VoiceMode,
  speed: SpeechSpeed = 'normal',
  onNotice?: (message: string) => void,
  onComplete?: () => void,
  pauseMs = 250,
): void {
  const steps: SpeechStep[] = [{ text: text.de, lang: 'de-DE', rate: speechRate(speed) }]

  if (mode === 'de-en' || mode === 'de-en-bn') {
    if (text.en) steps.push({ text: text.en, lang: 'en-US', rate: 1 })
  }

  if (mode === 'de-bn' || mode === 'de-en-bn') {
    if (text.bn) {
      const banglaVoice = getSpeechSynthesis().getVoices().find((voice) =>
        /^bn-(?:BD|IN)$/i.test(voice.lang) || /bangla|bengali/i.test(voice.name),
      )
      if (banglaVoice) {
        steps.push({ text: text.bn, lang: banglaVoice.lang, rate: 1, voice: banglaVoice })
      } else {
        const cleanBanglaText = text.bn.normalize('NFC').replace(/\s+/g, ' ').trim()
        const audioUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=bn&client=tw-ob&q=${encodeURIComponent(cleanBanglaText)}`
        steps.push({ text: cleanBanglaText, lang: 'bn-BD', rate: 1, audioUrl })
      }
    }
  }

  startSequence(steps, onComplete, () => {
    onNotice?.('Speech playback could not continue. Check that your browser has speech voices enabled.')
  }, pauseMs)
}

export type DialogueLine = { speaker: string; text: string }

export function speakDialogue(lines: Array<string | DialogueLine>, speed: SpeechSpeed = 'normal', onComplete?: () => void): void {
  const speakerPitch: Record<string, number> = { a: 0.95, b: 1.12, moderator: 1, gast: 1.12 }
  startSequence(lines.map((line) => {
    if (typeof line === 'string') return { text: line, lang: 'de-DE', rate: speechRate(speed), pitch: 1 }
    return {
      text: line.text,
      lang: 'de-DE',
      rate: speechRate(speed),
      pitch: speakerPitch[line.speaker.toLocaleLowerCase()] ?? 1,
    }
  }), onComplete)
}
