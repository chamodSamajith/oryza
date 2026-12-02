import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import type { Gender, Product, ProductStyle, ProductTag, Size } from '@/types/product'
import { useAllProducts, addProduct, updateProduct } from '@/data/productRepository'
import { useCategories, getCategoryGroup, getRealSubcategories } from '@/data/categoryRepository'
import { compressImage } from '@/utils/imageCompress'
import { slugify } from '@/utils/slugify'
import { Button } from '@/components/common/Button'

const ALL_SIZES: Size[] = ['XS', 'S', 'M', 'L', 'XL', '2XL']
const ALL_STYLES: ProductStyle[] = ['casual', 'party', 'formal', 'beach', 'everyday']
const MAX_IMAGES = 5

const inputClass =
  'w-full border border-line bg-transparent px-3 py-2 text-sm text-ink outline-none placeholder:text-muted focus:border-accent'
const labelClass = 'mb-2 block text-xs font-medium tracking-[0.1em] uppercase text-muted'

const AdminProductForm = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = Boolean(id)
  const allProducts = useAllProducts()
  const categories = useCategories()
  const existing = useMemo(() => allProducts.find((p) => p.id === id), [allProducts, id])

  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [gender, setGender] = useState<Gender>('women')
  const [subcategory, setSubcategory] = useState('')
  const [style, setStyle] = useState<ProductStyle | ''>('')
  const [description, setDescription] = useState('')
  const [colorName, setColorName] = useState('')
  const [colorHex, setColorHex] = useState('#6b1f2a')
  const [sizes, setSizes] = useState<Size[]>([])
  const [tags, setTags] = useState<ProductTag[]>([])
  const [images, setImages] = useState<string[]>([])
  const [error, setError] = useState('')
  const [hadMultipleVariants, setHadMultipleVariants] = useState(false)
  // Tracks which product's fields are currently loaded into the form, so we
  // can (re)populate from `existing` exactly once per product — the
  // React-recommended way to sync state from a prop without an effect.
  const [loadedId, setLoadedId] = useState<string | undefined>()

  if (existing && existing.id !== loadedId) {
    setLoadedId(existing.id)
    setName(existing.name)
    setPrice(String(existing.price))
    setGender(existing.gender)
    setSubcategory(existing.subcategory)
    setStyle(existing.style ?? '')
    setDescription(existing.description)
    setTags(existing.tags)
    setHadMultipleVariants(existing.variants.length > 1)
    const v = existing.variants[0]
    if (v) {
      setColorName(v.color.name)
      setColorHex(v.color.hex)
      setSizes(v.sizes)
      setImages(v.images)
    }
  }

  const subcategories = getRealSubcategories(getCategoryGroup(categories, gender))
  const effectiveSubcategory = subcategory || subcategories[0]?.slug || ''

  const toggleSize = (size: Size) =>
    setSizes((prev) => (prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]))

  const toggleTag = (tag: ProductTag) =>
    setTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))

  const onFilesSelected = async (files: FileList | null) => {
    if (!files) return
    const remaining = MAX_IMAGES - images.length
    const toProcess = Array.from(files).slice(0, remaining)
    const compressed = await Promise.all(toProcess.map((f) => compressImage(f)))
    setImages((prev) => [...prev, ...compressed])
  }

  const removeImage = (index: number) => setImages((prev) => prev.filter((_, i) => i !== index))

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!name.trim()) return setError('Name is required.')
    const priceNumber = Number(price)
    if (!priceNumber || priceNumber <= 0) return setError('Enter a valid price.')
    if (!effectiveSubcategory) return setError('Choose a category (add one under Categories first).')
    if (!colorName.trim()) return setError('Colour name is required.')
    if (sizes.length === 0) return setError('Select at least one size.')
    if (images.length === 0) return setError('Add at least one image.')

    const product: Product = {
      id: existing?.id ?? crypto.randomUUID(),
      slug: existing?.slug ?? (slugify(name) || crypto.randomUUID()),
      name: name.trim(),
      price: priceNumber,
      currency: 'LKR',
      gender,
      subcategory: effectiveSubcategory,
      style: style || undefined,
      tags,
      description: description.trim(),
      variants: [{ color: { name: colorName.trim(), hex: colorHex }, images, sizes }],
    }

    if (isEdit) {
      updateProduct(product.id, product)
    } else {
      addProduct(product)
    }
    navigate('/admin')
  }

  return (
    <div>
      <h1 className="mb-8 font-display text-xl tracking-wide uppercase">
        {isEdit ? 'Edit Product' : 'Add Product'}
      </h1>

      {hadMultipleVariants && (
        <p className="mb-6 border border-line bg-panel p-3 text-xs text-muted">
          This product originally had multiple colour variants. Saving here will keep only the one
          colour edited below.
        </p>
      )}

      <form onSubmit={onSubmit} className="max-w-xl space-y-6">
        <div>
          <label className={labelClass} htmlFor="p-name">Name</label>
          <input id="p-name" className={inputClass} value={name} onChange={(e) => setName(e.target.value)} />
        </div>

        <div>
          <label className={labelClass} htmlFor="p-price">Price (LKR)</label>
          <input
            id="p-price"
            type="number"
            min={0}
            className={inputClass}
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass} htmlFor="p-gender">Gender</label>
            <select
              id="p-gender"
              className={inputClass}
              value={gender}
              onChange={(e) => {
                setGender(e.target.value as Gender)
                setSubcategory('')
              }}
            >
              <option value="women">Women</option>
              <option value="men">Men</option>
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="p-subcategory">Category</label>
            <select
              id="p-subcategory"
              className={inputClass}
              value={effectiveSubcategory}
              onChange={(e) => setSubcategory(e.target.value)}
            >
              {subcategories.length === 0 && <option value="">No categories yet</option>}
              {subcategories.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="p-style">Style</label>
          <select id="p-style" className={inputClass} value={style} onChange={(e) => setStyle(e.target.value as ProductStyle)}>
            <option value="">None</option>
            {ALL_STYLES.map((s) => (
              <option key={s} value={s}>
                {s[0].toUpperCase() + s.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="p-description">Description</label>
          <textarea
            id="p-description"
            rows={4}
            className={inputClass}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass} htmlFor="p-color-name">Colour Name</label>
            <input
              id="p-color-name"
              className={inputClass}
              value={colorName}
              onChange={(e) => setColorName(e.target.value)}
              placeholder="e.g. Maroon"
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="p-color-hex">Colour Swatch</label>
            <input
              id="p-color-hex"
              type="color"
              value={colorHex}
              onChange={(e) => setColorHex(e.target.value)}
              className="h-10 w-full cursor-pointer border border-line bg-transparent"
            />
          </div>
        </div>

        <div>
          <p className={labelClass}>Sizes</p>
          <div className="flex flex-wrap gap-2">
            {ALL_SIZES.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => toggleSize(size)}
                className={`h-9 min-w-9 cursor-pointer border px-2 text-xs text-ink ${
                  sizes.includes(size) ? 'border-accent bg-accent' : 'border-line'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className={labelClass}>Tags</p>
          <div className="flex gap-4 text-sm text-ink/90">
            <label className="flex cursor-pointer items-center gap-2">
              <input type="checkbox" className="accent-accent" checked={tags.includes('new-arrival')} onChange={() => toggleTag('new-arrival')} />
              New Arrival
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <input type="checkbox" className="accent-accent" checked={tags.includes('best-seller')} onChange={() => toggleTag('best-seller')} />
              Best Seller
            </label>
          </div>
        </div>

        <div>
          <p className={labelClass}>Images (up to {MAX_IMAGES})</p>
          <div className="mb-3 flex flex-wrap gap-3">
            {images.map((img, i) => (
              <div key={i} className="relative h-20 w-16 overflow-hidden border border-line">
                <img src={img} alt="" className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  className="absolute right-0 top-0 flex h-5 w-5 cursor-pointer items-center justify-center bg-canvas/80 text-xs text-ink"
                  aria-label="Remove image"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
          {images.length < MAX_IMAGES && (
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => onFilesSelected(e.target.files)}
              className="text-sm text-muted"
            />
          )}
        </div>

        {error && <p className="text-xs text-accent">{error}</p>}

        <div className="flex gap-3">
          <Button type="submit">{isEdit ? 'Save Changes' : 'Add Product'}</Button>
          <Button type="button" variant="ghost" onClick={() => navigate('/admin')}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  )
}

export default AdminProductForm
