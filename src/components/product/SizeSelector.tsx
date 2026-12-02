import { useState } from 'react'
import type { Size } from '@/types/product'
import { cn } from '@/utils/cn'
import { SizeGuideModal } from '@/components/product/SizeGuideModal'

const ALL_SIZES: Size[] = ['XS', 'S', 'M', 'L', 'XL', '2XL']

interface SizeSelectorProps {
  available: Size[]
  selected: Size | null
  onSelect: (size: Size) => void
}

export const SizeSelector = ({ available, selected, onSelect }: SizeSelectorProps) => {
  const [guideOpen, setGuideOpen] = useState(false)

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-medium tracking-[0.1em] uppercase text-muted">Size</span>
        <button
          type="button"
          onClick={() => setGuideOpen(true)}
          className="cursor-pointer text-xs text-ink/80 underline underline-offset-2 hover:text-accent"
        >
          Size Guide
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {ALL_SIZES.map((size) => {
          const disabled = !available.includes(size)
          return (
            <button
              key={size}
              type="button"
              disabled={disabled}
              onClick={() => onSelect(size)}
              className={cn(
                'h-10 min-w-10 cursor-pointer border px-3 text-xs text-ink',
                selected === size ? 'border-accent bg-accent text-ink' : 'border-line',
                disabled && 'cursor-not-allowed border-line/40 text-muted/50 line-through',
              )}
            >
              {size}
            </button>
          )
        })}
      </div>
      <SizeGuideModal open={guideOpen} onClose={() => setGuideOpen(false)} />
    </div>
  )
}
