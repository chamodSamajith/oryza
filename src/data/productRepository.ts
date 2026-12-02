import { useProductStore } from '@/store/productStore'
import type { Product } from '@/types/product'

/** Reactive — use inside components so admin edits show up without a reload. */
export const useAllProducts = () => useProductStore((s) => s.products)

/** Non-reactive — use outside components (e.g. one-off lookups). */
export const getAllProducts = () => useProductStore.getState().products

export const getProductBySlug = (list: Product[], slug: string) =>
  list.find((p) => p.slug === slug)

export const getNewArrivals = (list: Product[]) =>
  list.filter((p) => p.tags.includes('new-arrival'))

export const getBestSellers = (list: Product[]) =>
  list.filter((p) => p.tags.includes('best-seller'))

export const getByCategory = (list: Product[], gender: string, subcategory?: string) =>
  list.filter((p) => {
    if (p.gender !== gender) return false
    if (!subcategory || subcategory === 'all') return true
    if (subcategory === 'new-arrivals') return p.tags.includes('new-arrival')
    if (subcategory === 'best-sellers') return p.tags.includes('best-seller')
    return p.subcategory === subcategory
  })

export const addProduct = (product: Product) => useProductStore.getState().addProduct(product)

export const updateProduct = (id: string, updates: Partial<Product>) =>
  useProductStore.getState().updateProduct(id, updates)

export const deleteProduct = (id: string) => useProductStore.getState().deleteProduct(id)
