import logoFull from '@/assets/oryza-logo-full.png'
import { AnimatedHeading } from '@/components/common/AnimatedHeading'
import { Reveal } from '@/components/common/Reveal'

const About = () => (
  <div className="mx-auto max-w-3xl px-5 py-32 text-center text-ink">
    <img src={logoFull} alt="ORYZA — Clothing Beyond the Ordinary" className="mx-auto w-[260px]" />
    <AnimatedHeading as="h1" className="mt-10 font-display text-2xl tracking-wide uppercase">
      About Oryza
    </AnimatedHeading>
    <Reveal delay={0.1}>
      <p className="mt-6 text-sm leading-relaxed text-muted">
        ORYZA is built for those who refuse the ordinary. Every piece we design blends clean,
        architectural lines with everyday wearability — clothing meant to move with you, not just
        hang on you. From the studio to the street, ORYZA stands for considered design, honest
        quality, and a quiet confidence that speaks louder than logos.
      </p>
    </Reveal>
    <Reveal delay={0.2}>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        We're just getting started. Thank you for being part of the journey.
      </p>
    </Reveal>
  </div>
)

export default About
