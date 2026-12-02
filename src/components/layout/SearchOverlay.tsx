import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useAllProducts } from '@/data/productRepository'
import { formatPrice } from '@/utils/format'

export const SearchOverlay = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const [query, setQuery] = useState('')
  const products = useAllProducts()

  const results = useMemo(() => {
    if (!query.trim()) return []
    const q = query.toLowerCase()
    return products.filter(
      (p) => p.name.toLowerCase().includes(q) || p.subcategory.toLowerCase().includes(q),
    )
  }, [query, products])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 bg-canvas text-ink"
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
                className="w-full border-b border-line bg-transparent py-3 text-xl text-ink outline-none placeholder:text-muted"
              />
              <button onClick={onClose} className="ml-4 cursor-pointer text-2xl text-muted hover:text-ink" aria-label="Close search">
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
                    <p className="text-xs text-muted">{formatPrice(p.price, p.currency)}</p>
                  </div>
                </Link>
              ))}
              {query.trim() && results.length === 0 && (
                <p className="text-sm text-muted">No results for &ldquo;{query}&rdquo;</p>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
