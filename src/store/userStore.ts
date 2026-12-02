import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User } from '@/types/user'

/**
 * FE-only stand-in for accounts. Passwords are kept in plain text in
 * localStorage, which is fine for a local demo but must NOT ship like this —
 * replace with real backend auth (hashed passwords, server-issued sessions)
 * before this is used for real customers.
 */
interface UserRecord extends User {
  /** Social-login demo accounts have no password — see loginWithProvider. */
  password: string | null
}

interface UserState {
  users: UserRecord[]
  currentUserId: string | null
  register: (name: string, email: string, password: string) => { ok: boolean; error?: string }
  login: (email: string, password: string) => { ok: boolean; error?: string }
  /**
   * FE-only placeholder for social login: no real Google/Facebook OAuth call is made.
   * Signs into (creating on first use) one shared demo account per provider in this
   * browser. Replace with real OAuth (Google Identity Services / Facebook Login SDK)
   * wired to a backend session before this ships to real customers.
   */
  loginWithProvider: (provider: 'google' | 'facebook') => void
  logout: () => void
  recordPurchase: (productId: string) => void
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      users: [],
      currentUserId: null,

      register: (name, email, password) => {
        const normalizedEmail = email.trim().toLowerCase()
        if (get().users.some((u) => u.email === normalizedEmail)) {
          return { ok: false, error: 'An account with this email already exists.' }
        }
        const user: UserRecord = {
          id: crypto.randomUUID(),
          name: name.trim(),
          email: normalizedEmail,
          password,
          provider: 'local',
          purchasedProductIds: [],
        }
        set((state) => ({ users: [...state.users, user], currentUserId: user.id }))
        return { ok: true }
      },

      login: (email, password) => {
        const normalizedEmail = email.trim().toLowerCase()
        const match = get().users.find((u) => u.email === normalizedEmail && u.password === password)
        if (!match) return { ok: false, error: 'Incorrect email or password.' }
        set({ currentUserId: match.id })
        return { ok: true }
      },

      loginWithProvider: (provider) => {
        const demoEmail = `demo.${provider}@oryza.local`
        const existing = get().users.find((u) => u.email === demoEmail)
        if (existing) {
          set({ currentUserId: existing.id })
          return
        }
        const user: UserRecord = {
          id: crypto.randomUUID(),
          name: provider === 'google' ? 'Google User' : 'Facebook User',
          email: demoEmail,
          password: null,
          provider,
          purchasedProductIds: [],
        }
        set((state) => ({ users: [...state.users, user], currentUserId: user.id }))
      },

      logout: () => set({ currentUserId: null }),

      recordPurchase: (productId) =>
        set((state) => {
          const { currentUserId } = state
          if (!currentUserId) return state
          return {
            users: state.users.map((u) =>
              u.id === currentUserId && !u.purchasedProductIds.includes(productId)
                ? { ...u, purchasedProductIds: [...u.purchasedProductIds, productId] }
                : u,
            ),
          }
        }),
    }),
    { name: 'oryza-users' },
  ),
)
