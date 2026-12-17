import { useEffect, useState } from 'react'
import { Sentences } from './Sentences'
import { highlights } from '../content/profile'
import s from './hero.module.css'

const INTERVAL_MS = 6000

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

export function Hero() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const playing = !paused && !prefersReducedMotion()

  useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % highlights.length), INTERVAL_MS)
    return () => window.clearInterval(id)
  }, [playing, index])

  const current = highlights[index]

  return (
    <section
      className={s.hero}
      aria-roledescription="배너"
      aria-label="강점 세 가지"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className={s.stage}>
        <div className={`container ${s.slide}`} key={current.id}>
          <div className={s.copy}>
            <p className={s.kicker}>
              {String(index + 1).padStart(2, '0')} {current.kicker}
            </p>
            <h2 className={s.title}>{current.title}</h2>
            <p className={s.body}><Sentences text={current.body} /></p>
            {'stat' in current && <p className={s.stat}>{current.stat}</p>}
            <a className={s.more} href={`#${current.caseId}`}>
              자세히 보기
            </a>
          </div>
          <div className={s.visual}>
            <img src={current.image} alt="" loading="eager" />
          </div>
        </div>
      </div>

      <div className={s.tabs} role="tablist" aria-label="강점 고르기">
        <div className={`container ${s.tabsInner}`}>
          {highlights.map((h, i) => (
            <button
              key={h.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              className={`${s.tab} ${playing ? '' : s.still}`}
              onClick={() => setIndex(i)}
            >
              <span className={s.tabNum}>{String(i + 1).padStart(2, '0')}</span>
              {h.kicker}
              {i === index && playing && <span key={index} className={s.progress} />}
            </button>
          ))}
        </div>
      </div>

    </section>
  )
}
