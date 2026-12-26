import { useReducedMotion } from 'motion/react'

export const hoverFeedback = { y: -2, scale: 1.02 }
export const tapFeedback = { scale: 0.98 }
export const interactiveTransition = {
  type: 'spring',
  stiffness: 420,
  damping: 28,
}

export function useSectionReveal() {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    return { initial: false }
  }

  return {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.55, ease: 'easeOut' },
  }
}
