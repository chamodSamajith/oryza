import { Link } from 'react-router-dom'
import type { Product } from '@/types/product'
import { formatPrice } from '@/utils/format'
import { useWishlistStore } from '@/store/wishlistStore'
import { cn } from '@/utils/cn'

export const ProductCard = ({ product }: { product: Product }) => {
  const variant = product.variants[0]
  const toggle = useWishlistStore((s) => s.toggle)
  const isWishlisted = useWishlistStore((s) => s.isWishlisted(product.id))

  return (
    <div className="group relative">
      <Link to={`/product/${product.slug}`} className="block overflow-hidden bg-panel">
        <img
          src={variant.images[0]}
          alt={product.name}
          className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </Link>
      <button
        type="button"
        aria-label="Toggle wishlist"
        onClick={() =>
          toggle({
            productId: product.id,
            name: product.name,
            price: product.price,
            currency: product.currency,
            image: variant.images[0],
            slug: product.slug,
          })
        }
        className={cn(
          'absolute right-3 top-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-canvas/80 text-base text-ink/70 backdrop-blur-sm',
          isWishlisted && 'text-accent',
        )}
      >
        {isWishlisted ? '♥' : '♡'}
      </button>

      <Link to={`/product/${product.slug}`} className="mt-3 block">
        <p className="text-sm text-ink">{product.name}</p>
        <p className="mt-1 text-sm text-muted">{formatPrice(product.price, product.currency)}</p>
      </Link>
    </div>
  )
}
