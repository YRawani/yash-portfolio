import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../utils/cn'

type Variant = 'primary' | 'outline'

const base =
  'group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline-cyan min-h-11'

const variants: Record<Variant, string> = {
  primary:
    'bg-gradient-to-r from-cyan to-electric text-midnight shadow-[0_0_24px_rgba(5,200,245,0.35)] hover:shadow-[0_0_38px_rgba(5,200,245,0.6)] hover:-translate-y-0.5',
  outline:
    'border border-cyan/60 text-white hover:bg-cyan/10 hover:border-cyan hover:shadow-[0_0_24px_rgba(5,200,245,0.25)] hover:-translate-y-0.5',
}

type AnchorProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; variant?: Variant; children: ReactNode }
type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined; variant?: Variant; children: ReactNode }

export function Button(props: AnchorProps | BtnProps) {
  const { variant = 'primary', className, children, ...rest } = props
  const classes = cn(base, variants[variant], className)

  if ('href' in rest && rest.href !== undefined) {
    return (
      <a className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    )
  }
  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  )
}
