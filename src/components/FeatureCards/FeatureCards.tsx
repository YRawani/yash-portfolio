import { motion, useReducedMotion } from 'framer-motion'
import { featureCards } from '../../data/content'

export function FeatureCards() {
  const reduce = useReducedMotion()
  return (
    <section aria-label="Highlights" className="relative pb-20">
      <ul className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 md:grid-cols-3">
        {featureCards.map((card, i) => {
          const Icon = card.icon
          return (
            <motion.li
              key={card.title}
              initial={reduce ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={reduce ? undefined : { y: -8 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-highlight to-card p-8 transition-shadow duration-300 hover:border-cyan/50 hover:shadow-[0_0_40px_rgba(5,200,245,0.25)]"
            >
              <div aria-hidden="true" className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan/10 blur-2xl transition-opacity group-hover:bg-cyan/25" />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan/30 bg-midnight/60 text-cyan shadow-[0_0_20px_rgba(5,200,245,0.2)]">
                <Icon size={28} />
              </div>
              <h3 className="relative mt-6 font-heading text-xl font-semibold">{card.title}</h3>
              <p className="relative mt-3 leading-relaxed text-muted">{card.description}</p>
            </motion.li>
          )
        })}
      </ul>
    </section>
  )
}
