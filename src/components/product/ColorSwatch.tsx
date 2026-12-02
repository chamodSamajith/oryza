import type { ProductColor } from '@/types/product'
import { cn } from '@/utils/cn'

interface ColorSwatchProps {
  colors: ProductColor[]
  selected: string
  onSelect: (name: string) => void
}

export const ColorSwatch = ({ colors, selected, onSelect }: ColorSwatchProps) => (
  <div className="flex items-center gap-3">
    {colors.map((c) => (
      <button
        key={c.name}
        type="button"
        onClick={() => onSelect(c.name)}
        aria-label={c.name}
        title={c.name}
        className={cn(
          'h-7 w-7 cursor-pointer rounded-full border border-line ring-offset-2 ring-offset-canvas transition-shadow',
          selected === c.name && 'ring-2 ring-accent',
        )}
        style={{ backgroundColor: c.hex }}
      />
    ))}
  </div>
)
