import { useEffect, useRef, useState } from 'react'
import type { Store } from '../store/useTasks'
import { localTime } from '../utils'

export function Reminders({ s }: { s: Store }) {
  const [now, setNow] = useState(localTime())
  const sent = useRef(new Set<string>())
  useEffect(() => { const i = setInterval(() => setNow(localTime()), 15000); return () => clearInterval(i) }, [])
  const due = s.tasks.filter(t => t.remind && t.remind <= now && t.status !== 'done')
  useEffect(() => {
    if (!('Notification' in window) || Notification.permission !== 'granted') return
    due.forEach(t => {
      const key = t.id + t.remind
      if (sent.current.has(key)) return
      sent.current.add(key)
      navigator.serviceWorker?.ready.then(r => r.showNotification('Offload', { body: t.title, tag: key }))
    })
  })
  const tomorrow = () => localTime(24 * 60)
  return <>{due.map(t => <div key={t.id} role="status" className="mb-3 rounded-2xl border border-accent/40 bg-card p-4">
    <p className="mb-2 break-words">Напоминание: {t.title}</p>
    <div className="flex flex-wrap gap-2">
      <button className="btn" onClick={() => s.update(t.id, { remind: localTime(60) })}>Через 1 ч</button>
      <button className="btn" onClick={() => s.update(t.id, { remind: tomorrow() })}>Завтра</button>
      <button className="btn" onClick={() => s.update(t.id, { remind: undefined })}>Убрать</button>
    </div>
  </div>)}</>
}
