import { useParams, useLocation } from 'react-router-dom'
import { ProductGrid } from '@/components/product/ProductGrid'
import { products, getByCategory, getNewArrivals, getBestSellers } from '@/data/products'
import { getCategory } from '@/data/categories'
import type { Product } from '@/types/product'

const titleCase = (s: string) => s.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())

const CollectionListing = () => {
  const { gender, subcategory } = useParams()
  const { pathname } = useLocation()

  let list: Product[] = []
  let title = 'Collection'

  if (pathname === '/new-arrivals') {
    list = getNewArrivals()
    title = 'New Arrivals'
  } else if (pathname === '/best-sellers') {
    list = getBestSellers()
    title = 'Best Sellers'
  } else if (pathname === '/collections') {
    list = products
    title = 'All Collections'
  } else if (gender) {
    list = getByCategory(gender, subcategory)
    const categoryLabel = getCategory(gender)?.label ?? titleCase(gender)
    title = subcategory ? `${categoryLabel} — ${titleCase(subcategory)}` : categoryLabel
  }

  return (
    <div className="mx-auto max-w-[1600px] px-5 py-28 lg:px-10">
      <h1 className="mb-10 font-display text-3xl tracking-wide uppercase">{title}</h1>
      <ProductGrid products={list} />
    </div>
  )
}

export default CollectionListing
