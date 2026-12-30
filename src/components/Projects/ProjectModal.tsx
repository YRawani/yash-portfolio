import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { Project } from '../../types'
import { PhoneMockup } from './PhoneMockup'

interface ProjectModalProps {
  project: Project
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      previouslyFocused?.focus()
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-midnight/80 p-4 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.96 }}
        onClick={(e) => e.stopPropagation()}
        className="glass relative max-h-[90svh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 sm:p-8"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-cyan hover:text-cyan"
        >
          <X size={18} />
        </button>

        <div className="grid gap-8 sm:grid-cols-[200px_1fr]">
          <div className="flex justify-center pt-2">
            <PhoneMockup variant={project.mockup} />
          </div>
          <div>
            <p className="pr-10 font-mono text-xs uppercase tracking-widest text-cyan">{project.category}</p>
            <h3 id="project-modal-title" className="mt-2 font-heading text-3xl font-bold">
              {project.name}
            </h3>
            <p className="mt-4 leading-relaxed text-muted">{project.description}</p>

            <h4 className="mt-6 font-heading text-sm font-semibold uppercase tracking-wider">Key Features</h4>
            <ul className="mt-3 space-y-2">
              {project.features.map((f) => (
                <li key={f} className="flex gap-3 text-sm text-muted">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                  {f}
                </li>
              ))}
            </ul>

            <h4 className="mt-6 font-heading text-sm font-semibold uppercase tracking-wider">My Contribution</h4>
            <p className="mt-3 rounded-2xl border border-cyan/25 bg-cyan/5 p-4 text-sm leading-relaxed text-white/90">
              {project.contribution}
            </p>

            <h4 className="mt-6 font-heading text-sm font-semibold uppercase tracking-wider">Technology Stack</h4>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technologies">
              {project.technologies.map((t) => (
                <li key={t} className="rounded-full border border-cyan/30 bg-cyan/5 px-3 py-1 font-mono text-xs text-cyan">
                  {t}
                </li>
              ))}
            </ul>

            <p className="mt-6 text-xs text-muted/70">
              Illustration is a representative mockup, not an actual screenshot. Described at a high level; no
              confidential company details are shown.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
