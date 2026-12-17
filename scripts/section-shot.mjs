// 사용법: node scripts/section-shot.mjs <기본주소> <섹션id> <저장폴더>
// 한 섹션만 1440px와 390px로 찍고, 인쇄용 화면의 둘째 쪽도 찍는다.
import { chromium } from 'playwright'
const [base = 'http://localhost:4173', id = 'work', out = 'docs/screenshots'] = process.argv.slice(2)
const b = await chromium.launch()
for (const w of [1440, 390]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' })
  await p.goto(base, { waitUntil: 'networkidle' })
  const el = p.locator('#' + id)
  await el.scrollIntoViewIfNeeded()
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)) } })
  await el.screenshot({ path: `${out}/${id}-section-${w}.png` })
  await p.close()
}
const p = await b.newPage({ viewport: { width: 900, height: 1200 } })
await p.goto(`${base}/print`, { waitUntil: 'networkidle' })
await p.emulateMedia({ media: 'print' })
await p.locator('section').nth(1).screenshot({ path: `${out}/${id}-print-page2.png` })
await b.close()
