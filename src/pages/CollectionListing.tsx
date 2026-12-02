import { useMemo, useState } from 'react'
import { useParams, useLocation, useSearchParams } from 'react-router-dom'
import { ProductGrid } from '@/components/product/ProductGrid'
import { useAllProducts, getByCategory, getNewArrivals, getBestSellers } from '@/data/productRepository'
import { useCategories, getCategoryGroup } from '@/data/categoryRepository'
import {
  FilterSidebar,
  applyFilters,
  sortProducts,
  type Filters,
  type SortOption,
} from '@/components/product/FilterSidebar'
import { Drawer } from '@/components/common/Drawer'
import { AnimatedHeading } from '@/components/common/AnimatedHeading'
import type { Product, ProductStyle, Size } from '@/types/product'

const titleCase = (s: string) => s.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())

const sortLabels: Record<SortOption, string> = {
  featured: 'Featured',
  'price-asc': 'Price: Low to High',
  'price-desc': 'Price: High to Low',
  newest: 'Newest',
}

const filtersFromParams = (params: URLSearchParams): Filters => ({
  sizes: (params.get('sizes')?.split(',').filter(Boolean) ?? []) as Size[],
  colors: params.get('colors')?.split(',').filter(Boolean) ?? [],
  styles: (params.get('styles')?.split(',').filter(Boolean) ?? []) as ProductStyle[],
  maxPrice: params.has('maxPrice') ? Number(params.get('maxPrice')) : Infinity,
})

const CollectionListing = () => {
  const { gender, subcategory } = useParams()
  const { pathname } = useLocation()
  const allProducts = useAllProducts()
  const categories = useCategories()
  const [searchParams, setSearchParams] = useSearchParams()
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const filters = useMemo(() => filtersFromParams(searchParams), [searchParams])
  const sort = (searchParams.get('sort') as SortOption) || 'featured'

  const { baseList, title }: { baseList: Product[]; title: string } = useMemo(() => {
    if (pathname === '/new-arrivals') {
      return { baseList: getNewArrivals(allProducts), title: 'New Arrivals' }
    }
    if (pathname === '/best-sellers') {
      return { baseList: getBestSellers(allProducts), title: 'Best Sellers' }
    }
    if (pathname === '/collections') {
      return { baseList: allProducts, title: 'All Collections' }
    }
    if (gender) {
      const categoryLabel = getCategoryGroup(categories, gender)?.label ?? titleCase(gender)
      return {
        baseList: getByCategory(allProducts, gender, subcategory),
        title: subcategory ? `${categoryLabel} — ${titleCase(subcategory)}` : categoryLabel,
      }
    }
    return { baseList: [], title: 'Collection' }
  }, [pathname, gender, subcategory, allProducts, categories])

  const list = useMemo(
    () => sortProducts(applyFilters(baseList, filters), sort),
    [baseList, filters, sort],
  )

  const updateFilters = (next: Filters) => {
    const params = new URLSearchParams(searchParams)

    if (next.sizes.length > 0) params.set('sizes', next.sizes.join(','))
    else params.delete('sizes')

    if (next.colors.length > 0) params.set('colors', next.colors.join(','))
    else params.delete('colors')

    if (next.styles.length > 0) params.set('styles', next.styles.join(','))
    else params.delete('styles')

    if (next.maxPrice !== Infinity) params.set('maxPrice', String(next.maxPrice))
    else params.delete('maxPrice')

    setSearchParams(params, { replace: true })
  }

  const updateSort = (next: SortOption) => {
    const params = new URLSearchParams(searchParams)
    if (next === 'featured') params.delete('sort')
    else params.set('sort', next)
    setSearchParams(params, { replace: true })
  }

  const hasActiveFilters =
    filters.sizes.length > 0 ||
    filters.colors.length > 0 ||
    filters.styles.length > 0 ||
    filters.maxPrice !== Infinity

  return (
    <div className="mx-auto max-w-[1600px] px-5 py-28 lg:px-10">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <AnimatedHeading as="h1" className="font-display text-3xl tracking-wide uppercase text-ink">
          {title}
        </AnimatedHeading>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="cursor-pointer border border-line px-4 py-2 text-xs uppercase tracking-wide text-ink lg:hidden"
          >
            Filters{hasActiveFilters ? ' •' : ''}
          </button>
          <label className="flex items-center gap-2 text-xs uppercase tracking-wide text-muted">
            Sort by:
            <select
              value={sort}
              onChange={(e) => updateSort(e.target.value as SortOption)}
              className="cursor-pointer border border-line bg-canvas px-2 py-1 text-ink"
            >
              {Object.entries(sortLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">
          <FilterSidebar allProducts={baseList} filters={filters} onChange={updateFilters} />
        </aside>

        <ProductGrid products={list} />
      </div>

      <Drawer open={mobileFiltersOpen} onClose={() => setMobileFiltersOpen(false)} title="Filters">
        <div className="p-5">
          <FilterSidebar allProducts={baseList} filters={filters} onChange={updateFilters} />
        </div>
      </Drawer>
    </div>
  )
}

export default CollectionListing
