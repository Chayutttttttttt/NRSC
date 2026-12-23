import { chromium } from 'playwright-core'
import { preview } from 'vite'
import process from 'node:process'

const server = await preview({
  configFile: false,
  preview: { host: '127.0.0.1', port: 0, open: false },
})
let browser
try {
  const origin = new URL(server.resolvedUrls.local[0]).origin
  browser = await chromium.launch(process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH }
    : { channel: 'chrome' })
  const page = await browser.newPage()
  // Verify the production bundle without contacting Firebase or third parties.
  await page.route('**/*', route => new URL(route.request().url()).origin === origin
    ? route.continue()
    : route.abort())
  const crash = new Promise((_, reject) => page.on('pageerror', reject))
  await Promise.race([crash, (async () => {
    await page.goto(origin, { waitUntil: 'domcontentloaded' })
    await page.getByRole('heading', { name: 'ประชาสัมพันธ์', exact: true })
      .waitFor({ state: 'visible', timeout: 15000 })
  })()])
  console.log('Home page rendered successfully')
} finally {
  await browser?.close()
  await server.close()
}
