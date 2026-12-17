import { useEffect } from 'react'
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

function Pending({ children }: { children: string }) {
  return children.startsWith('[확인 필요') ? <span className={s.pending}>{children}</span> : <Sentences text={children} />
}

function CasePages({ data, n }: { data: CaseStudy; n: number }) {
  // 구현 목록이 길면 둘째 쪽이 넘치므로 셋째 쪽으로 나눈다
  const splitTail = (data.process.frontend?.length ?? 0) > 3
  const frontend = data.process.frontend && (
    <>
      <p className={s.label}>구현에서 챙긴 것</p>
      <ul className={s.ul}>
        {data.process.frontend.map((f) => (
          <li key={f.label}>
            <strong>{f.label}</strong>: {f.points.join(' / ')}
          </li>
        ))}
      </ul>
    </>
  )
  const tail = (
    <>
      <h3 className={s.h3}>5. 배운 점</h3>
      <ul className={s.ul}>
        {data.lessons.map((l) => (
          <li key={l}>
            <Pending>{l}</Pending>
          </li>
        ))}
      </ul>

      <h3 className={s.h3}>6. 링크</h3>
      <ul className={s.ul}>
        {data.links.map((l) => (
          <li key={l.href}>
            {l.label}: {urlText(l.href)}
          </li>
        ))}
      </ul>
    </>
  )
  return (
    <>
      <section className={s.page}>
        <p className={s.kicker}>프로젝트 상세 {String(n).padStart(2, '0')}</p>
        <h2 className={s.h2}>{data.title}</h2>
        <p className={s.lead}><Sentences text={data.summary} /></p>
        <p className={s.meta}>
          {data.period} | {data.team}
        </p>
        <p className={s.stack}>{data.stack.join(', ')}</p>

        <div className={`${s.figs} ${data.figures.length === 1 ? s.figsOne : ''}`}>
          {data.figures.map((f) => (
            <figure key={f.src} className={f.portrait ? s.figPortrait : s.figLandscape}>
              <img src={f.src} alt={f.alt} />
              <figcaption><Sentences text={f.caption} /></figcaption>
            </figure>
          ))}
        </div>

        <h3 className={s.h3}>1. 문제</h3>
        <ul className={s.ul}>
          {data.problem.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>

        <h3 className={s.h3}>4. 결과</h3>
        <div className={s.metrics}>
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
      </section>

      <section className={s.page}>
        <p className={s.kicker}>{data.title}</p>
        <h3 className={s.h3}>2. 내 역할과 판단</h3>
        <ul className={s.ul}>
          {data.role.map((r) => (
            <li key={r}><Sentences text={r} /></li>
          ))}
        </ul>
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
                <td><Sentences text={d.situation} /></td>
                <td><Sentences text={d.choice} /></td>
                <td><Sentences text={d.result} /></td>
              </tr>
            ))}
          </tbody>
        </table>

        <h3 className={s.h3}>3. 과정</h3>
        <div className={s.split}>
          <div>
            <p className={s.label}>AI가 한 것</p>
            <ul className={s.ul}>
              {data.process.ai.map((t) => (
                <li key={t}>
                  <Pending>{t}</Pending>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={s.label}>내가 결정하고 확인한 것</p>
            <ul className={s.ul}>
              {data.process.me.map((t) => (
                <li key={t}><Sentences text={t} /></li>
              ))}
            </ul>
          </div>
        </div>
        {!splitTail && frontend}
        {!splitTail && tail}
      </section>
      {splitTail && (
        <section className={s.page}>
          <p className={s.kicker}>{data.title}</p>
          {frontend}
          {tail}
        </section>
      )}
    </>
  )
}


export function PrintPage() {
  useEffect(() => {
    document.title = `${profile.name} 포트폴리오 (웹 프론트엔드 엔지니어 인턴 지원)`
  }, [])

  return (
    <div className={s.doc}>
      <section className={`${s.page} ${s.cover}`}>
        <p className={s.kicker}>{profile.applyFor}</p>
        <h1 className={s.name}>{profile.headline}</h1>
        {profile.introLines.map((line) => (
          <p key={line} className={s.introLine}>
            {line}
          </p>
        ))}
        <div className={s.coverGrid}>
          {highlights.map((h, i) => (
            <div key={h.id} className={s.highlight}>
              <img src={h.image} alt="" />
              <p className={s.hlKicker}>
                {String(i + 1).padStart(2, '0')} {h.kicker}
              </p>
              <p className={s.hlTitle}>{h.title}</p>
              <p className={s.hlBody}><Sentences text={h.body} /></p>
            </div>
          ))}
        </div>
        <dl className={s.contact}>
          <dt>이메일</dt>
          <dd>{profile.email}</dd>
          <dt>GitHub</dt>
          <dd>{urlText(profile.github)}</dd>
          <dt>웹 포트폴리오</dt>
          <dd>{urlText(SITE_URL)}</dd>
        </dl>
      </section>

      <section className={s.page}>
        <p className={s.kicker}>하는 일</p>
        <h2 className={s.h2}>{workIntro.title}</h2>
        <p className={s.lead}>
          <Sentences text={workIntro.lead} />
        </p>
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
                <p className={s.workStat}>
                  <Sentences text={w.stat} />
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {cases.map((c, i) => (
        <CasePages key={c.id} data={c} n={i + 1} />
      ))}

      <section className={s.page}>
        <p className={s.kicker}>전체 프로젝트</p>
        <h2 className={s.h2}>만든 것 {projects.length}개</h2>
        <table className={s.table}>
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

      </section>

      <section className={s.page}>
        <p className={s.kicker}>이력과 연락</p>
        <h2 className={s.h2}>이력</h2>
        <dl className={s.history}>
          <dt>학력</dt>
          <dd>{history.education.join(' / ')}</dd>
          <dt>경력</dt>
          <dd><Sentences text={history.career.join(' ')} /></dd>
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
        </dl>
      </section>
    </div>
  )
}
