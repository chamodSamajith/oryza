import { createBrowserRouter } from 'react-router-dom'
import App from '@/App'
import Home from '@/pages/Home'
import CollectionListing from '@/pages/CollectionListing'
import ProductDetail from '@/pages/ProductDetail'
import Wishlist from '@/pages/Wishlist'
import Cart from '@/pages/Cart'
import About from '@/pages/About'
import Account from '@/pages/Account'
import NotFound from '@/pages/NotFound'

export const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/new-arrivals', element: <CollectionListing /> },
      { path: '/best-sellers', element: <CollectionListing /> },
      { path: '/collections', element: <CollectionListing /> },
      { path: '/:gender', element: <CollectionListing /> },
      { path: '/:gender/:subcategory', element: <CollectionListing /> },
      { path: '/product/:slug', element: <ProductDetail /> },
      { path: '/wishlist', element: <Wishlist /> },
      { path: '/cart', element: <Cart /> },
      { path: '/about', element: <About /> },
      { path: '/account', element: <Account /> },
      { path: '*', element: <NotFound /> },
    ],
  },
], { basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/' })
