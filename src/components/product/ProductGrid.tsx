import type { Product } from '@/types/product'
import { ProductCard } from '@/components/product/ProductCard'
import { Reveal } from '@/components/common/Reveal'

export const ProductGrid = ({ products }: { products: Product[] }) => {
  if (products.length === 0) {
    return <p className="py-20 text-center text-sm text-muted">No products found.</p>
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
      {products.map((p, i) => (
        <Reveal key={p.id} delay={(i % 8) * 0.05}>
          <ProductCard product={p} />
        </Reveal>
      ))}
    </div>
  )
}
