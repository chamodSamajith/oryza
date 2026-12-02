import { Hero } from '@/components/layout/Hero'
import { ProductRail } from '@/components/product/ProductRail'
import { useAllProducts, getNewArrivals, getBestSellers } from '@/data/productRepository'

const Home = () => {
  const products = useAllProducts()

  return (
    <div>
      <Hero />
      <ProductRail title="New Arrivals" products={getNewArrivals(products)} viewAllTo="/new-arrivals" />
      <ProductRail title="Best Sellers" products={getBestSellers(products)} viewAllTo="/best-sellers" />
    </div>
  )
}

export default Home
