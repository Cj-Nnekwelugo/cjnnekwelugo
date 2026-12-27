import { motion } from 'motion/react'
import { useState } from 'react'
import {
  hoverFeedback,
  interactiveTransition,
  tapFeedback,
  useSectionReveal,
} from '../motion.js'

const serviceOptions = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'ReactJS',
  'Vite',
  'Tailwind CSS',
  'Responsive design',
]

function Contact() {
  const reveal = useSectionReveal()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [result, setResult] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)
    setResult('Sending....')

    const formData = new FormData(event.currentTarget)
    formData.append('access_key', 'd29ba15c-85b2-4426-8f25-af70d90a7b70')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const data = await response.json()

      if (data.success) {
        setResult('Form Submitted Successfully')
        setName('')
        setEmail('')
        setMessage('')
        event.currentTarget.reset()
      } else {
        setResult(data.message || 'Error')
      }
    } catch {
      setResult('Error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <motion.section
      {...reveal}
      className="w-full py-16"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="overflow-hidden rounded-[22px] border border-[#00000012] bg-white">
        <div className="contact-pattern relative overflow-hidden px-5 py-10 text-center text-white max-[600px]:py-8">
          <div className="relative">
            <h2
              className="m-0 font-manrope text-[18px] font-bold tracking-[-0.02em]"
              id="contact-title"
            >
              How Can I Help you?
            </h2>
            <p className="mt-2 text-[11px] leading-[1.55] text-[#c7cad3]">
              Ready to start your next project? Let's work together! Let&apos;s turn your vision into something amazing.
            </p>
            <ul className="mx-auto mt-6 flex max-w-[620px] flex-wrap justify-center gap-2" aria-label="Services">
              {serviceOptions.map((service) => (
                <li
                  className="rounded-full border border-[#ffffff45] bg-[#f7f7f5] px-3 py-2 text-[10px] font-medium text-[#25262c] shadow-[0_2px_8px_#00000026]"
                  key={service}
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <form
          className="mx-auto w-full max-w-[520px] px-6 py-12 max-[600px]:px-5 max-[600px]:py-9"
          onSubmit={handleSubmit}
        >
          <h3 className="m-0 font-manrope text-[22px] font-bold tracking-[-0.04em] text-[#20201e]">
            Get in touch
          </h3>
          <p className="mt-3 max-w-[430px] text-[12px] leading-[1.7] text-[#77756f]">
            I&apos;m always open to collaborations, freelance work, and new
            opportunities. Let&apos;s discuss what you want to build or
            explore an idea together by emailing{' '}
            <a
              className="font-medium text-[#252936] decoration-[#25293640] underline-offset-2 transition-colors hover:text-[#d97757]"
              href="mailto:cjnnekwelugo@gmail.com"
            >
              cjnnekwelugo@gmail.com
            </a>
            .
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3 max-[600px]:grid-cols-1">
            <label className="sr-only" htmlFor="contact-name">Full Name</label>
            <input
              className="h-11 w-full rounded-[8px] border border-[#00000012] bg-white px-3.5 text-[12px] text-[#20201e] outline-none placeholder:text-[#a1a1a1] focus:border-[#25262c] focus:ring-2 focus:ring-[#25262c14]"
              id="contact-name"
              name="name"
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
            <label className="sr-only" htmlFor="contact-email">Email Address</label>
            <input
              className="h-11 w-full rounded-[8px] border border-[#00000012] bg-white px-3.5 text-[12px] text-[#20201e] outline-none placeholder:text-[#a1a1a1] focus:border-[#25262c] focus:ring-2 focus:ring-[#25262c14]"
              id="contact-email"
              name="email"
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <label className="sr-only" htmlFor="contact-message">Message</label>
          <textarea
            className="mt-3 h-32 w-full resize-none rounded-[8px] border border-[#00000012] bg-white px-3.5 py-3 text-[12px] text-[#20201e] outline-none placeholder:text-[#a1a1a1] focus:border-[#25262c] focus:ring-2 focus:ring-[#25262c14]"
            id="contact-message"
            name="message"
            placeholder="Write your Message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            required
          />

          <motion.button
            className="contact-pattern mt-4 h-12 w-full rounded-[8px] border border-[#ffffff1a] text-[12px] font-medium text-[#ffffffb8] shadow-[0_12px_26px_#00000055,0_4px_10px_#00000045,inset_0_1px_0_#ffffff12] transition-[filter,box-shadow] hover:brightness-125 hover:shadow-[0_16px_32px_#00000066,0_6px_12px_#00000050,inset_0_1px_0_#ffffff18] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#252936] hover:cursor-pointer"
            type="submit"
            disabled={isSubmitting}
            whileHover={hoverFeedback}
            whileTap={tapFeedback}
            transition={interactiveTransition}
          >
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </motion.button>
          {result && (
            <p
              className="mt-3 text-center text-[12px] leading-relaxed text-[#55545c]"
              role="status"
              aria-live="polite"
            >
              {result}
            </p>
          )}
        </form>
      </div>
    </motion.section>
  )
}

export default Contact