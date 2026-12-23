export type Status = 'inbox' | 'today' | 'later' | 'done'
export interface Task { id: string; title: string; status: Status; day?: string; note: string }
