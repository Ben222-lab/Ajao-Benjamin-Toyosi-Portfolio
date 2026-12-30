import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { FiMail, FiSend, FiCheckCircle, FiAlertCircle } from 'react-icons/fi'
import Reveal from '../components/Reveal'
import SectionTitle from '../components/SectionTitle'

const ACCESS_KEY = 'PASTE_YOUR_WEB3FORMS_KEY_HERE'
const WHATSAPP_NUMBER = '2348161436795'
const EMAIL = 'benjaminajao02@gmail.com'

const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi Toyosi, I saw your portfolio and I'd like to talk."
)}`
const emailLink = `mailto:${EMAIL}?subject=${encodeURIComponent(
  'Hello from your portfolio'
)}`

const inputClass =
  'w-full px-4 py-3 rounded-xl bg-page border border-brand/30 text-fg placeholder:text-muted/70 focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/30 transition'

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleSubmit = async (e) => {
    e.preventDefault()
    const form = e.target
    const data = new FormData(form)
    setStatus('sending')

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: 'New message from your portfolio',
          name: data.get('name'),
          email: data.get('email'),
          message: data.get('message'),
          botcheck: data.get('botcheck') ? true : false,
        }),
      })
      const result = await res.json()
      if (result.success) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-24 px-5">
      <div className="max-w-6xl mx-auto">
        <SectionTitle eyebrow="GET IN TOUCH" title="Let's Work Together" />

        <div className="grid md:grid-cols-2 gap-10">
          {/* left: direct links */}
          <Reveal className="space-y-5">
            <p className="text-muted leading-relaxed">
              Have a project in mind, a job opportunity, or just want to say
              hello? Send me a message and I'll reply as soon as I can.
            </p>

            <motion.a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              whileHover={{ x: 8 }}
              className="flex items-center gap-4 p-5 rounded-2xl bg-surface border border-brand/20 hover:border-brand/60 transition-colors"
            >
              <div className="w-12 h-12 grid place-items-center rounded-xl bg-brand/15 text-brand">
                <FaWhatsapp size={24} />
              </div>
              <div>
                <h4 className="font-semibold">Chat on WhatsApp</h4>
                <p className="text-sm text-muted">Message me directly</p>
              </div>
            </motion.a>

            <motion.a
              href={emailLink}
              whileHover={{ x: 8 }}
              className="flex items-center gap-4 p-5 rounded-2xl bg-surface border border-brand/20 hover:border-brand/60 transition-colors"
            >
              <div className="w-12 h-12 grid place-items-center rounded-xl bg-brand/15 text-brand">
                <FiMail size={24} />
              </div>
              <div className="min-w-0">
                <h4 className="font-semibold">Send an Email</h4>
                <p className="text-sm text-muted break-all">{EMAIL}</p>
              </div>
            </motion.a>
          </Reveal>

          {/* right: form */}
          <Reveal delay={0.15}>
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 rounded-2xl bg-surface border border-brand/20 space-y-5"
            >
              {/* spam trap: real users never see or tick this */}
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <div>
                <label htmlFor="name" className="block text-sm mb-2">
                  Your name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="John Doe"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm mb-2">
                  Your email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="john@example.com"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell me about your project..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === 'sending'}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-brand text-page font-semibold shadow-lg shadow-brand/30 disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending...' : 'Send Message'}
                <FiSend />
              </motion.button>

              <AnimatePresence>
                {status === 'success' && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-green-500 text-sm"
                  >
                    <FiCheckCircle /> Message sent! I'll get back to you soon.
                  </motion.p>
                )}
                {status === 'error' && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-red-500 text-sm"
                  >
                    <FiAlertCircle /> Something went wrong. Please try again or
                    email me directly.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}