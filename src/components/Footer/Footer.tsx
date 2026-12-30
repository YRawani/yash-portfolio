import { ArrowUp } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { siteConfig } from '../../config/site'
import { scrollToTop } from '../../utils/scroll'
import { Logo } from '../ui/Logo'

export function Footer() {
  const year = new Date().getFullYear()
  const iconCls =
    'flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-muted transition-all hover:border-cyan hover:text-cyan'

  return (
    <footer className="border-t border-white/10 bg-midnight/60 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-10 sm:px-8 md:flex-row">
        <div className="flex items-center gap-4">
          <Logo size={44} />
          <div>
            <p className="font-heading font-semibold">Yash Kumar</p>
            <p className="text-sm text-muted">Senior Mobile Application Developer</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a href={siteConfig.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className={iconCls}>
            <FaLinkedin size={18} />
          </a>
          <a href={siteConfig.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className={iconCls}>
            <FaGithub size={18} />
          </a>
          <button type="button" onClick={scrollToTop} aria-label="Back to top" className={iconCls}>
            <ArrowUp size={18} />
          </button>
        </div>

        <p className="text-sm text-muted">© {year} Yash Kumar. All rights reserved.</p>
      </div>
    </footer>
  )
}
