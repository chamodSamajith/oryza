import { Link } from 'react-router-dom'
import { Drawer } from '@/components/common/Drawer'
import { categories } from '@/data/categories'

const navLinks = [
  { label: 'New Arrivals', to: '/new-arrivals' },
  { label: 'Collections', to: '/collections' },
  { label: 'Best Sellers', to: '/best-sellers' },
  { label: 'About Oryza', to: '/about' },
]

export const MobileMenu = ({ open, onClose }: { open: boolean; onClose: () => void }) => (
  <Drawer open={open} onClose={onClose} title="Menu" side="left">
    <div className="divide-y divide-neutral-200">
      {categories.map((group) => (
        <div key={group.gender} className="px-5 py-5">
          <p className="mb-3 text-xs font-medium tracking-[0.15em] uppercase text-neutral-400">
            {group.label}
          </p>
          <ul className="space-y-3">
            {group.subcategories.map((sub) => (
              <li key={sub.slug}>
                <Link
                  to={`/${group.gender}/${sub.slug}`}
                  onClick={onClose}
                  className="text-sm uppercase tracking-wide"
                >
                  {sub.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="px-5 py-5">
        <ul className="space-y-3">
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link to={link.to} onClick={onClose} className="text-sm uppercase tracking-wide">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </Drawer>
)
