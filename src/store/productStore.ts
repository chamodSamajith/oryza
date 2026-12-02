import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Product } from '@/types/product'
import { products as seedProducts } from '@/data/products'

interface ProductState {
  products: Product[]
  addProduct: (product: Product) => void
  updateProduct: (id: string, updates: Partial<Product>) => void
  deleteProduct: (id: string) => void
}

/**
 * The live product catalog. Seeded once from src/data/products.ts on first
 * run (zustand/persist falls back to this initial state when localStorage
 * has nothing saved yet); after that, localStorage is the source of truth,
 * including edits/deletes of the original seed items — nothing is read-only.
 * Swapping this to a real backend later means changing this file's
 * internals, not any of its callers (see src/data/productRepository.ts).
 */
export const useProductStore = create<ProductState>()(
  persist(
    (set) => ({
      products: seedProducts,
      addProduct: (product) =>
        set((state) => ({ products: [product, ...state.products] })),
      updateProduct: (id, updates) =>
        set((state) => ({
          products: state.products.map((p) => (p.id === id ? { ...p, ...updates } : p)),
        })),
      deleteProduct: (id) =>
        set((state) => ({ products: state.products.filter((p) => p.id !== id) })),
    }),
    { name: 'oryza-products' },
  ),
)
