// 사용법: node scripts/shots.mjs <기본주소> <저장폴더> [접두어]
// 1440px와 390px로 첫 화면과 전체 페이지를 찍는다.
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const base = process.argv[2] ?? 'http://localhost:4173'
const out = process.argv[3] ?? 'docs/screenshots'
const prefix = process.argv[4] ?? 'now'
mkdirSync(out, { recursive: true })

const browser = await chromium.launch()
for (const width of [1440, 390]) {
  const page = await browser.newPage({
    viewport: { width, height: width === 390 ? 844 : 900 },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
  })
  await page.goto(base, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: `${out}/${prefix}-${width}-first.png` })
  // 배너 세 장을 하나씩 눌러 제목 줄바꿈을 확인한다
  const tabs = page.getByRole('tab')
  for (let i = 0; i < (await tabs.count()); i++) {
    await tabs.nth(i).click()
    await page.waitForTimeout(150)
    await page.locator('section[aria-roledescription="배너"]').screenshot({ path: `${out}/${prefix}-${width}-banner${i + 1}.png` })
  }
  await tabs.first().click()
  // 지연 로딩 이미지를 모두 불러온 뒤 전체 페이지를 찍는다
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 60))
    }
    window.scrollTo(0, 0)
  })
  await page.waitForTimeout(400)
  await page.screenshot({ path: `${out}/${prefix}-${width}-full.png`, fullPage: true })
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  console.log(`${width}px 가로 넘침: ${overflow}px`)
  await page.close()
}
await browser.close()
