import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CategoryGroup, Subcategory } from '@/data/categories'
import { categories as seedCategories } from '@/data/categories'
import type { Gender } from '@/types/product'

interface CategoryState {
  categories: CategoryGroup[]
  addSubcategory: (gender: Gender, sub: Subcategory) => void
  updateSubcategory: (gender: Gender, slug: string, updates: Partial<Subcategory>) => void
  deleteSubcategory: (gender: Gender, slug: string) => void
}

/**
 * The live category taxonomy. Seeded once from src/data/categories.ts, then
 * fully admin-editable (add/rename/re-image/remove) — same pattern as
 * src/store/productStore.ts.
 */
export const useCategoryStore = create<CategoryState>()(
  persist(
    (set) => ({
      categories: seedCategories,
      addSubcategory: (gender, sub) =>
        set((state) => ({
          categories: state.categories.map((g) =>
            g.gender === gender ? { ...g, subcategories: [...g.subcategories, sub] } : g,
          ),
        })),
      updateSubcategory: (gender, slug, updates) =>
        set((state) => ({
          categories: state.categories.map((g) =>
            g.gender === gender
              ? {
                  ...g,
                  subcategories: g.subcategories.map((s) =>
                    s.slug === slug ? { ...s, ...updates } : s,
                  ),
                }
              : g,
          ),
        })),
      deleteSubcategory: (gender, slug) =>
        set((state) => ({
          categories: state.categories.map((g) =>
            g.gender === gender
              ? { ...g, subcategories: g.subcategories.filter((s) => s.slug !== slug) }
              : g,
          ),
        })),
    }),
    { name: 'oryza-categories' },
  ),
)
