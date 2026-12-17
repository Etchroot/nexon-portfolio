import { useEffect, type ReactNode } from 'react'
import { Sentences } from '../components/Sentences'
import { cases } from '../content/cases'
import { workIntro, workItems } from '../content/work'
import { highlights, history, profile } from '../content/profile'
import { projects } from '../content/projects'
import type { CaseStudy } from '../content/types'
import s from './print.module.css'

const SITE_URL = 'https://nexon-portfolio.pages.dev'

function urlText(href: string) {
  return href.replace(/^https?:\/\//, '').replace(/\/$/, '')
}

/** 한 쪽. 덩어리 사이 간격을 고르게 벌려 쪽 아래에 빈 곳이 남지 않게 한다 */
function Page({ children, loose }: { children: ReactNode; loose?: 1 | 2 }) {
  // 내용이 적은 쪽은 줄 간격과 칸 여백을 넓혀 채운다
  const cls = loose === 2 ? s.loose2 : loose === 1 ? s.loose1 : ''
  return <section className={`${s.page} ${cls}`}>{children}</section>
}

function Block({ title, kicker, children }: { title?: string; kicker?: string; children: ReactNode }) {
  return (
    <div className={s.block}>
      {kicker && <p className={`${s.kicker} ${s.pageKicker}`}>{kicker}</p>}
      {title && <h3 className={s.h3}>{title}</h3>}
      {children}
    </div>
  )
}

/** 프로젝트 상세를 쪽에 나눠 담을 때 쓰는 덩어리들 */
function caseBlocks(data: CaseStudy, n: number, kickerFor?: 'role' | 'table' | 'frontend') {
  const k = (name: string) => (kickerFor === name ? data.title : undefined)
  const headText = (
    <>
      <p className={s.kicker}>프로젝트 상세 {String(n).padStart(2, '0')}</p>
      <h2 className={s.h2}>{data.title}</h2>
      <p className={s.lead}>{data.summary}</p>
      <p className={s.meta}>
        {data.period} | {data.team}
      </p>
      <p className={s.stack}>{data.stack.join(', ')}</p>
      <p className={s.headLinks}>
        {data.links.map((l) => (
          <span key={l.href}>
            {l.label}: {urlText(l.href)}
          </span>
        ))}
      </p>
    </>
  )
  const figures = data.figures.map((f) => (
    <figure key={f.src} className={f.portrait ? s.figPortrait : s.figLandscape}>
      <img src={f.src} alt={f.alt} />
      <figcaption>
        <Sentences text={f.caption} />
      </figcaption>
    </figure>
  ))
  return {
    head: <div className={s.block}>{headText}</div>,
    figs: <div className={`${s.figs} ${data.figures.length === 1 ? s.figsOne : ''}`}>{figures}</div>,
    /** 그림이 한 장뿐일 때 소개 옆에 작게 놓는다 */
    headWithFig: (
      <div className={`${s.block} ${s.headFig}`}>
        <div>{headText}</div>
        <div className={s.figs}>{figures}</div>
      </div>
    ),
    problem: (
      <Block title="문제">
        <ul className={s.ul}>
          {data.problem.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </Block>
    ),
    metrics: (
      <Block title="결과">
        <div className={`${s.metrics} ${data.metrics.length % 4 === 0 || data.metrics.length === 2 ? s.metricsEven : ''}`}>
          {data.metrics.map((m) => (
            <div key={m.label} className={s.metric}>
              <p className={s.metricLabel}>{m.label}</p>
              <p className={s.metricValue}>
                {m.before && <span className={s.before}>{m.before} → </span>}
                {m.after}
              </p>
              {m.note && <p className={s.metricNote}>{m.note}</p>}
            </div>
          ))}
        </div>
      </Block>
    ),
    role: (
      <Block title="내 역할" kicker={k('role')}>
        <ul className={s.ul}>
          {data.role.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </Block>
    ),
    table: (
      <Block title="내 판단" kicker={k('table')}>
        <table className={s.table}>
          <thead>
            <tr>
              <th>상황</th>
              <th>내 판단</th>
              <th>결과</th>
            </tr>
          </thead>
          <tbody>
            {data.decisions.map((d) => (
              <tr key={d.situation}>
                <td>{d.situation}</td>
                <td>{d.choice}</td>
                <td>{d.result}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Block>
    ),
    process: (
      <Block title="과정">
        <div className={s.split}>
          <div>
            <p className={s.label}>AI가 한 것</p>
            <ul className={s.ul}>
              {data.process.ai.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className={s.label}>내가 결정하고 확인한 것</p>
            <ul className={s.ul}>
              {data.process.me.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </Block>
    ),
    frontend: data.process.frontend && (
      <Block title="구현에서 챙긴 것" kicker={k('frontend')}>
        <div className={s.front}>
          {data.process.frontend.map((f) => (
            <div key={f.label} className={s.frontGroup}>
              <p className={s.label}>{f.label}</p>
              <ul className={s.ul}>
                {f.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Block>
    ),
    lessons: (
      <Block title="배운 점">
        <ul className={s.ul}>
          {data.lessons.map((l) => (
            <li key={l}>
              <Sentences text={l} />
            </li>
          ))}
        </ul>
      </Block>
    ),
  }
}

/** 프로젝트마다 내용 양이 달라 쪽 나눔을 따로 정한다. 쪽마다 빈 곳이 적게 남는 조합이다 */
function CasePages({ data, n }: { data: CaseStudy; n: number }) {
  if (data.id === 'imaginarena') {
    const a = caseBlocks(data, n)
    const b = caseBlocks(data, n, 'role')
    const c = caseBlocks(data, n, 'frontend')
    return (
      <>
        <Page>
          {a.head}
          {a.figs}
          {a.problem}
          {a.metrics}
        </Page>
        <Page loose={1}>
          {b.role}
          {b.table}
          {b.process}
        </Page>
        <Page loose={2}>
          {c.frontend}
          {c.lessons}
        </Page>
      </>
    )
  }
  if (data.id === 'snowglobe') {
    const a = caseBlocks(data, n)
    const b = caseBlocks(data, n, 'table')
    return (
      <>
        <Page>
          {a.head}
          {a.figs}
          {a.problem}
          {a.metrics}
          {a.role}
        </Page>
        <Page>
          {b.table}
          {b.process}
          {b.frontend}
          {b.lessons}
        </Page>
      </>
    )
  }
  const a = caseBlocks(data, n)
  return (
    <Page>
      {a.headWithFig}
      <div className={s.pair}>
        {a.problem}
        {a.role}
      </div>
      {a.metrics}
      {a.table}
      {a.process}
      {a.lessons}
    </Page>
  )
}

export function PrintPage() {
  useEffect(() => {
    document.title = `${profile.name} 포트폴리오 (웹 프론트엔드 엔지니어 인턴 지원)`
  }, [])

  return (
    <div className={s.doc}>
      <Page>
        <div className={s.block}>
          <p className={s.kicker}>{profile.applyFor}</p>
          <h1 className={s.name}>{profile.headline}</h1>
          {profile.introLines.map((line) => (
            <p key={line} className={s.introLine}>
              {line}
            </p>
          ))}
        </div>
        <div className={s.coverGrid}>
          {highlights.map((h, i) => (
            <div key={h.id} className={s.highlight}>
              <img src={h.image} alt="" />
              <p className={s.hlKicker}>
                {String(i + 1).padStart(2, '0')} {h.kicker}
              </p>
              <p className={s.hlTitle}>{h.title}</p>
              <p className={s.hlBody}>
                <Sentences text={h.body} />
              </p>
            </div>
          ))}
        </div>
        <Block title="이력과 연락">
          <dl className={s.history}>
            <dt>학력</dt>
            <dd>{history.education.join(' / ')}</dd>
            <dt>경력</dt>
            <dd>
              <Sentences text={history.career.join(' ')} />
            </dd>
            <dt>교육</dt>
            <dd>
              {history.training.map((t) => (
                <span key={t} className={s.line}>
                  {t}
                </span>
              ))}
            </dd>
            <dt>자격</dt>
            <dd>{history.certificates.join(' | ')}</dd>
            <dt>수상</dt>
            <dd>
              {history.awards.map((t) => (
                <span key={t} className={s.line}>
                  {t}
                </span>
              ))}
            </dd>
            <dt>연락</dt>
            <dd>
              {profile.email} | {urlText(profile.github)}
            </dd>
            <dt>웹 포트폴리오</dt>
            <dd>{urlText(SITE_URL)}</dd>
          </dl>
        </Block>
      </Page>

      <Page>
        <div className={s.block}>
          <p className={s.kicker}>하는 일</p>
          <h2 className={s.h2}>{workIntro.title}</h2>
          <p className={s.lead}>
            <Sentences text={workIntro.lead} />
          </p>
        </div>
        <div className={s.work}>
          {workItems.map((w, i) => (
            <div key={w.id} className={s.workItem}>
              <div className={w.images.length > 1 ? s.workPair : undefined}>
                {w.images.map((img) => (
                  <img key={img.src} src={img.src} alt={img.alt} className={img.portrait ? s.workPortrait : undefined} />
                ))}
              </div>
              <div>
                <p className={s.hlKicker}>{String(i + 1).padStart(2, '0')}</p>
                <p className={s.workTitle}>{w.title}</p>
                <ul className={s.workBody}>
                  {w.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <p className={s.workStat}>{w.stat}</p>
              </div>
            </div>
          ))}
        </div>
      </Page>

      {cases.map((c, i) => (
        <CasePages key={c.id} data={c} n={i + 1} />
      ))}

      <Page>
        <div className={s.block}>
          <p className={s.kicker}>전체 프로젝트</p>
          <h2 className={s.h2}>만든 것 {projects.length}개</h2>
        </div>
        <table className={`${s.table} ${s.tableFill}`}>
          <thead>
            <tr>
              <th style={{ width: '20%' }}>이름</th>
              <th>한 줄 설명</th>
              <th style={{ width: '24%' }}>기간 | 인원 | 공개</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr key={p.id}>
                <td>
                  <strong>{p.name}</strong>
                </td>
                <td>
                  <Sentences text={p.oneLine} />
                  <br />
                  <span className={s.small}>{p.tags.map((t) => `#${t}`).join(' ')}</span>
                  {p.links.map((l) => (
                    <span key={l.href} className={s.linkLine}>
                      {l.label}: {urlText(l.href)}
                    </span>
                  ))}
                </td>
                <td>
                  {p.period}
                  <br />
                  {p.team}
                  <br />
                  {p.openDate && `${p.openDate} 공개`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Page>
    </div>
  )
}
