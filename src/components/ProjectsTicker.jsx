import { motion, useReducedMotion } from 'motion/react'
import projects from '../data/projects.js'

const tickerGroups = [0, 1, 2]

function ProjectsTicker() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.section
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="project-ticker relative left-1/2 w-screen -translate-x-1/2 overflow-hidden py-6 sm:py-8 lg:py-10"
      aria-label="Project image ticker"
    >
      <div className="project-ticker-track flex w-max">
        {tickerGroups.map((group) => (
          <div
            className="flex shrink-0 items-center gap-5 pr-5 sm:gap-6 sm:pr-6"
            key={group}
            aria-hidden={group !== 0}
          >
            {projects.map(({ id, image, title }) => (
              <figure
                className="m-0 w-[280px] shrink-0 sm:w-[440px] lg:w-[540px]"
                key={`${group}-${id}`}
              >
                <img
                  className="aspect-[1.55/1] w-full rounded-[16px] object-contain"
                  src={image}
                  alt={`Preview of ${title}`}
                  loading="lazy"
                />
              </figure>
            ))}
          </div>
        ))}
      </div>
    </motion.section>
  )
}

export default ProjectsTicker
