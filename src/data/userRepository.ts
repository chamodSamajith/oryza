import { useMemo } from 'react'
import { useUserStore } from '@/store/userStore'
import type { User } from '@/types/user'

/** Reactive — the signed-in user (password stripped), or null when signed out. */
export const useCurrentUser = (): User | null => {
  const currentUserId = useUserStore((s) => s.currentUserId)
  const users = useUserStore((s) => s.users)
  return useMemo(() => {
    const record = users.find((u) => u.id === currentUserId)
    if (!record) return null
    const { password: _password, ...user } = record
    return user
  }, [users, currentUserId])
}

export const hasPurchased = (user: User | null, productId: string) =>
  user?.purchasedProductIds.includes(productId) ?? false

export const register = (name: string, email: string, password: string) =>
  useUserStore.getState().register(name, email, password)

export const login = (email: string, password: string) => useUserStore.getState().login(email, password)

/** FE-only placeholder — see loginWithProvider's doc comment in userStore.ts. */
export const loginWithProvider = (provider: 'google' | 'facebook') =>
  useUserStore.getState().loginWithProvider(provider)

export const logout = () => useUserStore.getState().logout()

/** Call when a logged-in user checks out via WhatsApp — the FE-only proxy for "verified purchase". */
export const recordPurchase = (productId: string) => useUserStore.getState().recordPurchase(productId)
