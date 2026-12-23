import { useState } from 'react'
import type { Store } from '../store/useTasks'
import { Idea, Select, statusName, TAGS, TIMES } from './Idea'

export function Backlog({ s }: { s: Store }) {
  const [title, setTitle] = useState('')
  const [f, setF] = useState<{ status?: string; tag?: string; time?: string; energy?: string }>({})
  const add = () => { if (title.trim()) { s.add(title.trim(), { status: 'later' }); setTitle(''); setF({}) } }
  const list = s.tasks.filter(t =>
    (!f.status || statusName(t) === f.status) && (!f.tag || t.tag === f.tag) &&
    (!f.time || t.time === f.time) && (!f.energy || !!t.low === (f.energy === 'Мало сил')))
  const names = [...new Set(s.tasks.map(t => t.project).filter(Boolean))]
  return <>
    <datalist id="projects">{names.map(n => <option key={n} value={n} />)}</datalist>
    <input className="field" placeholder="Новая задача, Enter" value={title} onChange={e => setTitle(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') add() }} />
    <button className="btn mt-2 w-full" onClick={add}>Добавить</button>
    <div className="my-4 flex flex-wrap gap-2">
      <Select label="Статус" value={f.status} options={['Идея', 'В работе', 'Готово']} onChange={status => setF({ ...f, status })} />
      <Select label="Категория" value={f.tag} options={TAGS} onChange={tag => setF({ ...f, tag })} />
      <Select label="Время" value={f.time} options={TIMES} onChange={time => setF({ ...f, time })} />
      <Select label="Силы" value={f.energy} options={['Мало сил', 'Обычные']} onChange={energy => setF({ ...f, energy })} />
    </div>
    <ul className="grid items-start gap-3 md:grid-cols-2 2xl:grid-cols-3">{list.map(t => <Idea key={t.id} t={t} s={s} />)}</ul>
    {!list.length && <p className="text-muted">Ничего не найдено. Сними фильтры или добавь задачу.</p>}
  </>
}
