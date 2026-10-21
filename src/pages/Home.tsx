import { Hero } from '@/components/layout/Hero'
import { ProductRail } from '@/components/product/ProductRail'
import { getNewArrivals, getBestSellers } from '@/data/products'

const Home = () => (
  <div>
    <Hero />
    <ProductRail title="New Arrivals" products={getNewArrivals()} viewAllTo="/new-arrivals" />
    <ProductRail title="Best Sellers" products={getBestSellers()} viewAllTo="/best-sellers" />
  </div>
)

export default Home
