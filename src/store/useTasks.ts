import { useEffect, useState } from 'react'
import type { Task } from '../types'
import { dayKey, isTask, uid } from '../utils'
const KEY = 'offload.v1'
export const demo = (): Task[] => [
  { id: uid(), title: 'Открой меня: запиши, где остановился', status: 'today', day: dayKey(), note: '' },
  { id: uid(), title: 'Идея: тёмная обложка для портфолио', status: 'inbox', note: '' },
]
function load(): Task[] {
  const raw = localStorage.getItem(KEY)
  if (raw === null) return demo()
  try { const d = JSON.parse(raw); if (Array.isArray(d)) return d.filter(isTask) } catch {}
  localStorage.setItem(KEY + '.broken', raw) // не теряем испорченные данные
  return []
}
export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(load)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(tasks)); setFailed(false) } catch { setFailed(true) }
  }, [tasks])
  return {
    tasks, failed, replace: setTasks,
    add: (title: string, extra: Partial<Task> = {}) => setTasks(t => [{ id: uid(), title, status: 'inbox', note: '', ...extra }, ...t]),
    update: (id: string, patch: Partial<Task>) => setTasks(t => t.map(x => x.id === id ? { ...x, ...patch } : x)),
    remove: (id: string) => setTasks(t => t.filter(x => x.id !== id)),
  }
}
export type Store = ReturnType<typeof useTasks>
