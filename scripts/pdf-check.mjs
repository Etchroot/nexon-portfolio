// 사용법: node scripts/pdf-check.mjs <기본주소>
// 인쇄용 화면의 쪽마다 내용이 A4 높이를 넘는지 잰다.
import { chromium } from 'playwright'
const base = process.argv[2] ?? 'http://localhost:4173'
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 900, height: 1200 } })
await p.goto(`${base}/print`, { waitUntil: 'networkidle' })
await p.emulateMedia({ media: 'print' })
await p.evaluate(() => document.fonts.ready)
const r = await p.evaluate(() => [...document.querySelectorAll('section')].map((s) => s.scrollHeight - s.clientHeight))
console.log(`쪽 ${r.length}개, 넘친 쪽 ${r.filter((x) => x > 0).length}개`, r)
await b.close()
