import { useEffect, useState } from 'react'
import { Sentences } from '../components/Sentences'
import { AboutSection } from '../components/AboutSection'
import { CaseSection } from '../components/CaseSection'
import { Header, TabNav } from '../components/Header'
import { sections } from '../content/sections'
import { Hero } from '../components/Hero'
import { Intro } from '../components/Intro'
import { WorkSection } from '../components/WorkSection'
import { ProjectExplorer } from '../components/ProjectExplorer'
import { cases } from '../content/cases'
import { profile } from '../content/profile'
import layout from '../components/layout.module.css'

/** 화면 위쪽에 걸린 섹션을 찾아 탭에 표시한다. */
function useActiveSection() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => !!el)
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (hit) setActive(hit.target.id)
      },
      { rootMargin: '-130px 0px -60% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return active
}

export function HomePage() {
  const active = useActiveSection()
  return (
    <>
      <a className="sr-only" href="#work">
        본문으로 건너뛰기
      </a>
      <Header />
      <main id="top">
        <Intro />
        <Hero />
        <TabNav active={active} />
        <WorkSection />
        {cases.map((c, i) => (
          <CaseSection key={c.id} data={c} index={i} />
        ))}
        <ProjectExplorer />
        <AboutSection />
      </main>
      <footer className={layout.footer}>
        <div className="container">
          <Sentences text={`${profile.name} 포트폴리오입니다. React와 Vite, TypeScript로 만들었습니다. 화면의 이미지는 모두 제 프로젝트 화면입니다.`} />
        </div>
      </footer>
    </>
  )
}
