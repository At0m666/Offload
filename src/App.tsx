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
    <div className="md:pl-56">
    <main className={`mx-auto px-4 pb-32 pt-6 md:px-8 md:pb-10 md:pt-10 ${tab === 'dump' ? 'max-w-3xl' : 'max-w-7xl'}`}>
      <h1 className="mb-6 text-2xl font-semibold">{tabs[tab]}</h1>
      {s.failed && <p role="alert" className="mb-4 rounded-2xl bg-card p-4">Не удалось сохранить: память браузера заполнена или закрыта. Сделай экспорт.</p>}
      <Reminders s={s} />
      {tab === 'today' ? <div className="grid items-start gap-x-8 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="lg:col-start-2 lg:row-start-1"><Anchors r={r} /></div>
        <div className="min-w-0 lg:col-start-1 lg:row-span-2 lg:row-start-1"><Today s={s} toReview={() => setTab('review')} /></div>
        <div className="lg:col-start-2 lg:[&>section]:mt-0"><Checklists r={r} /></div>
      </div> : tab === 'dump' ? <Dump s={s} /> : tab === 'review' ? <Review s={s} /> : tab === 'projects' ? <Projects s={s} /> : <Backlog s={s} />}
      <Backup s={s} r={r} />
    </main>
    </div>
    <nav className="fixed inset-x-0 bottom-0 z-10 border-t border-white/5 bg-bg/95 p-2 pb-[max(.5rem,env(safe-area-inset-bottom))] md:right-auto md:top-0 md:w-56 md:border-r md:border-t-0 md:p-4">
      <p className="mb-6 hidden px-3 text-xl font-semibold md:block">Offload</p>
      <div className="mx-auto flex max-w-xl md:flex-col md:gap-1">{(Object.keys(tabs) as Tab[]).map(k =>
        <button key={k} onClick={() => setTab(k)} className={`relative min-w-0 flex-1 cursor-pointer py-3 text-xs sm:text-base md:flex-none md:px-3 md:text-left ${tab === k ? '' : 'text-muted'}`}>
          {tab === k && <motion.span layoutId="tab" className="absolute inset-0 rounded-2xl bg-accent/15" />}
          <span className="relative">{tabs[k]}</span></button>)}
      </div>
    </nav>
  </MotionConfig>
}
