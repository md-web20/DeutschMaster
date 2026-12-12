import type { Level } from './app'

export type GrammarCategory =
  | 'Satzbau & Syntax'           // বাক্য গঠন ও সংযোগ
  | 'Verben & Tempora'           // ক্রিয়া ও কাল
  | 'Nomen, Artikel & Kasus'     // কারক, বিশেষ্য ও লিঙ্গ
  | 'Modalität & Konjunktiv'     // মোডাল ভার্ব ও কনজাঙ্কটিভ-২
  | 'Passiv'                     // কর্মবাচ্য
  | 'Adjektive & Deklination'    // বিশেষণ ও রূপান্তর
  | 'Präpositionen'              // প্রিপোজিশন ও কেস
  | 'Relativsätze & Pronomen'    // সম্পর্কসূচক বাক্য ও প্রোনাউন

export type GrammarTable = {
  title: string
  headers: string[]
  rows: string[][]
}

export type GrammarExample = {
  german: string
  pronunciationBn: string
  meaningEn: string
  meaningBn: string
  kind?: 'affirmative' | 'negative' | 'yesNoQuestion' | 'wQuestion'
  noteBn?: string
  positionGrid?: { pos1: string; pos2: string; pos3: string; ende: string }
}

export type GrammarExercise = {
  id: string
  type: 'fillBlank' | 'transform' | 'wordOrder'
  promptBn: string
  promptDe: string
  choices?: string[]
  tokens?: string[]
  answer: string
  explanationBn: string
  explanationEn: string
}

export type GrammarRule = {
  id: string
  level: Level
  chapter: string
  category: GrammarCategory
  titleDe: string
  titleBn: string
  titleEn: string
  formula: string                 // মূল সূত্র / গাণিতিক গঠন
  explanationBn: string          // বাংলায় বিস্তারিত নিয়ম
  explanationEn: string          // ইংরেজিতে প্রাতিষ্ঠানিক নিয়ম
  tables?: GrammarTable[]        // পূর্ণাঙ্গ কনজুগেশন/ডেক্লিনেশন ছক
  rulesBreakdownBn: string[]     // পয়েন্ট আকারে নিয়মের গভীরে ঢোকা
  examTrapsBn: string[]          // Goethe পরীক্ষায় যেখানে নম্বর কাটা যায়
  examples: GrammarExample[]     // প্রচুর বাস্তব উদাহরণ
  exercises?: GrammarExercise[]
  fillBlank?: {
    prompt: string
    choices: string[]
    answer: string
    explanationBn: string
    explanationEn: string
  }
  wordOrder?: {
    tokens: string[]
    answer: string[]
    explanationBn: string
    explanationEn: string
  }
}