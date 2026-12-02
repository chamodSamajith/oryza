export interface User {
  id: string
  name: string
  email: string
  /** Product ids this account has checked out via WhatsApp — the FE-only stand-in for a verified purchase. */
  purchasedProductIds: string[]
  /** How this account was created. 'google'/'facebook' are FE-only demo placeholders — see userStore.ts. */
  provider: 'local' | 'google' | 'facebook'
}
