import { motion } from 'motion/react'
import {
  hoverFeedback,
  interactiveTransition,
  tapFeedback,
  useSectionReveal,
} from '../motion.js'

const footerLinks = [
  {
    label: 'X',
    href: 'https://x.com/cjnnekwelugo',
    icon: 'fa-brands fa-x-twitter',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/cj-nnekwelugo',
    icon: 'fa-brands fa-github',
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/cjnnekwelugo',
    icon: 'fa-brands fa-linkedin-in',
  },
  {
    label: 'Email',
    href: 'mailto:cjnnekwelugo@gmail.com',
    icon: 'fa-solid fa-envelope',
  },
]

function Footer() {
  const reveal = useSectionReveal()

  return (
    <motion.footer
      {...reveal}
      className="border-t border-[#00000010] px-5 py-8 text-center"
    >
      <p className="m-0 text-[11px] leading-5 text-[#000000]">
        &copy; 2026 Chijioke Nnekwelugo · All rights reserved
      </p>
      <nav className="mt-3 flex items-center justify-center gap-5" aria-label="Social links">
        {footerLinks.map(({ label, href, icon }) => (
          <motion.a
            className="grid size-7 place-items-center rounded-full text-[#060606] transition-colors hover:text-[#535352]  focus-visible:outline-offset-2 focus-visible:outline-accent"
            href={href}
            key={label}
            aria-label={label}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel={href.startsWith('http') ? 'noreferrer' : undefined}
            whileHover={hoverFeedback}
            whileTap={tapFeedback}
            transition={interactiveTransition}
          >
            <i className={`${icon} text-[15px]`} aria-hidden="true" />
          </motion.a>
        ))}
      </nav>
    </motion.footer>
  )
}

export default Footer