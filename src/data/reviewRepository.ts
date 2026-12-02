import { useMemo } from 'react'
import { useReviewStore } from '@/store/reviewStore'
import type { Review } from '@/types/review'

/** Reactive — reviews for a single product, newest first. */
export const useReviews = (productId: string) => {
  const allReviews = useReviewStore((s) => s.reviews)
  return useMemo(() => allReviews.filter((r) => r.productId === productId), [allReviews, productId])
}

export const getAverageRating = (reviews: Review[]) => {
  if (reviews.length === 0) return 0
  return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
}

export const addReview = (review: Review) => useReviewStore.getState().addReview(review)
