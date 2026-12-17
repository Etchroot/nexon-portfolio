import { profile } from '../content/profile'
import s from './intro.module.css'

/** 첫 화면 맨 위. 들어오자마자 어떤 지원자인지 먼저 보이게 한다. */
export function Intro() {
  return (
    <section className={s.intro} aria-labelledby="intro-title">
      <div className="container">
        <h1 id="intro-title" className={s.headline}>
          {profile.headline}
        </h1>
        {profile.introLines.map((line) => (
          <p key={line} className={s.line}>
            {line}
          </p>
        ))}
      </div>
    </section>
  )
}
