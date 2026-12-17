import { workIntro, workItems } from '../content/work'
import { Sentences } from './Sentences'
import { SectionHead } from './ui'
import layout from './layout.module.css'
import s from './work.module.css'

export function WorkSection() {
  return (
    <section id="work" className={layout.section} aria-labelledby="work-title">
      <div className="container">
        <SectionHead id="work" eyebrow="하는 일" title={workIntro.title} lead={workIntro.lead} />
        <ol className={s.list}>
          {workItems.map((w, i) => (
            <li key={w.id} id={w.id} className={s.item}>
              <div className={s.text}>
                <p className={s.num}>{String(i + 1).padStart(2, '0')}</p>
                <h3 className={s.title}>{w.title}</h3>
                <ul className={s.body}>
                  {w.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <p className={s.stat}>
                  <Sentences text={w.stat} />
                </p>
                <div className={s.links}>
                  {w.links.map((l) => (
                    <a key={l.href} href={l.href}>
                      {l.label}
                    </a>
                  ))}
                </div>
              </div>
              <div className={`${s.figures} ${w.images.length > 1 ? s.pair : ''}`}>
                {w.images.map((img) => (
                  <figure key={img.src} className={`${s.figure} ${img.portrait ? s.portrait : s.landscape}`}>
                    <img src={img.src} alt={img.alt} loading="lazy" />
                    <figcaption>
                      <Sentences text={img.caption} />
                    </figcaption>
                  </figure>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
