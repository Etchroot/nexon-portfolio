// 사용법: node scripts/orphans.mjs <기본주소>
// 여러 줄인 글에서 마지막 줄에 어절 하나만 남은 곳을 찾는다.
import { chromium } from 'playwright'
const base = process.argv[2] ?? 'http://localhost:4173'
const b = await chromium.launch()
for (const [path, width] of [['/', 1440], ['/', 390], ['/print', 900]]) {
  const p = await b.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' })
  await p.goto(base + path, { waitUntil: 'networkidle' })
  if (path === '/print') await p.emulateMedia({ media: 'print' })
  await p.evaluate(() => document.fonts.ready)
  const found = await p.evaluate(() => {
    const out = []
    for (const el of document.querySelectorAll('h1,h2,h3,h4,p,li,dd,td,figcaption,.sentence')) {
      if (el.querySelector('p,li,ul,div,.sentence')) continue
      // 일부러 줄을 바꾼 칸과 번호 동그라미가 붙은 단계 제목은 건너뛴다
      if (el.querySelector('br') || (el.tagName === 'H4' && /^\d/.test(el.textContent))) continue
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
      const words = []
      while (walker.nextNode()) {
        const node = walker.currentNode
        const re = /\S+/g
        let m
        while ((m = re.exec(node.data))) {
          const r = document.createRange()
          r.setStart(node, m.index)
          r.setEnd(node, m.index + m[0].length)
          const rects = r.getClientRects()
          if (rects.length) words.push({ w: m[0], top: Math.round(rects[rects.length - 1].top) })
        }
      }
      const tops = [...new Set(words.map((x) => x.top))]
      if (tops.length < 2) continue
      const last = words.filter((x) => x.top === tops[tops.length - 1])
      if (last.length === 1) out.push(`${last[0].w}  <=  ${el.textContent.trim().slice(0, 50)}`)
    }
    return out
  })
  console.log(`== ${path} ${width}px: ${found.length}곳`)
  found.forEach((f) => console.log('  ' + f))
  await p.close()
}
await b.close()
