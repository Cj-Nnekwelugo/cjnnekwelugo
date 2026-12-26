function NotFound() {
  return (
    <div className="page-frame relative mx-auto flex min-h-screen w-[calc(100%-64px)] max-w-[620px] flex-col items-center justify-center px-6 text-center max-[600px]:w-[calc(100%-36px)]">
      <main>
        <p className="m-0 font-manrope text-[clamp(80px,18vw,140px)] font-semibold leading-none tracking-[-0.08em] text-black">
          404
        </p>
        <h1 className="mt-5 font-manrope text-[28px] font-semibold tracking-[-0.05em] text-black">
          Page not found
        </h1>
        <p className="mx-auto mt-3 max-w-[380px] text-[14px] leading-relaxed text-[#77756f]">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <a
          className="mt-7 inline-flex min-h-11 items-center justify-center rounded-[12px] bg-ink px-5 text-[13px] font-medium text-white transition-colors hover:bg-[#383630] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          href={import.meta.env.BASE_URL}
        >
          Back to home
        </a>
      </main>
    </div>
  )
}

export default NotFound