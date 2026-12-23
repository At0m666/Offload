import { useState } from 'react'
import { Bell, Download, RotateCcw, Upload } from 'lucide-react'
import type { Store } from '../store/useTasks'
import { demo } from '../store/useTasks'
import { fresh, isRoutine, type RoutineStore } from '../store/useRoutine'
import { dayKey, isTask } from '../utils'
export function Backup({ s, r }: { s: Store; r: RoutineStore }) {
  const [perm, setPerm] = useState(() => 'Notification' in window ? Notification.permission : 'denied')
  const save = () => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([JSON.stringify({ tasks: s.tasks, routine: r.data }, null, 2)], { type: 'application/json' }))
    a.download = `offload-${dayKey()}.json`; a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  }
  const open = async (file?: File) => {
    if (!file) return
    try {
      const d = JSON.parse(await file.text())
      const tasks = Array.isArray(d) ? d : d.tasks // старые копии — просто список
      if (!Array.isArray(tasks) || !tasks.every(isTask)) throw 0
      if (!window.confirm(`Заменить текущие записи (${s.tasks.length}) на записи из файла (${tasks.length})?`)) return
      s.replace(tasks)
      if (isRoutine(d.routine)) r.set(d.routine)
    } catch { alert('Это не файл копии Offload. Выбери JSON, сохранённый кнопкой «Экспорт».') }
  }
  const reset = () => { if (window.confirm('Удалить все записи и вернуть демо-данные? Отменить нельзя.')) { s.replace(demo()); r.set(fresh()) } }
  const b = 'flex cursor-pointer items-center gap-1'
  return <footer className="mt-10 flex flex-wrap justify-center gap-4 text-sm text-muted">
    <button className={b} onClick={save}><Download size={14} />Экспорт</button>
    <label className={b}><Upload size={14} />Импорт
      <input type="file" accept=".json,application/json" hidden onChange={e => { open(e.target.files?.[0]); e.target.value = '' }} /></label>
    {perm === 'default' && <button className={b} onClick={() => Notification.requestPermission().then(setPerm)}><Bell size={14} />Включить уведомления</button>}
    <button className={b} onClick={reset}><RotateCcw size={14} />Сброс</button>
  </footer>
}
