import { BookOpen, BriefcaseBusiness, Flame, GraduationCap, LayoutDashboard, Languages, Sparkles } from 'lucide-react'
import type { UiLang } from '../types/app'

export type AppTab =
  | 'Dashboard'
  | 'Vocabulary'
  | 'Grammar'
  | 'Lesen'
  | 'Hören'
  | 'Schreiben'
  | 'Sprechen'
  | 'Modelltest'
  | 'IT & Karriere'

type NavbarProps = {
  lang: UiLang
  onLangChange: (lang: UiLang) => void
  activeTab: AppTab
  onTabChange: (tab: AppTab) => void
  xp: number
  streak: number
}

const tabs: AppTab[] = ['Dashboard', 'Vocabulary', 'Grammar', 'Lesen', 'Hören', 'Schreiben', 'Sprechen', 'Modelltest', 'IT & Karriere']

const labels: Record<AppTab, { en: string; bn: string }> = {
  Dashboard: { en: 'Dashboard', bn: 'ড্যাশবোর্ড' },
  Vocabulary: { en: 'Vocabulary', bn: 'শব্দভাণ্ডার' },
  Grammar: { en: 'Grammar', bn: 'ব্যাকরণ' },
  Lesen: { en: 'Lesen', bn: 'পড়া' },
  Hören: { en: 'Hören', bn: 'শোনা' },
  Schreiben: { en: 'Schreiben', bn: 'লেখা' },
  Sprechen: { en: 'Sprechen', bn: 'কথা বলা' },
  Modelltest: { en: 'Modelltest', bn: 'মডেল পরীক্ষা' },
  'IT & Karriere': { en: 'IT & Karriere', bn: 'আইটি ও ক্যারিয়ার' },
}

const tabIcons = [LayoutDashboard, BookOpen, GraduationCap, BookOpen, BookOpen, BookOpen, BookOpen, GraduationCap, BriefcaseBusiness]
const studyStart = new Date(2026, 11, 7)
const examMonth = new Date(2027, 2, 1)

function daysUntil(date: Date): number {
  return Math.max(0, Math.ceil((date.getTime() - new Date().setHours(0, 0, 0, 0)) / 86_400_000))
}

function bilingual(lang: UiLang, en: string, bn: string): string {
  return lang === 'en' ? en : bn
}

export function Navbar({ lang, onLangChange, activeTab, onTabChange, xp, streak }: NavbarProps) {
  return (
    <header className="topbar">
      <div className="topbar-main">
        <button className="brand" type="button" onClick={() => onTabChange('Dashboard')} aria-label={bilingual(lang, 'DeutschMaster dashboard', 'DeutschMaster ড্যাশবোর্ড')}>
          <span className="brand-mark"><span>DE</span></span>
          <span className="brand-copy"><strong>deutsch<span>master</span></strong><small>DEIN WEG ZUM B1</small></span>
        </button>
        <div className="countdown-group">
          <div className="countdown-pill"><span className="countdown-icon">✦</span><span>{bilingual(lang, 'B1 starts', 'B1 শুরু')} <strong>{daysUntil(studyStart)}d</strong></span></div>
          <div className="countdown-pill exam"><span className="countdown-icon">◷</span><span>{bilingual(lang, 'B1 exam month', 'B1 পরীক্ষার মাস')} <strong>{daysUntil(examMonth)}d</strong></span></div>
        </div>
        <div className="topbar-stats">
          <span className="stat-chip xp-chip"><Sparkles size={15} />{xp} XP</span>
          <span className="stat-chip streak-chip"><Flame size={15} />{streak} <span>{lang === 'en' ? 'day streak' : 'দিন'}</span></span>
          <div className="lang-toggle" aria-label={bilingual(lang, 'Interface language', 'ইন্টারফেসের ভাষা')}>
            <Languages size={15} />
            {(['bn', 'en', 'both'] as const).map((option) => (
              <button key={option} type="button" className={lang === option ? 'selected' : ''} onClick={() => onLangChange(option)}>
                {option === 'bn' ? 'বাংলা' : option === 'en' ? 'EN' : lang === 'en' ? 'Both' : 'উভয়'}
              </button>
            ))}
          </div>
        </div>
      </div>
      <nav className="main-nav" aria-label={bilingual(lang, 'Main navigation', 'প্রধান নেভিগেশন')}>
        {tabs.map((tab, index) => {
          const Icon = tabIcons[index]
          return (
            <button type="button" key={tab} onClick={() => onTabChange(tab)} className={`nav-link ${activeTab === tab ? 'active' : ''}`}>
              <Icon size={16} strokeWidth={1.9} />
              <span>{bilingual(lang, labels[tab].en, labels[tab].bn)}</span>
              {tab === 'Vocabulary' && <span className="nav-new">{lang === 'en' ? 'PRIORITY' : 'অগ্রাধিকার'}</span>}
            </button>
          )
        })}
      </nav>
    </header>
  )
}
