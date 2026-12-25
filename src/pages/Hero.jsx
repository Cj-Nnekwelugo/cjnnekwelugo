
import portrait from '../assets/images/portifolio-profile-Image.jpeg'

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
      </div>
    </section>
  )
}

export default Hero