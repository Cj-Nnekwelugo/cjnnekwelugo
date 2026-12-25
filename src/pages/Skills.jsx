const skillGroups = [
  {
    title: 'Frontend',
    description: 'Building responsive, user-friendly web interfaces.',
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'React',
      'Tailwind CSS',
      'Responsive design',
    ],
  },
  {
    title: 'Backend · In progress',
    description: 'Growing my full-stack foundation through hands-on learning.',
    skills: ['Node.js', 
      'Express.js',
       'REST APIs', 
       'MongoDB',
        'SQL'
  ],
  },
]

function Skills() {
  return (
    <section
      className="mx-auto w-full max-w-[620px] px-5 py-16 text-left max-[600px]:px-1 max-[600px]:py-14"
      id="skills"
      aria-labelledby="skills-title"
    >
      <h2
        className="m-0 font-manrope text-[28px] font-semibold leading-tight tracking-[-0.05em] text-black"
        id="skills-title"
      >
        Skills
      </h2>
      <p className="mt-4 max-w-[510px] text-[14px] leading-[1.55] text-[#77756f] max-[600px]:text-[13px]">
        I&apos;m growing my toolkit across frontend development and the
        fundamentals of backend engineering.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {skillGroups.map(({ title, description, skills }) => (
          <article
            className="rounded-2xl border border-[#00000012] bg-white/70 p-5"
            key={title}
          >
            <h3 className="m-0 font-manrope text-[16px] font-semibold tracking-[-0.03em] text-black">
              {title}
            </h3>
            <p className="mt-2 text-[13px] leading-[1.55] text-[#77756f]">
              {description}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li
                  className="rounded-full border border-[#00000010] bg-white px-3 py-1.5 text-[12px] text-[#55545c]"
                  key={skill}
                >
                  {skill}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Skills
