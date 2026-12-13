import { ArrowRight, BookOpen, Check, CircleHelp, Flame, Headphones, Mic2, PenLine, Sparkles, Target } from 'lucide-react'
import type { UiLang, UserProgress, VocabItem } from '../types/app'
import type { AppTab } from './Navbar'
import { LevelRoadmap } from './LevelRoadmap'

type DashboardProps = {
  lang: UiLang
  progress: UserProgress
  vocabulary: VocabItem[]
  onNavigate: (tab: AppTab) => void
}

const modules = [
  { key: 'vocab', en: 'Vocabulary', bn: 'শব্দভাণ্ডার', icon: BookOpen, color: 'violet', tab: 'Vocabulary' as const },
  { key: 'grammar', en: 'Grammar', bn: 'ব্যাকরণ', icon: CircleHelp, color: 'blue', tab: 'Grammar' as const },
  { key: 'lesen', en: 'Reading', bn: 'পড়া', icon: BookOpen, color: 'green', tab: 'Lesen' as const },
  { key: 'hoeren', en: 'Listening', bn: 'শোনা', icon: Headphones, color: 'amber', tab: 'Hören' as const },
  { key: 'schreiben', en: 'Writing', bn: 'লেখা', icon: PenLine, color: 'rose', tab: 'Schreiben' as const },
  { key: 'sprechen', en: 'Speaking', bn: 'কথা বলা', icon: Mic2, color: 'teal', tab: 'Sprechen' as const },
]

function copy(lang: UiLang, en: string, bn: string): string {
  return lang === 'en' ? en : bn
}

