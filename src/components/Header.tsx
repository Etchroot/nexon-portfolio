import { profile } from '../content/profile'
import { sections } from '../content/sections'
import { LinkButton } from './ui'
import s from './layout.module.css'

export function Header() {
  return (
    <header className={s.header}>
      <div className={`container ${s.headerInner}`}>
        <span className={s.headerRole}>{profile.role}</span>
        <a className={s.logo} href="#top" aria-label="맨 위로">
          {profile.name}
        </a>
        <div className={s.headerActions}>
          <LinkButton href={profile.github}>GitHub</LinkButton>
          <LinkButton href={profile.pdf} download solid>
            PDF 받기
          </LinkButton>
        </div>
      </div>
    </header>
  )
}

export function TabNav({ active }: { active: string }) {
  return (
    <nav className={s.tabNav} aria-label="섹션 이동">
      <div className={`container ${s.tabNavInner}`}>
        {sections.map((sec) => (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            className={s.tab}
            aria-current={active === sec.id ? 'true' : undefined}
          >
            {sec.label}
          </a>
        ))}
      </div>
    </nav>
  )
}
