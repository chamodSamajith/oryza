import { Link } from 'react-router-dom'
import monogram from '@/assets/oryza-monogram.png'
import { cn } from '@/utils/cn'

interface LogoProps {
  dark?: boolean
  className?: string
}

/** Compact navbar/footer lockup: monogram icon + ORYZA wordmark, built from
 * our own crops of the brand logo so it scales crisply at small sizes. */
export const Logo = ({ dark = false, className }: LogoProps) => (
  <Link to="/" className={cn('flex items-center gap-2', className)} aria-label="ORYZA home">
    <img
      src={monogram}
      alt=""
      className="h-7 w-auto"
      style={dark ? undefined : { filter: 'invert(1)' }}
    />
    <span
      className={cn(
        'font-display text-xl font-semibold tracking-[0.2em]',
        dark ? 'text-white' : 'text-black',
      )}
    >
      ORYZA
    </span>
  </Link>
)
