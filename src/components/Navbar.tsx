import { BookOpen, BriefcaseBusiness, Flame, GraduationCap, Headphones, Languages, LayoutDashboard, Mic2, MoreHorizontal, Sparkles, X } from 'lucide-react'
import { useEffect, useState } from 'react'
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
  | 'Satzbau-Studio'

type NavbarProps = {
  lang: UiLang
  onLangChange: (lang: UiLang) => void
  activeTab: AppTab
  onTabChange: (tab: AppTab) => void
  xp: number
  streak: number
}

const tabs: AppTab[] = ['Dashboard', 'Vocabulary', 'Grammar', 'Lesen', 'Hören', 'Schreiben', 'Sprechen', 'Modelltest', 'IT & Karriere', 'Satzbau-Studio']

const labels: Record<AppTab, { en: string; bn: string }> = {
  Dashboard: { en: 'Home', bn: 'হোম' },
  Vocabulary: { en: 'Vocab', bn: 'শব্দ' },
  Grammar: { en: 'Grammar', bn: 'ব্যাকরণ' },
  Lesen: { en: 'Reading', bn: 'পড়া' },
  Hören: { en: 'Listening', bn: 'শোনা' },
  Schreiben: { en: 'Writing', bn: 'লেখা' },
  Sprechen: { en: 'Speaking', bn: 'বলা' },
  Modelltest: { en: 'Mock Test', bn: 'পরীক্ষা' },
  'IT & Karriere': { en: 'IT & Career', bn: 'IT ক্যারিয়ার' },
  'Satzbau-Studio': { en: 'Tutor Lab', bn: 'বাক্য ল্যাব' },
}

const tabIcons: Record<AppTab, typeof LayoutDashboard> = {
  Dashboard: LayoutDashboard,
  Vocabulary: BookOpen,
  Grammar: GraduationCap,
  Lesen: BookOpen,
  Hören: Headphones,
  Schreiben: BookOpen,
  Sprechen: Mic2,
  Modelltest: GraduationCap,
  'IT & Karriere': BriefcaseBusiness,
  'Satzbau-Studio': Sparkles,
}
const mobileQuickTabs: AppTab[] = ['Vocabulary', 'Grammar', 'Lesen', 'Hören', 'Sprechen']
const mobileMenuTabs: AppTab[] = ['Dashboard', 'Schreiben', 'Satzbau-Studio', 'IT & Karriere', 'Modelltest']
const mobileLabels: Partial<Record<AppTab, { en: string; bn: string }>> = {
  Vocabulary: { en: 'Vocabulary', bn: 'শব্দভাণ্ডার' },
  Grammar: { en: 'Grammar', bn: 'ব্যাকরণ' },
  Lesen: { en: 'Reading', bn: 'পড়া' },
  Hören: { en: 'Listening', bn: 'শোনা' },
  Sprechen: { en: 'Speaking', bn: 'বলা' },
}
const studyStart = new Date(2026, 11, 7)
const examMonth = new Date(2027, 2, 1)

function daysUntil(date: Date): number {
  return Math.max(0, Math.ceil((date.getTime() - new Date().setHours(0, 0, 0, 0)) / 86_400_000))
}

function bilingual(lang: UiLang, en: string, bn: string): string {
  return lang === 'en' ? en : bn
}

export function Navbar({ lang, onLangChange, activeTab, onTabChange, xp, streak }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (!mobileMenuOpen) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false)
    }
    const closeOnDesktop = () => {
      if (window.innerWidth >= 1024) setMobileMenuOpen(false)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)
    window.addEventListener('resize', closeOnDesktop)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
      window.removeEventListener('resize', closeOnDesktop)
    }
  }, [mobileMenuOpen])

  function navigate(tab: AppTab) {
    setMobileMenuOpen(false)
    onTabChange(tab)
  }

  return (
    <header className="topbar">
      <div className="topbar-main">
        <button className="brand" type="button" onClick={() => navigate('Dashboard')} aria-label={bilingual(lang, 'DeutschMaster dashboard', 'DeutschMaster ড্যাশবোর্ড')}>
          <span className="brand-mark"><span>DE</span></span>
          <span className="brand-copy"><strong>deutsch<span>master</span></strong><small>{lang === 'en' ? 'YOUR PATH TO B1' : 'DEIN WEG ZUM B1'}</small></span>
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
                {option === 'bn' ? 'বাংলা' : option === 'en' ? 'EN' : <><span className="lang-label-desktop">{lang === 'en' ? 'Both' : 'উভয়'}</span><span className="lang-label-mobile">উভয়</span></>}
              </button>
            ))}
          </div>
        </div>
      </div>
      <nav className="main-nav" aria-label={bilingual(lang, 'Main navigation', 'প্রধান নেভিগেশন')}>
        {tabs.map((tab) => {
          const Icon = tabIcons[tab]
          return (
            <button type="button" key={tab} title={bilingual(lang, labels[tab].en, labels[tab].bn)} onClick={() => navigate(tab)} className={`nav-link ${activeTab === tab ? 'active' : ''}`}>
              <Icon size={16} strokeWidth={1.9} />
              <span>{bilingual(lang, labels[tab].en, labels[tab].bn)}</span>
              {tab === 'Vocabulary' && <span className="nav-new">{lang === 'en' ? 'PRIORITY' : 'অগ্রাধিকার'}</span>}
            </button>
          )
        })}
      </nav>
      <div className="mobile-menu-backdrop" hidden={!mobileMenuOpen} onClick={() => setMobileMenuOpen(false)} />
      {mobileMenuOpen && (
        <section className="mobile-menu-drawer" id="mobile-section-menu" role="dialog" aria-modal="true" aria-label={bilingual(lang, 'More sections', 'অন্যান্য অংশ')}>
          <div className="mobile-menu-heading">
            <strong>{bilingual(lang, 'More sections', 'অন্যান্য অংশ')}</strong>
            <button type="button" className="mobile-menu-close" onClick={() => setMobileMenuOpen(false)} aria-label={bilingual(lang, 'Close menu', 'মেনু বন্ধ করুন')}><X size={20} /></button>
          </div>
          <div className="mobile-menu-links">
            {mobileMenuTabs.map((tab) => {
              const Icon = tabIcons[tab]
              return <button type="button" key={tab} className={activeTab === tab ? 'active' : ''} onClick={() => navigate(tab)}><Icon size={18} /><span>{bilingual(lang, labels[tab].en, labels[tab].bn)}</span></button>
            })}
          </div>
        </section>
      )}
      <nav className="mobile-bottom-nav" aria-label={bilingual(lang, 'Main navigation', 'প্রধান নেভিগেশন')}>
        {mobileQuickTabs.map((tab) => {
          const Icon = tabIcons[tab]
          const label = mobileLabels[tab] ?? labels[tab]
          return <button type="button" key={tab} className={`mobile-nav-item ${activeTab === tab ? 'active' : ''}`} onClick={() => navigate(tab)} aria-current={activeTab === tab ? 'page' : undefined}>
            <Icon size={19} strokeWidth={2} /><span>{bilingual(lang, label.en, label.bn)}</span>
          </button>
        })}
        <button type="button" className={`mobile-nav-item ${mobileMenuOpen || mobileMenuTabs.includes(activeTab) ? 'active' : ''}`} onClick={() => setMobileMenuOpen((open) => !open)} aria-expanded={mobileMenuOpen} aria-controls="mobile-section-menu">
          <MoreHorizontal size={19} strokeWidth={2} /><span>{bilingual(lang, 'More', 'মেনু')}</span>
        </button>
      </nav>
    </header>
  )
}
