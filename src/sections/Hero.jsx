import { motion } from 'framer-motion'
import { FiGithub, FiMail, FiLinkedin, FiArrowDown } from 'react-icons/fi'
import useTyping from '../hooks/useTyping'
import profileImage from '../assets/profile.webp'

const roles = ['Frontend Developer', 'React Developer', 'Node.js Backend Developer']

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18, delayChildren: 0.3 } },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Hero() {
  const typed = useTyping(roles)

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-5 pt-16"
    >
      {/* floating glow blobs */}
      <motion.div
        animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 left-[10%] w-72 h-72 rounded-full bg-brand/20 blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -70, 0], y: [0, 50, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-1/4 right-[10%] w-80 h-80 rounded-full bg-brand/10 blur-3xl"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 w-full max-w-5xl flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 text-center md:text-left"
      >
        <motion.img
          variants={item}
          src={profileImage}
          alt="Ajao Benjamin Toyosi"
          className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 shrink-0 rounded-full object-cover object-top border-4 border-brand/40 shadow-xl shadow-brand/10"
        />

        <div className="flex-1 min-w-0">
        <motion.p
          variants={item}
          className="font-mono text-brand tracking-widest text-sm mb-4"
        > <br></br>
          WELCOME TO MY PORTFOLIO
        </motion.p>

        <motion.h1
          variants={item}
          className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight"
        >
          Hi, I'm <span className="text-brand">Ajao Benjamin Toyosi.</span>
          <br />I Bring ideas to Life.

        
        </motion.h1>

        <motion.h2
          variants={item}
          className="mt-6 text-xl sm:text-2xl text-muted font-mono h-8"
        >
          {typed}
          <span className="animate-pulse text-brand">|</span>
        </motion.h2>

        <motion.p variants={item} className="mt-6 text-muted max-w-xl mx-auto md:mx-0">
          I turn ideas into fast, clean and responsive web apps, from the
          interface people see to the server that powers it.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-wrap items-center justify-center md:justify-start gap-4"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            className="px-7 py-3 rounded-full bg-brand text-page font-semibold shadow-lg shadow-brand/30"
          >
            View My Work
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            className="px-7 py-3 rounded-full border border-brand text-brand font-semibold"
          >
            Contact Me
          </motion.a>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-10 flex items-center justify-center md:justify-start gap-5"
        >
          <motion.a
            href="https://github.com/Ben222-lab"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            whileHover={{ y: -4 }}
            className="text-muted hover:text-brand transition-colors"
          >
            <FiGithub size={24} />
          </motion.a>
          <motion.a
            href="mailto:benjaminajao02@gmail.com"
            aria-label="Email"
            whileHover={{ y: -4 }}
            className="text-muted hover:text-brand transition-colors"
          >
            <FiMail size={24} />
          </motion.a>
        </motion.div>
        </div>
      </motion.div>

      {/* scroll hint */}
      <motion.a
        href="#about"
        aria-label="Scroll down"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.6, repeat: Infinity }}
        className="absolute bottom-8 text-brand"
      >
        <FiArrowDown size={26} />
      </motion.a>
    </section>
  )
}