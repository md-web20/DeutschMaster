import type { UiLang } from '../types/app'
import type { LearningLevel } from '../types/modules'

export type LevelFilter = 'All' | LearningLevel

type LevelTabsProps = {
  lang: UiLang
  value: LevelFilter
  counts: Record<LevelFilter, number>
  onChange: (level: LevelFilter) => void
}

const levels: LevelFilter[] = ['All', 'A1', 'A2', 'B1']

export function LevelTabs({ lang, value, counts, onChange }: LevelTabsProps) {
  return (
    <nav className="learning-level-tabs" role="tablist" aria-label={lang === 'en' ? 'Filter by level' : 'স্তর অনুযায়ী বাছাই'}>
      {levels.map((level) => (
        <button
          type="button"
          role="tab"
          aria-selected={value === level}
          className={`learning-level-tab level-${level.toLowerCase()} ${value === level ? 'active' : ''}`}
          key={level}
          onClick={() => onChange(level)}
        >
          <span>{level === 'All' ? (lang === 'en' ? 'All' : 'সব') : level}</span>
          <small>{counts[level]}</small>
        </button>
      ))}
    </nav>
  )
}
