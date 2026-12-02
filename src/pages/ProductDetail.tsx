import { useMemo, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useAllProducts, getProductBySlug } from '@/data/productRepository'
import { formatPrice } from '@/utils/format'
import { ColorSwatch } from '@/components/product/ColorSwatch'
import { SizeSelector } from '@/components/product/SizeSelector'
import { Button } from '@/components/common/Button'
import { QuantityStepper } from '@/components/common/QuantityStepper'
import { useCartStore } from '@/store/cartStore'
import { useWishlistStore } from '@/store/wishlistStore'
import { openWhatsAppCheckout } from '@/utils/whatsapp'
import type { Size } from '@/types/product'
import { useReviews, getAverageRating, getRatingBreakdown } from '@/data/reviewRepository'
import { StarRating } from '@/components/product/StarRating'
import { ReviewList } from '@/components/product/ReviewList'
import { ReviewForm } from '@/components/product/ReviewForm'
import { RatingBreakdown } from '@/components/product/RatingBreakdown'
import { AnimatedHeading } from '@/components/common/AnimatedHeading'
import { useCurrentUser, recordPurchase } from '@/data/userRepository'

const ProductDetail = () => {
  const { slug } = useParams()
  const allProducts = useAllProducts()
  const product = useMemo(
    () => (slug ? getProductBySlug(allProducts, slug) : undefined),
    [allProducts, slug],
  )
  const reviews = useReviews(product?.id ?? '')
  const averageRating = useMemo(() => getAverageRating(reviews), [reviews])
  const ratingBreakdown = useMemo(() => getRatingBreakdown(reviews), [reviews])
  const currentUser = useCurrentUser()

  const [colorName, setColorName] = useState(product?.variants[0]?.color.name ?? '')
  const [size, setSize] = useState<Size | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(0)

  const addItem = useCartStore((s) => s.addItem)
  const toggleWishlist = useWishlistStore((s) => s.toggle)
  const isWishlisted = useWishlistStore((s) => s.isWishlisted(product?.id ?? ''))

  const variant = useMemo(
    () => product?.variants.find((v) => v.color.name === colorName) ?? product?.variants[0],
    [product, colorName],
  )

  if (!product || !variant) {
    return (
      <div className="mx-auto max-w-[1600px] px-5 py-32 text-center text-ink">
        <p>Product not found.</p>
        <Link to="/" className="underline hover:text-accent">
          Back home
        </Link>
      </div>
    )
  }

  const buildCartItem = () => ({
    productId: product.id,
    name: product.name,
    price: product.price,
    currency: product.currency,
    image: variant.images[0],
    color: variant.color.name,
    size: size ?? variant.sizes[0],
    quantity,
  })

  const handleAddToBag = () => {
    if (!size) return
    addItem(buildCartItem())
  }

  const handleBuyNow = () => {
    if (!size) return
    if (currentUser) recordPurchase(product.id)
    openWhatsAppCheckout([buildCartItem()])
  }

  return (
    <div className="mx-auto max-w-[1600px] px-5 py-28 lg:px-10">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <div className="aspect-[3/4] w-full overflow-hidden bg-panel">
            <img
              src={variant.images[activeImage]}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-3 flex gap-3">
            {variant.images.map((img, i) => (
              <button
                key={img}
                onClick={() => setActiveImage(i)}
                className={`h-20 w-16 cursor-pointer overflow-hidden border ${
                  activeImage === i ? 'border-accent' : 'border-transparent'
                }`}
              >
                <img src={img} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="lg:pt-4">
          <AnimatedHeading as="h1" className="font-display text-2xl tracking-wide uppercase text-ink">
            {product.name}
          </AnimatedHeading>
          <div className="mt-2 flex items-center gap-2">
            <StarRating value={averageRating} />
            <a href="#reviews" className="text-xs text-muted hover:text-accent">
              {reviews.length > 0
                ? `${averageRating.toFixed(1)} (${reviews.length} review${reviews.length === 1 ? '' : 's'})`
                : 'No reviews yet'}
            </a>
          </div>
          <p className="mt-2 text-lg text-ink">{formatPrice(product.price, product.currency)}</p>
          <p className="mt-6 text-sm leading-relaxed text-muted">{product.description}</p>

          <div className="mt-8">
            <p className="mb-2 text-xs font-medium tracking-[0.1em] uppercase text-muted">
              Colour: <span className="text-ink">{colorName}</span>
            </p>
            <ColorSwatch
              colors={product.variants.map((v) => v.color)}
              selected={colorName}
              onSelect={(name) => {
                setColorName(name)
                setActiveImage(0)
                setSize(null)
              }}
            />
          </div>

          <div className="mt-8">
            <SizeSelector available={variant.sizes} selected={size} onSelect={setSize} />
            {!size && <p className="mt-2 text-xs text-muted">Please select a size.</p>}
          </div>

          <div className="mt-8 flex items-center gap-4">
            <span className="text-xs font-medium tracking-[0.1em] uppercase text-muted">Qty</span>
            <QuantityStepper value={quantity} onChange={setQuantity} />
          </div>

          <div className="mt-8 space-y-3">
            <Button fullWidth disabled={!size} onClick={handleAddToBag}>
              Add to Bag
            </Button>
            <Button fullWidth variant="secondary" disabled={!size} onClick={handleBuyNow}>
              Buy Now
            </Button>
            <button
              type="button"
              onClick={() =>
                toggleWishlist({
                  productId: product.id,
                  name: product.name,
                  price: product.price,
                  currency: product.currency,
                  image: variant.images[0],
                  slug: product.slug,
                })
              }
              className="flex w-full cursor-pointer items-center justify-center gap-2 py-3 text-xs font-medium tracking-[0.15em] uppercase text-ink/80 hover:text-accent"
            >
              <span>{isWishlisted ? '♥' : '♡'}</span> Add to Wishlist
            </button>
          </div>
        </div>
      </div>

      <div id="reviews" className="mx-auto mt-24 max-w-3xl scroll-mt-28">
        <h2 className="font-display text-xl tracking-wide uppercase text-ink">
          Reviews {reviews.length > 0 && `(${reviews.length})`}
        </h2>
        {reviews.length > 0 && (
          <div className="mt-6 max-w-sm">
            <RatingBreakdown rows={ratingBreakdown} total={reviews.length} />
          </div>
        )}
        <div className="mt-6 grid grid-cols-1 gap-12 md:grid-cols-2">
          <ReviewList reviews={reviews} />
          <ReviewForm productId={product.id} />
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
