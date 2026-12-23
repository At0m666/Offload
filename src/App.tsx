import { useState } from 'react'
import { motion, MotionConfig } from 'framer-motion'
import { useTasks } from './store/useTasks'
import { Today } from './components/Today'
import { Dump } from './components/Dump'
import { Review } from './components/Review'
import { Projects } from './components/Projects'
import { Backlog } from './components/Backlog'
import { Anchors, Checklists } from './components/Routine'
import { Reminders } from './components/Reminders'
import { useRoutine } from './store/useRoutine'
import { Backup } from './components/Backup'
const tabs = { today: 'Сегодня', dump: 'Выгрузка', review: 'Разбор', projects: 'Проекты', backlog: 'Бэклог' }
type Tab = keyof typeof tabs
export default function App() {
  const s = useTasks()
  const r = useRoutine()
  const [tab, setTab] = useState<Tab>('today')
  return <MotionConfig reducedMotion="user">
    <main className="mx-auto max-w-xl px-4 pb-32 pt-8">
      <h1 className="mb-6 text-2xl font-semibold">{tabs[tab]}</h1>
      {s.failed && <p role="alert" className="mb-4 rounded-2xl bg-card p-4">Не удалось сохранить: память браузера заполнена или закрыта. Сделай экспорт.</p>}
      <Reminders s={s} />
      {tab === 'today' ? <><Anchors r={r} /><Today s={s} toReview={() => setTab('review')} /><Checklists r={r} /></> : tab === 'dump' ? <Dump s={s} /> : tab === 'review' ? <Review s={s} /> : tab === 'projects' ? <Projects s={s} /> : <Backlog s={s} />}
      <Backup s={s} r={r} />
    </main>
    <nav className="fixed inset-x-0 bottom-0 border-t border-white/5 bg-bg/95 p-3 pb-[max(.75rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto flex max-w-xl">{(Object.keys(tabs) as Tab[]).map(k =>
        <button key={k} onClick={() => setTab(k)} className={`relative flex-1 py-3 text-xs sm:text-base ${tab === k ? '' : 'text-muted'}`}>
          {tab === k && <motion.span layoutId="tab" className="absolute inset-0 rounded-2xl bg-accent/15" />}
          <span className="relative">{tabs[k]}</span></button>)}
      </div>
    </nav>
  </MotionConfig>
}
