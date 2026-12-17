// 사용법: node scripts/pdf.mjs <기본주소> <저장파일>
// 인쇄용 화면(/print)을 A4 PDF로 만든다.
import { chromium } from 'playwright'

const base = process.argv[2] ?? 'http://localhost:4173'
const out = process.argv[3] ?? 'public/chamyeonggeun-portfolio.pdf'
const browser = await chromium.launch()
const page = await browser.newPage()
await page.goto(`${base}/print`, { waitUntil: 'networkidle' })
await page.evaluate(() => document.fonts.ready)
await page.emulateMedia({ media: 'print' })
await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true })
const pages = await page.evaluate(() => document.querySelectorAll('section').length)
console.log(`PDF 저장: ${out}, 섹션 ${pages}개`)
await browser.close()
