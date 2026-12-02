import { useMemo } from 'react'
import type { Product, ProductStyle, Size } from '@/types/product'
import { cn } from '@/utils/cn'

export interface Filters {
  sizes: Size[]
  colors: string[]
  styles: ProductStyle[]
  maxPrice: number
}

export const EMPTY_FILTERS: Filters = { sizes: [], colors: [], styles: [], maxPrice: Infinity }

const STYLE_LABELS: Record<ProductStyle, string> = {
  casual: 'Casual',
  party: 'Party',
  formal: 'Formal',
  beach: 'Beach',
  everyday: 'Everyday',
}

/** Derives filter facets from whatever products actually exist in the given list — never hardcoded, so admin-added products automatically widen the filters. */
const useFacets = (products: Product[]) =>
  useMemo(() => {
    const sizes = new Set<Size>()
    const colors = new Map<string, string>()
    const styles = new Set<ProductStyle>()
    let maxPrice = 0

    for (const p of products) {
      if (p.style) styles.add(p.style)
      if (p.price > maxPrice) maxPrice = p.price
      for (const v of p.variants) {
        colors.set(v.color.name, v.color.hex)
        for (const s of v.sizes) sizes.add(s)
      }
    }

    const sizeOrder: Size[] = ['XS', 'S', 'M', 'L', 'XL', '2XL']
    return {
      sizes: sizeOrder.filter((s) => sizes.has(s)),
      colors: Array.from(colors, ([name, hex]) => ({ name, hex })),
      styles: Array.from(styles),
      maxPrice: Math.ceil(maxPrice / 1000) * 1000 || 10000,
    }
  }, [products])

interface FilterSidebarProps {
  allProducts: Product[]
  filters: Filters
  onChange: (filters: Filters) => void
}

export const FilterSidebar = ({ allProducts, filters, onChange }: FilterSidebarProps) => {
  const facets = useFacets(allProducts)

  const toggle = <K extends 'sizes' | 'colors' | 'styles'>(key: K, value: Filters[K][number]) => {
    const current = filters[key] as Filters[K][number][]
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value]
    onChange({ ...filters, [key]: next })
  }

  const priceCeiling = filters.maxPrice === Infinity ? facets.maxPrice : filters.maxPrice

  return (
    <div className="space-y-8">
      <div>
        <p className="mb-3 text-xs font-medium tracking-[0.15em] uppercase text-muted">Size</p>
        <div className="flex flex-wrap gap-2">
          {facets.sizes.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => toggle('sizes', size)}
              className={cn(
                'h-9 min-w-9 cursor-pointer border px-2 text-xs text-ink',
                filters.sizes.includes(size) ? 'border-accent bg-accent' : 'border-line',
              )}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-3 text-xs font-medium tracking-[0.15em] uppercase text-muted">Color</p>
        <div className="flex flex-wrap gap-3">
          {facets.colors.map((c) => (
            <button
              key={c.name}
              type="button"
              title={c.name}
              aria-label={c.name}
              onClick={() => toggle('colors', c.name)}
              className={cn(
                'h-7 w-7 cursor-pointer rounded-full border border-line ring-offset-2 ring-offset-canvas transition-shadow',
                filters.colors.includes(c.name) && 'ring-2 ring-accent',
              )}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      </div>

      <div>
        <p className="mb-3 text-xs font-medium tracking-[0.15em] uppercase text-muted">
          Price Range
        </p>
        <input
          type="range"
          min={0}
          max={facets.maxPrice}
          step={500}
          value={priceCeiling}
          onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) })}
          className="w-full accent-accent"
        />
        <p className="mt-1 text-xs text-muted">Rs. 0 - Rs. {priceCeiling.toLocaleString()}</p>
      </div>

      {facets.styles.length > 0 && (
        <div>
          <p className="mb-3 text-xs font-medium tracking-[0.15em] uppercase text-muted">Style</p>
          <div className="space-y-2">
            {facets.styles.map((style) => (
              <label key={style} className="flex cursor-pointer items-center gap-2 text-sm text-ink/90">
                <input
                  type="checkbox"
                  checked={filters.styles.includes(style)}
                  onChange={() => toggle('styles', style)}
                  className="accent-accent"
                />
                {STYLE_LABELS[style]}
              </label>
            ))}
          </div>
        </div>
      )}

      {(filters.sizes.length > 0 ||
        filters.colors.length > 0 ||
        filters.styles.length > 0 ||
        filters.maxPrice !== Infinity) && (
        <button
          type="button"
          onClick={() => onChange(EMPTY_FILTERS)}
          className="cursor-pointer text-xs text-muted underline hover:text-accent"
        >
          Clear all filters
        </button>
      )}
    </div>
  )
}

export const applyFilters = (products: Product[], filters: Filters) =>
  products.filter((p) => {
    if (filters.styles.length > 0 && (!p.style || !filters.styles.includes(p.style))) return false
    if (filters.maxPrice !== Infinity && p.price > filters.maxPrice) return false
    if (filters.sizes.length > 0 || filters.colors.length > 0) {
      const matches = p.variants.some(
        (v) =>
          (filters.colors.length === 0 || filters.colors.includes(v.color.name)) &&
          (filters.sizes.length === 0 || v.sizes.some((s) => filters.sizes.includes(s))),
      )
      if (!matches) return false
    }
    return true
  })

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest'

export const sortProducts = (products: Product[], sort: SortOption) => {
  if (sort === 'featured') return products
  const copy = [...products]
  if (sort === 'price-asc') return copy.sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') return copy.sort((a, b) => b.price - a.price)
  if (sort === 'newest') return copy.reverse()
  return copy
}
