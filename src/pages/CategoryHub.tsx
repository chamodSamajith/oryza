import { Link, useParams } from 'react-router-dom'
import { useCategories, getCategoryGroup, getRealSubcategories } from '@/data/categoryRepository'
import { AnimatedHeading } from '@/components/common/AnimatedHeading'
import { Reveal } from '@/components/common/Reveal'

const taglines: Record<string, string> = {
  women: 'Grace in Every Detail.',
  men: 'Modern Essentials for Every Journey.',
}

const CategoryHub = () => {
  const { gender } = useParams()
  const categories = useCategories()
  const group = gender ? getCategoryGroup(categories, gender) : undefined
  const tiles = getRealSubcategories(group)

  if (!group) {
    return (
      <div className="mx-auto max-w-[1600px] px-5 py-32 text-center text-ink">
        <p>Category not found.</p>
      </div>
    )
  }

  return (
    <div>
      <section className="relative flex h-[48vh] min-h-[320px] items-center overflow-hidden bg-panel">
        {tiles[0]?.image && (
          <img
            src={tiles[0].image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/40 to-transparent" />
        <div className="relative z-10 px-6 lg:px-16">
          <AnimatedHeading as="h1" className="font-display text-4xl tracking-wide uppercase text-ink sm:text-5xl">
            {`${group.label}'s Collection`}
          </AnimatedHeading>
          <p className="mt-3 text-sm tracking-wide text-muted">
            {taglines[group.gender] ?? 'Clothing Beyond the Ordinary.'}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1600px] px-5 py-14 lg:px-10">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {tiles.map((tile, i) => (
            <Reveal key={tile.slug} delay={i * 0.06}>
              <Link to={`/${group.gender}/${tile.slug}`} className="group block overflow-hidden">
                <div className="aspect-[3/4] w-full overflow-hidden bg-panel">
                  {tile.image && (
                    <img
                      src={tile.image}
                      alt={tile.label}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  )}
                </div>
                <p className="mt-3 text-center text-xs font-medium tracking-[0.15em] uppercase text-ink group-hover:text-accent">
                  {tile.label}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CategoryHub
