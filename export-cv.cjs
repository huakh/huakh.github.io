// Optional. Uses Playwright Core and a locally installed Chrome browser.
const { chromium } = require('playwright-core')
const { pathToFileURL } = require('node:url')
const path = require('node:path')

async function run() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true })
  try {
    for (const [name,lang] of [['zh/index', 'zh'], ['index','en']]) {
      const page = await browser.newPage()
      const filename = path.join(__dirname, 'docs', name + '.html')
      await page.goto(pathToFileURL(filename).href)
      await page.emulateMedia({media:'print'})
      await page.evaluate(async () => {
        const name = document.querySelector('h1').textContent
        document.title = name + (document.documentElement.lang === 'en' ? ' — Curriculum Vitae' : ' · 学术简历')
        await document.fonts.ready
      })
      const dest = path.join(__dirname,'docs/assets', 'cv-' + lang + '.pdf')
      await page.pdf({path:dest, preferCSSPageSize:true, printBackground:true, tagged:true})
      console.log(dest)
      await page.close()
    }
  } finally { await browser.close() }
}
run().catch(error=>{console.error(error); process.exitCode=1})
