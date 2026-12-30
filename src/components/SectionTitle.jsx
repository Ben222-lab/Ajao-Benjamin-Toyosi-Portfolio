import Reveal from './Reveal'

export default function SectionTitle({ eyebrow, title }) {
  return (
    <Reveal className="text-center mb-14">
      <p className="font-mono text-brand tracking-widest text-sm mb-3">
        {eyebrow}
      </p>
      <h2 className="text-3xl sm:text-4xl font-bold">{title}</h2>
      <div className="mt-4 mx-auto h-1 w-16 rounded-full bg-brand" />
    </Reveal>
  )
}