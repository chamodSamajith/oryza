export type Size = 'XS' | 'S' | 'M' | 'L' | 'XL' | '2XL'

export type ProductTag = 'new-arrival' | 'best-seller'

export type Gender = 'women' | 'men'

export type ProductStyle = 'casual' | 'party' | 'formal' | 'beach' | 'everyday'

export interface ProductColor {
  name: string
  hex: string
}

export interface ProductVariant {
  color: ProductColor
  images: string[]
  sizes: Size[]
}

export interface Product {
  id: string
  slug: string
  name: string
  price: number
  currency: string
  gender: Gender
  subcategory: string
  style?: ProductStyle
  tags: ProductTag[]
  variants: ProductVariant[]
  description: string
}

export interface CartItem {
  productId: string
  name: string
  price: number
  currency: string
  image: string
  color: string
  size: Size
  quantity: number
}

export interface WishlistItem {
  productId: string
  name: string
  price: number
  currency: string
  image: string
  slug: string
}
