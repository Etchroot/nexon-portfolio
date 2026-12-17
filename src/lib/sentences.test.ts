import { describe, expect, it } from 'vitest'
import { splitSentences } from './sentences'

describe('splitSentences', () => {
  it('마침표 뒤에서 나눈다', () => {
    expect(splitSentences('첫 문장입니다. 둘째 문장입니다.')).toEqual(['첫 문장입니다.', '둘째 문장입니다.'])
  })

  it('소수점과 버전 번호와 날짜에서는 나누지 않는다', () => {
    expect(splitSentences('첫 로딩을 22.4초에서 7.8초로 줄였습니다. v0.3.6까지 올렸습니다.')).toEqual([
      '첫 로딩을 22.4초에서 7.8초로 줄였습니다.',
      'v0.3.6까지 올렸습니다.',
    ])
    expect(splitSentences('2026.11.24 출시했습니다.')).toEqual(['2026.11.24 출시했습니다.'])
  })

  it('주소 속의 점에서는 나누지 않는다', () => {
    expect(splitSentences('체험: snowglobe-rolling-paper.vercel.app 입니다.')).toHaveLength(1)
  })

  it('닫는 괄호 뒤 마침표에서도 나눈다', () => {
    expect(splitSentences('대한고분자 연구원 (2020.10 ~ 2023.03). 발수제를 연구했습니다.')).toEqual([
      '대한고분자 연구원 (2020.10 ~ 2023.03).',
      '발수제를 연구했습니다.',
    ])
  })

  it('한 문장이면 그대로 둔다', () => {
    expect(splitSentences('문제 그림 12회는 모두 막고 정상 그림 53장은 모두 통과')).toHaveLength(1)
  })
})
