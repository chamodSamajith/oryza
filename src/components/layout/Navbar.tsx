import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { categories } from '@/data/categories'
import { useCartStore } from '@/store/cartStore'
import { useWishlistStore } from '@/store/wishlistStore'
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
  const location = useLocation()

  const cartCount = useCartStore((s) => s.count())
  const wishlistCount = useWishlistStore((s) => s.items.length)

  const isHome = location.pathname === '/'
  const solid = scrolled || !isHome

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-30 transition-colors duration-300',
          solid ? 'bg-white text-black shadow-sm' : 'bg-transparent text-white',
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

          <Logo dark={!solid} className="lg:flex-none" />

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
                  className="text-[11px] font-medium tracking-[0.15em] uppercase hover:opacity-60"
                >
                  {link.label}
                </Link>
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <button aria-label="Search" onClick={() => setSearchOpen(true)} className="cursor-pointer text-lg">
              ⌕
            </button>
            <Link to="/wishlist" aria-label="Wishlist" className="relative text-lg">
              ♡
              <Badge count={wishlistCount} />
            </Link>
            <Link to="/account" aria-label="Account" className="text-lg">
              ⚬
            </Link>
            <Link to="/cart" aria-label="Cart" className="relative text-lg">
              🛍
              <Badge count={cartCount} />
            </Link>
          </div>
        </div>

        {openMega && (
          <div
            className="hidden lg:block border-t border-neutral-200 bg-white text-black"
            onMouseEnter={() => setOpenMega(openMega)}
          >
            <div className="mx-auto max-w-[1600px] px-10 py-8">
              <div className="flex gap-16">
                {categories
                  .filter((c) => c.gender === openMega)
                  .map((c) => (
                    <div key={c.gender}>
                      <p className="mb-4 text-[11px] font-medium tracking-[0.15em] uppercase text-neutral-400">
                        {c.label}
                      </p>
                      <ul className="space-y-3">
                        {c.subcategories.map((sub) => (
                          <li key={sub.slug}>
                            <Link
                              to={`/${c.gender}/${sub.slug}`}
                              onClick={() => setOpenMega(null)}
                              className="text-sm hover:underline"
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
