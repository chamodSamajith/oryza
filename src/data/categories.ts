import type { Gender } from '@/types/product'

export interface Subcategory {
  label: string
  slug: string
  /** Tile image shown on the gender hub page (CategoryHub). */
  image?: string
}

export interface CategoryGroup {
  gender: Gender
  label: string
  subcategories: Subcategory[]
}

const img = (id: string, w = 800) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`

/**
 * Seed taxonomy for `categoryStore` (src/store/categoryStore.ts). Once that
 * store has hydrated, it is the live, admin-editable category list, not this
 * file — the admin can add, rename, re-image or remove categories from here.
 * `new-arrivals` / `best-sellers` are pseudo-categories (handled as tag
 * filters in productRepository), not real tiles — CategoryHub filters them out.
 */
export const categories: CategoryGroup[] = [
  {
    gender: 'women',
    label: 'Women',
    subcategories: [
      { label: 'Dresses', slug: 'dresses', image: img('photo-1595777457583-95e059d581b8') },
      { label: 'Frocks', slug: 'frocks', image: img('photo-1572804013309-59a88b7e92f1') },
      { label: 'Crop Tops', slug: 'crop-tops', image: img('photo-1503342217505-b0a15ec3261c') },
      { label: 'Co-ord Sets', slug: 'co-ord-sets', image: img('photo-1485968579580-b6d095142e6e') },
      { label: 'Bottoms', slug: 'bottoms', image: img('photo-1594633312681-425c7b97ccd1') },
      { label: 'Outerwear', slug: 'outerwear', image: img('photo-1552374196-c4e7ffc6e126') },
      { label: 'New Arrivals', slug: 'new-arrivals' },
      { label: 'Best Sellers', slug: 'best-sellers' },
    ],
  },
  {
    gender: 'men',
    label: 'Men',
    subcategories: [
      { label: 'T-Shirts', slug: 't-shirts', image: img('photo-1521572163474-6864f9cf17ab') },
      { label: 'Shirts', slug: 'shirts', image: img('photo-1602810318383-e386cc2a3ccf') },
      { label: 'Tops', slug: 'tops', image: img('photo-1618354691373-d851c5c3a990') },
      { label: 'New Arrivals', slug: 'new-arrivals' },
    ],
  },
]

/** Slugs that are tag-based filters, not real categories — excluded from hub tiles. */
export const PSEUDO_CATEGORY_SLUGS = ['new-arrivals', 'best-sellers']
