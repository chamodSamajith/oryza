import { Link } from 'react-router-dom'
import { useCartStore } from '@/store/cartStore'
import { formatPrice } from '@/utils/format'
import { Button } from '@/components/common/Button'
import { QuantityStepper } from '@/components/common/QuantityStepper'
import { openWhatsAppCheckout } from '@/utils/whatsapp'
import { useCurrentUser, recordPurchase } from '@/data/userRepository'

const Cart = () => {
  const items = useCartStore((s) => s.items)
  const updateQuantity = useCartStore((s) => s.updateQuantity)
  const removeItem = useCartStore((s) => s.removeItem)
  const subtotal = useCartStore((s) => s.subtotal())
  const currentUser = useCurrentUser()

  const handleCheckout = () => {
    if (currentUser) items.forEach((item) => recordPurchase(item.productId))
    openWhatsAppCheckout(items)
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-[1600px] px-5 py-32 text-center text-ink">
        <h1 className="font-display text-2xl uppercase">Your Bag is Empty</h1>
        <Link to="/" className="mt-4 inline-block text-sm underline hover:text-accent">
          Continue shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-5 py-28 text-ink">
      <h1 className="mb-10 font-display text-2xl tracking-wide uppercase">Your Bag</h1>

      <div className="divide-y divide-line">
        {items.map((item) => (
          <div key={`${item.productId}-${item.color}-${item.size}`} className="flex gap-5 py-6">
            <img src={item.image} alt={item.name} className="h-32 w-24 object-cover" />
            <div className="flex flex-1 flex-col justify-between">
              <div>
                <p className="text-sm font-medium">{item.name}</p>
                <p className="mt-1 text-xs text-muted">
                  {item.color} · Size {item.size}
                </p>
                <p className="mt-1 text-sm">{formatPrice(item.price, item.currency)}</p>
              </div>
              <div className="flex items-center justify-between">
                <QuantityStepper
                  value={item.quantity}
                  onChange={(q) => updateQuantity(item.productId, item.color, item.size, q)}
                />
                <button
                  onClick={() => removeItem(item.productId, item.color, item.size)}
                  className="cursor-pointer text-xs text-muted underline hover:text-accent"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 flex items-center justify-between border-t border-line pt-6">
        <span className="text-sm font-medium uppercase tracking-wide">Subtotal</span>
        <span className="text-lg">{formatPrice(subtotal, items[0].currency)}</span>
      </div>

      <Button fullWidth className="mt-6" onClick={handleCheckout}>
        Checkout via WhatsApp
      </Button>
      <p className="mt-3 text-center text-xs text-muted">
        You&apos;ll be redirected to WhatsApp to confirm your order with us.
      </p>
    </div>
  )
}

export default Cart