export function Dashboard({ lang, progress, vocabulary, onNavigate }: DashboardProps) {
  const mastered = vocabulary.filter((item) => progress.srs[item.id] === 'mastered').length
  const mastery = vocabulary.length ? Math.round((mastered / vocabulary.length) * 100) : 0
  const scoreEntries = modules.map((module) => ({ ...module, score: progress.moduleScores[module.key as keyof UserProgress['moduleScores']] }))
  const scoredModules = scoreEntries.filter((module) => module.score > 0)
  const weakest = [...scoredModules].sort((a, b) => a.score - b.score)[0] ?? scoreEntries[0]
  const hasScores = scoredModules.length > 0
  const goal = 10
  const goalProgress = Math.min(progress.dailyReviews, goal)
  const levelCounts = {
    A1: vocabulary.filter((item) => item.level === 'A1').length,
    A2: vocabulary.filter((item) => item.level === 'A2').length,
    B1: vocabulary.filter((item) => item.level === 'B1').length,
  }

  return (
    <main className="dashboard-page page-wrap">
      <section className="welcome-row">
        <div>
          <div className="eyebrow"><span className="eyebrow-dot" />{copy(lang, 'YOUR PERSONAL GERMAN STUDY SPACE', 'আপনার ব্যক্তিগত জার্মান শেখার জায়গা')}</div>
          <h1>{copy(lang, 'Hello, learner', 'শুভদিন, শিক্ষার্থী')} <span>✦</span></h1>
          <p className="welcome-subtitle">{copy(lang, 'Small steps every day. One confident B1 at a time.', 'প্রতিদিন একটু করে। আত্মবিশ্বাসী B1-এর পথে।')}</p>
        </div>
        <div className="study-date-card"><span className="date-icon">◷</span><div><small>{copy(lang, 'YOUR B1 JOURNEY', 'আপনার B1 যাত্রা')}</small><strong>07 <span>DEC</span> 2026</strong><em>{copy(lang, 'Study start date', 'শেখা শুরুর তারিখ')}</em></div></div>
      </section>

      <section className="dashboard-grid">
        <article className="card mastery-card">
          <div className="card-heading"><div><span className="section-kicker">{copy(lang, 'AT A GLANCE', 'এক নজরে')}</span><h2>{copy(lang, 'Your progress', 'আপনার অগ্রগতি')}</h2></div><div className="heading-icon purple"><Sparkles size={17} /></div></div>
          <div className="mastery-content">
            <div className="mastery-ring" style={{ background: `conic-gradient(#7961d4 ${mastery * 3.6}deg, #f0edf5 ${mastery * 3.6}deg)` }}><div><strong>{mastery}%</strong><span>{copy(lang, 'mastered', 'আয়ত্ত')}</span></div></div>
            <div className="mastery-caption"><strong>{mastered} <span>/ {vocabulary.length}</span></strong><p>{copy(lang, 'words mastered', 'টি শব্দ আয়ত্ত')}</p><span className="mini-trend"><Sparkles size={13} /> {copy(lang, 'Keep your momentum', 'এগিয়ে চলুন')}</span></div>
          </div>
          <div className="progress-track"><span style={{ width: `${mastery}%` }} /></div>
          <div className="progress-foot"><span>{copy(lang, 'Vocabulary mastery', 'শব্দভাণ্ডারে দক্ষতা')}</span><span>{vocabulary.length - mastered} {copy(lang, 'to go', 'বাকি')}</span></div>
        </article>

        <article className="card goal-card">
          <div className="card-heading"><div><span className="section-kicker">{copy(lang, 'DAILY RHYTHM', 'দৈনিক অভ্যাস')}</span><h2>{copy(lang, 'Today’s goal', 'আজকের লক্ষ্য')}</h2></div><div className="heading-icon amber"><Target size={17} /></div></div>
          <div className="goal-amount"><strong>{goalProgress}</strong><span> / {goal}</span><small>{copy(lang, 'reviews', 'টি রিভিউ')}</small></div>
          <div className="goal-track"><span style={{ width: `${(goalProgress / goal) * 100}%` }} /></div>
          <div className="goal-bottom"><span>{goalProgress >= goal ? copy(lang, 'Goal complete — wunderbar!', 'লক্ষ্য পূর্ণ — চমৎকার!') : copy(lang, `${goal - goalProgress} more to reach your goal`, `লক্ষ্যে পৌঁছাতে আরও ${goal - goalProgress}টি`)}</span><span className="goal-streak"><Flame size={14} /> {progress.dailyStreak}</span></div>
        </article>

        <article className="card analyzer-card">
          <div className="card-heading"><div><span className="section-kicker">{copy(lang, 'SMART PRACTICE', 'স্মার্ট অনুশীলন')}</span><h2>{copy(lang, 'Weakness analyzer', 'দুর্বলতার বিশ্লেষণ')}</h2></div><span className="analyzer-spark">✳</span></div>
          {!hasScores ? (
            <div className="analyzer-empty"><div className="analyzer-empty-icon"><Target size={20} /></div><div><strong>{copy(lang, 'Your learning map is taking shape', 'আপনার শেখার মানচিত্র তৈরি হচ্ছে')}</strong><p>{copy(lang, 'Complete a few practice sessions and we’ll point you to the area that needs attention.', 'কয়েকটি অনুশীলন শেষ করুন—কোন বিষয়ে আরও মনোযোগ দরকার তা দেখাব।')}</p></div></div>
          ) : (
            <div className="weakness-callout"><span className={`module-dot ${weakest.color}`} /><div><small>{copy(lang, 'PRACTICE TODAY', 'আজ অনুশীলন করুন')}</small><strong>{copy(lang, weakest.en, weakest.bn)}</strong><p>{copy(lang, `Current score: ${weakest.score}% — a little focused practice will help.`, `বর্তমান স্কোর: ${weakest.score}% — একটু অনুশীলন সাহায্য করবে।`)}</p></div><button type="button" onClick={() => onNavigate(weakest.tab)} aria-label={copy(lang, 'Practice weakest module', 'দুর্বলতম অংশ অনুশীলন করুন')}><ArrowRight size={17} /></button></div>
          )}
          <div className="module-score-grid">{scoreEntries.map((module) => <div className="module-score" key={module.key}><div className="module-label"><span className={`module-dot ${module.color}`} />{lang === 'bn' ? module.bn : module.en}</div><strong>{module.score ? `${module.score}%` : '—'}</strong></div>)}</div>
        </article>
      </section>

      <LevelRoadmap lang={lang} counts={levelCounts} />

      <section className="modelltest-dashboard card">
        <div className="modelltest-dashboard-heading">
          <div><span className="section-kicker">{copy(lang, 'FINAL EXAM PRACTICE', 'চূড়ান্ত পরীক্ষার অনুশীলন')}</span><h2>{copy(lang, 'Mock Test History', 'মডেল পরীক্ষার ইতিহাস')}</h2></div>
          <button type="button" className="quiet-button" onClick={() => onNavigate('Modelltest')}>{copy(lang, 'Open simulator', 'সিমুলেটর খুলুন')} <ArrowRight size={14} /></button>
        </div>
        {progress.modelltestHistory.length === 0 ? (
          <p className="modelltest-dashboard-empty">{copy(lang, 'No attempts yet. Complete a timed mock test to save your result here.', 'এখনো কোনো চেষ্টা নেই। সময় ধরে মডেল পরীক্ষা শেষ করলে ফল এখানে সংরক্ষিত হবে।')}</p>
        ) : (
          <div className="modelltest-history-list">
            {[...progress.modelltestHistory].reverse().map((attempt) => (
              <article className="modelltest-history-item" key={attempt.id}>
                <div><strong>{attempt.title}</strong><span>{new Date(attempt.completedAt).toLocaleDateString()}</span></div>
                <span className={attempt.passed ? 'modelltest-pass' : 'modelltest-fail'}>{attempt.score} / 100 · {attempt.passed ? copy(lang, 'Passed ✅', 'পাস ✅') : copy(lang, 'Not passed ❌', 'পাস হয়নি ❌')}</span>
                <small>{copy(lang, 'Reading', 'পড়া')} {attempt.moduleScores.lesen}/25 · {copy(lang, 'Listening', 'শোনা')} {attempt.moduleScores.hoeren}/25 · {copy(lang, 'Writing', 'লেখা')} {attempt.moduleScores.schreiben}/25 · {copy(lang, 'Speaking', 'কথা বলা')} {attempt.moduleScores.sprechen}/25</small>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="continue-row">
        <div className="continue-copy"><span className="section-kicker">{copy(lang, 'PICK UP WHERE YOU LEFT OFF', 'যেখান থেকে শেষ করেছিলেন')}</span><h2>{copy(lang, 'Ready for a little German?', 'একটু জার্মান চর্চা করবেন?')}</h2><p>{copy(lang, 'Build the words you’ll need for everyday life and your B1 exam.', 'দৈনন্দিন জীবন ও B1 পরীক্ষার দরকারি শব্দ শিখুন।')}</p><button className="primary-button" type="button" onClick={() => onNavigate('Vocabulary')}>{copy(lang, 'Explore vocabulary', 'শব্দ শিখুন')} <ArrowRight size={16} /></button></div>
        <div className="continue-art"><div className="book-stack"><span /><span /><span /></div><div className="floating-word word-eins">eins</div><div className="floating-word word-guten">guten<br />Tag!</div><div className="floating-star">✳</div></div>
      </section>
      <footer className="dashboard-footer"><span><Check size={14} /> {copy(lang, 'Made for a focused, self-paced journey', 'নিজের গতিতে মনোযোগ দিয়ে শেখার জন্য')}</span><span>{copy(lang, 'Free forever · Works offline', 'চিরকাল বিনামূল্যে · অফলাইনেও চলে')}</span></footer>
    </main>
  )
}
