import { Component, lazy, Suspense, useEffect, useMemo, useState } from 'react'
import type { ErrorInfo, ReactNode } from 'react'
import { Dashboard } from './components/Dashboard'
import { GrammarSection } from './components/GrammarSection'
import { HoerenSection } from './components/HoerenSection'
import { LesenSection } from './components/LesenSection'
import { ModelltestSection } from './components/ModelltestSection'
import { Navbar } from './components/Navbar'
import type { AppTab } from './components/Navbar'
import { SchreibenSection } from './components/SchreibenSection'
import { SprechenSection } from './components/SprechenSection'
import { VocabSection } from './components/VocabSection'
import { vocab } from './data/vocab'
import type { UiLang, UserProgress } from './types/app'
import { loadUiLang, progressStorage, saveUiLang } from './utils/storage'

const ITCareerSection = lazy(() => import('./components/ITCareerSection').then((module) => ({ default: module.ITCareerSection })))
const SatzbauStudioSection = lazy(() => import('./components/SatzbauStudioSection').then((module) => ({ default: module.SatzbauStudioSection })))

type SectionErrorBoundaryProps = {
  children: ReactNode
  lang: UiLang
}

type SectionErrorBoundaryState = {
  hasError: boolean
}

class SectionErrorBoundary extends Component<SectionErrorBoundaryProps, SectionErrorBoundaryState> {
  state: SectionErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): SectionErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('A learning section failed to render.', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      const message = this.props.lang === 'en'
        ? 'This section could not be displayed. Try another section or reload the page.'
        : this.props.lang === 'bn'
          ? 'এই অংশটি দেখানো যাচ্ছে না। অন্য অংশে যান অথবা পৃষ্ঠাটি আবার লোড করুন।'
          : 'This section could not be displayed · এই অংশটি দেখানো যাচ্ছে না।'
      return <main className="page-wrap" role="alert">{message}</main>
    }

    return this.props.children
  }
}

function App() {
  const [lang, setLang] = useState<UiLang>(loadUiLang)
  const [activeTab, setActiveTab] = useState<AppTab>('Dashboard')
  const [progress, setProgress] = useState<UserProgress>(() => progressStorage.load())
  const learningVocabulary = useMemo(() => {
    const savedIds = new Set(vocab.map((item) => item.id))
    return [...vocab, ...progress.customSavedWords.filter((item) => !savedIds.has(item.id))]
  }, [progress.customSavedWords])

  useEffect(() => {
    progressStorage.save(progress)
  }, [progress])

  function changeLanguage(nextLang: UiLang) {
    saveUiLang(nextLang)
    setLang(nextLang)
  }

  return (
    <div className="app-shell">
      <Navbar
        lang={lang}
        onLangChange={changeLanguage}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        xp={progress.xp}
        streak={progress.dailyStreak}
      />
      <div className="app-content">
        <SectionErrorBoundary key={activeTab} lang={lang}>
          {activeTab === 'Dashboard' ? (
            <Dashboard lang={lang} progress={progress} vocabulary={learningVocabulary} onNavigate={setActiveTab} />
          ) : activeTab === 'Vocabulary' ? (
            <VocabSection lang={lang} progress={progress} vocabulary={learningVocabulary} onProgressChange={setProgress} />
          ) : activeTab === 'Grammar' ? (
            <GrammarSection lang={lang} progress={progress} onProgressChange={setProgress} />
          ) : activeTab === 'Lesen' ? (
            <LesenSection lang={lang} progress={progress} onProgressChange={setProgress} />
          ) : activeTab === 'Hören' ? (
            <HoerenSection lang={lang} progress={progress} onProgressChange={setProgress} />
          ) : activeTab === 'Schreiben' ? (
            <SchreibenSection lang={lang} progress={progress} onProgressChange={setProgress} />
          ) : activeTab === 'Sprechen' ? (
            <SprechenSection lang={lang} progress={progress} onProgressChange={setProgress} />
          ) : activeTab === 'IT & Karriere' ? (
            <Suspense fallback={<main className="page-wrap">{lang === 'en' ? 'Loading IT & Career…' : 'লোড হচ্ছে…'}</main>}>
              <ITCareerSection lang={lang} />
            </Suspense>
          ) : activeTab === 'Satzbau-Studio' ? (
            <Suspense fallback={<main className="page-wrap">{lang === 'en' ? 'Loading Tutor Lab…' : 'বাক্য ল্যাব লোড হচ্ছে…'}</main>}>
              <SatzbauStudioSection lang={lang} progress={progress} onProgressChange={setProgress} />
            </Suspense>
          ) : null}
        </SectionErrorBoundary>
        <div hidden={activeTab !== 'Modelltest'}>
          <SectionErrorBoundary lang={lang}>
            <ModelltestSection lang={lang} progress={progress} onProgressChange={setProgress} />
          </SectionErrorBoundary>
        </div>
      </div>
    </div>
  )
}

export default App
