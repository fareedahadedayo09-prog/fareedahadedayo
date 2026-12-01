const { chromium } = require('playwright')
const { spawn } = require('node:child_process')
const fs = require('node:fs')
const OUT = '.visual/out'; fs.mkdirSync(OUT, { recursive: true })
const server = spawn('npx', ['vite', 'preview', '--port', '4183', '--strictPort'], { stdio: 'ignore' })
const wait = ms => new Promise(r => setTimeout(r, ms))
;(async () => {
  try {
    for (let i = 0; i < 60; i++) { try { const r = await fetch('http://127.0.0.1:4183/'); if (r.ok) break } catch {} await wait(500) }
    const b = await chromium.launch()
    const page = await b.newPage({ viewport: { width: 1440, height: 1100 } })
    const errs = []
    page.on('pageerror', e => errs.push(e.message))
    page.on('console', m => { if (m.type() === 'error') errs.push(m.text()) })
    const R = {}
    await page.goto('http://127.0.0.1:4183/', { waitUntil: 'networkidle' }); await wait(1200)
    R.homeWords = (await page.evaluate(() => document.body.innerText.trim().split(/\s+/).length))
    R.homeSections = await page.$$eval('section[id]', els => els.map(e => e.id))
    R.nav = await page.$$eval('nav a', els => els.map(e => e.textContent.trim()))
    // dead anchor check
    R.deadAnchors = await page.evaluate(() => {
      const hrefs = [...document.querySelectorAll('a[href^="/#"]')].map(a => a.getAttribute('href').slice(2))
      return hrefs.filter(id => !document.getElementById(id))
    })
    await page.screenshot({ path: `${OUT}/home-top.png` })
    await page.evaluate(async () => { for (let y=0;y<document.body.scrollHeight;y+=600){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,40))} })
    await wait(1200)
    await page.screenshot({ path: `${OUT}/home-full.png`, fullPage: true })
    // pages still work
    R.pages = {}
    for (const u of ['/projects','/tools','/projects/skincare-retailer-lead-generation','/projects/glowlab-lifecycle','/projects/order-confirmation-risk-check']) {
      const r2 = await page.goto('http://127.0.0.1:4183'+u, { waitUntil: 'networkidle' })
      R.pages[u] = { status: r2.status(), words: await page.evaluate(() => document.body.innerText.trim().split(/\s+/).length) }
    }
    // mobile
    const m = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true })
    const mp = await m.newPage()
    await mp.goto('http://127.0.0.1:4183/', { waitUntil: 'networkidle' }); await wait(800)
    R.mobile = await mp.evaluate(() => ({ scrollW: document.documentElement.scrollWidth, winW: window.innerWidth }))
    R.errs = errs.slice(0,3); R.errCount = errs.length
    R.iconSrcs = await page.$$eval('img', els => [...new Set(els.map(e => e.src))]).catch(() => [])
    fs.writeFileSync(`${OUT}/r.json`, JSON.stringify(R, null, 2))
    await b.close(); server.kill('SIGTERM'); process.exit(0)
  } catch (e) { fs.writeFileSync(`${OUT}/err.txt`, String(e.stack||e)); server.kill('SIGTERM'); process.exit(1) }
})()
