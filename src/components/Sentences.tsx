import { splitSentences } from '../lib/sentences'

/** 한 문장이 끝나면 다음 문장을 새 줄에서 시작한다. 문장 사이 간격은 문단 간격보다 좁다. */
export function Sentences({ text }: { text: string }) {
  const parts = splitSentences(text)
  if (parts.length < 2) return <>{text}</>
  return (
    <>
      {parts.map((s, i) => (
        <span key={i} className="sentence">
          {s}
        </span>
      ))}
    </>
  )
}
