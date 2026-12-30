import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Download, Send } from 'lucide-react'
import { siteConfig } from '../../config/site'
import { rotatingTitles } from '../../data/content'
import { heroTech } from '../../data/skills'
import { useRotatingIndex } from '../../hooks/useRotatingIndex'
import { scrollToSection } from '../../utils/scroll'
import { Button } from '../ui/Button'
import { ProfilePortrait } from './ProfilePortrait'

export function Hero() {
  const reduce = useReducedMotion()
  const index = useRotatingIndex(rotatingTitles.length)

  const item = (delay: number) => ({
    initial: reduce ? false : ({ opacity: 0, y: 30 } as const),
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section id="home" aria-label="Introduction" className="relative flex min-h-svh items-center pb-16 pt-28 lg:pb-24">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-8">
        <div className="text-center lg:text-left">
          <motion.p {...item(0.05)} className="font-mono text-sm font-medium uppercase tracking-[0.35em] text-cyan">
            Hello, I'm
          </motion.p>

          <motion.h1
            {...item(0.15)}
            className="mt-4 font-heading text-6xl font-bold leading-[0.95] tracking-tight sm:text-7xl xl:text-8xl"
          >
            <span className="block text-white">YASH</span>
            <span className="block text-cyan drop-shadow-[0_0_28px_rgba(5,200,245,0.45)]">KUMAR</span>
          </motion.h1>

          <motion.p {...item(0.25)} className="mt-6 font-heading text-xl font-semibold text-white sm:text-2xl">
            Senior Mobile Application Developer
          </motion.p>

          <motion.div
            {...item(0.3)}
            className="mt-3 flex h-8 items-center justify-center gap-2 font-mono text-sm text-electric sm:text-base lg:justify-start"
            aria-live="polite"
          >
            <span aria-hidden="true">&gt;</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={rotatingTitles[index]}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
              >
                {rotatingTitles[index]}
              </motion.span>
            </AnimatePresence>
            <span aria-hidden="true" className="h-5 w-0.5 bg-cyan [animation:caret_1s_steps(2)_infinite]" />
          </motion.div>

          <motion.p {...item(0.35)} className="mt-4 inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/5 px-4 py-1.5 font-mono text-xs text-cyan">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_8px_#05C8F5]" />
            5 Years of Professional Experience
          </motion.p>

          <motion.p {...item(0.4)} className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted lg:mx-0 lg:text-lg">
            I build scalable, high-performance mobile applications that combine modern technologies, intelligent
            integrations and exceptional user experiences.
          </motion.p>

          <motion.ul {...item(0.5)} className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start" aria-label="Core technologies">
            {heroTech.map((t) => (
              <li
                key={t}
                className="rounded-full border border-cyan/30 bg-cyan/5 px-3.5 py-1.5 font-mono text-xs text-cyan"
              >
                {t}
              </li>
            ))}
          </motion.ul>

          <motion.div {...item(0.6)} className="mt-9 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center lg:justify-start">
            <Button
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('contact')
              }}
            >
              <Send size={16} /> Let's Connect
            </Button>
            <Button variant="outline" href={siteConfig.resumeUrl} download={siteConfig.resumeFileName}>
              <Download size={16} /> Download Resume
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center"
        >
          <ProfilePortrait />
        </motion.div>
      </div>
    </section>
  )
}
