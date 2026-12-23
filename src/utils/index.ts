import type { Task } from '../types'
export const dayKey = (shift = 0) => { const d = new Date(); d.setDate(d.getDate() + shift); return d.toLocaleDateString('sv') }
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
export const isTask = (t: any): t is Task =>
  !!t && typeof t.id === 'string' && typeof t.title === 'string' && typeof t.note === 'string' &&
  [t.project, t.kind, t.prompt, t.tag, t.time, t.day, t.remind, t.shot].every(v => v === undefined || typeof v === 'string') &&
  ['inbox', 'today', 'later', 'done'].includes(t.status)
// местное время в формате поля datetime-local, со сдвигом в минутах
export const localTime = (min = 0) => new Date(Date.now() + min * 60000).toLocaleString('sv').slice(0, 16).replace(' ', 'T')
