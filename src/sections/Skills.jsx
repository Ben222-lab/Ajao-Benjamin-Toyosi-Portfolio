import { motion } from 'framer-motion'
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
} from 'react-icons/fa'
import {
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiPostman,
} from 'react-icons/si'
import Reveal from '../components/Reveal'
import SectionTitle from '../components/SectionTitle'

const categories = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML5', icon: FaHtml5 },
      { name: 'CSS3', icon: FaCss3Alt },
      { name: 'JavaScript', icon: FaJs },
      { name: 'React', icon: FaReact },
      { name: 'Bootstrap', icon: FaBootstrap },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', icon: FaNodeJs },
      { name: 'Express', icon: SiExpress },
      { name: 'MongoDB', icon: SiMongodb },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', icon: FaGitAlt },
      { name: 'GitHub', icon: FaGithub },
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-5">
      <div className="max-w-6xl mx-auto">
        <SectionTitle eyebrow="MY SKILLS" title="What I Work With" />

        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <Reveal key={cat.title} delay={i * 0.15}>
              <div className="h-full p-6 rounded-2xl bg-surface border border-brand/20">
                <h3 className="text-xl font-semibold text-brand mb-5">
                  {cat.title}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {cat.skills.map(({ name, icon: Icon }) => (
                    <motion.span
                      key={name}
                      whileHover={{ scale: 1.1, y: -4 }}
                      className="flex items-center gap-2 px-4 py-2 rounded-full bg-brand/10 border border-brand/30 text-sm cursor-default"
                    >
                      <Icon className="text-brand" size={18} />
                      {name}
                    </motion.span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}