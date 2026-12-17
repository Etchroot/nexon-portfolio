import { create } from 'zustand'
import type { Project, Tag } from '../content/types'
import { allTags } from '../content/projects'

export type ViewMode = 'grid' | 'list'

export interface FilterState {
  selected: Tag[]
  view: ViewMode
  toggleTag: (tag: Tag) => void
  clear: () => void
  setView: (view: ViewMode) => void
  hydrate: (search: string) => void
}

/** 선택한 태그를 모두 가진 프로젝트만 남긴다. 선택이 없으면 전부. */
export function filterProjects(list: Project[], selected: Tag[]): Project[] {
  if (selected.length === 0) return list
  return list.filter((p) => selected.every((t) => p.tags.includes(t)))
}

/** 태그마다 지금 선택에 더했을 때 남는 프로젝트 수. 0이면 버튼을 흐리게 한다. */
export function countIfAdded(list: Project[], selected: Tag[], tag: Tag): number {
  const next = selected.includes(tag) ? selected : [...selected, tag]
  return filterProjects(list, next).length
}

export function toSearch(selected: Tag[], view: ViewMode): string {
  const params = new URLSearchParams()
  if (selected.length) params.set('tags', selected.join(','))
  if (view === 'list') params.set('view', 'list')
  const s = params.toString()
  return s ? `?${s}` : ''
}

export function fromSearch(search: string): { selected: Tag[]; view: ViewMode } {
  const params = new URLSearchParams(search)
  const raw = params.get('tags')?.split(',') ?? []
  const selected = allTags.filter((t) => raw.includes(t))
  const view: ViewMode = params.get('view') === 'list' ? 'list' : 'grid'
  return { selected, view }
}

export const useProjectFilter = create<FilterState>((set) => ({
  selected: [],
  view: 'grid',
  toggleTag: (tag) =>
    set((s) => ({
      selected: s.selected.includes(tag)
        ? s.selected.filter((t) => t !== tag)
        : allTags.filter((t) => t === tag || s.selected.includes(t)),
    })),
  clear: () => set({ selected: [] }),
  setView: (view) => set({ view }),
  hydrate: (search) => set(fromSearch(search)),
}))
