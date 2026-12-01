const { chromium } = require('playwright')
const { spawn } = require('node:child_process')
const fs = require('node:fs')
const OUT = '.visual/out'; fs.mkdirSync(OUT, { recursive: true })
const server = spawn('npx', ['vite', 'preview', '--port', '4184', '--strictPort'], { stdio: 'ignore' })
const wait = ms => new Promise(r => setTimeout(r, ms))
;(async () => {
  try {
    for (let i = 0; i < 60; i++) { try { const r = await fetch('http://127.0.0.1:4184/'); if (r.ok) break } catch {} await wait(500) }
    const b = await chromium.launch()
    const page = await b.newPage({ viewport: { width: 1440, height: 1100 } })
    await page.goto('http://127.0.0.1:4184/', { waitUntil: 'networkidle' })
    await page.evaluate(async () => { for (let y=0;y<document.body.scrollHeight;y+=600){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,40))} })
    await wait(1200)
    await page.screenshot({ path: `${OUT}/home-full.png`, fullPage: true })
    const proc = await page.locator('#process').boundingBox()
    await page.evaluate(v => window.scrollTo(0, v - 30), proc.y + window.scrollY || proc.y)
    await wait(500)
    await page.screenshot({ path: `${OUT}/process.png` })
    await b.close(); server.kill('SIGTERM'); process.exit(0)
  } catch (e) { fs.writeFileSync(`${OUT}/err.txt`, String(e.stack||e)); server.kill('SIGTERM'); process.exit(1) }
})()
