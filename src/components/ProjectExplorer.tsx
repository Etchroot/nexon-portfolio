import { useEffect } from 'react'
import { Sentences } from './Sentences'
import { allTags, projects } from '../content/projects'
import { countIfAdded, filterProjects, toSearch, useProjectFilter } from '../store/projectFilter'
import { Badge, Chip, SectionHead } from './ui'
import layout from './layout.module.css'
import s from './projects.module.css'

/** 필터 상태를 주소창에 남겨 같은 조건의 링크를 그대로 공유할 수 있게 한다. */
function useUrlSync() {
  const { selected, view, hydrate } = useProjectFilter()

  useEffect(() => {
    hydrate(window.location.search)
    const onPop = () => hydrate(window.location.search)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [hydrate])

  useEffect(() => {
    const next = toSearch(selected, view)
    if (next !== window.location.search) {
      window.history.replaceState(null, '', `${window.location.pathname}${next}${window.location.hash}`)
    }
  }, [selected, view])
}

export function ProjectExplorer() {
  useUrlSync()
  const { selected, view, toggleTag, clear, setView } = useProjectFilter()
  const visible = filterProjects(projects, selected)

  return (
    <section id="projects" className={layout.section} aria-labelledby="projects-title">
      <div className="container">
        <SectionHead
          id="projects"
          eyebrow="전체 프로젝트"
          title={`만든 것 ${projects.length}개`}
          lead="기술 태그를 누르면 그 기술을 모두 쓴 프로젝트만 남습니다. 필터와 보기 방식은 Zustand로 관리하고 주소창에도 남깁니다."
          aside={
            <div className={s.viewToggle} role="group" aria-label="보기 방식">
              <Chip pressed={view === 'grid'} onClick={() => setView('grid')}>
                격자
              </Chip>
              <Chip pressed={view === 'list'} onClick={() => setView('list')}>
                목록
              </Chip>
            </div>
          }
        />

        <div className={s.filters} role="group" aria-label="기술 태그 필터">
          {allTags.map((tag) => {
            const on = selected.includes(tag)
            const count = countIfAdded(projects, selected, tag)
            return (
              <Chip key={tag} pressed={on} count={count} disabled={!on && count === 0} onClick={() => toggleTag(tag)}>
                #{tag}
              </Chip>
            )
          })}
          {selected.length > 0 && (
            <button type="button" className={s.clear} onClick={clear}>
              모두 지우기
            </button>
          )}
        </div>

        <p className={s.status} aria-live="polite">
          {selected.length ? `${selected.map((t) => `#${t}`).join(' ')} 조건에 맞는 프로젝트 ${visible.length}개` : `프로젝트 ${visible.length}개`}
        </p>

        <ul className={view === 'grid' ? s.grid : s.list}>
          {visible.map((p) => (
            <li key={p.id} className={s.item}>
              <div className={s.thumb}>
                {p.image ? <img src={p.image} alt="" loading="lazy" /> : <span className={s.thumbText}>{p.name}</span>}
              </div>
              <div className={s.body}>
                {p.openDate && (
                  <div className={s.badges}>
                    <Badge tone="open">OPEN</Badge>
                    <span className={s.date}>{p.openDate} 공개</span>
                  </div>
                )}
                <h3 className={s.name}>{p.name}</h3>
                <p className={s.oneLine}><Sentences text={p.oneLine} /></p>
                <p className={s.meta}>
                  {p.period} | {p.team}
                </p>
                <ul className={s.tags} aria-label="기술 태그">
                  {p.tags.map((t) => (
                    <li key={t} className={selected.includes(t) ? s.tagOn : undefined}>
                      #{t}
                    </li>
                  ))}
                </ul>
                <div className={s.actions}>
                  {p.detailId && (
                    <a className={s.detail} href={`#${p.detailId}`}>
                      상세 보기
                    </a>
                  )}
                  {p.links.map((l) => (
                    <a key={l.href} className={s.ext} href={l.href} target="_blank" rel="noreferrer">
                      {l.label}
                    </a>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
