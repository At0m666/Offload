import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Trash2 } from 'lucide-react'
import type { Store } from '../store/useTasks'
import type { Task } from '../types'
import { dayKey } from '../utils'
import { Card } from './Card'
export function Review({ s }: { s: Store }) {
  const [confirm, setConfirm] = useState('')
  const today = dayKey()
  const count = s.tasks.filter(t => t.status === 'today' && (t.day ?? today) <= today).length
  const full = count >= 3
  const row = (t: Task) => <Card key={t.id}>
    <p className="mb-3 break-words">{t.title}</p>
    <div className="flex flex-wrap gap-2">
      <button className="btn" disabled={full} onClick={() => s.update(t.id, { status: 'today', day: today })}>Сегодня</button>
      {t.status === 'inbox' && <button className="btn" onClick={() => s.update(t.id, { status: 'later' })}>Потом</button>}
      <button className="btn ml-auto" aria-label="Удалить" onBlur={() => setConfirm('')}
        onClick={() => confirm === t.id ? s.remove(t.id) : setConfirm(t.id)}>
        {confirm === t.id ? 'Точно удалить?' : <Trash2 size={16} />}</button>
    </div>
  </Card>
  const inbox = s.tasks.filter(t => t.status === 'inbox')
  const later = s.tasks.filter(t => t.status === 'later')
  return <>
    <p className="mb-4 text-muted">{full ? 'В фокусе уже три дела, этого достаточно.' : `В фокусе ${count} из 3.`}</p>
    <ul className="grid items-start gap-3 md:grid-cols-2 2xl:grid-cols-3"><AnimatePresence mode="popLayout">{inbox.map(row)}</AnimatePresence></ul>
    {!inbox.length && <p className="text-muted">Неразобранного нет.</p>}
    {later.length > 0 && <details className="mt-6"><summary className="cursor-pointer text-muted">Отложено: {later.length}</summary>
      <ul className="mt-3 grid items-start gap-3 md:grid-cols-2 2xl:grid-cols-3">{later.map(row)}</ul></details>}
  </>
}
