import { motion } from 'framer-motion'
import { FiCode, FiBookOpen, FiServer } from 'react-icons/fi'
import Reveal from '../components/Reveal'
import SectionTitle from '../components/SectionTitle'

const highlights = [
  {
    icon: FiBookOpen,
    title: 'Education',
    text: 'B.Sc. Computer Science, Joseph Ayo Babalola University (2025)',
  },
  {
    icon: FiCode,
    title: 'Frontend',
    text: 'Responsive, animated interfaces with React, Tailwind and modern CSS',
  },
  {
    icon: FiServer,
    title: 'Backend',
    text: 'APIs and databases with Node.js, Express, MongoDB and PostgreSQL',
  },
]

export default function About() {
  return (
    <section id="about" className="py-24 px-5">
      <div className="max-w-6xl mx-auto">
        <SectionTitle eyebrow="ABOUT ME" title="Who I Am" />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <Reveal>
            <h3 className="text-2xl font-semibold mb-4">
              Developer, builder, <span className="text-brand">problem solver</span>
            </h3>
            <p className="text-muted leading-relaxed mb-4">
              I'm Ajao Benjamin Toyosi, a Computer Science graduate and the
              person behind AjaoXpress. I enjoy building web products that look
              good, feel smooth and work properly, from the screen the user sees
              to the server behind it.
            </p>
            <p className="text-muted leading-relaxed mb-4">
              I work with React on the frontend and Node.js, Express and
              databases on the backend, and I'm always learning and shipping
              real projects like restaurant systems and business websites.
            </p>
            <p className="text-muted leading-relaxed">

            </p>
          </Reveal>

          <div className="grid gap-5">
            {highlights.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.15}>
                <motion.div
                  whileHover={{ x: 8 }}
                  className="flex gap-4 items-start p-5 rounded-2xl bg-surface border border-brand/20 hover:border-brand/60 transition-colors"
                >
                  <div className="shrink-0 w-12 h-12 grid place-items-center rounded-xl bg-brand/15 text-brand">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h4 className="font-semibold">{title}</h4>
                    <p className="text-sm text-muted mt-1">{text}</p>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}