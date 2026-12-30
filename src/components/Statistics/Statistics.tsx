import { motion, useReducedMotion } from 'framer-motion'
import { stats } from '../../data/content'

export function Statistics() {
  const reduce = useReducedMotion()
  return (
    <section aria-label="Career statistics" className="pb-20 lg:pb-28">
      <ul className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.li
            key={s.label}
            initial={reduce ? false : { opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={reduce ? undefined : { y: -6 }}
            className="rounded-3xl border border-cyan/25 bg-gradient-to-b from-card to-deep p-7 text-center shadow-[0_0_30px_rgba(5,200,245,0.08)] transition-shadow hover:shadow-[0_0_40px_rgba(5,200,245,0.28)]"
          >
            <p className="font-heading text-4xl font-bold text-cyan drop-shadow-[0_0_14px_rgba(5,200,245,0.5)] sm:text-[2.6rem]">
              {s.value}
            </p>
            <p className="mt-3 text-sm text-muted">{s.label}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
