import { useState } from 'react'
import type { Gender } from '@/types/product'
import { useCategories, addSubcategory, updateSubcategory, deleteSubcategory } from '@/data/categoryRepository'
import { useAllProducts } from '@/data/productRepository'
import { PSEUDO_CATEGORY_SLUGS } from '@/data/categories'
import { compressImage } from '@/utils/imageCompress'
import { slugify } from '@/utils/slugify'
import { Button } from '@/components/common/Button'

const inputClass =
  'w-full border border-line bg-transparent px-3 py-2 text-sm text-ink outline-none placeholder:text-muted focus:border-accent'

const AdminCategoryManager = () => {
  const categories = useCategories()
  const products = useAllProducts()
  const [gender, setGender] = useState<Gender>('women')
  const [label, setLabel] = useState('')
  const [image, setImage] = useState('')
  const [error, setError] = useState('')

  const group = categories.find((c) => c.gender === gender)
  const realSubs = group?.subcategories.filter((s) => !PSEUDO_CATEGORY_SLUGS.includes(s.slug)) ?? []

  const onImageSelected = async (file: File | undefined) => {
    if (!file) return
    setImage(await compressImage(file, 800, 0.6))
  }

  const onAdd = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    const slug = slugify(label)
    if (!slug) return setError('Enter a category name.')
    if (group?.subcategories.some((s) => s.slug === slug)) {
      return setError('A category with this name already exists for this gender.')
    }
    addSubcategory(gender, { label: label.trim(), slug, image: image || undefined })
    setLabel('')
    setImage('')
  }

  const onDelete = (slug: string, categoryLabel: string) => {
    const inUse = products.some((p) => p.gender === gender && p.subcategory === slug)
    if (inUse) {
      alert(`Can't delete "${categoryLabel}" — move or delete its products first.`)
      return
    }
    if (confirm(`Delete "${categoryLabel}"?`)) deleteSubcategory(gender, slug)
  }

  return (
    <div>
      <h1 className="mb-8 font-display text-xl tracking-wide uppercase">Categories</h1>

      <div className="mb-6 flex gap-4 text-xs uppercase tracking-wide">
        {(['women', 'men'] as Gender[]).map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setGender(g)}
            className={`cursor-pointer border-b-2 pb-1 ${
              gender === g ? 'border-accent text-ink' : 'border-transparent text-muted'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="mb-10 divide-y divide-line border-y border-line">
        {realSubs.map((sub) => (
          <div key={sub.slug} className="flex items-center gap-4 py-3">
            <div className="h-12 w-12 flex-shrink-0 overflow-hidden bg-panel">
              {sub.image && <img src={sub.image} alt="" className="h-full w-full object-cover" />}
            </div>
            <div className="flex-1">
              <p className="text-sm">{sub.label}</p>
              <p className="text-xs text-muted">/{gender}/{sub.slug}</p>
            </div>
            <input
              defaultValue={sub.label}
              onBlur={(e) => {
                if (e.target.value.trim() && e.target.value !== sub.label) {
                  updateSubcategory(gender, sub.slug, { label: e.target.value.trim() })
                }
              }}
              className="w-40 border border-line bg-transparent px-2 py-1 text-xs text-ink outline-none focus:border-accent"
            />
            <button
              type="button"
              onClick={() => onDelete(sub.slug, sub.label)}
              className="cursor-pointer text-xs uppercase tracking-wide text-accent underline"
            >
              Delete
            </button>
          </div>
        ))}
        {realSubs.length === 0 && (
          <p className="py-6 text-center text-sm text-muted">No categories yet for {gender}.</p>
        )}
      </div>

      <h2 className="mb-4 text-xs font-medium tracking-[0.1em] uppercase text-muted">
        Add a category to {gender}
      </h2>
      <form onSubmit={onAdd} className="max-w-sm space-y-4">
        <input
          className={inputClass}
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="e.g. Activewear"
        />
        <div className="flex items-center gap-3">
          {image && <img src={image} alt="" className="h-12 w-12 object-cover" />}
          <input
            type="file"
            accept="image/*"
            onChange={(e) => onImageSelected(e.target.files?.[0])}
            className="text-sm text-muted"
          />
        </div>
        {error && <p className="text-xs text-accent">{error}</p>}
        <Button type="submit">Add Category</Button>
      </form>
    </div>
  )
}

export default AdminCategoryManager
