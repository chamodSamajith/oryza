import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Rating } from '@/types/review'
import { StarRating } from '@/components/product/StarRating'
import { Button } from '@/components/common/Button'
import { useReviews, upsertReview, getUserReview } from '@/data/reviewRepository'
import { useCurrentUser, hasPurchased } from '@/data/userRepository'

const COOLDOWN_MS = 30_000

interface ReviewFormProps {
  productId: string
  onSubmitted?: () => void
}

export const ReviewForm = ({ productId, onSubmitted }: ReviewFormProps) => {
  const user = useCurrentUser()
  const reviews = useReviews(productId)
  const existingReview = useMemo(
    () => (user ? getUserReview(reviews, user.id) : undefined),
    [reviews, user],
  )

  const [rating, setRating] = useState<Rating | 0>(existingReview?.rating ?? 0)
  const [comment, setComment] = useState(existingReview?.comment ?? '')
  const [loadedReviewId, setLoadedReviewId] = useState(existingReview?.id)
  const [honeypot, setHoneypot] = useState('')
  const [error, setError] = useState('')
  const [cooldownUntil, setCooldownUntil] = useState(0)

  if (existingReview?.id !== loadedReviewId) {
    setRating(existingReview?.rating ?? 0)
    setComment(existingReview?.comment ?? '')
    setLoadedReviewId(existingReview?.id)
  }

  if (!user) {
    return (
      <p className="text-sm text-muted">
        Only customers who&apos;ve purchased this item can leave a review.{' '}
        <Link to="/account" className="text-ink underline hover:text-accent">
          Log in or create an account
        </Link>
        .
      </p>
    )
  }

  if (!hasPurchased(user, productId)) {
    return (
      <p className="text-sm text-muted">
        You can review this item once you&apos;ve checked out via WhatsApp while signed in — that&apos;s
        how we verify a purchase for now.
      </p>
    )
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (honeypot) return // bot trap — silently drop
    if (Date.now() < cooldownUntil) {
      setError('Please wait a moment before submitting another review.')
      return
    }
    if (rating === 0) {
      setError('Please select a star rating.')
      return
    }
    if (comment.trim().length < 10) {
      setError('Please write at least a few words about your experience.')
      return
    }

    upsertReview({
      id: existingReview?.id ?? crypto.randomUUID(),
      productId,
      userId: user.id,
      author: user.name,
      rating,
      comment: comment.trim(),
      date: new Date().toISOString().slice(0, 10),
    })

    setError('')
    setCooldownUntil(Date.now() + COOLDOWN_MS)
    onSubmitted?.()
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />

      <p className="text-xs text-muted">
        {existingReview ? 'Editing your review as' : 'Reviewing as'}{' '}
        <span className="text-ink">{user.name}</span> — verified purchase.
      </p>

      <div>
        <p className="mb-2 text-xs font-medium tracking-[0.1em] uppercase text-muted">Your Rating</p>
        <StarRating value={rating} onChange={(v) => setRating(v as Rating)} size="lg" />
      </div>

      <div>
        <label htmlFor="review-comment" className="mb-2 block text-xs font-medium tracking-[0.1em] uppercase text-muted">
          Your Review
        </label>
        <textarea
          id="review-comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={4}
          placeholder="Share your thoughts on fit, fabric, and quality..."
          className="w-full border border-line bg-transparent px-3 py-2 text-sm text-ink outline-none placeholder:text-muted focus:border-accent"
        />
      </div>

      {error && <p className="text-xs text-accent">{error}</p>}

      <Button type="submit" variant="secondary">
        {existingReview ? 'Update Review' : 'Submit Review'}
      </Button>
    </form>
  )
}
