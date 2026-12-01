const { chromium } = require('playwright')
const { spawn } = require('node:child_process')
const fs = require('node:fs')
const OUT = '.visual/out'; fs.mkdirSync(OUT, { recursive: true })
const server = spawn('npx', ['vite', 'preview', '--port', '4185', '--strictPort'], { stdio: 'ignore' })
const wait = ms => new Promise(r => setTimeout(r, ms))
;(async () => {
  try {
    for (let i = 0; i < 60; i++) { try { const r = await fetch('http://127.0.0.1:4185/'); if (r.ok) break } catch {} await wait(500) }
    const b = await chromium.launch()
    const page = await b.newPage({ viewport: { width: 1440, height: 1100 } })
    await page.goto('http://127.0.0.1:4185/', { waitUntil: 'networkidle' }); await wait(900)
    const R = await page.evaluate(() => {
      const g = document.querySelector('.principles--process')
      const items = [...document.querySelectorAll('.principles--process .principle')]
      return {
        cols: getComputedStyle(g).gridTemplateColumns,
        count: items.length,
        ys: items.map(e => Math.round(e.getBoundingClientRect().top)),
        lefts: items.map(e => Math.round(e.getBoundingClientRect().left)),
      }
    })
    fs.writeFileSync(`${OUT}/grid.json`, JSON.stringify(R, null, 2))
    const box = await page.locator('#process').boundingBox()
    await page.evaluate(y => window.scrollTo(0, y), box.y - 20)
    await wait(600)
    await page.screenshot({ path: `${OUT}/process.png` })
    await b.close(); server.kill('SIGTERM'); process.exit(0)
  } catch (e) { fs.writeFileSync(`${OUT}/err.txt`, String(e.stack||e)); server.kill('SIGTERM'); process.exit(1) }
})()
