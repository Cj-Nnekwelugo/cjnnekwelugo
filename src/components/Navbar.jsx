import { motion, useReducedMotion } from 'motion/react'
import { navigationItems } from '../data/icons.js'
import {
  hoverFeedback,
  interactiveTransition,
  tapFeedback,
} from '../motion.js'

function Navbar() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.header
      className="sticky top-0 z-50 flex min-h-[122px] w-full items-center justify-center bg-transparent max-[600px]:min-h-[92px]"
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <nav
        className="flex items-center gap-[6px] rounded-[22px] border border-[#00000012] bg-[#ffffffc9] p-[7px] max-[600px]:gap-[3px] max-[600px]:p-[5px]"
        aria-label="Main navigation"
      >
        {navigationItems.map(({ href, label, Icon }, index) => (
          <span className="contents" key={href}>
            {index === 1 && (
              <span
                className="mx-1 h-5 w-px bg-[#00000052] max-[600px]:mx-0.5"
                aria-hidden="true"
              />
            )}
            <motion.a
              className="grid h-12 w-12 place-items-center rounded-[14px] text-[#000000] transition-colors duration-150 hover:bg-[#25221b08] hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none max-[600px]:h-11 max-[600px]:w-10"
              href={href}
              aria-label={label}
              aria-current={index === 0 ? 'page' : undefined}
              title={label}
              whileHover={hoverFeedback}
              whileTap={tapFeedback}
              transition={interactiveTransition}
            >
              <Icon size={19} strokeWidth={1.9} aria-hidden="true" />
            </motion.a>
          </span>
        ))}
        <span
          className="mx-1 h-5 w-px bg-[#25221b16] max-[600px]:mx-0.5"
          aria-hidden="true"
        />
        <motion.a
          className="inline-flex min-h-12 items-center whitespace-nowrap rounded-[15px] bg-black px-5 text-[13px] text-white shadow-[0_8px_18px_#20201e30,0_3px_7px_#20201e20] transition-[background-color,box-shadow,transform] hover:-translate-y-px hover:bg-[#383630] hover:shadow-[0_12px_24px_#20201e38,0_5px_10px_#20201e24]"
          href="#contact"
          whileHover={hoverFeedback}
          whileTap={tapFeedback}
          transition={interactiveTransition}
        >
          Contact
        </motion.a>
      </nav>
    </motion.header>
  )
}

export default Navbar;