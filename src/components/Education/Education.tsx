import { GraduationCap } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Education() {
  return (
    <section id="education" aria-label="Education" className="pt-(--section-gap) pb-16 lg:pb-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading label="Education" title="Academic Background" />
        <Reveal>
          <article className="relative flex flex-col items-center gap-6 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-highlight to-card p-8 text-center shadow-[0_0_40px_rgba(56,34,115,0.5)] sm:flex-row sm:text-left">
            <div aria-hidden="true" className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-cyan/10 blur-2xl" />
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-cyan/30 bg-midnight/60 text-cyan shadow-[0_0_20px_rgba(5,200,245,0.25)]">
              <GraduationCap size={32} />
            </span>
            <div className="relative">
              <h3 className="font-heading text-xl font-semibold">B.Tech — Computer Science Engineering</h3>
              <p className="mt-1 text-muted">Rajasthan Technical University, Kota</p>
              <p className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 font-mono text-sm text-cyan sm:justify-start">
                <span>2019 – 2023</span>
                <span>CGPA: 8.7/10</span>
              </p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
