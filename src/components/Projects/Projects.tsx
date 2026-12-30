import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ChevronDown, Globe, Smartphone } from 'lucide-react'
import { useCallback, useMemo, useState } from 'react'
import { matchesFilter, projectFilters, projects } from '../../data/projects'
import type { Project, ProjectFilterId } from '../../types'
import { cn } from '../../utils/cn'
import { SectionHeading } from '../ui/SectionHeading'
import { PhoneMockup } from './PhoneMockup'
import { ProjectModal } from './ProjectModal'

const mobileCount = projects.filter((p) => p.kind === 'mobile').length
const webCount = projects.length - mobileCount

export function Projects() {
  const reduce = useReducedMotion()
  const [selected, setSelected] = useState<Project | null>(null)
  const [filter, setFilter] = useState<ProjectFilterId>('all')
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set())
  const close = useCallback(() => setSelected(null), [])

  const visible = useMemo(() => projects.filter((p) => matchesFilter(p, filter)), [filter])
  const counts = useMemo(
    () => Object.fromEntries(projectFilters.map((f) => [f.id, projects.filter((p) => matchesFilter(p, f.id)).length])),
    [],
  )

  const toggle = (id: string) =>
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  return (
    <section id="projects" aria-label="Featured projects" className="pt-(--section-gap) pb-20 lg:pb-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          label="Featured Projects"
          title="Some Things I've Built"
          description={`${mobileCount} mobile applications and ${webCount} web project. Visuals are representative mockups; confidential details are intentionally omitted.`}
        />

        <div role="group" aria-label="Filter projects by category" className="mb-10 flex flex-wrap justify-center gap-2.5">
          {projectFilters.map((f) => {
            const active = filter === f.id
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={active}
                className={cn(
                  'min-h-10 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300',
                  active
                    ? 'border-cyan bg-cyan/15 text-cyan shadow-[0_0_20px_rgba(5,200,245,0.3)]'
                    : 'border-white/15 text-muted hover:border-cyan/50 hover:text-white',
                )}
              >
                {f.label}
                <span className={cn('ml-2 font-mono text-xs', active ? 'text-cyan' : 'text-muted/60')}>
                  {counts[f.id]}
                </span>
              </button>
            )
          })}
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          Showing {visible.length} {visible.length === 1 ? 'project' : 'projects'}
        </p>

        <ul className="grid auto-rows-fr gap-8 md:grid-cols-2">
          {visible.map((p, i) => {
            const isOpen = expanded.has(p.id)
            return (
              <motion.li
                key={`${filter}-${p.id}`}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: Math.min(i, 5) * 0.06 }}
                className="group flex min-h-[330px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-highlight/80 to-card/90 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan/60 hover:shadow-[0_0_40px_rgba(5,200,245,0.22)] sm:flex-row"
              >
                <div className="relative flex shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br from-card to-deep px-6 py-8 sm:w-[230px]">
                  <div aria-hidden="true" className="absolute h-36 w-36 rounded-full bg-cyan/15 blur-2xl" />
                  <div className="relative transition-transform duration-500 group-hover:-rotate-2 group-hover:scale-105">
                    <PhoneMockup variant={p.mockup} />
                  </div>
                </div>

                <div className="flex min-w-0 flex-1 flex-col p-6">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-cyan/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-cyan">
                      {p.kind === 'web' ? <Globe size={11} /> : <Smartphone size={11} />}
                      {p.kind === 'web' ? 'Web' : 'Mobile'}
                    </span>
                  </div>
                  <p className="mt-2 font-mono text-[11px] uppercase leading-snug tracking-widest text-cyan/90">
                    {p.category}
                  </p>
                  <h3 className="mt-2 font-heading text-2xl font-bold">{p.name}</h3>

                  <p
                    id={`desc-${p.id}`}
                    className={cn('mt-3 text-sm leading-relaxed text-muted', !isOpen && 'line-clamp-3')}
                  >
                    {p.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => toggle(p.id)}
                    aria-expanded={isOpen}
                    aria-controls={`desc-${p.id}`}
                    className="mt-1.5 inline-flex items-center gap-1 self-start text-xs font-medium text-electric hover:text-cyan"
                  >
                    {isOpen ? 'Show less' : 'Read more'}
                    <ChevronDown size={14} className={cn('transition-transform', isOpen && 'rotate-180')} />
                  </button>

                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${p.name} technologies`}>
                    {p.technologies.slice(0, 5).map((t) => (
                      <li key={t} className="rounded-full bg-white/5 px-2.5 py-1 font-mono text-[11px] text-white/80">
                        {t}
                      </li>
                    ))}
                    {p.technologies.length > 5 && (
                      <li className="rounded-full bg-white/5 px-2.5 py-1 font-mono text-[11px] text-cyan">
                        +{p.technologies.length - 5}
                      </li>
                    )}
                  </ul>

                  <button
                    type="button"
                    onClick={() => setSelected(p)}
                    aria-haspopup="dialog"
                    className="mt-auto inline-flex items-center gap-1.5 self-start pt-5 text-sm font-semibold text-cyan transition-all group-hover:gap-3"
                  >
                    View Details <ArrowUpRight size={16} />
                  </button>
                </div>
              </motion.li>
            )
          })}
        </ul>
      </div>

      <AnimatePresence>{selected && <ProjectModal project={selected} onClose={close} />}</AnimatePresence>
    </section>
  )
}
