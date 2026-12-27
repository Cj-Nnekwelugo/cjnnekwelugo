import { motion, useReducedMotion } from 'motion/react'
import {
  hoverFeedback,
  interactiveTransition,
  tapFeedback,
} from '../motion.js'

function NotFound() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div className="page-frame relative mx-auto flex min-h-screen w-[calc(100%-64px)] max-w-[620px] flex-col items-center justify-center px-6 text-center max-[600px]:w-[calc(100%-36px)]">
      <motion.main
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <p className="m-0 font-manrope text-[clamp(80px,18vw,140px)] font-semibold leading-none tracking-[-0.08em] text-black">
          404
        </p>
        <h1 className="mt-5 font-manrope text-[28px] font-semibold tracking-[-0.05em] text-black">
          Page not found
        </h1>
        <p className="mx-auto mt-3 max-w-[380px] text-[14px] leading-relaxed text-[#77756f]">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <motion.a
          className="mt-7 inline-flex min-h-11 items-center justify-center rounded-[12px] bg-ink px-5 text-[13px] font-medium text-white shadow-[0_10px_22px_#20201e30,0_4px_8px_#20201e20] transition-[background-color,box-shadow] hover:bg-[#383630] hover:shadow-[0_14px_26px_#20201e38,0_5px_10px_#20201e24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          href={import.meta.env.BASE_URL}
          whileHover={hoverFeedback}
          whileTap={tapFeedback}
          transition={interactiveTransition}
        >
          Back to home
        </motion.a>
      </motion.main>
    </div>
  )
}

export default NotFound