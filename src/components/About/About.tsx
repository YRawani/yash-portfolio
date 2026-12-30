import { Download, Sparkles } from 'lucide-react'
import { siteConfig } from '../../config/site'
import { aboutInfo } from '../../data/content'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="pt-(--section-gap) pb-20 lg:pb-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        {/* Photo collage */}
        <Reveal x={-30} y={0} className="relative mx-auto w-full max-w-md pb-16 pr-8 lg:max-w-none lg:pr-12">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border-2 border-cyan/40 shadow-[0_0_50px_rgba(5,200,245,0.2)]">
            <img
              src={siteConfig.images.profile}
              alt="Yash Kumar, Senior Mobile Application Developer"
              loading="lazy"
              decoding="async"
              width={560}
              height={700}
              className="h-full w-full object-cover object-top"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-midnight/50 to-transparent" />
          </div>

          <div className="absolute -bottom-0 right-0 w-[52%] overflow-hidden rounded-2xl border-4 border-midnight shadow-2xl">
            <img
              src={siteConfig.images.aboutWorkspace}
              alt="Developer workspace illustration (replaceable placeholder)"
              loading="lazy"
              decoding="async"
              width={320}
              height={240}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div
            aria-hidden="true"
            className="absolute -left-3 bottom-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan to-electric text-midnight shadow-[0_0_30px_rgba(5,200,245,0.5)]"
          >
            <Sparkles size={28} />
          </div>
        </Reveal>

        {/* Content */}
        <div>
          <Reveal>
            <span className="font-mono text-xs font-medium uppercase tracking-[0.3em] text-cyan">About Me</span>
            <h2 id="about-title" className="mt-3 font-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.75rem]">
              A Passionate Developer Who Loves to Build
            </h2>
            <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-cyan to-electric" />
          </Reveal>

          <Reveal delay={0.1} className="mt-6 space-y-4 leading-relaxed text-muted">
            <p>
              I'm Yash Kumar, a Mobile Application Developer with 5 years of professional experience building and
              delivering production-grade applications across Android and iOS.
            </p>
            <p>
              My expertise includes React Native, TypeScript, JavaScript, native Android/Kotlin, application
              architecture, REST API integrations, enterprise authentication, Firebase, BLE/IoT, OTA firmware updates,
              AI-powered mobile features and payment integrations.
            </p>
            <p>
              Throughout my career, I've contributed to applications across enterprise, healthcare, logistics,
              e-commerce, wearable technology and service-based domains.
            </p>
            <p>
              I enjoy solving complex engineering challenges, building scalable applications and delivering reliable
              user experiences.
            </p>
          </Reveal>

          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            {aboutInfo.map((info, i) => (
              <Reveal key={info.label} delay={0.05 * i}>
                <div className="glass h-full rounded-2xl p-4 transition-colors hover:border-cyan/40">
                  <dt className="font-mono text-[11px] uppercase tracking-widest text-cyan">{info.label}</dt>
                  <dd className="mt-1 font-medium">{info.value}</dd>
                </div>
              </Reveal>
            ))}
          </dl>

          <Reveal delay={0.2} className="mt-8">
            <Button href={siteConfig.resumeUrl} download={siteConfig.resumeFileName}>
              <Download size={16} /> Download Resume
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
