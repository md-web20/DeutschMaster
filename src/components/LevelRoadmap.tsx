import type { UiLang } from '../types/app'
import type { LearningLevel } from '../types/modules'

type LevelRoadmapProps = {
  lang: UiLang
  counts: Record<LearningLevel, number>
  progress?: Record<LearningLevel, number>
  compact?: boolean
}

const steps: { level: LearningLevel; en: string; bn: string; noteEn: string; noteBn: string }[] = [
  { level: 'A1', en: 'Foundation', bn: 'ভিত্তি', noteEn: 'Build everyday basics', noteBn: 'দৈনন্দিন ভিত্তি গড়ুন' },
  { level: 'A2', en: 'Bridge', bn: 'সেতু', noteEn: 'Connect ideas with confidence', noteBn: 'আত্মবিশ্বাসে ভাব যুক্ত করুন' },
  { level: 'B1', en: 'Goethe exam target', bn: 'গ্যেটে পরীক্ষার লক্ষ্য', noteEn: 'Communicate independently', noteBn: 'স্বাধীনভাবে যোগাযোগ করুন' },
]

export function LevelRoadmap({ lang, counts, progress, compact = false }: LevelRoadmapProps) {
  return (
    <section className={`level-roadmap card ${compact ? 'compact' : ''}`}>
      <div className="level-roadmap-heading">
        <div>
          <span className="section-kicker">{lang === 'en' ? 'YOUR LEARNING PATH' : 'আপনার শেখার পথ'}</span>
          <h2>{lang === 'en' ? 'A1 → A2 → B1 Step-by-Step Path' : 'A1 → A2 → B1 ধারাবাহিক রোডম্যাপ'}</h2>
        </div>
        <span className="roadmap-spark">✦</span>
      </div>
      <div className="roadmap-steps">
        {steps.map((step, index) => (
          <div className={`roadmap-step roadmap-${step.level.toLowerCase()}`} key={step.level}>
            {index > 0 && <span className="roadmap-arrow" aria-hidden="true">→</span>}
            <div className="roadmap-step-content">
              <span className="roadmap-level">{step.level}</span>
              <div><strong>{lang === 'en' ? step.en : step.bn}</strong><small>{lang === 'en' ? step.noteEn : step.noteBn}</small></div>
              <span className="roadmap-count">{progress ? `${progress[step.level]}%` : counts[step.level]}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
