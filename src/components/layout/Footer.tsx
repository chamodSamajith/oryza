import { Link } from 'react-router-dom'
import logoFull from '@/assets/oryza-logo-full.png'
import { useCategories } from '@/data/categoryRepository'

const CURRENT_YEAR = new Date().getFullYear()

export const Footer = () => {
  const categories = useCategories()

  return (
    <footer className="border-t border-line bg-panel text-ink">
      <div className="mx-auto max-w-[1600px] px-6 py-16 lg:px-10">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          {categories.map((group) => (
            <div key={group.gender}>
              <p className="mb-4 text-[11px] font-medium tracking-[0.15em] uppercase text-muted">
                {group.label}
              </p>
              <ul className="space-y-2">
                {group.subcategories.map((sub) => (
                  <li key={sub.slug}>
                    <Link
                      to={`/${group.gender}/${sub.slug}`}
                      className="text-sm text-ink/70 hover:text-accent"
                    >
                      {sub.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="mb-4 text-[11px] font-medium tracking-[0.15em] uppercase text-muted">
              Company
            </p>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-sm text-ink/70 hover:text-accent">
                  About Oryza
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="text-sm text-ink/70 hover:text-accent">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-sm text-ink/70 hover:text-accent">
                  Bag
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center gap-4 border-t border-line pt-10 text-center">
          <img src={logoFull} alt="ORYZA — Clothing Beyond the Ordinary" className="h-24 w-auto" />
          <p className="text-xs text-muted">
            © {CURRENT_YEAR} ORYZA — Clothing Beyond the Ordinary. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
