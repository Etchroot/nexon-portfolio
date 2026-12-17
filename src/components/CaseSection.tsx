import type { ReactNode } from 'react'
import { Sentences } from './Sentences'
import type { CaseStudy } from '../content/types'
import { Badge, Card, LinkButton } from './ui'
import layout from './layout.module.css'
import s from './case.module.css'

function Text({ children }: { children: string }) {
  const pending = children.startsWith('[확인 필요')
  return <span className={pending ? s.pending : undefined}>{pending ? children : <Sentences text={children} />}</span>
}

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <div className={s.step}>
      <h4 className={s.stepTitle}>
        <span className={s.stepNum}>{n}</span>
        {title}
      </h4>
      <div className={s.stepBody}>{children}</div>
    </div>
  )
}

export function CaseSection({ data, index }: { data: CaseStudy; index: number }) {
  return (
    <section id={data.id} className={layout.section} aria-labelledby={`${data.id}-title`}>
      <div className="container">
        <Card className={s.case}>
          <header className={s.head}>
            <p className={s.eyebrow}>프로젝트 상세 {String(index + 1).padStart(2, '0')}</p>
            <h2 className={s.title} id={`${data.id}-title`}>
              {data.title}
            </h2>
            <p className={s.summary}><Sentences text={data.summary} /></p>
            <div className={s.meta}>
              <Badge>{data.period}</Badge>
              <Badge tone="accent">{data.team}</Badge>
            </div>
            <ul className={s.stack} aria-label="쓴 기술">
              {data.stack.map((t) => (
                <li key={t}><Sentences text={t} /></li>
              ))}
            </ul>
          </header>

          <div className={`${s.figures} ${data.figures.every((f) => f.portrait) ? s.portraitRow : ''}`}>
            {data.figures.map((f) => (
              <figure key={f.src} className={f.portrait ? s.portrait : s.landscape}>
                <img src={f.src} alt={f.alt} loading="lazy" />
                <figcaption><Sentences text={f.caption} /></figcaption>
              </figure>
            ))}
          </div>

          <Step n={1} title="문제">
            {data.problem.map((p) => (
              <p key={p}>
                <Text>{p}</Text>
              </p>
            ))}
          </Step>

          <Step n={2} title="내 역할과 판단">
            <ul>
              {data.role.map((r) => (
                <li key={r}><Sentences text={r} /></li>
              ))}
            </ul>
            <div className={s.tableWrap}>
              <table className={s.table}>
                <thead>
                  <tr>
                    <th scope="col">상황</th>
                    <th scope="col">내 판단</th>
                    <th scope="col">결과</th>
                  </tr>
                </thead>
                <tbody>
                  {data.decisions.map((d) => (
                    <tr key={d.situation}>
                      <td><Sentences text={d.situation} /></td>
                      <td><Sentences text={d.choice} /></td>
                      <td><Sentences text={d.result} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Step>

          <Step n={3} title="과정">
            <div className={s.split}>
              <div className={s.splitCol}>
                <p className={s.splitLabel}>AI가 한 것</p>
                <ul>
                  {data.process.ai.map((t) => (
                    <li key={t}>
                      <Text>{t}</Text>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={s.splitCol}>
                <p className={s.splitLabel}>내가 결정하고 확인한 것</p>
                <ul>
                  {data.process.me.map((t) => (
                    <li key={t}><Sentences text={t} /></li>
                  ))}
                </ul>
              </div>
            </div>
            {data.process.frontend && (
              <>
                <p className={s.subhead}>구현에서 챙긴 것</p>
                <ul className={s.frontList}>
                  {data.process.frontend.map((t) => {
                    const [label, ...rest] = t.split(': ')
                    return (
                      <li key={t}>
                        {rest.length ? (
                          <>
                            <strong className="sentence">{label}</strong>
                            <Sentences text={rest.join(': ')} />
                          </>
                        ) : (
                          t
                        )}
                      </li>
                    )
                  })}
                </ul>
              </>
            )}
          </Step>

          <Step n={4} title="결과">
            <div className={s.metrics}>
              {data.metrics.map((m) => (
                <div key={m.label} className={s.metric}>
                  <p className={s.metricLabel}>{m.label}</p>
                  <p className={s.metricValue}>
                    {m.before && (
                      <>
                        <span className={s.before}>{m.before}</span>
                        <span className={s.arrow} aria-label="에서">
                          →
                        </span>
                      </>
                    )}
                    <span>{m.after}</span>
                  </p>
                  {m.note && <p className={s.metricNote}>{m.note}</p>}
                </div>
              ))}
            </div>
          </Step>

          <Step n={5} title="배운 점">
            <ul>
              {data.lessons.map((l) => (
                <li key={l}>
                  <Text>{l}</Text>
                </li>
              ))}
            </ul>
          </Step>

          <Step n={6} title="링크">
            <div className={s.links}>
              {data.links.map((l) => (
                <LinkButton key={l.href} href={l.href}>
                  {l.label}
                </LinkButton>
              ))}
            </div>
          </Step>
        </Card>
      </div>
    </section>
  )
}
