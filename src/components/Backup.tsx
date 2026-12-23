import { Download, Upload } from 'lucide-react'
import type { Store } from '../store/useTasks'
import { dayKey, isTask } from '../utils'
export function Backup({ s }: { s: Store }) {
  const save = () => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([JSON.stringify(s.tasks, null, 2)], { type: 'application/json' }))
    a.download = `offload-${dayKey()}.json`; a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  }
  const open = async (file?: File) => {
    if (!file) return
    try {
      const d = JSON.parse(await file.text())
      if (!Array.isArray(d) || !d.every(isTask)) throw 0
      if (window.confirm(`Заменить текущие записи (${s.tasks.length}) на записи из файла (${d.length})?`)) s.replace(d)
    } catch { alert('Это не файл копии Offload. Выбери JSON, сохранённый кнопкой «Экспорт».') }
  }
  return <footer className="mt-10 flex justify-center gap-6 text-sm text-muted">
    <button className="flex items-center gap-1" onClick={save}><Download size={14} />Экспорт</button>
    <label className="flex cursor-pointer items-center gap-1"><Upload size={14} />Импорт
      <input type="file" accept=".json,application/json" hidden onChange={e => { open(e.target.files?.[0]); e.target.value = '' }} /></label>
  </footer>
}
