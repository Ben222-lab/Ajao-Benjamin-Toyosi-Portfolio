import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink, FiFolder } from 'react-icons/fi'
import Reveal from '../components/Reveal'
import SectionTitle from '../components/SectionTitle'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-5">
      <div className="max-w-6xl mx-auto">
        <SectionTitle eyebrow="MY WORK" title="Featured Projects" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.15} className="h-full">
              <motion.article
                whileHover={{ y: -10 }}
                transition={{ type: 'spring', stiffness: 250, damping: 18 }}
                className="group h-full flex flex-col p-6 rounded-2xl bg-surface border border-brand/20 hover:border-brand/70 hover:shadow-xl hover:shadow-brand/10 transition-colors"
              >
                {p.image && (
                  <img
                    src={p.image}
                    alt={`${p.title} project screenshot`}
                    loading="lazy"
                    className="w-full aspect-video object-cover rounded-xl mb-5 border border-brand/10"
                  />
                )}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 grid place-items-center rounded-xl bg-brand/15 text-brand">
                    <FiFolder size={22} />
                  </div>
                  <div className="flex items-center gap-4 text-muted">
                    {p.github && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${p.title} on GitHub`}
                        className="hover:text-brand transition-colors"
                      >
                        <FiGithub size={20} />
                      </a>
                    )}
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${p.title} live demo`}
                        className="hover:text-brand transition-colors"
                      >
                        <FiExternalLink size={20} />
                      </a>
                    )}
                  </div>
                </div>

                <p className="font-mono text-xs text-brand tracking-wider mb-1">
                  {p.subtitle.toUpperCase()}
                </p>
                <h3 className="text-xl font-semibold mb-3 group-hover:text-brand transition-colors">
                  {p.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed flex-1">
                  {p.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-6">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full text-xs font-mono bg-brand/10 border border-brand/30 text-brand"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}