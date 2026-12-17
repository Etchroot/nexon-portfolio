import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Sentences } from '../Sentences'
import s from './ui.module.css'

type BadgeTone = 'neutral' | 'open' | 'strong' | 'partial' | 'accent'

export function Badge({ tone = 'neutral', children }: { tone?: BadgeTone; children: ReactNode }) {
  return <span className={`${s.badge} ${s[tone]}`}>{children}</span>
}

interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  pressed: boolean
  count?: number
}

export function Chip({ pressed, count, children, ...rest }: ChipProps) {
  return (
    <button type="button" className={s.chip} aria-pressed={pressed} {...rest}>
      {children}
      {count !== undefined && <span className={s.chipCount}>{count}</span>}
    </button>
  )
}

interface LinkButtonProps {
  href: string
  children: ReactNode
  solid?: boolean
  download?: boolean
}

export function LinkButton({ href, children, solid, download }: LinkButtonProps) {
  const external = href.startsWith('http')
  return (
    <a
      className={`${s.linkButton} ${solid ? s.solid : ''}`}
      href={href}
      download={download || undefined}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
    >
      {children}
    </a>
  )
}

export function Card({ className = '', children }: { className?: string; children: ReactNode }) {
  return <div className={`${s.card} ${className}`}>{children}</div>
}

interface SectionHeadProps {
  id: string
  eyebrow: string
  title: string
  lead?: string
  aside?: ReactNode
}

export function SectionHead({ id, eyebrow, title, lead, aside }: SectionHeadProps) {
  return (
    <div className={s.sectionHead}>
      <div>
        <p className={s.eyebrow}>{eyebrow}</p>
        <h2 className={s.sectionTitle} id={`${id}-title`}>
          {title}
        </h2>
        {lead && <p className={s.sectionLead}><Sentences text={lead} /></p>}
      </div>
      {aside}
    </div>
  )
}
