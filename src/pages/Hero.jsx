
import portrait from '../assets/portifolio-profile-Image1.jpeg'

function Hero() {
  return (
    <section
      className="mx-auto flex min-h-[min(640px,calc(100vh-122px))] w-full max-w-[620px] flex-col items-start px-5 pb-16 pt-14 text-left max-[600px]:min-h-[calc(100svh-122px)] max-[600px]:px-1 max-[600px]:pt-12"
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
          className="m-0 font-manrope text-[clamp(30px,4.6vw,42px)] font-semibold leading-[1.24] tracking-[-0.06em] text-black"
          id="hero-title"
        >
          Hey, I&apos;m Chijioke Nnekwelugo.
          <span className="block">Frontend Developer</span>
        </h1>
        <p className="mt-6 max-w-[510px] text-[15px] leading-[1.65] text-[#77756f] max-[600px]:mt-5 max-[600px]:text-[14px]">
          Currently progressing in full-stack development while building
          practical projects and exploring artificial intelligence.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            className="inline-flex min-h-12 items-center justify-center rounded-[14px] bg-[#25221b] px-6 text-[14px] font-medium text-white transition-colors hover:bg-[#25221b]/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none max-[600px]:px-5"
            href="#projects"
          >
            View My Work
          </a>
          <a
            className="inline-flex min-h-12 items-center justify-center rounded-[14px] border border-[#00000012] bg-transparent px-6 text-[14px] font-medium text-[#000000] transition-colors hover:bg-[#25221b08] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none max-[600px]:px-5"
            href="/Chijioke_Emmanuel_Nnekwelugo_CV.pdf"
            download="Chijioke_Emmanuel_Nnekwelugo_CV.pdf"
          >
            Download CV
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero