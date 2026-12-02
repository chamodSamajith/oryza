import { Link } from 'react-router-dom'
import logoFull from '@/assets/oryza-logo-full.png'

const HERO_VIDEO_URL = 'https://assets.mixkit.co/videos/52270/52270-720.mp4'
const HERO_POSTER_URL =
  'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=80&auto=format&fit=crop'

export const Hero = () => (
  <section className="relative h-screen w-full overflow-hidden bg-black">
    <video
      className="absolute inset-0 h-full w-full object-cover opacity-80"
      src={HERO_VIDEO_URL}
      poster={HERO_POSTER_URL}
      autoPlay
      muted
      loop
      playsInline
    />
    <div className="absolute inset-0 bg-gradient-to-t from-canvas via-black/30 to-black/50" />

    <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">
      <img src={logoFull} alt="ORYZA — Clothing Beyond the Ordinary" className="w-[280px] sm:w-[380px]" />
      <div className="mt-10 flex gap-4">
        <Link
          to="/women"
          className="border border-white px-8 py-3 text-xs font-medium tracking-[0.15em] uppercase transition-colors duration-300 hover:border-accent hover:bg-accent"
        >
          Shop Women
        </Link>
        <Link
          to="/men"
          className="border border-white px-8 py-3 text-xs font-medium tracking-[0.15em] uppercase transition-colors duration-300 hover:border-accent hover:bg-accent"
        >
          Shop Men
        </Link>
      </div>
    </div>

    <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce text-white/80 text-xs tracking-[0.2em] uppercase">
      Scroll
    </div>
  </section>
)
