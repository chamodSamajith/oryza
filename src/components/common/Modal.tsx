import type { ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
}

export const Modal = ({ open, onClose, title, children }: ModalProps) => (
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
          className="fixed left-1/2 top-1/2 z-50 w-[92%] max-w-lg -translate-x-1/2 -translate-y-1/2 border border-line bg-panel p-6 text-ink shadow-xl"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.2 }}
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-sm font-medium tracking-[0.15em] uppercase">{title}</h2>
            <button onClick={onClose} aria-label="Close" className="cursor-pointer text-xl leading-none text-muted hover:text-ink">
              &times;
            </button>
          </div>
          {children}
        </motion.div>
      </>
    )}
  </AnimatePresence>
)
