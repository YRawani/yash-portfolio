import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Briefcase, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { experience } from '../../data/experience'
import { cn } from '../../utils/cn'
import { SectionHeading } from '../ui/SectionHeading'

export function Experience() {
  const reduce = useReducedMotion()
  const [openId, setOpenId] = useState<string | null>(experience[0]?.id ?? null)

  return (
    <section id="experience" aria-label="Professional experience" className="pt-(--section-gap) pb-20 lg:pb-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading
          label="Career Journey"
          title="Professional Experience"
          description="5 years of professional experience across enterprise, healthcare, logistics, e-commerce and IoT products."
        />

        <ol className="relative">
          {/* glowing connector */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-5 top-2 w-px bg-gradient-to-b from-cyan via-electric/60 to-transparent shadow-[0_0_12px_#05C8F5] md:left-1/2"
          />

          {experience.map((item, i) => {
            const isOpen = openId === item.id
            const left = i % 2 === 0
            return (
              <motion.li
                key={item.id}
                initial={reduce ? false : { opacity: 0, x: left ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6 }}
                className={cn('relative mb-10 pl-14 md:mb-12 md:w-1/2 md:pl-0', left ? 'md:pr-12' : 'md:ml-auto md:pl-12')}
              >
                {/* node */}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute left-0 top-5 flex h-10 w-10 items-center justify-center rounded-full border-2 border-cyan bg-midnight text-cyan shadow-[0_0_18px_rgba(5,200,245,0.6)]',
                    left ? 'md:left-auto md:-right-5' : 'md:-left-5',
                  )}
                >
                  <Briefcase size={16} />
                </span>

                <div
                  className={cn(
                    'glass rounded-3xl transition-all duration-300',
                    isOpen ? 'border-cyan/40 shadow-[0_0_35px_rgba(5,200,245,0.15)]' : 'hover:border-cyan/30',
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`exp-${item.id}`}
                    className="flex w-full items-start justify-between gap-4 p-5 text-left sm:p-6"
                  >
                    <span>
                      <span className="block font-mono text-xs tracking-wider text-cyan">
                        {item.period}
                        {item.current && (
                          <span className="ml-2 rounded-full bg-cyan/15 px-2 py-0.5 text-[10px] uppercase">Current</span>
                        )}
                      </span>
                      <span className="mt-2 block font-heading text-lg font-semibold sm:text-xl">{item.role}</span>
                      <span className="mt-1 block text-sm text-muted">{item.company}</span>
                    </span>
                    <ChevronDown
                      size={20}
                      className={cn('mt-1 shrink-0 text-cyan transition-transform duration-300', isOpen && 'rotate-180')}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`exp-${item.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: reduce ? 0 : 0.3 }}
                        className="overflow-hidden"
                      >
                        <ul className="space-y-2.5 px-5 pb-6 sm:px-6">
                          {item.responsibilities.map((r) => (
                            <li key={r} className="flex gap-3 text-sm leading-relaxed text-muted">
                              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                              {r}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
