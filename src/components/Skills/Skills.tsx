import { motion, useReducedMotion } from 'framer-motion'
import { skillCategories } from '../../data/skills'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Skills() {
  const reduce = useReducedMotion()
  return (
    <section id="skills" aria-label="Technical skills" className="pt-(--section-gap) pb-20 lg:pb-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          label="Technical Skills"
          title="I Work Hard to Improve My Skills Regularly"
          description="The tools, platforms and practices I use to ship production-grade mobile applications."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {skillCategories.map((cat, i) => {
            const CatIcon = cat.icon
            return (
              <Reveal key={cat.id} delay={(i % 2) * 0.1}>
                <article className="glass group h-full rounded-3xl p-6 transition-all duration-300 hover:border-cyan/40 hover:shadow-[0_0_40px_rgba(5,200,245,0.15)] sm:p-8">
                  <header className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cyan/10 text-cyan">
                      <CatIcon size={24} />
                    </span>
                    <h3 className="font-heading text-lg font-semibold sm:text-xl">{cat.title}</h3>
                  </header>

                  {/* decorative cyan progress effect (not a proficiency measure) */}
                  <div aria-hidden="true" className="mt-5 h-1 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-cyan to-electric shadow-[0_0_10px_#05C8F5]"
                      initial={reduce ? false : { width: 0 }}
                      whileInView={{ width: '100%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.2, ease: 'easeOut' }}
                    />
                  </div>

                  <ul className="mt-6 flex flex-wrap gap-2.5">
                    {cat.skills.map((skill) => {
                      const Icon = skill.icon
                      return (
                        <li
                          key={skill.name}
                          className="flex items-center gap-2 rounded-full border border-white/10 bg-midnight/50 px-3.5 py-2 text-sm text-white/90 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan/60 hover:bg-cyan/10 hover:text-white"
                        >
                          {Icon && <Icon className="shrink-0 text-cyan" size={16} />}
                          {skill.name}
                        </li>
                      )
                    })}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
