import { useEffect, useState } from 'react'
import { dayKey } from '../utils'
export interface Routine { day: string; checked: string[]; lists: Record<string, string[]> }
export const ANCHORS = ['Поесть', 'Вода', 'Перерыв', 'Сон']
export const fresh = (): Routine => ({ day: dayKey(), checked: [], lists: {
  'Утро': ['Стакан воды', 'Разобрать записи'], 'Старт работы': ['Прочитать «где остановился»', 'Убрать лишние вкладки'],
  'Конец дня': ['Выгрузить мысли', 'Записать следующий шаг'] } })
export const isRoutine = (r: any): r is Routine => !!r && typeof r.day === 'string' && Array.isArray(r.checked) &&
  !!r.lists && Object.values(r.lists).every(l => Array.isArray(l) && l.every(x => typeof x === 'string'))
const KEY = 'offload.routine'
export function useRoutine() {
  const [data, set] = useState<Routine>(() => {
    try { const r = JSON.parse(localStorage.getItem(KEY) ?? ''); if (isRoutine(r)) return r } catch {}
    return fresh()
  })
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(data)) } catch {} }, [data])
  const checked = data.day === dayKey() ? data.checked : [] // новый день — чистые галочки
  return {
    data, set, checked,
    toggle: (k: string) => set({ ...data, day: dayKey(), checked: checked.includes(k) ? checked.filter(x => x !== k) : [...checked, k] }),
    edit: (name: string, items: string[]) => set({ ...data, lists: { ...data.lists, [name]: items } }),
  }
}
export type RoutineStore = ReturnType<typeof useRoutine>
