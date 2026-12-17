/**
 * 글을 문장 단위로 나눈다.
 * 마침표 앞이 한글이나 닫는 괄호이고 뒤에 공백이 올 때만 나눈다.
 * 그래서 22.4초, v0.3.6, 2026.11.24, 주소 속의 점에서는 나누지 않는다.
 */
export function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[가-힣)]\.)\s+/)
    .map((s) => s.trim())
    .filter(Boolean)
}
