import { Reveal } from './Reveal'
import { cn } from '../../utils/cn'

interface SectionHeadingProps {
  label: string
  title: string
  description?: string
  align?: 'left' | 'center'
}

export function SectionHeading({ label, title, description, align = 'center' }: SectionHeadingProps) {
  return (
    <Reveal className={cn('mb-12 max-w-3xl', align === 'center' ? 'mx-auto text-center' : 'text-left')}>
      <span className="font-mono text-xs font-medium uppercase tracking-[0.3em] text-cyan">{label}</span>
      <h2 className="mt-3 font-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.75rem]">{title}</h2>
      <div className={cn('mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-cyan to-electric', align === 'center' && 'mx-auto')} />
      {description && <p className="mt-5 text-muted">{description}</p>}
    </Reveal>
  )
}
