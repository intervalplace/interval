// THE REAL WINDOW, STOOD ON THE REAL ISLAND, WITH THE REAL ENGINE ANSWERING.
//
// check-window-reach.mjs asks what a press OFFERS. This is for asking what a
// press DOES: it takes that check's own stand (the window in a vm, a small
// document, the hooks) and hands the window the founded island and the answers
// a pillar would serve, so a test can sit a citizen anywhere, press a row, run
// the seconds, and read the world afterwards. check-every-deed.mjs uses it.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import * as ANY from './worldgen-any.mjs'
import * as WG from './worldgen-expanse7.mjs'
import ENGINE from './engine.js'

const HERE = fileURLToPath(new URL('.', import.meta.url))
process.chdir(HERE)

// ---------------------------------------------------------------- the island
const { log, warn, error } = console
console.log = console.warn = console.error = () => {}
const g = WG.makeExpanse7Genesis('every-deed', 'a'.repeat(64), 0)
const W = WG.buildWorld(g)
Object.assign(console, { log, warn, error })
delete W._composition          // the generator's own notes, not world state
W.tick = 100000

// ------------------------------------------------- what a pillar would serve
const runs = (at, none) => {
  const rows = []
  for (let y = 0; y < g.worldH; y++) {
    const row = []
    let cur = none, start = 0
    for (let x = 0; x <= g.worldW; x++) {
      const k = x < g.worldW ? at(x, y) : none
      if (k === cur) continue
      if (cur !== none) row.push(none === false ? [start, x - start] : [start, x - start, cur])
      cur = k; start = x
    }
    if (row.length) rows.push([y, row])
  }
  return rows
}
// the tables are the ones a node sends, lifted from it rather than copied
const serve = fs.readFileSync(HERE + 'world-http.mjs', 'utf8')
const tablesFrom = serve.indexOf("if (path === '/api/tables')")
const tablesSrc = serve.slice(serve.indexOf('{', tablesFrom) + 1, serve.indexOf('\n    }\n', tablesFrom))
const tables = new Function('E', 'GENESIS', 'json', tablesSrc)(ENGINE, g, (v) => v)
const SERVED = {
  tables, roads: ANY.roadDataOf(g),
  settlements: { settlements: WG.settlementsOf(g) },
  ground: { w: g.worldW, h: g.worldH, rows: runs(ANY.groundKindOf(g), null), biomes: runs(ANY.biomeOf(g), null),
    locales: ANY.localesOf(g), dark: ANY.darkTilesOf(g), water: runs(ANY.waterOf(g), false), blocked: runs(ANY.blockedOf(g), false) },
}

// ---------------------------------------------------------------- the window
//
// The stand is everything in check-window-reach.mjs above its first question.
// `CHECK_WINDOW` names another copy of the window, so a check can be shown a
// known fault and seen to fail.
const cut = (src, from, to) => {
  if (!src.includes(from)) throw new Error('check-window-reach.mjs has changed shape: no ' + from)
  return src.replace(from, () => to)
}
let src = fs.readFileSync(HERE + 'check-window-reach.mjs', 'utf8')
src = src.slice(0, src.indexOf("console.log('\\n--- 1. every input"))
src = src.replace(/from '\.\/([^']+)'/g, (_, f) => 'from ' + JSON.stringify(pathToFileURL(HERE + f).href))
src = cut(src, 'fetch: () => new Promise(noop)', `fetch: async (u) => {
    const k = /\\/api\\/([a-z]+)/.exec(String(u))?.[1], a = globalThis.__served[k]
    return a ? { ok: true, status: 200, json: async () => JSON.parse(a), text: async () => a } : new Promise(noop) }`)
src = cut(src, 'noughtState: () =>', `sayState: () => nought.run.say(),
  inject: (i) => nought.run.queue.push(i),
  noughtState: () =>`)
src = cut(src, "readFileSync('window-web.html', 'utf8')", 'readFileSync(process.env.CHECK_WINDOW || \'window-web.html\', \'utf8\')')
src += '\nexport { E, RUN, ctx, doc, winErrors, fireTimers, takeMenu, me, ID }\n'
globalThis.__served = Object.fromEntries(Object.entries(SERVED).map(([k, v]) => [k, JSON.stringify(v)]))
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'every-deed-'))
fs.writeFileSync(path.join(dir, 'stand.mjs'), src)
const STAND = await import(pathToFileURL(path.join(dir, 'stand.mjs')).href)
fs.rmSync(dir, { recursive: true, force: true })

const { E, RUN, ctx, doc, winErrors, fireTimers, takeMenu, me, ID } = STAND
const h = ctx.__h
export { E, WG, W, g, h, ctx, doc, winErrors, fireTimers, takeMenu, ID }
await new Promise((r) => setTimeout(r, 50))   // the answers are fetched, not handed over

