import { useState } from 'react'
import { Copy } from 'lucide-react'
import type { Store } from '../store/useTasks'
import type { Task } from '../types'
import { dayKey } from '../utils'
import { shrink } from '../utils/image'
import { Card } from './Card'

export const statusName = (t: Task) => t.status === 'done' ? 'Готово' : t.status === 'today' ? 'В работе' : 'Идея'
export const TAGS = ['Работа', 'Пет-проекты', 'Личное']
export const TIMES = ['15 мин', '30 мин', '1 ч', '2+ ч']

export function Select({ label, value, options, onChange }: { label: string; value?: string; options: string[]; onChange: (v?: string) => void }) {
  return <select aria-label={label} value={value ?? ''} onChange={e => onChange(e.target.value || undefined)} className="rounded-xl bg-bg p-2 text-sm">
    <option value="">{label}</option>{options.map(o => <option key={o}>{o}</option>)}
  </select>
}

export function Idea({ t, s }: { t: Task; s: Store }) {
  const [open, setOpen] = useState(false)
  const [msg, setMsg] = useState('')
  const [sure, setSure] = useState(false)
  const set = (p: Partial<Task>) => s.update(t.id, p)
  const today = dayKey()
  const full = s.tasks.filter(x => x.status === 'today' && (x.day ?? today) <= today).length >= 3
  const copy = async () => {
    try { await navigator.clipboard.writeText(t.prompt ?? ''); setMsg('Скопировано') } catch { setMsg('Не вышло, выдели текст вручную') }
    setTimeout(() => setMsg(''), 2000)
  }
  return <Card>
    <button className="w-full text-left" aria-expanded={open} onClick={() => setOpen(!open)}>
      <span className="block break-words">{t.title || 'Без названия'}</span>
      <span className="flex flex-wrap gap-2 text-xs text-muted">
        {[statusName(t), t.prompt && t.status !== 'done' && 'Промпт готов', t.kind, t.project, t.tag, t.time].filter(Boolean).map((x, i) => <span key={i}>{x}</span>)}
      </span>
    </button>
    {open && <div className="mt-3 space-y-2">
      <input aria-label="Название" className="field" value={t.title} onChange={e => set({ title: e.target.value })} />
      <input aria-label="Проект" placeholder="Проект" list="projects" className="field" defaultValue={t.project ?? ''} onBlur={e => set({ project: e.target.value.trim() || undefined })} />
      <div className="flex flex-wrap gap-2">
        <Select label="Тип" value={t.kind} options={['Улучшение', 'Фикс', 'Фича']} onChange={kind => set({ kind })} />
        <Select label="Категория" value={t.tag} options={TAGS} onChange={tag => set({ tag })} />
        <Select label="Время" value={t.time} options={TIMES} onChange={time => set({ time })} />
        <label className="flex items-center gap-1 text-sm"><input type="checkbox" checked={!!t.low} onChange={e => set({ low: e.target.checked })} />Мало сил хватит</label>
      </div>
      <textarea aria-label="Черновик промпта" placeholder="Черновик промпта" rows={4} className="field" value={t.prompt ?? ''} onChange={e => set({ prompt: e.target.value })} />
      <label className="block text-sm text-muted">Напомнить
        <input type="datetime-local" className="field" value={t.remind ?? ''} onChange={e => set({ remind: e.target.value || undefined })} /></label>
      {t.shot && <img src={t.shot} alt="Референс" className="max-w-full rounded-xl" />}
      <div className="flex flex-wrap gap-2">
        <label className="btn">{t.shot ? 'Заменить снимок' : 'Прикрепить снимок'}
          <input type="file" accept="image/*" hidden onChange={async e => {
            const file = e.target.files?.[0]; e.target.value = ''
            if (file) try { set({ shot: await shrink(file) }) } catch { alert('Не получилось открыть картинку. Выбери JPG или PNG.') }
          }} /></label>
        {t.shot && <button className="btn" onClick={() => set({ shot: undefined })}>Убрать снимок</button>}
        {t.prompt && <button className="btn" onClick={copy}><Copy size={16} />{msg || 'Копировать промпт'}</button>}
        {t.status !== 'today' && <button className="btn" disabled={full} onClick={() => set({ status: 'today', day: today })}>{full ? 'В фокусе уже три' : 'В фокус'}</button>}
        {t.status !== 'done' && <button className="btn" onClick={() => set({ status: 'done', day: today })}>Готово</button>}
        {(t.status === 'today' || t.status === 'done') && <button className="btn" onClick={() => set({ status: 'later' })}>Вернуть в идеи</button>}
        <button className="btn ml-auto" onBlur={() => setSure(false)} onClick={() => sure ? s.remove(t.id) : setSure(true)}>{sure ? 'Точно удалить?' : 'Удалить'}</button>
      </div>
    </div>}
  </Card>
}
