import type { Product } from '@/types/product'

/**
 * Mock catalogue backed by Unsplash CDN images.
 * Shape mirrors what a future `/api/products` endpoint would return,
 * so swapping this file for a fetch() call later is a drop-in change.
 */
const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`

export const products: Product[] = [
  {
    id: 'p1',
    slug: 'satin-slip-dress',
    name: 'Satin Slip Dress',
    price: 8900,
    currency: 'LKR',
    gender: 'women',
    subcategory: 'dresses',
    tags: ['new-arrival', 'best-seller'],
    description:
      'A fluid satin slip dress cut on the bias for an effortless drape. Finished with delicate adjustable straps.',
    variants: [
      {
        color: { name: 'White', hex: '#F5F5F0' },
        images: [img('photo-1595777457583-95e059d581b8'), img('photo-1515372039744-b8f02a3ae446')],
        sizes: ['XS', 'S', 'M', 'L'],
      },
      {
        color: { name: 'Maroon', hex: '#6b1f2a' },
        images: [img('photo-1566174053879-31528523f8ae'), img('photo-1434389677669-e08b4cac3105')],
        sizes: ['S', 'M', 'L', 'XL'],
      },
    ],
  },
  {
    id: 'p2',
    slug: 'tailored-wide-leg-trouser',
    name: 'Tailored Wide-Leg Trouser',
    price: 7500,
    currency: 'LKR',
    gender: 'women',
    subcategory: 'tops',
    tags: ['new-arrival'],
    description: 'High-waisted tailored trousers with a sharp wide-leg silhouette and concealed side zip.',
    variants: [
      {
        color: { name: 'White', hex: '#F5F5F0' },
        images: [img('photo-1594633312681-425c7b97ccd1'), img('photo-1552374196-c4e7ffc6e126')],
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
      },
    ],
  },
  {
    id: 'p3',
    slug: 'floral-mini-frock',
    name: 'Floral Mini Frock',
    price: 5900,
    currency: 'LKR',
    gender: 'women',
    subcategory: 'frocks',
    tags: ['best-seller'],
    description: 'A lightweight mini frock with a delicate floral print and flutter sleeves, perfect for warm days.',
    variants: [
      {
        color: { name: 'Pink', hex: '#e8b4bc' },
        images: [img('photo-1572804013309-59a88b7e92f1'), img('photo-1496747611176-843222e1e57c')],
        sizes: ['XS', 'S', 'M', 'L'],
      },
    ],
  },
  {
    id: 'p4',
    slug: 'ribbed-crop-top',
    name: 'Ribbed Crop Top',
    price: 2900,
    currency: 'LKR',
    gender: 'women',
    subcategory: 'crop-tops',
    tags: ['new-arrival', 'best-seller'],
    description: 'Soft ribbed-knit crop top with a flattering square neckline and stretch fit.',
    variants: [
      {
        color: { name: 'White', hex: '#F5F5F0' },
        images: [img('photo-1503342217505-b0a15ec3261c'), img('photo-1485968579580-b6d095142e6e')],
        sizes: ['XS', 'S', 'M', 'L'],
      },
      {
        color: { name: 'Maroon', hex: '#6b1f2a' },
        images: [img('photo-1521572163474-6864f9cf17ab'), img('photo-1434389677669-e08b4cac3105')],
        sizes: ['S', 'M', 'L'],
      },
    ],
  },
  {
    id: 'p5',
    slug: 'linen-blend-shirt',
    name: 'Linen-Blend Relaxed Shirt',
    price: 6500,
    currency: 'LKR',
    gender: 'women',
    subcategory: 'tops',
    tags: [],
    description: 'Breathable linen-blend shirt with a relaxed fit and dropped shoulder seams.',
    variants: [
      {
        color: { name: 'White', hex: '#F5F5F0' },
        images: [img('photo-1588117305388-c2631a279f82'), img('photo-1485968579580-b6d095142e6e')],
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
      },
    ],
  },
  {
    id: 'p6',
    slug: 'pleated-midi-dress',
    name: 'Pleated Midi Dress',
    price: 9900,
    currency: 'LKR',
    gender: 'women',
    subcategory: 'dresses',
    tags: ['new-arrival'],
    description: 'Fine pleats fall from a fitted bodice into a fluid midi skirt with a elegant drape.',
    variants: [
      {
        color: { name: 'Maroon', hex: '#6b1f2a' },
        images: [img('photo-1550614000-4895a10e1bfd'), img('photo-1515372039744-b8f02a3ae446')],
        sizes: ['XS', 'S', 'M', 'L'],
      },
    ],
  },
  {
    id: 'm1',
    slug: 'oversized-essential-tee',
    name: 'Oversized Essential Tee',
    price: 3200,
    currency: 'LKR',
    gender: 'men',
    subcategory: 't-shirts',
    tags: ['new-arrival', 'best-seller'],
    description: 'Heavyweight cotton tee with an oversized fit and dropped shoulders for an off-duty look.',
    variants: [
      {
        color: { name: 'White', hex: '#F5F5F0' },
        images: [img('photo-1521572163474-6864f9cf17ab'), img('photo-1576566588028-4147f3842f27')],
        sizes: ['S', 'M', 'L', 'XL', '2XL'],
      },
      {
        color: { name: 'Maroon', hex: '#6b1f2a' },
        images: [img('photo-1618354691373-d851c5c3a990'), img('photo-1576566588028-4147f3842f27')],
        sizes: ['M', 'L', 'XL'],
      },
    ],
  },
  {
    id: 'm2',
    slug: 'structured-overshirt',
    name: 'Structured Overshirt',
    price: 8400,
    currency: 'LKR',
    gender: 'men',
    subcategory: 'shirts',
    tags: ['best-seller'],
    description: 'A structured cotton-twill overshirt designed to be worn open or buttoned as a light jacket.',
    variants: [
      {
        color: { name: 'White', hex: '#F5F5F0' },
        images: [img('photo-1602810318383-e386cc2a3ccf'), img('photo-1602810316693-3667c854239a')],
        sizes: ['S', 'M', 'L', 'XL'],
      },
    ],
  },
  {
    id: 'm3',
    slug: 'minimal-logo-tee',
    name: 'Minimal Logo Tee',
    price: 2800,
    currency: 'LKR',
    gender: 'men',
    subcategory: 't-shirts',
    tags: ['new-arrival'],
    description: 'Slim, minimal tee in soft combed cotton with a subtle chest print.',
    variants: [
      {
        color: { name: 'White', hex: '#F5F5F0' },
        images: [img('photo-1576566588028-4147f3842f27'), img('photo-1521572163474-6864f9cf17ab')],
        sizes: ['S', 'M', 'L', 'XL', '2XL'],
      },
    ],
  },
  {
    id: 'm4',
    slug: 'relaxed-fit-top',
    name: 'Relaxed Fit Knit Top',
    price: 4800,
    currency: 'LKR',
    gender: 'men',
    subcategory: 'tops',
    tags: [],
    description: 'A relaxed-fit knit top with a ribbed crew neckline, built for everyday layering.',
    variants: [
      {
        color: { name: 'Maroon', hex: '#6b1f2a' },
        images: [img('photo-1618354691373-d851c5c3a990'), img('photo-1602810318383-e386cc2a3ccf')],
        sizes: ['M', 'L', 'XL'],
      },
    ],
  },
  {
    id: 'm5',
    slug: 'classic-oxford-shirt',
    name: 'Classic Oxford Shirt',
    price: 7200,
    currency: 'LKR',
    gender: 'men',
    subcategory: 'shirts',
    tags: ['new-arrival'],
    description: 'A timeless Oxford shirt in breathable cotton with a clean, tailored silhouette.',
    variants: [
      {
        color: { name: 'White', hex: '#F5F5F0' },
        images: [img('photo-1602810316693-3667c854239a'), img('photo-1602810318383-e386cc2a3ccf')],
        sizes: ['S', 'M', 'L', 'XL', '2XL'],
      },
    ],
  },
]

export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug)

export const getNewArrivals = () => products.filter((p) => p.tags.includes('new-arrival'))

export const getBestSellers = () => products.filter((p) => p.tags.includes('best-seller'))

export const getByCategory = (gender: string, subcategory?: string) =>
  products.filter((p) => {
    if (p.gender !== gender) return false
    if (!subcategory || subcategory === 'all') return true
    if (subcategory === 'new-arrivals') return p.tags.includes('new-arrival')
    if (subcategory === 'best-sellers') return p.tags.includes('best-seller')
    return p.subcategory === subcategory
  })
