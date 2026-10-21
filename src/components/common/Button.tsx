import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  fullWidth?: boolean
}

const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: 'bg-black text-white hover:bg-neutral-800',
  secondary: 'bg-white text-black border border-black hover:bg-black hover:text-white',
  outline: 'bg-transparent text-black border border-neutral-300 hover:border-black',
  ghost: 'bg-transparent text-black hover:bg-neutral-100',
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
