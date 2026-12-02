export type Rating = 1 | 2 | 3 | 4 | 5

export interface Review {
  id: string
  productId: string
  author: string
  rating: Rating
  comment: string
  date: string
}
