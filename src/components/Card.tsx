import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
export const Card = ({ children }: { children: ReactNode }) => (
  <motion.li layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: .97 }}
    className="min-w-0 rounded-2xl border border-white/5 bg-card p-4">{children}</motion.li>
)
