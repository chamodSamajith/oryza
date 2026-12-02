export type Rating = 1 | 2 | 3 | 4 | 5

export interface Review {
  id: string
  productId: string
  /** Set for visitor-submitted reviews — ties the review to a verified-purchase account. Seed reviews leave this unset. */
  userId?: string
  author: string
  rating: Rating
  comment: string
  date: string
}
