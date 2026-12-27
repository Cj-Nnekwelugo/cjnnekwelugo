import { motion } from 'motion/react'
import { ChevronRight } from 'lucide-react'
import {
  hoverFeedback,
  interactiveTransition,
  tapFeedback,
} from '../motion.js'

function ProjectCard({ project }) {
  const { title, description, technologies, image, link } = project

  return (
    <motion.article
      className="flex h-full flex-col rounded-[16px] border border-[#00000012] bg-white/70 p-4"
      whileHover={{
        y: -3,
        boxShadow: '0 12px 28px rgba(0, 0, 0, 0.07)',
      }}
      transition={interactiveTransition}
    >
      <img
        className="h-auto w-full rounded-[12px]"
        src={image}
        alt={`${title} website preview`}
        loading="lazy"
      />
      <div className="flex flex-1 flex-col px-0.5 pb-1 pt-4">
        <h3 className="m-0 font-manrope text-[16px] font-semibold leading-snug tracking-[-0.03em] text-black">
          {title}
        </h3>
        <p className="mt-2 text-[13px] leading-[1.55] text-[#77756f]">
          {description}
        </p>
        <ul
          className="mt-3 flex flex-wrap gap-2"
          aria-label={`${title} technologies`}
        >
          {technologies.map((technology) => (
            <li
              className="rounded-full border border-[#00000010] bg-white px-2.5 py-1 text-[10px] font-medium text-[#55545c]"
              key={technology}
            >
              {technology}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-4">
          <motion.a
            className="inline-flex min-h-10 w-fit items-center gap-2 rounded-[11px] bg-[#f2f2f2] px-4 py-2.5 text-[12px] font-medium text-black shadow-[0_7px_16px_#20201e16,0_2px_5px_#20201e10,inset_0_1px_0_#ffffff] transition-[background-color,box-shadow] hover:bg-[#e9e9e9] hover:shadow-[0_10px_20px_#20201e20,0_4px_8px_#20201e12,inset_0_1px_0_#ffffff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            href={link}
            target="_blank"
            rel="noreferrer"
            aria-label={`View ${title} project (opens in a new tab)`}
            whileHover={hoverFeedback}
            whileTap={tapFeedback}
            transition={interactiveTransition}
          >
            View Project
            <ChevronRight size={14} aria-hidden="true" />
          </motion.a>
        </div>
      </div>
    </motion.article>
  )
}

export default ProjectCard