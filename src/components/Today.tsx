import { useState } from 'react'
import { AnimatePresence, motion, Reorder, useDragControls } from 'framer-motion'
import { BatteryLow, Check, ChevronDown, GripVertical, Sunrise, Undo2 } from 'lucide-react'
import type { Store } from '../store/useTasks'
import type { Task } from '../types'
import { dayKey } from '../utils'
import { Card } from './Card'

function Item({ t, s }: { t: Task; s: Store }) {
  const [open, setOpen] = useState(false)
  const done = t.status === 'done'
  return <Card>
    <div className="flex items-start gap-3">
      <button aria-label={done ? 'Вернуть' : 'Готово'} className="grid size-7 shrink-0 place-items-center rounded-full border border-sage/60"
        onClick={() => { s.update(t.id, { status: done ? 'today' : 'done', day: dayKey() }); if (!done) navigator.vibrate?.(30) }}>
        {done && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}><Check size={16} className="text-sage" /></motion.span>}
      </button>
      <span className={`flex-1 break-words text-lg transition-all duration-500 ${done ? 'text-muted line-through' : ''}`}>{t.title}</span>
      <button aria-label="Где остановился" aria-expanded={open} onClick={() => setOpen(!open)} className="p-1 text-muted">
        <motion.span className="block" animate={{ rotate: open ? 180 : 0 }}><ChevronDown size={20} /></motion.span>
      </button>
    </div>
    {!open && t.note && <p className="ml-10 mt-1 truncate text-sm text-muted">{t.note}</p>}
    <AnimatePresence initial={false}>{open &&
      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
        <textarea value={t.note} onChange={e => s.update(t.id, { note: e.target.value })} rows={3}
          placeholder="Где остановился, ссылка, следующий микро-шаг" className="field mt-3" />
      </motion.div>}
    </AnimatePresence>
    {!done && <button className="ml-10 mt-2 text-sm text-muted hover:text-accent"
      onClick={() => s.update(t.id, { day: dayKey(1) })}>Перенести на завтра</button>}
  </Card>
}

function Draggable({ t, s }: { t: Task; s: Store }) {
  const drag = useDragControls()
  return <Reorder.Item value={t.id} dragListener={false} dragControls={drag} className="flex items-center gap-1">
    <button aria-label="Перетащить" className="cursor-grab touch-none py-3 text-muted" onPointerDown={e => drag.start(e)}><GripVertical size={18} /></button>
    <ul className="min-w-0 flex-1"><Item t={t} s={s} /></ul>
  </Reorder.Item>
}

export function Today({ s, toReview }: { s: Store; toReview: () => void }) {
  const today = dayKey()
  const [tired, setTired] = useState(false)
  const all = s.tasks.filter(t => t.status === 'today' && (t.day ?? today) <= today)
  const active = tired ? all.filter(t => t.low || t.time === '15 мин') : all
  const done = s.tasks.filter(t => t.status === 'done' && t.day === today)
  const reorder = (ids: string[]) => s.replace(list => {
    const next = ids.map(id => list.find(t => t.id === id)!)
    let i = 0
    return list.map(t => ids.includes(t.id) ? next[i++] : t)
  })
  return <>
    <button className="btn mb-4" aria-pressed={tired} onClick={() => setTired(!tired)}><BatteryLow size={16} />{tired ? 'Показать все дела' : 'Нет сил'}</button>
    {tired && all.length > active.length && <p className="mb-3 text-sm text-muted">Сложное скрыто. Оно подождёт.</p>}
    <Reorder.Group axis="y" values={active.slice(0, 3).map(t => t.id)} onReorder={reorder} className="space-y-3">
      {active.slice(0, 3).map(t => <Draggable key={t.id} t={t} s={s} />)}
    </Reorder.Group>
    {active.length > 3 && <p className="mt-3 text-sm text-muted">Ещё {active.length - 3} подождут своей очереди.</p>}
    {!all.length && <div className="py-8 text-center">
      <p className="mb-4 text-muted">{done.length ? 'На сегодня всё. Можно отдыхать.' : 'Фокус пуст. Выбери до трёх дел.'}</p>
      <button className="btn" onClick={toReview}><Sunrise size={16} />Разобрать записи</button>
    </div>}
    {done.length > 0 && <ul className="mt-6 space-y-2 opacity-60">{done.map(t =>
      <li key={t.id} className="flex items-center gap-2"><Check size={16} className="text-sage" />
        <span className="flex-1 line-through">{t.title}</span>
        <button aria-label="Вернуть" onClick={() => s.update(t.id, { status: 'today' })}><Undo2 size={16} /></button></li>)}</ul>}
  </>
}
