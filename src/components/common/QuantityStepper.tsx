interface QuantityStepperProps {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
}

export const QuantityStepper = ({ value, onChange, min = 1, max = 10 }: QuantityStepperProps) => (
  <div className="flex items-center border border-line text-ink">
    <button
      type="button"
      className="h-10 w-10 cursor-pointer text-lg hover:text-accent disabled:opacity-30"
      disabled={value <= min}
      onClick={() => onChange(Math.max(min, value - 1))}
      aria-label="Decrease quantity"
    >
      −
    </button>
    <span className="w-8 text-center text-sm">{value}</span>
    <button
      type="button"
      className="h-10 w-10 cursor-pointer text-lg hover:text-accent disabled:opacity-30"
      disabled={value >= max}
      onClick={() => onChange(Math.min(max, value + 1))}
      aria-label="Increase quantity"
    >
      +
    </button>
  </div>
)
