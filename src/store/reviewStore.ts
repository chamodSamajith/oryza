import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Review } from '@/types/review'
import { reviews as seedReviews } from '@/data/reviews'

interface ReviewState {
  reviews: Review[]
  addReview: (review: Review) => void
}

/** Live reviews, seeded once from src/data/reviews.ts — same pattern as productStore/categoryStore. */
export const useReviewStore = create<ReviewState>()(
  persist(
    (set) => ({
      reviews: seedReviews,
      addReview: (review) => set((state) => ({ reviews: [review, ...state.reviews] })),
    }),
    { name: 'oryza-reviews' },
  ),
)
