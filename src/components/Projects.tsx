import { useState, type KeyboardEvent } from 'react'
import type { Store } from '../store/useTasks'
import { Idea } from './Idea'

export function Projects({ s }: { s: Store }) {
  const names = [...new Set(s.tasks.map(t => t.project).filter((p): p is string => !!p))]
  const [picked, setPicked] = useState('')
  const [name, setName] = useState('')
  const [title, setTitle] = useState('')
  const project = name.trim() || (names.includes(picked) ? picked : names[0]) || ''
  const add = () => {
    if (!title.trim() || !project) return
    s.add(title.trim(), { project, status: 'later' })
    setPicked(project); setName(''); setTitle('')
  }
  const enter = (e: KeyboardEvent) => { if (e.key === 'Enter') add() }
  const items = s.tasks.filter(t => t.project === project)
  const done = items.filter(t => t.status === 'done')
  return <>
    <div className="mb-4 flex flex-wrap gap-2">{names.map(n =>
      <button key={n} className={`btn ${n === project ? 'ring-1 ring-accent' : ''}`} onClick={() => { setPicked(n); setName('') }}>{n}</button>)}</div>
    <datalist id="projects">{names.map(n => <option key={n} value={n} />)}</datalist>
    <input className="field mb-2" placeholder="Новый проект (если нужен)" value={name} onChange={e => setName(e.target.value)} />
    <input className="field" placeholder={project ? `Идея для «${project}»` : 'Сначала назови проект'} value={title} onChange={e => setTitle(e.target.value)} onKeyDown={enter} />
    <button className="btn mt-2 w-full" disabled={!title.trim() || !project} onClick={add}>Добавить идею</button>
    <ul className="mt-4 grid items-start gap-3 md:grid-cols-2 2xl:grid-cols-3">{items.filter(t => t.status !== 'done').map(t => <Idea key={t.id} t={t} s={s} />)}</ul>
    {done.length > 0 && <details className="mt-6"><summary className="cursor-pointer text-muted">Что уже сделано: {done.length}</summary>
      <ul className="mt-3 grid items-start gap-3 md:grid-cols-2 2xl:grid-cols-3">{done.map(t => <Idea key={t.id} t={t} s={s} />)}</ul></details>}
  </>
}
