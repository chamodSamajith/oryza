import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Review } from '@/types/review'
import { reviews as seedReviews } from '@/data/reviews'

interface ReviewState {
  reviews: Review[]
  /** Adds a new review, or replaces the same user's existing review on that product (one review per user per product). */
  upsertReview: (review: Review) => void
}

/** Live reviews, seeded once from src/data/reviews.ts — same pattern as productStore/categoryStore. */
export const useReviewStore = create<ReviewState>()(
  persist(
    (set) => ({
      reviews: seedReviews,
      upsertReview: (review) =>
        set((state) => {
          const existingIndex = review.userId
            ? state.reviews.findIndex((r) => r.productId === review.productId && r.userId === review.userId)
            : -1
          if (existingIndex === -1) return { reviews: [review, ...state.reviews] }
          const next = [...state.reviews]
          next[existingIndex] = review
          return { reviews: next }
        }),
    }),
    { name: 'oryza-reviews' },
  ),
)
