import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { siteConfig } from '../../config/site'
import { navItems } from '../../data/content'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useScrolled } from '../../hooks/useScrolled'
import { cn } from '../../utils/cn'
import { scrollToSection } from '../../utils/scroll'
import { Logo } from '../ui/Logo'

const ids = navItems.map((n) => n.id)

export function Navbar() {
  const scrolled = useScrolled()
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)
  /** Section to scroll to once the mobile menu has finished collapsing. */
  const pendingTarget = useRef<string | null>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (id: string) => {
    if (open) {
      // A smooth scroll started while the menu collapses gets cancelled by the browser,
      // so defer it until AnimatePresence reports the exit animation is complete.
      pendingTarget.current = id
      setOpen(false)
      return
    }
    scrollToSection(id)
  }

  const onMenuExitComplete = () => {
    const id = pendingTarget.current
    pendingTarget.current = null
    if (id) scrollToSection(id)
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled || open
          ? 'border-b border-white/10 bg-midnight/80 shadow-lg shadow-black/20 backdrop-blur-xl'
          : 'bg-transparent',
      )}
    >
      <nav aria-label="Main navigation" className="mx-auto flex h-(--navbar-height) max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            go('home')
          }}
          className="flex items-center gap-3"
          aria-label="Yash Kumar – home"
        >
          <Logo size={40} />
          <span className="font-heading text-lg font-bold tracking-[0.18em]">YASH KUMAR</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    go(item.id)
                  }}
                  aria-current={active === item.id ? 'page' : undefined}
                  className={cn(
                    'relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors',
                    active === item.id ? 'text-cyan' : 'text-muted hover:text-white',
                  )}
                >
                  {item.label}
                  {active === item.id && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-cyan shadow-[0_0_10px_#05C8F5]"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
          <span className="mx-3 h-6 w-px bg-white/15" aria-hidden="true" />
          <SocialLinks />
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 text-white lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence onExitComplete={onMenuExitComplete}>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 pb-6 pt-2 sm:px-8">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      go(item.id)
                    }}
                    aria-current={active === item.id ? 'page' : undefined}
                    className={cn(
                      'block rounded-xl px-4 py-3 text-base font-medium',
                      active === item.id ? 'bg-cyan/10 text-cyan' : 'text-muted hover:bg-white/5 hover:text-white',
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="mt-3 px-4">
                <SocialLinks />
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function SocialLinks() {
  const cls =
    'flex h-10 w-10 items-center justify-center rounded-full text-muted transition-all hover:bg-cyan/10 hover:text-cyan hover:shadow-[0_0_16px_rgba(5,200,245,0.3)]'
  return (
    <div className="flex items-center gap-1">
      <a href={siteConfig.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className={cls}>
        <FaLinkedin size={18} />
      </a>
      <a href={siteConfig.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className={cls}>
        <FaGithub size={18} />
      </a>
    </div>
  )
}
