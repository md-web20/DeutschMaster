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
  errorMessage?: string
}

export const VOICE_MODE_STORAGE_KEY = 'deutschmaster.voiceMode.v1'

let activeSequence = 0
let pauseTimer: number | undefined
let audioTimeoutTimer: number | undefined
let activeAudio: HTMLAudioElement | undefined

function speechRate(speed: SpeechSpeed): number {
  if (speed === 'slow') return 0.72
  if (speed === 'listeningSlow') return 0.75
  return 1
}

function getSpeechSynthesis(): SpeechSynthesis | undefined {
  return 'speechSynthesis' in window ? window.speechSynthesis : undefined
}

function cleanBengaliText(text: string): string {
  return text.normalize('NFC')
    .replace(/\//gu, ' ')
    .replace(/[()]/gu, ' ')
    .replace(/\[/gu, ' ')
    .replace(/\]/gu, ' ')
    .replace(/[{}]/gu, ' ')
    .replace(/[A-Za-z]+(?:['’-][A-Za-z]+)*/gu, ' ')
    .replace(/[^\u0980-\u09FF\u0964\u0965\s]/gu, ' ')
    .replace(/\s+/gu, ' ')
    .trim()
}

function bengaliSpeechStep(text: string): SpeechStep {
  const synthesis = getSpeechSynthesis()
  const voice = synthesis?.getVoices().find((candidate) =>
    /^bn(?:-|$)/i.test(candidate.lang) || /bangla|bengali/i.test(candidate.name),
  )
  if (voice) return { text, lang: voice.lang, rate: 1, voice }

  const cleanText = cleanBengaliText(text)
  if (!cleanText) {
    return {
      text: '',
      lang: 'bn-BD',
      rate: 1,
      errorMessage: 'No Bengali text is available to speak.',
    }
  }
  const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=bn&client=tw-ob&q=${encodeURIComponent(cleanText)}`
  return { text: cleanText, lang: 'bn-BD', rate: 1, audioUrl: url }
}

function cancelCurrentSequence(): void {
  activeSequence += 1
  if (pauseTimer !== undefined) {
    window.clearTimeout(pauseTimer)
    pauseTimer = undefined
  }
  if (audioTimeoutTimer !== undefined) {
    window.clearTimeout(audioTimeoutTimer)
    audioTimeoutTimer = undefined
  }
  if (activeAudio) {
    activeAudio.onended = null
    activeAudio.onerror = null
    activeAudio.onabort = null
    activeAudio.pause()
    activeAudio = undefined
  }
  getSpeechSynthesis()?.cancel()
}

function startSequence(
  steps: SpeechStep[],
  onComplete?: () => void,
  onError?: (message: string) => void,
  pauseMs = 250,
): void {
  cancelCurrentSequence()
  const sequenceId = activeSequence
  const synthesis = getSpeechSynthesis()

  function fail(message: string): void {
    if (sequenceId !== activeSequence) return
    activeSequence += 1
    onError?.(message)
  }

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

    if (step.errorMessage) {
      fail(step.errorMessage)
      return
    }

    if (step.audioUrl) {
      let audio: HTMLAudioElement
      try {
        audio = new Audio(step.audioUrl)
      } catch {
        fail('Bengali audio could not be initialized.')
        return
      }
      activeAudio = audio
      const playback = new Promise<void>((resolve, reject) => {
        audio.onended = () => resolve()
        audio.onerror = () => reject(new Error('Bengali audio could not be played.'))
        audio.onabort = () => reject(new Error('Bengali audio playback was interrupted.'))
        const timeoutMs = Math.min(180_000, Math.max(15_000, step.text.length * 650))
        audioTimeoutTimer = window.setTimeout(
          () => reject(new Error('Bengali audio playback timed out before it finished.')),
          timeoutMs,
        )
        audio.play().catch(reject)
      })
      void playback.then(() => {
        if (sequenceId !== activeSequence) return
        if (audioTimeoutTimer !== undefined) {
          window.clearTimeout(audioTimeoutTimer)
          audioTimeoutTimer = undefined
        }
        audio.onended = null
        audio.onerror = null
        audio.onabort = null
        activeAudio = undefined
        advance()
      }).catch((error: unknown) => {
        if (sequenceId !== activeSequence) return
        if (audioTimeoutTimer !== undefined) {
          window.clearTimeout(audioTimeoutTimer)
          audioTimeoutTimer = undefined
        }
        audio.onended = null
        audio.onerror = null
        audio.onabort = null
        audio.pause()
        activeAudio = undefined
        fail(error instanceof Error ? error.message : 'Bengali audio could not be played.')
      })
      return
    }

    if (!synthesis) {
      fail('Speech synthesis is not available in this browser.')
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
      fail('Speech playback could not continue.')
    }
    try {
      synthesis.speak(utterance)
    } catch {
      fail('Speech playback could not start.')
    }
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

export function speakText(
  text: string,
  lang: 'de' | 'en' | 'bn',
  onComplete?: () => void,
  onNotice?: (message: string) => void,
): void {
  const step = lang === 'bn'
    ? bengaliSpeechStep(text)
    : { text, lang: lang === 'de' ? 'de-DE' : 'en-US', rate: 1 }
  startSequence([step], onComplete, (message) => {
    if (onNotice) onNotice(message)
    else console.error(message)
  }, 0)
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
    if (text.bn) steps.push(bengaliSpeechStep(text.bn))
  }

  startSequence(steps, onComplete, (message) => {
    if (onNotice) onNotice(message)
    else console.error(message)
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
