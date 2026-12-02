import type { RatingBreakdownRow } from '@/data/reviewRepository'

interface RatingBreakdownProps {
  rows: RatingBreakdownRow[]
  total: number
}

export const RatingBreakdown = ({ rows, total }: RatingBreakdownProps) => {
  if (total === 0) return null

  return (
    <div className="space-y-1.5">
      {rows.map(({ star, count, percent }) => (
        <div key={star} className="flex items-center gap-3 text-xs text-muted">
          <span className="w-10 shrink-0">{star} star</span>
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
            <div className="h-full rounded-full bg-gold" style={{ width: `${percent}%` }} />
          </div>
          <span className="w-8 shrink-0 text-right">{count}</span>
        </div>
      ))}
    </div>
  )
}
