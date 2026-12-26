import { motion } from 'motion/react'
import portrait from '../assets/portifolio-profile-Image1.jpeg'
import {
  interactiveTransition,
  useSectionReveal,
} from '../motion.js'

function About() {
  const reveal = useSectionReveal()

  return (
    <motion.section
      {...reveal}
      className="mx-auto w-full max-w-[620px] px-5 py-16 text-left max-[600px]:px-1 max-[600px]:py-14"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="max-w-[510px]">
        <h2
          className="m-0 font-manrope text-[28px] font-bold leading-tight tracking-[-0.05em] text-black"
          id="about-title"
        >
          About
        </h2>
        <p className="mt-4 text-[14px] leading-[1.55] text-[#77756f] max-[600px]:text-[13px]">
         I’m a frontend developer focused on building clear, engaging, and user-friendly web experiences. I enjoy turning ideas into polished interfaces that are responsive, accessible, and easy to use.

         I’m currently expanding my skills in full-stack development so I can work across the entire process—from designing and building the interface to creating the server-side features and connecting everything together. I’m curious, always learning, and motivated to grow into a developer who can bring complete web products to life.
        </p>
        <p className="mt-4 text-[14px] leading-[1.55] text-[#77756f] max-[600px]:text-[13px]">
          I enjoy creating responsive and user-friendly web applications.
        </p>
        <p className="mt-4 text-[14px] leading-[1.55] text-[#77756f] max-[600px]:text-[13px]">
          Currently progressing in full-stack development while building
          practical projects and exploring artificial intelligence.
        </p>
      </div>

      <div
        className="mx-auto mt-14 flex w-full max-w-[430px] justify-center max-[600px]:mt-10"
        role="group"
        aria-label="Portrait photo"
      >
        <motion.figure
          className="w-[220px] rotate-[-2deg] bg-white p-[9px] pb-3 shadow-[0_12px_20px_#00000018] max-[600px]:w-[190px]"
          whileHover={{ y: -3, rotate: -1, scale: 1.015 }}
          transition={interactiveTransition}
        >
          <img
            className="h-[210px] w-full object-cover object-top max-[600px]:h-[175px]"
            src={portrait}
            alt="Portrait of C.J. Nnekwelugo"
          />
          <figcaption className="mt-2 text-center text-[10px] tracking-tight text-[#55545c]">
            @CJ
          </figcaption>
        </motion.figure>
      </div>
    </motion.section>
  )
}

export default About;
