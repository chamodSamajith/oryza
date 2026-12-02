import type { ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { cn } from '@/utils/cn'

interface DrawerProps {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  side?: 'left' | 'right'
}

export const Drawer = ({ open, onClose, title, children, side = 'right' }: DrawerProps) => (
  <AnimatePresence>
    {open && (
      <>
        <motion.div
          className="fixed inset-0 z-40 bg-black/70"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />
        <motion.div
          className={cn(
            'fixed top-0 z-50 flex h-full w-full max-w-md flex-col border-line bg-panel text-ink shadow-xl',
            side === 'right' ? 'right-0 border-l' : 'left-0 border-r',
          )}
          initial={{ x: side === 'right' ? '100%' : '-100%' }}
          animate={{ x: 0 }}
          exit={{ x: side === 'right' ? '100%' : '-100%' }}
          transition={{ type: 'tween', duration: 0.3 }}
        >
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <h2 className="font-display text-sm font-medium tracking-[0.15em] uppercase">{title}</h2>
            <button onClick={onClose} aria-label="Close" className="cursor-pointer text-xl leading-none text-muted hover:text-ink">
              &times;
            </button>
          </div>
          <div className="flex-1 overflow-y-auto">{children}</div>
        </motion.div>
      </>
    )}
  </AnimatePresence>
)
