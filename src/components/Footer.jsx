const footerLinks = [
  {
    label: 'X',
    href: 'https://x.com/cjnnekwelugo',
    icon: 'fa-brands fa-x-twitter',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/cj-nnekwelugo',
    icon: 'fa-brands fa-github',
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/cjnnekwelugo',
    icon: 'fa-brands fa-linkedin-in',
  },
  {
    label: 'Email',
    href: 'mailto:cjnnekwelugo@gmail.com',
    icon: 'fa-solid fa-envelope',
  },
]

function Footer() {
  return (
    <footer className="border-t border-[#00000010] px-5 py-8 text-center">
      <p className="m-0 text-[11px] leading-5 text-[#77756f]">
        &copy; 2026 Chijioke Nnekwelugo · All rights reserved
      </p>
      <nav className="mt-3 flex items-center justify-center gap-5" aria-label="Social links">
        {footerLinks.map(({ label, href, icon }) => (
          <a
            className="grid size-7 place-items-center rounded-full text-[#77756f] transition-colors hover:text-[#20201e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            href={href}
            key={label}
            aria-label={label}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel={href.startsWith('http') ? 'noreferrer' : undefined}
          >
            <i className={`${icon} text-[15px]`} aria-hidden="true" />
          </a>
        ))}
      </nav>
    </footer>
  )
}

export default Footer