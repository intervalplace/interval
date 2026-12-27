// EVERYTHING A PLAYER CAN PRESS, PRESSED, IN A REAL BROWSER.
//
// Nearly every check of the window reads its source or runs it in a stand-in
// for a browser that answers `querySelectorAll` with nothing. So the faults a
// player actually met arrived before any check did: the skill guide threw
// for months, the Worn tab named its gear with a function it could not see,
// and an upright phone threw before the world was drawn. Each was found by
// somebody pressing the thing.
//
// This does the pressing. It stands the real window up in a real Chrome over
// the real island (the sweep's page, with the current window spliced into
// it), and then, the way a player would:
//
//   every tab, every skill, every spell (left and right), every worn slot,
//   the More tab, every thing in a full pack (left, right, and every option
//   its menu offers), and one of every kind of thing standing in the world
//   and every kind of beast: a left press, a right press, and every option
//   in the menu that opens.
//
// Any error the window raises while doing it fails the check, named by what
// was being pressed.
//
//   node check-window-browser.mjs            reuse the island page if built
//   node check-window-browser.mjs --rebuild  build it again (about 2.5 min)
//
// It needs Google Chrome. It sends nothing anywhere: the window's socket is
// the sweep's fake one.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawn, execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const HERE = fileURLToPath(new URL('.', import.meta.url))
const OUT = process.env.SWEEP_OUT || path.join(HERE, 'sweep-out')
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const AT = '492,283'                      // the market town: most kinds of thing are near
const PAGE = path.join(OUT, 'browser-page.html')

// ---- the island page, built once and kept ----
fs.mkdirSync(OUT, { recursive: true })
if (process.argv.includes('--rebuild') || !fs.existsSync(PAGE)) {
  console.log('building the island page (the world generator runs; about two and a half minutes)...')
  execFileSync(process.execPath, [path.join(HERE, 'sweep.mjs'), '--at', AT, '--page'],
    { env: { ...process.env, SWEEP_OUT: OUT }, stdio: ['ignore', 'ignore', 'inherit'] })
  fs.copyFileSync(path.join(OUT, 'sweep-page.html'), PAGE)
}

// ---- with the window as it is now spliced in ----
const page = fs.readFileSync(PAGE, 'utf8')
// CHECK_WINDOW names another copy, so the check can be shown a known fault and seen to fail
const WIN = fs.readFileSync(process.env.CHECK_WINDOW || path.join(HERE, 'window-web.html'), 'utf8')
const headAt = WIN.indexOf('<head>') + 6
const p0 = page.indexOf('<head>') + 6
const p1 = page.indexOf(WIN.slice(headAt, headAt + 120), p0)
const BEFORE = page.slice(p0, p1)
const a = page.lastIndexOf('<script>\n  // THE SWEEP DRIVES ITSELF')
// NOT FOUND IS -1, and a slice to -1 is the whole page: every script ran twice
if (p1 < 0 || !BEFORE || a < 0) { console.log('the island page has changed shape; run with --rebuild'); process.exit(1) }
const AFTER = page.slice(a, page.lastIndexOf('</body>'))
const live = path.join(OUT, 'browser-live.html')
fs.writeFileSync(live, WIN.replace('<head>', '<head>' + BEFORE).replace('</body>', AFTER + '</body>'))

// ---- a real Chrome, driven over its debugging socket ----
const port = 9300 + Math.floor(Math.random() * 600)
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'interval-press-'))
const ch = spawn(CHROME, ['--headless=new', '--remote-debugging-port=' + port, '--user-data-dir=' + prof,
  '--allow-file-access-from-files', '--autoplay-policy=no-user-gesture-required', 'about:blank'], { stdio: 'ignore' })
