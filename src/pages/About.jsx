function About() {
    return (
        <section
            className="mx-auto flex min-h-[min(640px,calc(100vh-122px))] w-full max-w-[620px] flex-col items-start px-5 pb-16 pt-14 text-left max-[600px]:min-h-[calc(100svh-122px)] max-[600px]:px-1 max-[600px]:pt-12"
            id="about"
            aria-labelledby="about-title"
        >
            <h2
                className="m-0 font-manrope text-[clamp(30px,4.6vw,42px)] font-semibold leading-[1.24] tracking-[-0.06em] text-black"
                id="about-title"
            >
                About Me
            </h2>
            <p className="mt-6 text-[15px] leading-[1.65] text-[#77756f] max-[600px]:mt-5 max-[600px]:text-[14px]">
                I&apos;m a passionate frontend developer with a strong foundation in HTML, CSS, and JavaScript. I enjoy creating responsive and user-friendly web applications.
            </p>
        </section>
    )
}

export default About;