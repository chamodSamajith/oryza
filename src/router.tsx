import { createBrowserRouter } from 'react-router-dom'
import App from '@/App'
import Home from '@/pages/Home'
import CategoryHub from '@/pages/CategoryHub'
import CollectionListing from '@/pages/CollectionListing'
import ProductDetail from '@/pages/ProductDetail'
import Wishlist from '@/pages/Wishlist'
import Cart from '@/pages/Cart'
import About from '@/pages/About'
import Account from '@/pages/Account'
import NotFound from '@/pages/NotFound'
import AdminLayout from '@/pages/admin/AdminLayout'
import AdminDashboard from '@/pages/admin/AdminDashboard'
import AdminProductForm from '@/pages/admin/AdminProductForm'
import AdminCategoryManager from '@/pages/admin/AdminCategoryManager'

// A factory, not a top-level instance: createBrowserRouter reads window.location
// immediately, so it must run *after* restoreGithubPagesRedirect() has fixed the
// URL, not at module-import time (see src/main.tsx).
export const createRouter = () => createBrowserRouter([
  {
    // Not linked from any nav/footer/sitemap — reachable only by typing the
    // URL directly, and gated behind AdminLayout's passcode screen.
    path: '/admin',
    element: <AdminLayout />,
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: 'products/new', element: <AdminProductForm /> },
      { path: 'products/:id/edit', element: <AdminProductForm /> },
      { path: 'categories', element: <AdminCategoryManager /> },
    ],
  },
  {
    element: <App />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/new-arrivals', element: <CollectionListing /> },
      { path: '/best-sellers', element: <CollectionListing /> },
      { path: '/collections', element: <CollectionListing /> },
      { path: '/:gender', element: <CategoryHub /> },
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
