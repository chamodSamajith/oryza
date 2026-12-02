import { useState } from 'react'
import type { Rating } from '@/types/review'
import { StarRating } from '@/components/product/StarRating'
import { Button } from '@/components/common/Button'
import { addReview } from '@/data/reviewRepository'

const COOLDOWN_MS = 30_000

interface ReviewFormProps {
  productId: string
  onSubmitted?: () => void
}

export const ReviewForm = ({ productId, onSubmitted }: ReviewFormProps) => {
  const [author, setAuthor] = useState('')
  const [rating, setRating] = useState<Rating | 0>(0)
  const [comment, setComment] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [error, setError] = useState('')
  const [cooldownUntil, setCooldownUntil] = useState(0)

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

    addReview({
      id: crypto.randomUUID(),
      productId,
      author: author.trim() || 'Guest',
      rating,
      comment: comment.trim(),
      date: new Date().toISOString().slice(0, 10),
    })

    setAuthor('')
    setRating(0)
    setComment('')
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

      <div>
        <p className="mb-2 text-xs font-medium tracking-[0.1em] uppercase text-muted">Your Rating</p>
        <StarRating value={rating} onChange={(v) => setRating(v as Rating)} size="lg" />
      </div>

      <div>
        <label htmlFor="review-author" className="mb-2 block text-xs font-medium tracking-[0.1em] uppercase text-muted">
          Name (optional)
        </label>
        <input
          id="review-author"
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Guest"
          className="w-full border border-line bg-transparent px-3 py-2 text-sm text-ink outline-none placeholder:text-muted focus:border-accent"
        />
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
        Submit Review
      </Button>
    </form>
  )
}
