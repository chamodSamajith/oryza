import type { Review } from '@/types/review'

/**
 * Seed reviews for `reviewStore` (src/store/reviewStore.ts). Same pattern as
 * products/categories — this is only the initial state; visitor-submitted
 * reviews are merged in by src/data/reviewRepository.ts.
 */
export const reviews: Review[] = [
  { id: 'r1', productId: 'p1', author: 'Nethmi P.', rating: 5, comment: 'The fabric drapes beautifully and the fit is exactly as pictured. Wore it to a dinner and got so many compliments.', date: '2026-09-02' },
  { id: 'r2', productId: 'p1', author: 'Ishara W.', rating: 4, comment: 'Gorgeous dress, runs slightly long on me but nothing a tailor can’t fix.', date: '2026-08-14' },
  { id: 'r3', productId: 'p2', author: 'Dilshan R.', rating: 5, comment: 'Finally a wide-leg trouser that doesn’t bunch at the ankle. Great tailoring.', date: '2026-07-29' },
  { id: 'r4', productId: 'p2', author: 'Chamika F.', rating: 4, comment: 'Good quality fabric, holds its shape all day at work.', date: '2026-06-18' },
  { id: 'r5', productId: 'p3', author: 'Hansi K.', rating: 5, comment: 'Such a cute everyday frock, the print is even nicer in person.', date: '2026-09-10' },
  { id: 'r6', productId: 'p3', author: 'Amaya S.', rating: 5, comment: 'Lightweight and breathable, perfect for Colombo weather.', date: '2026-05-22' },
  { id: 'r7', productId: 'p4', author: 'Senuri D.', rating: 4, comment: 'Soft ribbed fabric, true to size. Pairs well with high-waisted jeans.', date: '2026-09-25' },
  { id: 'r8', productId: 'p4', author: 'Tharushi M.', rating: 5, comment: 'Bought it in both colours, that’s how much I love it.', date: '2026-04-11' },
  { id: 'r9', productId: 'p5', author: 'Oshadi J.', rating: 4, comment: 'Relaxed fit, great for the office on casual Fridays.', date: '2026-03-30' },
  { id: 'r10', productId: 'p6', author: 'Kavindya L.', rating: 5, comment: 'The pleats fall so elegantly, felt like a million bucks wearing this to a wedding.', date: '2026-08-02' },
  { id: 'r11', productId: 'p6', author: 'Ruvini A.', rating: 4, comment: 'Beautiful dress, slightly delicate so hand-wash only as advised.', date: '2026-06-09' },
  { id: 'r12', productId: 'p7', author: 'Sachini T.', rating: 5, comment: 'The co-ord set is a showstopper, fits like it was tailored for me.', date: '2026-09-18' },
  { id: 'r13', productId: 'p8', author: 'Nadeesha V.', rating: 5, comment: 'Timeless trench, the belt detail makes it look so much more expensive than it is.', date: '2026-07-05' },
  { id: 'r14', productId: 'm1', author: 'Kasun B.', rating: 5, comment: 'Heavyweight cotton, holds up after multiple washes without losing shape.', date: '2026-09-15' },
  { id: 'r15', productId: 'm1', author: 'Ravindu S.', rating: 4, comment: 'Oversized fit is exactly what I wanted, true to the size chart.', date: '2026-05-27' },
  { id: 'r16', productId: 'm2', author: 'Yasiru N.', rating: 5, comment: 'Great structure, wear it open over a tee most days. Versatile piece.', date: '2026-08-21' },
  { id: 'r17', productId: 'm3', author: 'Dinuka P.', rating: 4, comment: 'Simple, clean, fits well. Exactly what I was after for a minimal wardrobe.', date: '2026-06-30' },
  { id: 'r18', productId: 'm4', author: 'Isuru C.', rating: 4, comment: 'Comfortable knit, great for layering now that it’s cooler in the evenings.', date: '2026-04-19' },
  { id: 'r19', productId: 'm5', author: 'Thisara K.', rating: 5, comment: 'Classic oxford done right. Breathable and doesn’t wrinkle too easily.', date: '2026-09-05' },
  { id: 'r20', productId: 'm5', author: 'Harin W.', rating: 3, comment: 'Good shirt overall, wish there were more colour options.', date: '2026-03-12' },
]
