// The site's winter edition turns with the island's own midwinter.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const read = (f) => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8')

test('the site is in winter on exactly the days the island is', () => {
  const src = /function siteWinter[\s\S]*?\n\}/.exec(read('site/nav.js'))[0]
  const site = new Function(src + '; return siteWinter')()
  const win = /const was = (m === .*)\n/.exec(read('window-web.html'))[1]
  const island = new Function('m', 'day', 'return ' + win)
  let days = 0
  for (let t = Date.UTC(2027, 0, 1); t < Date.UTC(2028, 0, 1); t += 864e5) {
    const d = new Date(t), w = site(d)
    assert.equal(w, island(d.getUTCMonth(), d.getUTCDate()), d.toISOString())
    days += w
  }
  assert.equal(days, 41)
})

test('the front page has a picture for each season', () => {
  const html = read('site/index.html')
  for (const f of ['scene.jpg', 'scene-winter.jpg']) {
    assert.ok(html.includes('loading="lazy" src="/site/' + f + '"'), f)
    assert.ok(fs.existsSync(new URL('../site/' + f, import.meta.url)), f)
  }
})
