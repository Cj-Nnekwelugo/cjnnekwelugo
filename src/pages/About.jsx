import portraitOne from '../assets/images/portifolio-Image1.jpeg'
import portraitTwo from '../assets/images/portifolio-image2.jpeg'

function About() {
  return (
    <section
      className="mx-auto w-full max-w-[620px] px-5 py-16 text-left max-[600px]:px-1 max-[600px]:py-14"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="max-w-[510px]">
        <h2
          className="m-0 font-manrope text-[28px] font-semibold leading-tight tracking-[-0.05em] text-black"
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
        className="relative mx-auto mt-14 h-[300px] w-full max-w-[430px] max-[600px]:mt-10 max-[600px]:h-[260px]"
        role="group"
        aria-label="Portrait photos"
      >
        <figure className="absolute left-[12%] top-2 w-[190px] rotate-[-10deg] bg-white p-[9px] pb-3 shadow-[0_12px_20px_#00000018] max-[600px]:left-0 max-[600px]:w-[150px]">
          <img
            className="h-[180px] w-full object-cover object-top max-[600px]:h-[155px]"
            src={portraitOne}
            alt="C.J. Nnekwelugo in a graphic T-shirt"
          />
          <figcaption className="mt-2 text-center text-[10px] tracking-tight text-[#55545c]">
            @CJ
          </figcaption>
        </figure>
        <figure className="absolute right-[12%] top-[52px] z-10 w-[190px] rotate-[10deg] bg-white p-[9px] pb-3 shadow-[0_12px_20px_#00000020] max-[600px]:right-0 max-[600px]:w-[150px] max-[600px]:top-10">
          <img
            className="h-[180px] w-full object-cover object-top max-[600px]:h-[155px]"
            src={portraitTwo}
            alt="Portrait of C.J. Nnekwelugo in a black shirt"
          />
          <figcaption className="mt-2 text-center text-[10px] tracking-tight text-[#55545c]">
            @CJ
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

export default About;
