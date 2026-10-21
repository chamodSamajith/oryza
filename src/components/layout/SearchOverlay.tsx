import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { products } from '@/data/products'
import { formatPrice } from '@/utils/format'

export const SearchOverlay = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    if (!query.trim()) return []
    const q = query.toLowerCase()
    return products.filter(
      (p) => p.name.toLowerCase().includes(q) || p.subcategory.toLowerCase().includes(q),
    )
  }, [query])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 bg-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="mx-auto max-w-2xl px-5 pt-24">
            <div className="flex items-center justify-between">
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full border-b border-black py-3 text-xl outline-none placeholder:text-neutral-400"
              />
              <button onClick={onClose} className="ml-4 cursor-pointer text-2xl" aria-label="Close search">
                &times;
              </button>
            </div>

            <div className="mt-8 space-y-6">
              {results.map((p) => (
                <Link
                  key={p.id}
                  to={`/product/${p.slug}`}
                  onClick={onClose}
                  className="flex items-center gap-4"
                >
                  <img src={p.variants[0].images[0]} alt={p.name} className="h-16 w-14 object-cover" />
                  <div>
                    <p className="text-sm">{p.name}</p>
                    <p className="text-xs text-neutral-500">{formatPrice(p.price, p.currency)}</p>
                  </div>
                </Link>
              ))}
              {query.trim() && results.length === 0 && (
                <p className="text-sm text-neutral-500">No results for &ldquo;{query}&rdquo;</p>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
