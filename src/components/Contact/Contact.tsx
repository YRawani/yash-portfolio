import { Mail, MapPin, Phone } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { siteConfig } from '../../config/site'
import type { IconComponent } from '../../types'
import { Reveal } from '../ui/Reveal'
import { ContactForm } from './ContactForm'

const details: { label: string; value: string; href?: string; icon: IconComponent }[] = [
  { label: 'Location', value: siteConfig.location, icon: MapPin },
  { label: 'Email', value: siteConfig.email, href: `mailto:${siteConfig.email}`, icon: Mail },
  { label: 'Phone', value: siteConfig.phone, href: siteConfig.phoneHref, icon: Phone },
  { label: 'LinkedIn', value: 'yash-kumar-8323b91b6', href: siteConfig.linkedinUrl, icon: FaLinkedin },
  { label: 'GitHub', value: siteConfig.githubUrl.replace(/^https?:\/\//, ''), href: siteConfig.githubUrl, icon: FaGithub },
]

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="pt-(--section-gap) pb-20 lg:pb-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-cyan/20 bg-gradient-to-br from-card/80 to-deep/80 p-6 shadow-[0_0_60px_rgba(5,200,245,0.1)] sm:p-10 lg:p-14">
          <div aria-hidden="true" className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-cyan/10 blur-3xl" />
          <div className="relative grid gap-12 lg:grid-cols-[1fr_1.1fr]">
            <Reveal>
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-cyan">Contact</span>
              <h2 id="contact-title" className="mt-3 font-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.75rem]">
                Have an Interesting Project in Mind?
              </h2>
              <p className="mt-4 text-lg text-muted">Let's connect and build something impactful together.</p>

              <ul className="mt-8 space-y-4">
                {details.map(({ label, value, href, icon: Icon }) => (
                  <li key={label} className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cyan/10 text-cyan">
                      <Icon size={20} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-widest text-muted">{label}</p>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith('http') ? '_blank' : undefined}
                          rel="noopener noreferrer"
                          className="block truncate font-medium transition-colors hover:text-cyan"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="font-medium">{value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
