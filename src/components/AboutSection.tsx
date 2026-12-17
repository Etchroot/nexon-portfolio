import { history, profile } from '../content/profile'
import { Sentences } from './Sentences'
import { Card, LinkButton, SectionHead } from './ui'
import layout from './layout.module.css'
import s from './about.module.css'

const rows = [
  { label: '학력', items: history.education },
  { label: '경력', items: history.career },
  { label: '교육', items: history.training },
  { label: '자격', items: history.certificates },
  { label: '수상', items: history.awards },
]

export function AboutSection() {
  return (
    <section id="about" className={layout.section} aria-labelledby="about-title">
      <div className="container">
        <SectionHead id="about" eyebrow="이력과 연락" title={profile.name} lead={[profile.headline, ...profile.introLines].join(' ')} />
        <div className={s.layout}>
          <Card className={s.history}>
            <dl className={s.list}>
              {rows.map((r) => (
                <div key={r.label} className={s.row}>
                  <dt>{r.label}</dt>
                  <dd>
                    <ul>
                      {r.items.map((i) => (
                        <li key={i}><Sentences text={i} /></li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </Card>
          <Card className={s.contact}>
            <p className={s.contactTitle}>연락</p>
            <a className={s.email} href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <div className={s.actions}>
              <LinkButton href={profile.github}>GitHub</LinkButton>
              <LinkButton href={profile.pdf} download solid>
                PDF 받기
              </LinkButton>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
