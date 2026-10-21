import type { CartItem } from '@/types/product'
import { formatPrice } from '@/utils/format'

const OWNER_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER ?? ''

const lineForItem = (item: CartItem) =>
  `• ${item.name} — ${item.color}, Size ${item.size} × ${item.quantity} — ${formatPrice(
    item.price * item.quantity,
    item.currency,
  )}`

export const buildWhatsAppMessage = (items: CartItem[]) => {
  const lines = items.map(lineForItem)
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const currency = items[0]?.currency ?? 'LKR'

  return [
    'Hi ORYZA! I would like to order:',
    '',
    ...lines,
    '',
    `Total: ${formatPrice(total, currency)}`,
  ].join('\n')
}

export const buildWhatsAppUrl = (items: CartItem[]) => {
  const message = buildWhatsAppMessage(items)
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${OWNER_NUMBER}?text=${encoded}`
}

export const openWhatsAppCheckout = (items: CartItem[]) => {
  const url = buildWhatsAppUrl(items)
  window.open(url, '_blank', 'noopener,noreferrer')
  return url
}
