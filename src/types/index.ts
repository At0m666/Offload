export type Status = 'inbox' | 'today' | 'later' | 'done'
export interface Task { id: string; title: string; status: Status; day?: string; note: string
  project?: string; kind?: string; prompt?: string; tag?: string; time?: string; low?: boolean; remind?: string; shot?: string }
