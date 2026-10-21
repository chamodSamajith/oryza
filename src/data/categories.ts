import type { Gender } from '@/types/product'

export interface Subcategory {
  label: string
  slug: string
}

export interface CategoryGroup {
  gender: Gender
  label: string
  subcategories: Subcategory[]
}

export const categories: CategoryGroup[] = [
  {
    gender: 'women',
    label: 'Women',
    subcategories: [
      { label: 'Dresses', slug: 'dresses' },
      { label: 'Frocks', slug: 'frocks' },
      { label: 'Crop Tops', slug: 'crop-tops' },
      { label: 'Tops', slug: 'tops' },
      { label: 'New Arrivals', slug: 'new-arrivals' },
      { label: 'Best Sellers', slug: 'best-sellers' },
    ],
  },
  {
    gender: 'men',
    label: 'Men',
    subcategories: [
      { label: 'T-Shirts', slug: 't-shirts' },
      { label: 'Shirts', slug: 'shirts' },
      { label: 'Tops', slug: 'tops' },
      { label: 'New Arrivals', slug: 'new-arrivals' },
    ],
  },
]

export const getCategory = (gender: string) =>
  categories.find((c) => c.gender === gender)
