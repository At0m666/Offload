import { useState } from 'react'
import { motion } from 'framer-motion'
import { ANCHORS, type RoutineStore } from '../store/useRoutine'

export function Anchors({ r }: { r: RoutineStore }) {
  const n = ANCHORS.filter(a => r.checked.includes(a)).length
  return <section className="mb-4 rounded-2xl bg-card p-4">
    <div className="flex flex-wrap justify-between gap-2">{ANCHORS.map(a =>
      <label key={a} className="flex items-center gap-1 text-sm"><input type="checkbox" checked={r.checked.includes(a)} onChange={() => r.toggle(a)} />{a}</label>)}</div>
    <div className="mt-3 h-1 rounded-full bg-bg"><motion.div className="h-1 rounded-full bg-sage" animate={{ width: `${n / ANCHORS.length * 100}%` }} /></div>
  </section>
}

export function Checklists({ r }: { r: RoutineStore }) {
  const [editing, setEditing] = useState('')
  return <section className="mt-6 space-y-2">{Object.entries(r.data.lists).map(([name, items]) =>
    <details key={name} className="rounded-2xl bg-card p-4">
      <summary className="cursor-pointer">{name} <span className="text-sm text-muted">{items.filter(i => r.checked.includes(name + i)).length}/{items.length}</span></summary>
      {editing === name
        ? <textarea autoFocus aria-label="Пункты, по одному в строке" rows={4} className="field mt-3" defaultValue={items.join('\n')}
            onBlur={e => { r.edit(name, [...new Set(e.target.value.split('\n').map(x => x.trim()).filter(Boolean))]); setEditing('') }} />
        : <div className="mt-3 space-y-2">{items.map(i =>
            <label key={i} className="flex items-center gap-2"><input type="checkbox" checked={r.checked.includes(name + i)} onChange={() => r.toggle(name + i)} />{i}</label>)}</div>}
      <button className="mt-2 text-sm text-muted" onClick={() => setEditing(editing ? '' : name)}>{editing === name ? 'Сохранить' : 'Изменить пункты'}</button>
    </details>)}</section>
}
