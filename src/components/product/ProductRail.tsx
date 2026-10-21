import { Link } from 'react-router-dom'
import type { Product } from '@/types/product'
import { ProductCard } from '@/components/product/ProductCard'

interface ProductRailProps {
  title: string
  products: Product[]
  viewAllTo: string
}

export const ProductRail = ({ title, products, viewAllTo }: ProductRailProps) => (
  <section className="mx-auto max-w-[1600px] px-5 py-16 lg:px-10">
    <div className="mb-8 flex items-end justify-between">
      <h2 className="font-display text-2xl tracking-wide uppercase">{title}</h2>
      <Link to={viewAllTo} className="text-xs tracking-[0.1em] uppercase underline underline-offset-4">
        View All
      </Link>
    </div>
    <div className="no-scrollbar flex gap-5 overflow-x-auto">
      {products.map((p) => (
        <div key={p.id} className="w-[46vw] shrink-0 sm:w-[30vw] lg:w-[22vw] xl:w-[18vw]">
          <ProductCard product={p} />
        </div>
      ))}
    </div>
  </section>
)
