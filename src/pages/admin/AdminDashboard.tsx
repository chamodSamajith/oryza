import { Link } from 'react-router-dom'
import { useAllProducts, deleteProduct } from '@/data/productRepository'
import { formatPrice } from '@/utils/format'
import { Button } from '@/components/common/Button'

const AdminDashboard = () => {
  const products = useAllProducts()

  const onDelete = (id: string, name: string) => {
    if (confirm(`Delete "${name}"? This can’t be undone.`)) {
      deleteProduct(id)
    }
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="font-display text-xl tracking-wide uppercase">Products ({products.length})</h1>
        <Link to="/admin/products/new">
          <Button>Add Product</Button>
        </Link>
      </div>

      <div className="divide-y divide-line border-y border-line">
        {products.map((p) => (
          <div key={p.id} className="flex items-center gap-4 py-4">
            <img
              src={p.variants[0]?.images[0]}
              alt={p.name}
              className="h-16 w-12 flex-shrink-0 bg-panel object-cover"
            />
            <div className="flex-1">
              <p className="text-sm">{p.name}</p>
              <p className="text-xs text-muted">
                {p.gender} · {p.subcategory} · {formatPrice(p.price, p.currency)}
              </p>
            </div>
            <Link
              to={`/admin/products/${p.id}/edit`}
              className="text-xs uppercase tracking-wide text-ink/80 underline hover:text-accent"
            >
              Edit
            </Link>
            <button
              type="button"
              onClick={() => onDelete(p.id, p.name)}
              className="cursor-pointer text-xs uppercase tracking-wide text-accent underline"
            >
              Delete
            </button>
          </div>
        ))}
        {products.length === 0 && <p className="py-10 text-center text-sm text-muted">No products yet.</p>}
      </div>
    </div>
  )
}

export default AdminDashboard
