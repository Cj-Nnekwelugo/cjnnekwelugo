import { motion } from 'motion/react'
import {
  interactiveTransition,
  tapFeedback,
  useSectionReveal,
} from '../motion.js'

const skillGroups = [
  {
    title: 'Frontend',
    description: 'Interfaces, interactions, and responsive layouts.',
    skills: [
      { name: 'HTML5', icon: 'fa-brands fa-html5', color: 'text-[#e34f26]', surface: 'bg-[#fff7f4]' },
      { name: 'CSS3', icon: 'fa-brands fa-css3-alt', color: 'text-[#3178c6]', surface: 'bg-[#f4f8ff]' },
      { name: 'JavaScript', icon: 'fa-brands fa-js', color: 'text-[#d4a900]', surface: 'bg-[#fffbea]' },
      { name: 'React', icon: 'fa-brands fa-react', color: 'text-[#40b9dc]', surface: 'bg-[#f3fbfe]' },
      { name: 'Tailwind CSS', icon: 'fa-solid fa-wind', color: 'text-[#38bdf8]', surface: 'bg-[#f2fbff]' },
      { name: 'Responsive design', icon: 'fa-solid fa-mobile-screen-button', color: 'text-[#667085]', surface: 'bg-[#f7f8fa]' },
    ],
  },
  {
    title: 'Backend · In progress',
    description: 'Growing my full-stack foundation through practice.',
    skills: [
      { name: 'Node.js', icon: 'fa-brands fa-node-js', color: 'text-[#6db33f]', surface: 'bg-[#f5faef]' },
      { name: 'Express.js', icon: 'fa-solid fa-server', color: 'text-[#20201e]', surface: 'bg-[#f4f4f2]' },
      { name: 'REST APIs', icon: 'fa-solid fa-globe', color: 'text-[#527da8]', surface: 'bg-[#f4f8fc]' },
      { name: 'MongoDB', icon: 'fa-solid fa-leaf', color: 'text-[#47a248]', surface: 'bg-[#f3f8f2]' },
      { name: 'SQL', icon: 'fa-solid fa-database', color: 'text-[#3977b4]', surface: 'bg-[#f3f8fc]' },
    ],
  },
]

function Skills() {
  const reveal = useSectionReveal()

  return (
    <motion.section
      {...reveal}
      className="mx-auto w-full max-w-[1040px] px-5 py-16 text-left max-[600px]:px-1 max-[600px]:py-14"
      id="skills"
      aria-labelledby="skills-title"
    >
      <h2
        className="m-0 font-manrope text-[28px]  leading-tight tracking-[-0.05em] text-black font-bold"
        id="skills-title"
      >
        Skills
      </h2>
      <p className="mt-4 max-w-[510px] text-[14px] leading-[1.55] text-[#77756f] max-[600px]:text-[13px]">
        I&apos;m growing my toolkit across frontend development and the
        fundamentals of backend engineering.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {skillGroups.map(({ title, description, skills }) => (
          <article
            className="min-h-[260px] rounded-[24px] border border-[#00000012] bg-white/75 p-6 max-[600px]:min-h-0 max-[600px]:p-5"
            key={title}
          >
            <h3 className="m-0 font-manrope text-[16px] font-bold tracking-[-0.03em] text-black">
              {title}
            </h3>
            <p className="mt-2 text-[13px] leading-[1.55] text-[#77756f]">
              {description}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {skills.map(({ name, icon, color, surface }) => (
                <motion.li
                  className="flex h-[44px] items-center gap-2.5 rounded-[12px] border border-[#00000014] bg-white px-3.5 text-[13px] text-[#55545c] shadow-[0_1px_2px_#00000008]"
                  key={name}
                  whileHover={{ y: -2, scale: 1.025 }}
                  whileTap={tapFeedback}
                  transition={interactiveTransition}
                >
                  <span className={`flex size-8 shrink-0 items-center justify-center rounded-[8px] ${surface}`}>
                    <i aria-hidden="true" className={`${icon} ${color} text-[20px]`} />
                  </span>
                  <span>{name}</span>
                </motion.li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </motion.section>
  )
}

export default Skills
