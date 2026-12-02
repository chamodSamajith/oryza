import { useCategoryStore } from '@/store/categoryStore'
import { PSEUDO_CATEGORY_SLUGS, type CategoryGroup, type Subcategory } from '@/data/categories'
import type { Gender } from '@/types/product'

/** Reactive — use inside components so admin category edits show up without a reload. */
export const useCategories = () => useCategoryStore((s) => s.categories)

export const getCategoryGroup = (list: CategoryGroup[], gender: string) =>
  list.find((c) => c.gender === gender)

/** Real, navigable subcategories only — excludes the new-arrivals/best-sellers tag filters. */
export const getRealSubcategories = (group: CategoryGroup | undefined) =>
  group?.subcategories.filter((s) => !PSEUDO_CATEGORY_SLUGS.includes(s.slug)) ?? []

export const addSubcategory = (gender: Gender, sub: Subcategory) =>
  useCategoryStore.getState().addSubcategory(gender, sub)

export const updateSubcategory = (gender: Gender, slug: string, updates: Partial<Subcategory>) =>
  useCategoryStore.getState().updateSubcategory(gender, slug, updates)

export const deleteSubcategory = (gender: Gender, slug: string) =>
  useCategoryStore.getState().deleteSubcategory(gender, slug)