// every deed the engine was given, and whether it took it
export const deeds = []
const WATCHED = { ...E, nextState: (s, ins) => {
  const r = E.nextState(s, ins)
  for (const i of ins) {
    const p = r.players[i.playerId]
    deeds.push({ type: i.type, who: i.playerId === ID ? 'me' : 'other',
      ok: i.type === 'spawn' || p?.lastInput === s.tick || p?.lastInput === r.tick })
  }
  return r } }

// --------------------------------------------------------- somewhere to stand
const taken = new Set([...Object.values(W.nodes), ...Object.values(W.mobs)].map((o) => o.x + ',' + o.y))
export const free = (x, y) => x > 0 && y > 0 && x < g.worldW && y < g.worldH
  && !WG.blockedAt(g, x, y) && !WG.isWater(g, x, y) && !taken.has(x + ',' + y)
// the first thing of a kind with open ground beside it, and that ground
export function beside (type, pred = () => true) {
  for (const [id, n] of Object.entries(W.nodes)) {
    if (n.type !== type || !pred(n, id)) continue
    for (const [dx, dy] of [[0, 1], [1, 0], [-1, 0], [0, -1]])
      if (free(n.x + dx, n.y + dy)) return { id, n, x: n.x + dx, y: n.y + dy }
  }
  return null
}

// ------------------------------------------------------------- the citizens
let clock = W.tick
const keys = [me, E.generateIdentity(), E.generateIdentity()]
export const A = keys[1].playerId, B = keys[2].playerId
// Sit a citizen down in a copy of the island: only what is within a view or two
// is carried, with every quay and store, because a whole island copied a
// thousand times is a check nobody runs.
export async function sit ({ x, y, pack = [], worn = {}, lvl = 90, skills = {}, me: extra = {}, nodes = {},
  mobs = {}, ground = {}, others = [], tick, gen, beasts = true }) {
  const near = (o) => Object.fromEntries(Object.entries(o).filter(([, n]) =>
    (Math.abs(n.x - x) <= 26 && Math.abs(n.y - y) <= 26) || n.type === 'ferry' || n.type === 'store'))
  const s = { ...W, players: {}, nodes: { ...near(W.nodes), ...nodes },
    mobs: { ...(beasts ? near(W.mobs) : {}), ...mobs }, ground: { ...near(W.ground ?? {}), ...ground } }
  s.tick = tick ?? (clock += 30)
  if (gen) s.genesis = { ...g, ...gen }
  const put = (id, o) => {
    E.addPlayer(s, id, o.x, o.y)
    const p = s.players[id]
    for (const k of Object.keys(p.skills)) p.skills[k] = E.XP_TABLE[o.lvl ?? 90]
    for (const k in o.skills ?? {}) p.skills[k] = E.XP_TABLE[o.skills[k]]
    p.health = E.maxHealth(p); p.gold = 5000; p.look = 3
    ;(o.pack ?? []).forEach((it, i) => { p.inventory[i] = typeof it === 'string' ? { item: it, qty: 1 } : { item: it[0], qty: it[1] } })
    for (const k in o.worn ?? {}) p.equipment[k] = { item: o.worn[k], qty: 1 }
    p.lastInput = -99
    Object.assign(p, o.me ?? {})
  }
  put(ID, { x, y, pack, worn, lvl, skills, me: extra })
  others.forEach((o, i) => put(keys[i + 1].playerId, o))
  h.clearIntent(); h.settle(); h.enterNought(s, WATCHED, me, RUN, structuredClone)
  h.sayState()                 // the state goes in at the window's own door, prepared
  await nap(); h.hush(); takeMenu(); deeds.length = 0
}
const nap = () => new Promise((r) => setTimeout(r, 0))
export const st = () => h.noughtState(), P = () => st().players[ID]
export const has = (it, p = P()) => E.countItem(p.inventory, it)
// the menu a right press opens: a tile, or a slot of the pack
export function menu (t) { takeMenu(); if (typeof t === 'number') h.inv(String(t), true); else h.press(t[0], t[1], true); return takeMenu() ?? [] }
export const labels = (m) => m.map((o) => o.head ? '[' + o.head + ']' : (o.dim ? '~' : '') + (o.label ?? '?'))
export function pick (m, re) {
  const o = (m ?? []).find((q) => !q.head && re.test(q.label ?? ''))
  if (!o) throw new Error('no row ' + re + ' in ' + labels(m ?? []).join(' / '))
  takeMenu(); o.act(); return takeMenu() ?? []
}
export const choose = (t, ...rows) => rows.reduce(pick, menu(t))
// run the world's seconds until something is so
export async function run (n, pred) {
  for (let i = 0; i < n; i++) {
    h.noughtRun(); if (i % 5 === 4) fireTimers()
    await nap()
    if (pred && pred()) return true
  }
  return pred ? !!pred() : true
}
// somebody else in the world does something
export const other = (k, f) => h.inject(E.signInput({ worldId: E.worldId(st().genesis), playerId: keys[k].playerId,
  tick: st().tick, ...f }, keys[k].privateKey))
