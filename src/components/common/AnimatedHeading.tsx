import { motion, type Variants } from 'framer-motion'

const MotionTags = { h1: motion.h1, h2: motion.h2, p: motion.p } as const

interface AnimatedHeadingProps {
  children: string
  as?: keyof typeof MotionTags
  className?: string
  delay?: number
}

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
}

const word: Variants = {
  hidden: { opacity: 0, y: '0.6em' },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

/** Staggered word reveal, triggered on mount if already in view, or on scroll-into-view otherwise. */
export const AnimatedHeading = ({ children, as = 'h1', className, delay = 0 }: AnimatedHeadingProps) => {
  const Tag = MotionTags[as]
  const words = children.split(' ')

  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.6 }}
      variants={container}
      transition={{ delayChildren: delay }}
    >
      {words.map((w, i) => (
        <motion.span key={i} variants={word} className="inline-block whitespace-pre">
          {w}
          {i < words.length - 1 ? ' ' : ''}
        </motion.span>
      ))}
    </Tag>
  )
}