const quit = (code) => { try { ch.kill() } catch {} ; setTimeout(() => { try { fs.rmSync(prof, { recursive: true, force: true }) } catch {} ; process.exit(code) }, 300) }
let up = false
for (let i = 0; i < 60 && !up; i++) {
  try { await (await fetch(`http://127.0.0.1:${port}/json/version`)).json(); up = true }
  catch { await new Promise((r) => setTimeout(r, 200)) }
}
if (!up) { console.log('Chrome did not start'); quit(1) }
const tab = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json()
const ws = new WebSocket(tab.webSocketDebuggerUrl)
await new Promise((r) => { ws.onopen = r })
let seq = 0
const pend = new Map()
const raw = []                     // what Chrome itself saw thrown, outside any step
ws.onmessage = (e) => {
  const m = JSON.parse(e.data)
  if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id) }
  if (m.method === 'Runtime.exceptionThrown')
    raw.push(m.params.exceptionDetails.exception?.description?.split('\n')[0] ?? m.params.exceptionDetails.text)
}
const cdp = (method, params = {}) => new Promise((r) => { const i = ++seq; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })) })
await cdp('Runtime.enable')
await cdp('Page.enable')

// ---- the pressing, done in the page ----
const RUN = String.raw`(async () => {
  const errs = [], done = []
  let options = 0
  let step = 'loading'
  const note = (m) => errs.push({ step, error: String(m).slice(0, 300) })
  addEventListener('error', (e) => note((e.message || 'error') + (e.error && e.error.stack ? ' | ' + String(e.error.stack).split('\n').slice(1, 3).map(s => s.trim()).join(' | ') : '')))
  addEventListener('unhandledrejection', (e) => note('rejection: ' + (e.reason && e.reason.message || e.reason)))
  const ce = console.error
  console.error = (...a) => { note('console: ' + a.map(String).join(' ')); try { ce(...a) } catch {} }
  // a check presses nothing that leaves the page or waits on a person
  window.prompt = () => null; window.confirm = () => false; window.alert = () => {}
  try { navigator.clipboard.writeText = () => Promise.resolve() } catch {}
  const frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
  const wait = (ms) => new Promise((r) => setTimeout(r, ms))
  const at = async (name, fn) => {
    step = name
    try { await fn() } catch (e) { note(e && e.stack ? e.stack.split('\n').slice(0, 3).join(' | ') : e) }
    await frame()
    done.push(name)
  }
  const click = (el) => el && el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }))
  const rclick = (el) => el && el.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, view: window, button: 2 }))
  const tabTo = async (k) => { click(document.querySelector('#tabbar [data-tab="' + k + '"]')); await frame() }
  const me = () => world && world.players && world.players[myId]
  const everywhere = (fn) => { for (const st of [world, curState, prevState]) { const p = st && st.players && st.players[myId]; if (p) fn(p, st) } }
  if (!me()) { note('the window never let the citizen in'); return { errs, done } }

  // ---- the panel ----
  await at('every tab', async () => { for (const b of document.querySelectorAll('#tabbar button')) { click(b); await frame() } })
  // A GROUP THAT FINDS NOTHING TO PRESS FAILS. The first version of this
  // passed a known fault because the citizen it stood up had no skills, so
  // the Skills tab was empty and there was nothing there to throw.
  const some = (sel, what) => { const els = document.querySelectorAll(sel); if (!els.length) note('there was nothing to press: ' + what); return els }
  await at('the skill guide, every skill', async () => {
    everywhere((p) => { const sk = { ...(p.skills || {}) }; for (const k of Object.keys(SKILL_UNLOCKS)) sk[k] = sk[k] || XP_TABLE[12]; p.skills = sk })
    try { panel(curState) } catch (e) { note(e) }
    await tabTo('skills')
    for (const row of some('#skills [data-skill]', 'no skill rows')) { step = 'the skill guide: ' + row.dataset.skill; click(row); await frame() }
  })
  await at('the spells, left and right', async () => {
    await tabTo('spells')
    const n = some('#bookpanel [data-sp]', 'no spell tiles').length
    for (let i = 0; i < n; i++) {
      const t = document.querySelectorAll('#bookpanel [data-sp]')[i]
      step = 'the spell ' + (t && t.getAttribute('aria-label'))
      click(t); await frame(); dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
      rclick(document.querySelectorAll('#bookpanel [data-sp]')[i]); await frame()
    }
  })
  await at('the worn slots', async () => {
    await tabTo('worn')
    everywhere((p) => { p.equipment = { weapon: { item: 'iron-sword' }, head: { item: 'iron-helm' } } })
    try { _wornSig = ''; panel(curState) } catch (e) { note(e) }
    for (const s of some('#worn .wslot', 'no worn slots')) { step = 'the worn slot ' + s.dataset.worn; click(s); click(s); await frame() }
    // and the right button on each, with whatever its menu offers
    for (const k of ['weapon', 'head']) {
      everywhere((p) => { p.equipment = { weapon: { item: 'iron-sword' }, head: { item: 'iron-helm' } } })
      try { _wornSig = ''; panel(curState) } catch (e) { note(e) }
      const sl = document.querySelector('#worn .wslot[data-worn="' + k + '"]')
      step = 'the worn slot ' + k + ' (right)'
      const ev = new MouseEvent('contextmenu', { bubbles: true, cancelable: true, view: window, button: 2 })
      sl && sl.dispatchEvent(ev)
      if (sl && !ev.defaultPrevented) note('the right button on a worn slot raised the browser menu')
      await frame()
      for (const b of [...document.querySelectorAll('#ctxmenu button')]) { step = 'the worn slot ' + k + ' > ' + b.textContent; options++; click(b); await frame() }
      if (typeof closeMenu === 'function') closeMenu()
    }
  })
  await at('the More tab', async () => {
    await tabTo('more')
    const snd = document.getElementById('sndtoggle'); click(snd); await frame(); click(snd)
  })

  // ---- a full pack: every thing, left and right, and what its menu offers ----
  const PACK = ['logs', 'oak-logs', 'iron-ore', 'coal', 'raw-fish', 'cooked-fish', 'bones', 'seeds', 'iron-sword',
    'iron-helm', 'iron-hatchet', 'iron-pickaxe', 'rod', 'staff', 'wooden-bow', 'arrows', 'coins', 'sigil']
  await at('the pack', async () => {
    await tabTo('pack')
    everywhere((p) => { p.inventory = PACK.map((item) => ({ item, qty: item === 'coins' || item === 'arrows' ? 20 : 1 })) })
    try { _invSig = ''; panel(curState) } catch (e) { note(e) }
    await frame()
    const slots = () => document.querySelectorAll('#inv .slot')
    some('#inv .slot', 'no pack slots')
    for (let i = 0; i < PACK.length; i++) {
      step = 'the pack: ' + PACK[i] + ' (right)'
      rclick(slots()[i]); await frame()
      const n = document.querySelectorAll('#ctxmenu button').length
      for (let k = 0; k < n; k++) {
        rclick(slots()[i]); await frame()
        const b = document.querySelectorAll('#ctxmenu button')[k]
        if (!b) break
        step = 'the pack: ' + PACK[i] + ' > ' + b.textContent
        options++
        click(b); await frame()
        if (typeof closeMenu === 'function') closeMenu()
        everywhere((p) => { p.inventory = PACK.map((item) => ({ item, qty: item === 'coins' || item === 'arrows' ? 20 : 1 })) })
        try { _invSig = ''; panel(curState) } catch (e) { note(e) }
      }
      step = 'the pack: ' + PACK[i] + ' (left)'
      click(slots()[i]); await frame()
    }
  })

  // ---- the world: one of every kind of thing, and every kind of beast ----
  const stand = async (x, y) => {
    everywhere((p) => { p.x = x; p.y = y; p.action = null })
    await frame(); await frame()
  }
  const pressTile = async (x, y, right) => {
    const r = cv.getBoundingClientRect()
    const cx0 = r.left + ((x - cam.x + 0.5) * TILE * ZR) * (r.width / cv.width)
    const cy0 = r.top + ((y - cam.y + 0.5) * TILE * ZR) * (r.height / cv.height)
    cv.dispatchEvent(new MouseEvent(right ? 'contextmenu' : 'click', { bubbles: true, cancelable: true, view: window,
      clientX: cx0, clientY: cy0, button: right ? 2 : 0 }))
    await frame()
  }
  const everyOption = async (label, x, y) => {
    await pressTile(x, y, true)
    const n = document.querySelectorAll('#ctxmenu button').length
    for (let k = 0; k < n; k++) {
      if (typeof closeMenu === 'function') closeMenu()
      await pressTile(x, y, true)
      const b = document.querySelectorAll('#ctxmenu button')[k]
      if (!b) break
      step = label + ' > ' + b.textContent
      options++
      click(b); await frame()
      // a second page opens in its place: press its first line too
      const b2 = document.querySelector('#ctxmenu button')
      if (b2) { step = label + ' > ' + b.textContent + ' > ' + b2.textContent; click(b2); await frame() }
      if (typeof closeMenu === 'function') closeMenu()
      if (typeof dropSpell === 'function') dropSpell()
      intent = null
    }
  }
  const kinds = new Map()
  for (const [id, n] of Object.entries(world.nodes || {})) {
    const k = n.type + (n.kind ? ':' + n.kind : '')
    if (!kinds.has(k)) kinds.set(k, [id, n])
  }
  for (const [k, [id, n]] of kinds) {
    await at('the world: ' + k, async () => {
      await stand(n.x, n.y + 1)
      step = 'the world: ' + k + ' (left)'; await pressTile(n.x, n.y, false); intent = null
      await everyOption('the world: ' + k, n.x, n.y)
    })
  }
  const beasts = new Map()
  for (const [id, m] of Object.entries(world.mobs || {})) if (m.hp > 0 && !beasts.has(m.type)) beasts.set(m.type, [id, m])
  for (const [k, [id, m]] of beasts) {
    await at('the beast: ' + k, async () => {
      await stand(m.x, m.y + 1)
      step = 'the beast: ' + k + ' (left)'; await pressTile(m.x, m.y, false); intent = null
      await everyOption('the beast: ' + k, m.x, m.y)
    })
  }
  await wait(300)
  return { errs, done, options, kinds: kinds.size, beasts: beasts.size }
})()`
// TWICE: a desktop, and an upright phone, which lays the panel out by moving
// its parts into tabs at load and once threw there before the world was drawn
const SCREENS = [
  { name: 'desktop', width: 1440, height: 900, deviceScaleFactor: 1, mobile: false },
  { name: 'phone', width: 390, height: 844, deviceScaleFactor: 3, mobile: true },
]
const by = new Map()
const add = (err, step) => { if (!by.has(err)) by.set(err, []); by.get(err).push(step) }
for (const sc of SCREENS) {
  raw.length = 0
  await cdp('Emulation.setDeviceMetricsOverride', sc)
  await cdp('Emulation.setTouchEmulationEnabled', { enabled: sc.mobile, maxTouchPoints: sc.mobile ? 5 : 0 })
  await cdp('Page.navigate', { url: 'file://' + live })
  await new Promise((r) => setTimeout(r, 7000))
  const r = await cdp('Runtime.evaluate', { expression: RUN, awaitPromise: true, returnByValue: true, timeout: 600000 })
  const v = r.result?.result?.value
  if (!v || !v.done) {
    // the window never came up far enough to press: say what was thrown on the way
    for (const e of raw) add(e, sc.name + ', loading')
    add('the window did not come up far enough to press anything: '
      + String(r.result?.exceptionDetails?.exception?.description ?? JSON.stringify(v ?? r.result)).split('\n')[0].slice(0, 200), sc.name)
    continue
  }
  console.log(`${sc.name}: pressed ${v.done.length} groups: the panel, a full pack, ${v.kinds} kinds of thing `
    + `and ${v.beasts} kinds of beast, and ${v.options} menu options`)
  for (const e of v.errs) add(e.error, sc.name + ', ' + e.step)
  // what Chrome saw thrown that no press was underway for, loading included
  for (const e of raw) if (![...by.keys()].some((k) => k.includes(e))) add(e, sc.name + ', loading or between presses')
}
if (!by.size) { console.log('nothing the window was pressed into threw.'); quit(0) }
else {
  console.log(`\n${by.size} distinct error(s):`)
  for (const [err, steps] of by) {
    console.log('\n  ' + err)
    for (const s2 of [...new Set(steps)].slice(0, 8)) console.log('    while pressing ' + s2)
    if (new Set(steps).size > 8) console.log('    and ' + (new Set(steps).size - 8) + ' more')
  }
  quit(1)
}
