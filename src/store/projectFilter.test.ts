import { beforeEach, describe, expect, it } from 'vitest'
import { projects } from '../content/projects'
import {
  countIfAdded,
  filterProjects,
  fromSearch,
  toSearch,
  useProjectFilter,
} from './projectFilter'

describe('filterProjects', () => {
  it('선택이 없으면 전부 보여 준다', () => {
    expect(filterProjects(projects, [])).toHaveLength(projects.length)
  })

  it('선택한 태그를 모두 가진 것만 남긴다', () => {
    const ids = filterProjects(projects, ['React', 'Three.js']).map((p) => p.id)
    expect(ids).toEqual(['snowglobe', 'janhyang'])
  })

  it('남는 수를 미리 센다', () => {
    expect(countIfAdded(projects, ['Unity'], 'React')).toBe(0)
    expect(countIfAdded(projects, [], 'Unity')).toBe(2)
  })
})

describe('주소창 동기화', () => {
  it('태그와 보기 방식을 주고받는다', () => {
    const s = toSearch(['React', '생성형AI'], 'list')
    expect(fromSearch(s)).toEqual({ selected: ['React', '생성형AI'], view: 'list' })
  })

  it('모르는 태그와 값은 버린다', () => {
    expect(fromSearch('?tags=React,없는태그&view=table')).toEqual({
      selected: ['React'],
      view: 'grid',
    })
  })

  it('기본값이면 빈 문자열', () => {
    expect(toSearch([], 'grid')).toBe('')
  })
})

describe('useProjectFilter', () => {
  beforeEach(() => useProjectFilter.setState({ selected: [], view: 'grid' }))

  it('태그를 켜고 끈다. 순서는 태그 목록 순서를 따른다', () => {
    const { toggleTag } = useProjectFilter.getState()
    toggleTag('WebGL')
    toggleTag('React')
    expect(useProjectFilter.getState().selected).toEqual(['React', 'WebGL'])
    toggleTag('React')
    expect(useProjectFilter.getState().selected).toEqual(['WebGL'])
  })

  it('보기 방식을 바꾸고 선택을 지운다', () => {
    const s = useProjectFilter.getState()
    s.toggleTag('Unity')
    s.setView('list')
    s.clear()
    expect(useProjectFilter.getState()).toMatchObject({ selected: [], view: 'list' })
  })
})
