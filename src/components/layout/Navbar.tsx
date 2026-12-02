import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCategories } from '@/data/categoryRepository'
import { useCartStore } from '@/store/cartStore'
import { useWishlistStore } from '@/store/wishlistStore'
import { useCurrentUser } from '@/data/userRepository'
import { Logo } from '@/components/layout/Logo'
import { Badge } from '@/components/common/Badge'
import { SearchOverlay } from '@/components/layout/SearchOverlay'
import { MobileMenu } from '@/components/layout/MobileMenu'
import { cn } from '@/utils/cn'

const navLinks = [
  { label: 'New Arrivals', to: '/new-arrivals' },
  { label: 'Women', to: '/women', mega: 'women' as const },
  { label: 'Men', to: '/men', mega: 'men' as const },
  { label: 'Collections', to: '/collections' },
  { label: 'Best Sellers', to: '/best-sellers' },
  { label: 'About Oryza', to: '/about' },
]

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [openMega, setOpenMega] = useState<string | null>(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const cartCount = useCartStore((s) => s.count())
  const wishlistCount = useWishlistStore((s) => s.items.length)
  const categories = useCategories()
  const currentUser = useCurrentUser()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-30 border-b border-line bg-canvas/95 text-ink backdrop-blur-sm transition-shadow duration-300',
          scrolled && 'shadow-lg shadow-black/40',
        )}
        onMouseLeave={() => setOpenMega(null)}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-4 lg:px-10">
          <button
            className="lg:hidden text-xl cursor-pointer"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            ☰
          </button>

          <Logo dark className="lg:flex-none" />

          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <div
                key={link.to}
                onMouseEnter={() => setOpenMega(link.mega ?? null)}
                className="relative"
              >
                <Link
                  to={link.to}
                  onClick={() => setOpenMega(null)}
                  className="group relative text-[11px] font-medium tracking-[0.15em] uppercase text-ink/80 transition-colors hover:text-ink"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
                </Link>
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <button
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
              className="cursor-pointer text-lg text-ink/80 transition-colors hover:text-accent"
            >
              ⌕
            </button>
            <Link to="/wishlist" aria-label="Wishlist" className="relative text-lg text-ink/80 transition-colors hover:text-accent">
              ♡
              <Badge count={wishlistCount} />
            </Link>
            <Link
              to="/account"
              aria-label="Account"
              className="flex items-center gap-1.5 text-ink/80 transition-colors hover:text-accent"
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
              </svg>
              <span className="hidden text-[11px] font-medium tracking-[0.1em] uppercase xl:inline">
                {currentUser ? `Hi, ${currentUser.name.split(' ')[0]}` : 'Sign In'}
              </span>
            </Link>
            <Link to="/cart" aria-label="Cart" className="relative text-lg text-ink/80 transition-colors hover:text-accent">
              🛍
              <Badge count={cartCount} />
            </Link>
          </div>
        </div>

        {openMega && (
          <div
            className="hidden lg:block border-t border-line bg-panel text-ink"
            onMouseEnter={() => setOpenMega(openMega)}
          >
            <div className="mx-auto max-w-[1600px] px-10 py-8">
              <div className="flex gap-16">
                {categories
                  .filter((c) => c.gender === openMega)
                  .map((c) => (
                    <div key={c.gender}>
                      <p className="mb-4 text-[11px] font-medium tracking-[0.15em] uppercase text-muted">
                        {c.label}
                      </p>
                      <ul className="space-y-3">
                        {c.subcategories.map((sub) => (
                          <li key={sub.slug}>
                            <Link
                              to={`/${c.gender}/${sub.slug}`}
                              onClick={() => setOpenMega(null)}
                              className="text-sm text-ink/80 hover:text-accent"
                            >
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}
      </header>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
