import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  fullWidth?: boolean
}

const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: 'bg-accent text-ink hover:brightness-110',
  secondary: 'bg-transparent text-ink border border-line hover:border-accent hover:text-accent',
  outline: 'bg-transparent text-muted border border-line hover:border-ink hover:text-ink',
  ghost: 'bg-transparent text-ink hover:bg-panel-2',
}

export const Button = ({ variant = 'primary', fullWidth, className, ...props }: ButtonProps) => (
  <button
    className={cn(
      'inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-medium tracking-[0.15em] uppercase transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed',
      variants[variant],
      fullWidth && 'w-full',
      className,
    )}
    {...props}
  />
)
