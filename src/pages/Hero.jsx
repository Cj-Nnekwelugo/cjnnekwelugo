
import { motion } from 'motion/react'
import portrait from '../assets/portifolio-profile-Image1.jpeg'
import {
  hoverFeedback,
  interactiveTransition,
  tapFeedback,
  useSectionReveal,
} from '../motion.js'

function Hero() {
  const reveal = useSectionReveal()

  return (
    <motion.section
      {...reveal}
      className="mx-auto flex w-full max-w-[620px] flex-col items-start px-5 pb-10 pt-14 text-left max-[600px]:px-1 max-[600px]:pt-12"
      id="home"
      aria-labelledby="hero-title"
    >
      <img
        className="mb-6 h-[100px] w-[100px] rounded-full object-cover object-[center_27%]"
        src={portrait}
        alt="Portrait of Cj Nnekwelugo"
      />
      <div className="w-full">
        <h1
          className="m-0 italic  text-[clamp(30px,4.6vw,42px)] font-semibold leading-[1.24] tracking-[-0.06em] text-black"
          id="hero-title"
        >
          Hey, I&apos;m Chijioke Nnekwelugo.
          <span className="mt-1 block font-manrope text-[clamp(34px,5.2vw,48px)] font-extrabold leading-[1.05] tracking-[-0.055em] text-transparent bg-[linear-gradient(90deg,#20201e_0%,#20201e_58%,#d97757_100%)] bg-clip-text">
            Frontend Developer
          </span>
        </h1>
        <p className="mt-6 max-w-[510px] text-[15px] leading-[1.65] text-[#77756f] max-[600px]:mt-5 max-[600px]:text-[14px]">
          Currently progressing in full-stack development while building
          practical projects and exploring artificial intelligence.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <motion.a
            className="inline-flex min-h-12 items-center justify-center rounded-[14px] bg-[#000000] px-6 text-[14px] font-medium text-white shadow-[0_12px_24px_#20201e38,0_4px_8px_#20201e24] transition-[background-color,box-shadow] hover:bg-[#25221b]/80 hover:shadow-[0_16px_30px_#20201e45,0_6px_12px_#20201e30] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none max-[600px]:px-5"
            href="#projects"
            whileHover={hoverFeedback}
            whileTap={tapFeedback}
            transition={interactiveTransition}
          >
            View My Work
          </motion.a>
          <motion.a
            className="inline-flex min-h-12 items-center justify-center rounded-[14px] border border-[#00000012] bg-[#fffefa] px-6 text-[14px] font-medium text-[#000000] shadow-[0_10px_22px_#20201e18,0_3px_7px_#20201e10,inset_0_1px_0_#ffffff] transition-[background-color,box-shadow] hover:bg-white hover:shadow-[0_14px_28px_#20201e22,0_5px_10px_#20201e12,inset_0_1px_0_#ffffff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none max-[600px]:px-5"
            href={`${import.meta.env.BASE_URL}Chijioke_Nnekwelugo_CV.pdf`}
            download="Chijioke_Nnekwelugo_CV.pdf"
            whileHover={hoverFeedback}
            whileTap={tapFeedback}
            transition={interactiveTransition}
          >
            Download CV
          </motion.a>
        </div>
      </div>
    </motion.section>
  )
}

export default Hero