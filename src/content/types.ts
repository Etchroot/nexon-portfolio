export type Tag =
  | 'React'
  | 'TypeScript'
  | 'Vite'
  | 'Next.js'
  | '생성형AI'
  | 'Three.js'
  | 'WebGL'
  | '실시간'
  | 'Canvas'
  | '디자인시스템'
  | 'Supabase'
  | '모바일'
  | 'Unity'

export interface LinkItem {
  label: string
  href: string
}

export interface Figure {
  src: string
  alt: string
  caption: string
  /** 세로로 긴 휴대폰 화면이면 true */
  portrait?: boolean
}

export interface Metric {
  label: string
  before?: string
  after: string
  note?: string
}

export interface CaseStudy {
  id: string
  title: string
  summary: string
  period: string
  team: string
  stack: string[]
  problem: string[]
  role: string[]
  decisions: { situation: string; choice: string; result: string }[]
  process: { ai: string[]; me: string[]; frontend?: { label: string; points: string[] }[] }
  metrics: Metric[]
  lessons: string[]
  links: LinkItem[]
  figures: Figure[]
}

export interface Project {
  id: string
  name: string
  oneLine: string
  period: string
  team: string
  tags: Tag[]
  /** 실제 사용자에게 공개한 날. 없으면 배지를 달지 않는다 */
  openDate?: string
  image?: string
  detailId?: string
  links: LinkItem[]
}

export interface WorkItem {
  id: string
  title: string
  /** 개조식 본문. 한 줄에 하나씩 */
  points: string[]
  stat: string
  images: Figure[]
  links: LinkItem[]
}
