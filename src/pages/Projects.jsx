import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import ProjectCard from '../components/ProjectCard.jsx'
import projects from '../data/projects.js'
import {
  hoverFeedback,
  interactiveTransition,
  tapFeedback,
  useSectionReveal,
} from '../motion.js'

function Projects() {
  const reveal = useSectionReveal()

  return (
    <motion.section
      {...reveal}
      className="mx-auto w-full max-w-[620px] px-5 py-16 max-[600px]:px-1 max-[600px]:py-14"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="text-center">
        <h2
          className="m-0 font-manrope text-[25px] font-bold leading-tight tracking-[-0.05em] text-black max-[600px]:text-[23px]"
          id="projects-title"
        >
          Here&apos;s What I&apos;ve Been Up To.
        </h2>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <motion.a
          className="inline-flex min-h-10 items-center gap-2 rounded-[11px] bg-black px-5 text-[12px] font-medium text-white shadow-[0_9px_20px_#20201e2e,0_3px_7px_#20201e20] transition-[background-color,box-shadow] hover:bg-[#25221b] hover:shadow-[0_12px_24px_#20201e38,0_5px_10px_#20201e24] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          href="https://github.com/Cj-Nnekwelugo"
          target="_blank"
          rel="noreferrer"
          whileHover={hoverFeedback}
          whileTap={tapFeedback}
          transition={interactiveTransition}
        >
          View All
          <ArrowRight size={14} aria-hidden="true" />
        </motion.a>
      </div>
    </motion.section>
  )
}

export default Projects