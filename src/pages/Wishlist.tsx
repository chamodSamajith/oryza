import { Link } from 'react-router-dom'
import { useWishlistStore } from '@/store/wishlistStore'
import { formatPrice } from '@/utils/format'

const Wishlist = () => {
  const items = useWishlistStore((s) => s.items)
  const remove = useWishlistStore((s) => s.remove)

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-[1600px] px-5 py-32 text-center text-ink">
        <h1 className="font-display text-2xl uppercase">Your Wishlist is Empty</h1>
        <Link to="/" className="mt-4 inline-block text-sm underline hover:text-accent">
          Continue shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1600px] px-5 py-28 lg:px-10 text-ink">
      <h1 className="mb-10 font-display text-2xl tracking-wide uppercase">Wishlist</h1>
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.productId} className="group relative">
            <Link to={`/product/${item.slug}`} className="block overflow-hidden bg-panel">
              <img src={item.image} alt={item.name} className="aspect-[3/4] w-full object-cover" />
            </Link>
            <button
              onClick={() => remove(item.productId)}
              className="absolute right-3 top-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-canvas/80 text-ink/80 backdrop-blur-sm hover:text-accent"
              aria-label="Remove from wishlist"
            >
              ✕
            </button>
            <Link to={`/product/${item.slug}`} className="mt-3 block">
              <p className="text-sm">{item.name}</p>
              <p className="mt-1 text-sm text-muted">{formatPrice(item.price, item.currency)}</p>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Wishlist
