import { ArrowRight } from 'lucide-react'
import ProjectCard from '../components/ProjectCard.jsx'
import projects from '../data/projects.js'

function Projects() {
  return (
    <section
      className="mx-auto w-full max-w-[620px] px-5 py-16 max-[600px]:px-1 max-[600px]:py-14"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="text-center">
        <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#77756f]">
          Selected work
        </p>
        <h2
          className="m-0 font-manrope text-[25px] font-semibold leading-tight tracking-[-0.05em] text-black max-[600px]:text-[23px]"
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
        <a
          className="inline-flex min-h-10 items-center gap-2 rounded-[11px] bg-black px-5 text-[12px] font-medium text-white transition-colors hover:bg-[#25221b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          href="https://github.com/Cj-Nnekwelugo"
          target="_blank"
          rel="noreferrer"
        >
          View All
          <ArrowRight size={14} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}

export default Projects