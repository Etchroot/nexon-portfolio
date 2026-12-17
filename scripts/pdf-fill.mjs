// 사용법: node scripts/pdf-fill.mjs <기본주소> [저장폴더]
// 인쇄용 화면의 쪽마다 내용이 쪽 높이의 몇 %를 채우는지 잰다. 덩어리 사이를 벌린 간격은 빼고 잰다. 저장폴더를 주면 쪽 그림도 남긴다.
import { chromium } from 'playwright'
const [base = 'http://localhost:4173', out] = process.argv.slice(2)
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 794, height: 1123 } })
await p.goto(`${base}/print`, { waitUntil: 'networkidle' })
await p.emulateMedia({ media: 'print' })
await p.evaluate(() => document.fonts.ready)
const rows = await p.evaluate(() =>
  [...document.querySelectorAll('section')].map((s, i) => {
    const r = s.getBoundingClientRect()
    const cs = getComputedStyle(s)
    const inner = r.height - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)
    // 간격을 벌리기 전의 실제 내용 높이: 덩어리 높이를 모두 더한다
    let used = 0
    for (const c of s.children) used += c.getBoundingClientRect().height
    return { 쪽: i + 1, 채움: Math.round((used / inner) * 100) + '%', 넘침: s.scrollHeight - s.clientHeight, 첫줄: s.innerText.split('\n')[0].slice(0, 20) }
  }),
)
console.table(rows)
if (out) {
  const secs = p.locator('section')
  for (let i = 0; i < (await secs.count()); i++) await secs.nth(i).screenshot({ path: `${out}/pdf-page-${String(i + 1).padStart(2, '0')}.png` })
}
await b.close()
