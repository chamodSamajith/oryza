import type { Product } from '@/types/product'
import { ProductCard } from '@/components/product/ProductCard'

export const ProductGrid = ({ products }: { products: Product[] }) => {
  if (products.length === 0) {
    return <p className="py-20 text-center text-sm text-neutral-500">No products found.</p>
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  )
}
