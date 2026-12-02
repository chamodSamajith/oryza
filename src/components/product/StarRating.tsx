import { cn } from '@/utils/cn'

interface StarRatingProps {
  value: number
  onChange?: (value: number) => void
  size?: 'sm' | 'md' | 'lg'
}

const sizeClasses = { sm: 'text-sm', md: 'text-lg', lg: 'text-2xl' }

/** Display mode when `onChange` is omitted; interactive picker mode when provided. */
export const StarRating = ({ value, onChange, size = 'sm' }: StarRatingProps) => {
  const interactive = Boolean(onChange)
  const rounded = Math.round(value)

  return (
    <div className={cn('flex items-center gap-0.5 text-gold', sizeClasses[size])} role={interactive ? 'radiogroup' : undefined} aria-label={interactive ? 'Rating' : `${value.toFixed(1)} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) =>
        interactive ? (
          <button
            key={star}
            type="button"
            onClick={() => onChange?.(star)}
            aria-label={`${star} star${star > 1 ? 's' : ''}`}
            className={cn('cursor-pointer leading-none transition-transform hover:scale-110', star <= value ? 'text-gold' : 'text-line')}
          >
            ★
          </button>
        ) : (
          <span key={star} aria-hidden className={cn('leading-none', star <= rounded ? 'text-gold' : 'text-line')}>
            ★
          </span>
        ),
      )}
    </div>
  )
}
