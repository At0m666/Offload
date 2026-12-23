import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import type { Store } from '../store/useTasks'
import { Card } from './Card'
export function Dump({ s }: { s: Store }) {
  const [text, setText] = useState('')
  const save = () => { const v = text.trim(); if (v) { s.add(v); setText('') } }
  const inbox = s.tasks.filter(t => t.status === 'inbox')
  return <>
    <textarea autoFocus value={text} rows={3} className="field text-lg" placeholder="Что крутится в голове?" enterKeyHint="send"
      onChange={e => setText(e.target.value)}
      onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); save() } }} />
    <button className="btn mt-2 w-full" onClick={save}>Сохранить</button>
    <ul className="mt-6 space-y-2"><AnimatePresence mode="popLayout">
      {inbox.map(t => <Card key={t.id}><span className="break-words">{t.title}</span></Card>)}
    </AnimatePresence></ul>
  </>
}
