import { useMemo } from 'react'
import { useReviewStore } from '@/store/reviewStore'
import type { Rating, Review } from '@/types/review'

/** Reactive — reviews for a single product, newest first. */
export const useReviews = (productId: string) => {
  const allReviews = useReviewStore((s) => s.reviews)
  return useMemo(() => allReviews.filter((r) => r.productId === productId), [allReviews, productId])
}

export const getAverageRating = (reviews: Review[]) => {
  if (reviews.length === 0) return 0
  return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
}

export interface RatingBreakdownRow {
  star: Rating
  count: number
  percent: number
}

/** Count + share of reviews at each star level, 5 down to 1, for a rating-distribution bar. */
export const getRatingBreakdown = (reviews: Review[]): RatingBreakdownRow[] => {
  const total = reviews.length
  return ([5, 4, 3, 2, 1] as Rating[]).map((star) => {
    const count = reviews.filter((r) => r.rating === star).length
    return { star, count, percent: total === 0 ? 0 : Math.round((count / total) * 100) }
  })
}

/** The signed-in user's own review on this product, if they've already left one. */
export const getUserReview = (reviews: Review[], userId: string) =>
  reviews.find((r) => r.userId === userId)

export const upsertReview = (review: Review) => useReviewStore.getState().upsertReview(review)
