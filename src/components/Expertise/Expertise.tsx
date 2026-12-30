import { motion, useReducedMotion } from 'framer-motion'
import { expertise } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'

export function Expertise() {
  const reduce = useReducedMotion()
  return (
    <section id="expertise" aria-label="What I do" className="pt-(--section-gap) pb-20 lg:pb-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          label="What I Do"
          title="Expertise That Powers Great Apps"
          description="From cross-platform products to native Android, connected devices and AI-driven features."
        />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {expertise.map((e, i) => {
            const Icon = e.icon
            return (
              <motion.li
                key={e.title}
                initial={reduce ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                whileHover={reduce ? undefined : { y: -6 }}
                className="glass group relative overflow-hidden rounded-3xl p-7 transition-all duration-300 hover:border-cyan/50 hover:shadow-[0_0_35px_rgba(5,200,245,0.2)]"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-cyan to-electric transition-transform duration-500 group-hover:scale-x-100"
                />
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan/10 text-cyan transition-all group-hover:bg-cyan group-hover:text-midnight group-hover:shadow-[0_0_24px_rgba(5,200,245,0.6)]">
                  <Icon size={26} />
                </span>
                <h3 className="mt-5 font-heading text-lg font-semibold">{e.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{e.description}</p>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
