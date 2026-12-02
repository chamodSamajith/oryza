import type { Review } from '@/types/review'
import { StarRating } from '@/components/product/StarRating'

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-LK', { year: 'numeric', month: 'short', day: 'numeric' })

export const ReviewList = ({ reviews }: { reviews: Review[] }) => {
  if (reviews.length === 0) {
    return <p className="text-sm text-muted">No reviews yet — be the first to share your thoughts.</p>
  }

  return (
    <div className="space-y-6">
      {reviews.map((review) => (
        <div key={review.id} className="border-b border-line pb-6">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-ink">{review.author}</p>
            <span className="text-xs text-muted">{formatDate(review.date)}</span>
          </div>
          <div className="mt-1">
            <StarRating value={review.rating} />
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted">{review.comment}</p>
        </div>
      ))}
    </div>
  )
}
