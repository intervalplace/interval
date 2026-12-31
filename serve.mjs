#!/usr/bin/env node
// Interval serve v0.9: the browser bridge.
// Runs a solo world node + a WebSocket bridge + serves the reference
// graphical window. The browser is a pure layer-3 window: it receives
// state each tick and sends intents; the bridge signs them with the
// local identity (browser-side keys arrive with the light-client
// milestone: for localhost this custody model is honest).
//   usage: node serve.mjs [name]   then open http://localhost:8787

import fs from 'fs'
import { Worker } from 'node:worker_threads'
import { rulesHash } from './rules-hash.mjs'
import crypto from 'crypto'
import { makeBoard } from './board.mjs'
import http from 'http'
import { WebSocketServer } from 'ws'
import E from './engine.js'

// ---- WHAT A FOUNDING RECORD STILL SAYS IN AN OLDER DIALECT ----
//
// One rename so far, and the engine already records it: carriedFrom reads
// `p.health ?? p.hp` and notes that "every checkpoint written before the
// rename says hp". Add the next one here when it happens, and the records
// written today will still found a world in five years.
const CARRY_RENAMED = { hp: 'health' }

// ---- §5m: EIGHTEEN SKILLS BECAME NINE, AND A CITIZEN'S LIFE IS IN THEM ----
//
// SPEC.md carries this table itself, under "written as / read as", and says
// the old names are left standing in the prose "because rewriting them would
// falsify the record of what was decided and when". A founding record written
// before the merge is the same situation: the words are old and the life they
// describe is real. test/afterlife.test.mjs reads the table out of SPEC.md and
// refuses this one if the two ever disagree.
//
// THE EXPERIENCE IS ADDED UP, NOT PICKED FROM. Four skills merged into
// prowess, and a fighter who ground attack and strength and defence was doing
// one thing in this world's accounting. Keeping only the best of them throws
// away three quarters of that life. The curve makes adding them fair rather
// than generous, because it is logarithmic: four skills at level 70 come out
// at level 82, not 280, and the ceiling in §5k still applies when they play.
const SKILLS_MERGED = {
  woodcutting: 'woodcraft', firemaking: 'woodcraft', fletching: 'woodcraft',
  mining: 'earthcraft', smithing: 'earthcraft',
  fishing: 'shorecraft', cooking: 'shorecraft',
  farming: 'hearthcraft', brewing: 'hearthcraft',
  attack: 'prowess', strength: 'prowess', defence: 'prowess', hitpoints: 'prowess',
  prayer: 'mourning',
  ranged: 'marksmanship',
  magic: 'sorcery',
  exploration: 'wayfaring', hauling: 'wayfaring',
}

function carriedThroughRenames(list) {
  if (!Array.isArray(list) || !list.length) return list
  const said = []
  let out = list.map((r) => {
    if (!r || typeof r !== 'object') return r
    const o = { ...r }
    for (const [was, now] of Object.entries(CARRY_RENAMED)) {
      if (!(was in o)) continue
      if (o[now] === undefined) o[now] = o[was]
      delete o[was]
      if (!said.includes(was)) said.push(was)
    }
    return o
  })
  for (const was of said) {
    console.warn('  (a carried record still says `' + was + '`, which this world calls `'
      + CARRY_RENAMED[was] + '`: read across)')
  }
  // ---- and the skills, which are the part that matters ----
  const known = new Set(E.SKILLS)
  const merged = new Map()        // old name -> how many records carried it
  const lost = new Map()          // name -> total experience thrown away
  out = out.map((r) => {
    if (!r || !r.skills || typeof r.skills !== 'object') return r
    if (Object.keys(r.skills).every((k) => known.has(k))) return r
    const sk = {}
    for (const [name, xp] of Object.entries(r.skills)) {
      const n = Number.isFinite(xp) ? xp : 0
      if (known.has(name)) { sk[name] = (sk[name] ?? 0) + n; continue }
      const now = SKILLS_MERGED[name]
      if (now) {
        sk[now] = (sk[now] ?? 0) + n
        merged.set(name, (merged.get(name) ?? 0) + 1)
      } else {
        lost.set(name, (lost.get(name) ?? 0) + n)
      }
    }
    return { ...r, skills: sk }
  })
  // AND THE CEILING, WHICH IS THE CONSTITUTION'S OWN ANSWER ABOUT HOW MUCH A
  // CITIZEN MAY CARRY. §5k holds an unsworn citizen to level fifty in
  // everything and a sworn one to seventy outside their own trade, and
  // validateImports refuses anything over it at this very door. So summing
  // can put a fighter past what may cross, and the choice is to shed the
  // excess or to carry nobody. `xpCeiling` is asked rather than a number
  // written here, because it is the rule, and it already depends on whether
  // they swore and to what.
  const shed = new Map()
  out = out.map((r) => {
    if (!r || !r.skills) return r
    let cut = false
    const sk = { ...r.skills }
    for (const [name, xp] of Object.entries(sk)) {
      const ceil = E.xpCeiling({ calling: r.calling ?? undefined, skills: sk }, name)
      if (ceil !== Infinity && xp > ceil) {
        shed.set(name, (shed.get(name) ?? 0) + (xp - ceil))
        sk[name] = ceil
        cut = true
      }
    }
    return cut ? { ...r, skills: sk } : r
  })
  for (const [was, n] of merged) {
    console.warn('  (' + n + ' carried record(s) counted `' + was + '` experience into `'
      + SKILLS_MERGED[was] + '`: ' + E.SKILLS.length + ' skills now, and this world has no ' + was + ')')
  }
  for (const [name, xp] of shed) {
    console.warn('  (held `' + name + '` down to the ceiling in ' + xp
      + ' experience across the carried records: \u00a75k is what a citizen may hold,'
      + ' and an import over it does not cross at all)')
  }
  for (const [name, xp] of lost) {
    console.warn('  (dropped the skill `' + name + '` from the carried records, '
      + xp + ' experience in all: no skill of this world is named that and no'
      + ' merge accounts for it. If that is wrong, STOP and say so before anybody plays.)')
  }

  // ---- AND THE GOODS, WHICH ARE SMALLER THAN THEY WERE ----
  //
  // The pack is twelve slots and was twenty-eight, so a record written then
  // is simply too long: `malformed imported inventory`. carriedFrom already
  // answers this for the checkpoint door, by keeping the ITEMS and not the
  // empty slots, and this is that answer at the founding door.
  //
  // The same thing happens to a word the world has since retired: a vault of
  // something that is not an item any more, or a weapon that has become an
  // off-hand thing and no longer belongs in the hand. Each is named as it
  // goes, because a citizen opening their pack to find it lighter deserves
  // better than silence.
  const items = E.ITEMS instanceof Set ? E.ITEMS : new Set(Object.keys(E.ITEMS ?? {}))
  const goodSlot = (sl) => sl && typeof sl === 'object' && items.has(sl.item)
    && Number.isInteger(sl.qty) && sl.qty > 0
  const gone = new Map()        // item -> how many carried records lost it
  const handed = new Map()      // item -> how many came out of the hand into the pack
  const overfull = []           // pid -> how many slots would not fit
  out = out.map((r) => {
    if (!r || typeof r !== 'object') return r
    const o = { ...r }
    if (Array.isArray(o.inventory)) {
      const kept = []
      for (const sl of o.inventory) {
        if (sl === null || sl === undefined) continue       // an empty slot is not a good
        if (!goodSlot(sl)) { gone.set(sl?.item ?? '(malformed)', (gone.get(sl?.item ?? '(malformed)') ?? 0) + 1); continue }
        kept.push({ item: sl.item, qty: sl.qty })
      }
      if (kept.length > E.INV_SLOTS) {
        overfull.push(String(o.pid).slice(0, 8) + '\u2026 (' + (kept.length - E.INV_SLOTS) + ')')
        kept.length = E.INV_SLOTS
      }
      o.inventory = kept
    }
    if (o.vaults && typeof o.vaults === 'object') {
      const v = {}
      for (const [it, q] of Object.entries(o.vaults)) {
        if (!items.has(it) || !Number.isInteger(q) || q < 1) {
          gone.set(it, (gone.get(it) ?? 0) + 1); continue
        }
        v[it] = q
      }
      o.vaults = v
    }
    if (o.weapon && typeof o.weapon === 'object') {
      // It must still be a thing, and it must still belong in the hand. A
      // thing that has merely MOVED slot is not lost: a horn is an off-hand
      // thing now and was a weapon, and it is still the citizen's, so it goes
      // in the pack rather than out of the world.
      if (!goodSlot(o.weapon)) {
        gone.set(o.weapon.item ?? '(malformed weapon)', (gone.get(o.weapon.item ?? '(malformed weapon)') ?? 0) + 1)
        o.weapon = null
      } else if (E.slotOf(o.weapon.item) !== 'weapon') {
        const moved = o.weapon
        o.weapon = null
        if (Array.isArray(o.inventory) && o.inventory.length < E.INV_SLOTS) {
          o.inventory = [...o.inventory, moved]
          handed.set(moved.item, (handed.get(moved.item) ?? 0) + 1)
        } else {
          gone.set(moved.item, (gone.get(moved.item) ?? 0) + 1)
        }
      }
    }
    return o
  })
  for (const [it, n] of gone) {
    console.warn('  (took `' + it + '` out of ' + n + ' carried record(s): this world has no such thing,'
      + ' or no longer keeps it there)')
  }
  for (const [it, n] of handed) {
    console.warn('  (`' + it + '` is not held in the hand in this world, so it went into the pack'
      + ' in ' + n + ' carried record(s))')
  }
  if (overfull.length) {
    console.warn('  (the pack is ' + E.INV_SLOTS + ' slots and these carried more than fit, so the'
      + ' overflow was left behind: ' + overfull.slice(0, 8).join(', ')
      + (overfull.length > 8 ? ' and ' + (overfull.length - 8) + ' more' : '') + ')')
  }

  // Then whatever else this constitution has never heard of. The engine is
  // asked rather than copied, so there is no second list of field names here
  // to drift from the one that decides.
  for (let pass = 0; pass < 32; pass++) {
    const bad = E.validateImports(out)
    if (!bad) return out
    const m = /^import carries unknown field (.+)$/.exec(bad)
    if (!m) {
      // not a field this build has retired: a malformed record, which is a
      // different thing and is still refused, loudly, by the genesis check.
      console.error('FOUNDING: the carried citizens do not satisfy this constitution: ' + bad)
      return out
    }
    const field = m[1]
    let n = 0
    out = out.map((r) => {
      if (!r || !(field in r)) return r
      n++
      const o = { ...r }; delete o[field]; return o
    })
    console.warn('  (dropped `' + field + '` from ' + n + ' carried record(s):'
      + ' this constitution does not carry it)')
    if (!n) return out
  }
  return out
}
import { IntervalNode } from './node.mjs'
import { DEFAULT_STARTUP_VERIFY_RECENT_N } from './errors.mjs'
import { IntervalClient } from './sdk.mjs'
import { buildWorld, foundGenesis, roadDataOf, groundKindOf, biomeOf, waterOf, blockedOf, localesOf, darkTilesOf, seatsImports } from './worldgen-any.mjs'
import { readFounding, writeFounding } from './worldcache.mjs'
import { carry, provenance } from './crossing.mjs'
import { IncomingTree } from './incoming.mjs'
import { Archive, putAwayIn } from './archive.mjs'
import { zoneDeltas, worldDelta, zoneFull, zonesAround, makeTracker, ZONE } from './view.mjs'

// ---- the boot server: something to look at while the world is founded ----
//
// Founding is minutes of synchronous work on this thread, and the port used to
// be bound only at the end of it. A worker owns the port from here instead, so
// a browser gets a progress bar rather than ECONNREFUSED -- which is what a
// machine that does not exist looks like, and is why a window would fail over
// away from a node that was nearly ready.
//
// `bootSay` is a no-op once the world is up, so callers never have to ask
// whether the worker is still there.
let bootWorker = null
const BOOT_PORT = Number(process.env.INTERVAL_HTTP_PORT) || 8787
try {
  bootWorker = new Worker(new URL('./boot-server.mjs', import.meta.url), {
    workerData: { port: BOOT_PORT },
  })
  bootWorker.unref()   // it must never hold the process open
  bootWorker.on('message', (m) => {
    if (m?.type === 'error') {
      // Said once, plainly. A restart racing its own predecessor for the port
      // is the ordinary cause, and it is harmless: the world still founds.
      // NOT `_warn`: that is declared below this point, so reaching it here
      // would throw on the one path that exists to be harmless.
      console.warn('  (boot server stood down: ' + m.message + ')')
      bootWorker = null
    }
  })
  bootWorker.on('error', () => { bootWorker = null })
} catch (e) {
  // Not fatal, ever. A node that cannot show a progress bar still founds a
  // world; it just does it silently, the way it always used to.
  console.warn('  (no boot server: ' + e.message + ')')
}
// ---- every window the router promises must actually be on disk ----
//
// A missing window does not fail loudly. `sendFile` cannot find the file, logs
// one line nobody is watching, and answers 404 with `text/plain` -- and a
// browser handed text/plain at a URL ending `/mist` does not show an error,
// it SAVES A FILE CALLED mist.txt. The operator sees a download, the log says
// nothing they were reading, and every other window works, so the fault looks
// like it is in the one window rather than in the deploy.
//
// That is the whole failure mode: a file that did not ship, reported as a
// download. So the router's promises are checked once, at boot, against the
// disk, and anything missing is said plainly before anybody clicks it.
function verifyWindows () {
  const promised = []
  try {
    const src = fs.readFileSync(new URL('./serve.mjs', import.meta.url), 'utf8')
    // read the routes out of this file rather than keeping a second list:
    // a list maintained by hand is the thing that drifts and causes this
    for (const m of src.matchAll(/sendFile\('\.\/(window-[a-z0-9-]+\.html)'/g))
      if (!promised.includes(m[1])) promised.push(m[1])
  } catch { return }
  const missing = promised.filter((f) => {
    try { fs.accessSync(new URL('./' + f, import.meta.url)); return false } catch { return true }
  })
  if (missing.length === 0) return
  console.error('')
  console.error('  A WINDOW THIS NODE OFFERS IS NOT ON DISK:')
  for (const f of missing) console.error('    missing: ' + f)
  console.error('  Anybody choosing it will be handed a 404 as text/plain,')
  console.error('  which most browsers DOWNLOAD rather than display. Check the')
  console.error('  deploy: the file exists in the repository and did not ship.')
  console.error('')
}

function bootSay (stage, pct) {
  try { bootWorker?.postMessage({ type: 'progress', stage, pct }) } catch {}
}
// The worldgen stages already announce themselves on the console, and they are
// the only honest progress signal this process has -- so the reporter TAPS
// them rather than threading a callback through every generator. It is a tap,
// not a rewrite: the lines still print exactly as before.
// Worldgen reports through console.WARN, not log -- every stage line in the
// generators is a warn. Tapping only `log` produced a bar that sat at zero
// through the entire founding, which is the failure this exists to prevent
// wearing a progress bar.
const _log = console.log, _warn = console.warn
let _stagesSeen = 0
function _tap (line) {
  if (!line.startsWith('WORLDGEN') && !line.startsWith('FOUNDING')) return
  // Asymptotic, because the number of stages is not known ahead of time and a
  // bar that reaches 100% and then waits is worse than one that crawls.
  _stagesSeen++
  bootSay(line.replace(/^WORLDGEN:?\s*/, '').slice(0, 70),
    Math.round(92 * (1 - Math.exp(-_stagesSeen / 14))))
}
console.log = (...a) => { if (typeof a[0] === 'string') _tap(a[0]); _log(...a) }
console.warn = (...a) => { if (typeof a[0] === 'string') _tap(a[0]); _warn(...a) }


const SEED = 'solo-' + (process.env.INTERVAL_SEED || 'world')
// which country the next founding raises: INTERVAL_GEN=interval-expanse-v1
// for the meandering trails, seven settlements, and the great river.
// Only consulted at FOUNDING: a running world keeps the generator in
// its genesis forever, because the genesis is the world.
// SPEC §2l/§9d: new foundings use the FIFTH expanse. v5 keeps every acre of
// v4's land and changes only how much furniture stands on it -- half the
// landmarks, pulled toward the roads, with six named tracts that refuse them
// outright, so that a landmark is a landmark by contrast again.
const WORLD_GEN = process.env.INTERVAL_GEN || 'interval-expanse-v7'
// §0-i: the constitution is THREE documents, hashed in order.
const RULES_HASH = rulesHash(new URL('./', import.meta.url))
// §2n: and the engine names itself. `rulesHash` binds the constitution, which
// is prose ABOUT the rules; this binds the rules. A node running a different
// engine is running a different world, and without this it would not find out
// until somebody happened to exercise the difference -- which is the worst
// possible moment, because by then both sides have a history they believe in.
const ENGINE_HASH = E.declareEngine(fs.readFileSync(new URL('./engine.js', import.meta.url), 'utf8'))
// founding dimensions: 0 means 'the generator's own calibrated scale'
// (expanse 640x400 per SPEC §2l, classic 320x200 per §2j): override
// with INTERVAL_W / INTERVAL_H only when you know why
const WORLD_W = Number(process.env.INTERVAL_W) || 0
const WORLD_H = Number(process.env.INTERVAL_H) || 0
// ---- INTERVAL_DATA (v0.78): the world's MEMORY lives where deploys
// cannot reach it. Every wipe this world has suffered: the lost
// citizens, twice: traced to one cause: checkpoints and identities
// sat inside the deploy directory, and a fresh unpack starts soulless.
// Point INTERVAL_DATA at a persistent path (a volume, a home dir,
// anywhere the deploy does not touch) and the class of loss ends.
const DATA = (process.env.INTERVAL_DATA || '.').replace(/\/$/, '')

// §0: the founding cache. Keyed on genesis + generator bytes + engine bytes,
// loaded through the same validation a fresh build faces. INTERVAL_NO_CACHE=1
// makes every start recompute the world from scratch.
const foundingCache = {
  read: (g) => readFounding(g, { canonical: E.canonical, stateHash: E.stateHash, dataDir: DATA, log: (m) => console.log('  ' + m) }),
  write: (g, s) => writeFounding(g, s, { canonical: E.canonical, stateHash: E.stateHash, dataDir: DATA, log: (m) => console.log('  ' + m) }),
}
if (DATA === '.') console.warn('INTERVAL_DATA is unset: world memory lives INSIDE the deploy directory. A replaced deploy is a wiped world. Set INTERVAL_DATA to a persistent path.')
const WORLD_FILE = DATA + '/checkpoints/world.json'   // the founding record
const CP_FILE = DATA + '/checkpoints/web.json'        // the living state

// A BARE `identities` WAS MADE HERE AND NOTHING EVER USED IT. Every real
// path in this file is DATA + '/identities/...', so this line only ever made
// an empty directory beside wherever the pillar happened to be launched from
// -- which, when INTERVAL_DATA is unset, is the deploy directory, which is
// the repository.
//
// An empty directory is not a leak. It is a DECOY, and this project has
// already published one citizen's private key once: `unreal-key.json` sat on
// the public remote through many pushes with "THIS FILE IS THE CITIZEN" in
// its own note. A folder called `identities` sitting in the working tree is
// an invitation to write the next one into it.
fs.mkdirSync(DATA + '/checkpoints', { recursive: true })
fs.mkdirSync(DATA + '/identities', { recursive: true })

const P2P_PORT = Number(process.env.INTERVAL_P2P_PORT || 4600)

// ---- persistence across restarts and updates ----
// Same rules → resume the same world from checkpoint.
// Changed rules → found a NEW world whose genesis imports the citizens.
let AUDIO_WARNED = false
const announced = new Map() // peerId -> { addr, at }: the mesh directory
let GENESIS, migrated = 0
let _roadsCache = null   // /api/roads: the founded world's road tiles, computed once
let _seamsCache = null
let _groundCache = null  // /api/ground: every tile whose ground the world names
let _settleCache = null  // /api/settlements: the towns as the founder seated them
const saved = fs.existsSync(WORLD_FILE) ? JSON.parse(fs.readFileSync(WORLD_FILE)) : null
let savedCp = null
try { if (fs.existsSync(CP_FILE)) savedCp = JSON.parse(fs.readFileSync(CP_FILE)) } catch {}

// ---- the founding witness (fix brief Milestone 4, Phase 9) ----
// The pillar is a witness, not an authority: it proposes and attests to
// interval bundles like any other witness. Its witness key is a founding
// fact: listed in genesis, immutable for this world. Extra witnesses
// and the quorum can be set at founding via env:
//   INTERVAL_WITNESSES=pub1,pub2   INTERVAL_QUORUM=2
const WITNESS = E.loadOrCreateIdentity(fs, DATA + '/identities/witness-pillar.json')
const EXTRA_WITNESSES = (process.env.INTERVAL_WITNESSES || '').split(',').map(s => s.trim()).filter(s => /^[0-9a-f]{64}$/.test(s))

// ---- founding vs resuming (fix brief §2.4) ----
// Genesis is consensus identity and is IMMUTABLE after founding. We resume
// the same world only if the rules, the seed, and the clock all still fit.
// A long sleep no longer rebases anchorMs (that mutated the world's
// identity in place); it founds a NEW world: new anchor, new worldId,
// whose genesis imports the citizens.
// How long this world may go unattended before it is abandoned and refounded.
//
// It was 3000 ticks (30 min), chosen because replaying empty ticks costs real
// time. Measured on the Expanse that cost is about 68ms per tick, so catching
// up takes roughly a NINTH of however long the world was left: half an hour
// away is three minutes of replay, a whole day is under three hours. And
// catch-up checkpoints as it goes (node.mjs afterFinalize), so a long replay
// can be interrupted and resumed rather than started over.
//
// Against that: a crash leaves the newest checkpoint up to one interval stale,
// so at the old numbers a founder had about twenty minutes to notice a crash,
// diagnose it and fix it before the world refounded itself. That is not a
// window a person can be expected to hit, especially asleep. A world that
// claims permanence should not be lost because nobody was awake.
//
// The default is now a full day. Refounding is the last resort, not the
// timeout: it should mean "this world was abandoned", never "the founder was
// slow to wake up".
const REFOUND_GAP = Math.max(1, Number(process.env.INTERVAL_REFOUND_GAP) || 144000) // ticks (~24 h)
const cpTick = Number.isInteger(savedCp?.tick) ? savedCp.tick : 0
const cpValidFor = (g) => savedCp && savedCp.worldId === E.worldId(g)
  && E.canonical(savedCp.state?.genesis) === E.canonical(g)
  && E.stateHash(savedCp.state) === savedCp.stateHash
const gapOf = (g) => Math.floor((Date.now() - g.anchorMs) / E.TICK_MS) - cpTick

// IS THE SAVED WORLD STILL A WORLD THIS BUILD CAN READ?
//
// Everything else in `canResume` asks whether the saved world is the same
// world this node means to run. This asks something earlier: whether this
// build can read its founding record at all.
//
// A world founded before a constitutional field was renamed carries citizens
// written in the old word, and this build's validator refuses them. That is
// not a damaged file and not the wrong world: it is a world under rules this
// release no longer has, which is exactly what a refounding is for.
//
// It was not asked, so the node sailed past every check, decided to resume,
// announced a fourteen-minute replay, and then threw out of the middle of
// worldgen with a stack trace:
//
//     Error: refusing to build a world from an invalid genesis:
//            import carries unknown field hp
//
// AND THE SAVED GENESIS IS NOT REPAIRED. A world's id is the hash of its
// whole genesis, imported citizens included, so rewriting one word in it
// would hand back a DIFFERENT world wearing the same data: every signed
// input refused, every other node disagreeing, and nothing saying why. The
// old record is left exactly as it is and the world is founded again, which
// is the honest cost and the one the operator can see.
//
// Only the imports are checked here, not the whole genesis: validateGenesis
// builds the world to hash its geography, which takes seconds and is the
// work this is trying to decide whether to do.
const importsRefused = (g) => (Array.isArray(g?.imported) && g.imported.length)
  ? E.validateImports(g.imported) : null

const canResume = saved
  && !importsRefused(saved.genesis)
  && saved.genesis.rulesHash === RULES_HASH
  && saved.genesis.genesisSeed === SEED
  && (saved.genesis.worldGenerator ?? 'interval-classic-v1') === WORLD_GEN
  && Array.isArray(saved.genesis.witnesses)              // pre-witness worlds refound as witnessed ones
  && saved.genesis.witnesses.includes(WITNESS.playerId)  // our witness key must be a founding witness
  && (!savedCp || cpValidFor(saved.genesis))    // an alien/corrupt checkpoint is not this world
  && gapOf(saved.genesis) <= REFOUND_GAP

if (canResume) {
  GENESIS = saved.genesis
  const behind = gapOf(GENESIS)
  // v0.78: the idle-world replay must NEVER manufacture ticks the
  // witness already finalized: an empty replay across a finalized span
  // rewrites signed history with fabricated silence, and once it
  // checkpoints, the true ancestor is gone. If a frontier lies at or
  // ahead of the state, stand down: the agreement layer recovers those
  // ticks from certificates, and only the span PAST the frontier is
  // truly idle.
  let frontierAhead = false
  try {
    const wroot2 = DATA + '/witness-safety/' + E.worldId(GENESIS) + '/' + WITNESS.playerId
    const f2 = JSON.parse(fs.readFileSync(wroot2 + '/frontier.json', 'utf8'))
    const stTick = savedCp?.state?.tick ?? savedCp?.tick ?? -1
    if (Number.isInteger(f2?.tick) && f2.tick >= stTick && stTick >= 0) frontierAhead = true
  } catch { /* no frontier: nothing finalized, replay freely */ }
  if (behind > 600 && !frontierAhead) { // more than ~6 minutes of world time to make up
    const mins = Math.round(behind * E.TICK_MS / 60000)
    const eta = Math.round(behind * 68 / 1000) // ~68ms per empty tick, measured
    console.log('')
    console.log('This world was left for about ' + mins + ' minutes. Replaying those '
      + behind.toLocaleString() + ' intervals')
    console.log('will take roughly ' + (eta < 90 ? eta + ' seconds' : Math.round(eta / 60) + ' minutes')
      + '. Progress is checkpointed as it goes, so this')
    console.log('can be interrupted and resumed. The world is not stuck.')
    console.log('')
  }
} else {
  // Say WHY, here, before the founding record is overwritten by the new one.
  // A refound is not an error, but it ends a world's continuity, and the
  // evidence explaining it is destroyed by the very act of refounding. A node
  // that starts over in silence leaves nobody able to find out what happened.
  if (saved) {
    const why = []
    if (saved.genesis.engineHash !== undefined && saved.genesis.engineHash !== ENGINE_HASH)
      why.push('the engine changed (engine.js now hashes to ' + ENGINE_HASH.slice(0, 16)
        + '\u2026, the saved world was founded under ' + String(saved.genesis.engineHash).slice(0, 16) + '\u2026)')
    if (saved.genesis.rulesHash !== RULES_HASH)
      why.push('the constitution changed (SPEC.md now hashes to ' + RULES_HASH.slice(0, 16)
        + '\u2026, the saved world was founded under ' + String(saved.genesis.rulesHash).slice(0, 16) + '\u2026)')
    if (saved.genesis.genesisSeed !== SEED)
      why.push('the seed changed (' + saved.genesis.genesisSeed + ' -> ' + SEED
        + '; set INTERVAL_SEED to keep the old one)')
    if ((saved.genesis.worldGenerator ?? 'interval-classic-v1') !== WORLD_GEN)
      why.push('the generator changed (' + (saved.genesis.worldGenerator ?? 'interval-classic-v1')
        + ' -> ' + WORLD_GEN + '; set INTERVAL_GEN to keep the old one)')
    if (!Array.isArray(saved.genesis.witnesses))
      why.push('the saved world predates witnesses')
    else if (!saved.genesis.witnesses.includes(WITNESS.playerId))
      why.push('this node\u2019s witness key is not one the saved world named'
        + ' (identities/witness-pillar.json may have been lost or regenerated)')
    if (savedCp && !cpValidFor(saved.genesis))
      why.push('the checkpoint does not belong to the saved world, or is damaged')
    const impBad = importsRefused(saved.genesis)
    if (impBad)
      why.push('this build cannot read the saved world\u2019s founding record ('
        + impBad + '): a field was renamed since it was founded, and its id is'
        + ' the hash of that record, so it cannot be corrected in place')
    const g0 = gapOf(saved.genesis)
    if (g0 > REFOUND_GAP)
      why.push('nothing ran this world for ' + Math.round(g0 * E.TICK_MS / 60000)
        + ' minutes (the limit is ' + Math.round(REFOUND_GAP * E.TICK_MS / 60000) + ')')
    console.warn('')
    console.warn('REFOUNDING: the saved world ' + String(saved.worldId ?? '').slice(0, 12)
      + '\u2026 cannot be continued by this build.')
    for (const w of why) console.warn(' , ' + w)
    console.warn('  Citizens are imported into the new world; the tick count starts again.')
    console.warn('  The old world is not lost. Run the release it was founded under to continue it.')
    console.warn('')
  }
  GENESIS = foundGenesis(WORLD_GEN, SEED, RULES_HASH, Date.now(), WORLD_W, WORLD_H)
  console.warn('FOUNDING with generator: ' + WORLD_GEN
    + (WORLD_GEN === 'interval-classic-v1' ? '  (set INTERVAL_GEN=interval-expanse-v7 for the expanse)' : ''))
  // the founding witness set (Milestone 4): immutable for this world; a
  // different witness configuration is a different world (Phase 9)
  GENESIS.witnesses = [WITNESS.playerId, ...EXTRA_WITNESSES.filter(w => w !== WITNESS.playerId)]
  const nWit = GENESIS.witnesses.length
  // Byzantine Safety Upgrade: the constitution fixes an explicit fault
  // threshold f. Default to the maximum this witness set can tolerate,
  // floor((n-1)/3); the quorum is then the safe minimum 2f+1 unless an
  // explicit (larger, still valid) quorum is requested.
  GENESIS.byzantineTolerance = Number.isInteger(Number(process.env.INTERVAL_FAULT_TOLERANCE))
    ? Number(process.env.INTERVAL_FAULT_TOLERANCE):
    E.maxByzantine(nWit)
  const fWit = GENESIS.byzantineTolerance
  GENESIS.quorum = Math.max(E.minQuorumFor(nWit, fWit),
    Math.min(nWit, Number(process.env.INTERVAL_QUORUM) || 0))
  // The world is founded Byzantine-safe or not at all (n>=3f+1, q>=2f+1,
  // 2q-n>f): an unsafe configuration is refused at founding, not discovered
  // at forking.
  if (!E.byzantineSafe(nWit, GENESIS.quorum, fWit)) {
    console.error(`refusing to found a Byzantine-unsafe world: n=${nWit}, q=${GENESIS.quorum}, f=${fWit}, need n>=3f+1, q>=2f+1, 2q-n>f`)
    process.exit(1)
  }
  const old = savedCp?.state ?? (savedCp === null && saved && fs.existsSync(CP_FILE)
    ? (() => { try { return JSON.parse(fs.readFileSync(CP_FILE)).state } catch { return null } })() : null)
  if (old?.players) {
    // THE CROSSING (crossing.mjs). Who lived, and what they carry. It was
    // inline here for its whole life, which is why nothing could test the one
    // piece of code that runs at the moment a world ends and cannot be tried
    // again. It is exercised by test/afterlife.test.mjs now.
    // THE OLD FOUNDING GOES WITH IT, so `lived` can tell money somebody earned
    // from the purse every newcomer wakes with. Without it a citizen whose only
    // asset was gold did not cross at all (crossing.mjs, `lived`).
    // AND THE ONES IT HAD PUT AWAY. They are citizens of that world as much as
    // anybody still standing in it, and this is the last moment anyone will
    // look for them. A key present in both is taken as it stands.
    const away = old.genesis ? putAwayIn(DATA + '/archive', E.worldId(old.genesis), old) : { players: {}, sound: true }
    if (!away.sound) console.warn('  (the records kept here are not all of those that world had put away:'
      + ' carrying the ' + Object.keys(away.players).length + ' that are)')
    GENESIS.imported = carry({ ...away.players, ...old.players }, old.genesis)
    migrated = GENESIS.imported.length
    // provenance: the genesis commits to WHICH attested state carried them,
    // and only when that state really hashes to the hash being claimed. The
    // crossing is generous about who comes; the attestation is not.
    const from = provenance(savedCp)
    if (from) GENESIS.importedFrom = from
    else if (migrated) console.warn('  (carrying ' + migrated + ' citizen(s) from an UNATTESTED checkpoint:'
      + ' the new world records no provenance, because the saved state does not hash to the hash it carries)')
  } else if (Array.isArray(saved?.genesis?.imported) && saved.genesis.imported.length) {
    // the last world died YOUNG: it never lived to its first checkpoint,
    // so there is no living state to carry, but its FOUNDING carried
    // citizens, and founding data does not expire with the world that
    // held it. They pass through to this founding unchanged. (This is
    // how a citizen survives two refounds in one evening.)
    GENESIS.imported = saved.genesis.imported
    migrated = GENESIS.imported.length
    // the chain of provenance passes through unchanged: these citizens'
    // attested source is wherever the PREVIOUS founding said it was
    if (saved.genesis.importedFrom) GENESIS.importedFrom = saved.genesis.importedFrom
    console.warn('  (no checkpoint survived; carrying the ' + migrated
      + ' citizen(s) from the previous FOUNDING record instead)')
  }
  // A FOUNDING RECORD OUTLIVES THE WORDS IT WAS WRITTEN IN.
  //
  // A founding carries its citizens forward unchanged, deliberately: that is
  // how somebody survives two refoundings in one evening. But "unchanged"
  // means a record written by an older release arrives at a newer
  // constitution, and this project has renamed a field since. A citizen's
  // health was `hp` and is `health` now; engine.js says so itself, where
  // carriedFrom reads `p.health ?? p.hp` and notes that "every checkpoint
  // written before the rename says hp".
  //
  // That note covered the checkpoint door and not this one. So a node whose
  // checkpoint had expired, carrying 147 citizens out of a founding record
  // written before the rename, refused to start at all:
  //
  //     IntervalError: refusing to run on an invalid genesis:
  //                    import carries unknown field hp
  //
  // Not a world that founded badly: a world that would not found. The
  // citizens were in the file the whole time and the only thing wrong with
  // them was the spelling of one word.
  //
  // Translated here, at the door, rather than by widening what the
  // constitution accepts. The engine stays strict about the shape of an
  // import, which is what makes it something every node can agree on.
  //
  // AND THE ENGINE IS ASKED, NOT COPIED. `validateImports` is the engine's
  // own answer about what crosses; a second list of field names here would
  // be one more thing to drift. Anything this constitution does not carry is
  // named in the log and dropped, because the alternative is a world that
  // cannot be founded and 147 people who are not in it.
  // ABSENT, NOT UNDEFINED. A genesis is canonically encoded and the encoder
  // refuses `undefined` outright, so a founding that carried nobody must not
  // gain the key at all. Assigning the result unconditionally set it to
  // undefined and every world with no imports then failed to found with
  // "canonical: undefined is not encodable".
  if (GENESIS.imported?.length) GENESIS.imported = carriedThroughRenames(GENESIS.imported)

  // the operator's door: INTERVAL_IMPORT=path.json supplies a founding
  // import list by hand: for recovering citizens a lost checkpoint (or a
  // lost deploy) orphaned. Read only when nothing else carried anyone.
  if (!(GENESIS.imported?.length) && process.env.INTERVAL_IMPORT) {
    try {
      const hand = JSON.parse(fs.readFileSync(process.env.INTERVAL_IMPORT))
      if (Array.isArray(hand) && hand.length) {
        GENESIS.imported = carriedThroughRenames(hand)
        migrated = GENESIS.imported.length
        console.warn('  (INTERVAL_IMPORT: carrying ' + migrated + ' citizen(s) by the operator\u2019s hand)')
      }
    } catch (e) { console.error('INTERVAL_IMPORT unreadable: ' + e.message); process.exit(1) }
  }
  // FORENSICS: the founding names its sources, so the next mystery
  // explains itself in one log line instead of costing a day
  console.warn('FOUNDING sources: world.json ' + (saved ? 'present' : 'ABSENT')
    + ', checkpoint ' + (savedCp ? 'present (tick ' + savedCp.tick + ')':
      fs.existsSync(CP_FILE) ? 'present-but-unreadable' : 'ABSENT')
    + ', carrying ' + (GENESIS.imported?.length ?? 0) + ' citizen(s)')
  // AND THE COUNTRY MUST BE ABLE TO SEAT THEM. The first two expanses predate
  // seatImport: they would build a perfectly valid world with nobody in it and
  // report nothing, losing everyone at the one moment the world was trying to
  // save them. Refused here, before a line is written, rather than discovered
  // afterwards by a citizen who no longer exists.
  if (GENESIS.imported?.length && !seatsImports(WORLD_GEN)) {
    console.error('refusing to found: ' + WORLD_GEN + ' cannot seat imported citizens, and '
      + GENESIS.imported.length + ' are being carried. Found on a generator that seats them'
      + ' (INTERVAL_GEN), or the crossing loses every one of them silently.')
    process.exit(1)
  }
  // the checkpoint is ARCHIVED, never merely deleted: it may be the
  // last copy of somebody's life
  try {
    if (fs.existsSync(CP_FILE)) {
      const oldId = savedCp?.worldId ? String(savedCp.worldId).slice(0, 12) : 'unknown'
      fs.copyFileSync(CP_FILE, DATA + '/checkpoints/web-' + oldId + '-t' + (savedCp?.tick ?? 0) + '.json')
    }
  } catch {}
  fs.rmSync(CP_FILE, { force: true })
  if (saved?.genesis) { // the old founding record is history, not debris
    const keep = 'world-' + String(E.worldId(saved.genesis)).slice(0, 12) + '.json'
    try {
      fs.writeFileSync(DATA + '/checkpoints/' + keep, JSON.stringify({ genesis: saved.genesis }))
      // AND SAY WHERE IT WENT. Everything the crossing changes on the way
      // past is announced above: a field read across, experience counted into
      // a merged skill, a level held down to the ceiling, goods left behind.
      // Every one of those lines is somebody asking "and what did it say
      // BEFORE?", and the answer is this file. It was already being written
      // and was never mentioned, so the question cost a search of the disk.
      console.warn('  (the record these citizens were read from is kept, exactly as it was,'
        + ' at checkpoints/' + keep + ')')
    } catch (e) {
      console.error('  (COULD NOT keep the old founding record: ' + e.message
        + '. What the crossing changed cannot be checked against what it changed FROM.)')
    }
  }
  fs.writeFileSync(WORLD_FILE, JSON.stringify({ genesis: GENESIS }))
}

let node
// ---- §9b-iii: PATHS HOME, FOR A WORLD THAT CONTINUES ANOTHER ----
//
// A citizen of the world that stopped comes back by bringing their own record
// and a path against the root this founding inherited. Spending a leaf moves
// that root, so the first person home invalidates everybody else's kept path,
// and somebody has to be able to rebuild them. This pillar does, if it is
// given the leaves.
//
// The file is PUBLIC and holds no secrets: one id and one digest per citizen
// of the old world. A wrong path is refused by the root, so there is nothing
// here anybody could abuse by reading it, and nothing to protect by refusing
// to serve it. Cut it with `node incoming.mjs <checkpoint.json>`.
//
// If the file is missing, or builds a different root than this world's genesis
// names, the route below says so and serves nothing. A path that will be
// refused at the door is worse than no path, because whoever gets it is left
// wondering whether their citizen survived.
let homeTree = null, homeWhy = 'this world continues no other'
let homeSpent = -1           // how many had come home when this was last written

// WHO HAS COME HOME, WRITTEN DOWN. The leaves never change, so this list is the
// whole of the tree's mutable state: leaves plus this, and a service is back.
// Written whenever it grows, which is at most once an interval, and a list of
// ids is a few kilobytes at any population worth the name.
//
// Public, and uninteresting to forge: whoever reads it rebuilds the tree and
// checks the root, so a wrong list is refused rather than believed.
const SPENTFILE = () => DATA + '/incoming-spent.json'
function keepHomeSpent () {
  if (!homeTree) return
  const list = homeTree.spentList()
  if (list.length === homeSpent) return
  try {
    fs.writeFileSync(SPENTFILE(), JSON.stringify({
      v: 1,
      note: 'Citizens of the world this one continues who have already come home.',
      worldId: E.worldId(node.state.genesis),
      livingRoot: node.state.incomingRoot ?? null,
      spent: list,
    }, null, 1) + '\n')
    homeSpent = list.length
  } catch { /* the tree still works; only a restart pays for this */ }
}

function openHomeTree () {
  const from = node?.state?.genesis?.from
  if (!from) return
  const f = DATA + '/incoming-leaves.json'
  if (!fs.existsSync(f)) { homeWhy = 'nobody here holds the leaves of the world this one continues'; return }
  try {
    const raw = JSON.parse(fs.readFileSync(f, 'utf8'))
    const t = new IncomingTree(raw.leaves ?? [])
    if (t.root() !== from.livingRoot) {
      homeWhy = 'the leaves here build a different root than this founding names'
      return
    }
    // WHAT THIS NODE KNEW LAST TIME. The leaves are the world as it ended, so
    // the tree begins at the founding's root; every citizen who has come home
    // since has had their leaf spent, and from the root alone that is not
    // recoverable once there is more than one of them. So it is remembered
    // instead, and CHECKED on the way back in: `adopt` keeps a list only if it
    // rebuilds the root this world is actually holding.
    let ready = false
    try {
      if (fs.existsSync(SPENTFILE())) {
        const kept = JSON.parse(fs.readFileSync(SPENTFILE(), 'utf8'))
        ready = t.adopt(kept.spent ?? [], node.state)
      }
    } catch { /* an unreadable note is no note */ }
    // Nothing remembered, or it was one interval stale: `follow` closes a
    // single step, which is the ordinary case for a node that was just running.
    if (!ready) ready = t.follow(node.state)
    if (!ready) {
      homeWhy = 'this node does not know which citizens have already come home; '
        + 'asking the other nodes of this world'
      // Somebody already running a service can simply say, and what they say is
      // judged by the root rather than believed. Not awaited: the route says
      // honestly that it has nothing, and starts answering when this lands.
      borrowHomeSpent(t).catch(() => {})
      return
    }
    homeTree = t
    homeWhy = ''
    keepHomeSpent()
    console.log('[incoming] ' + t.size + ' citizens of ' + String(from.worldId).slice(0, 12)
      + '\u2026 may come home through this node')
  } catch (e) { homeWhy = 'the leaves could not be read: ' + (e.message ?? e) }
}

// Ask the other pillars of this world who has come home. Any of them will do and
// none of them is trusted: `adopt` rebuilds the tree with what they say and keeps
// it only if it reaches the root this world is holding. So this is not a trusted
// channel, it is a shortcut past arithmetic nobody can do alone.
async function borrowHomeSpent (t) {
  const peers = [...announced.values()].map((e) => e.window).filter(Boolean)
  for (const at of peers) {
    try {
      const r = await fetch(at.replace(/\/+$/, '') + '/api/incoming',
        { signal: AbortSignal.timeout(5000) })
      if (!r.ok) continue
      const j = await r.json()
      if (!t.adopt(j.spent ?? [], node.state)) continue
      homeTree = t
      homeWhy = ''
      keepHomeSpent()
      console.log('[incoming] ' + at + ' said who has come home and the root agrees: '
        + t.size + ' still to come')
      return
    } catch { /* next */ }
  }
  homeWhy = 'this node does not know which citizens have already come home, and no '
    + 'other node of this world could tell it'
}
// §5g-ii: how often the pillar volunteers the seal over the living. Matches
// the cadence the clients save their own proof at, in unreal-bridge.mjs.
const SEAL_EVERY = 600        // ten minutes of intervals
let noughtWorldJson = null   // §0: the founding state, built once, never changing
// A tag that changes when anything a window caches changes: the practice
// world's own id, plus the engine that builds it. Either moving is a different
// island, and a window must be told rather than left holding the old one.
let _noughtTag = null
function noughtTag() {
  if (_noughtTag) return _noughtTag
  const gid = E.worldId(E.noughtGenesisOf(node.state.genesis))
  const eng = crypto.createHash('sha256').update(fs.readFileSync(new URL('./engine.js', import.meta.url))).digest('hex')
  _noughtTag = gid.slice(0, 16) + '-' + eng.slice(0, 8)
  return _noughtTag
}
let noughtTerrain = null     // §0: the ground, packed once, never changing
// Evaluate the registered generator over the whole grid and pack it. Costs one
// pass at first request and nothing ever again, because a changed island is a
// different world (§9d).
function packTerrain (g) {
  // Ask the ENGINE, not the generator module: `terrainBlocked`/`onRoadAt` route
  // through the same registration the tick uses, so the table cannot disagree
  // with the world this node is actually running.
  const t = E.TERRAINS[g.worldGenerator]
  if (!t) throw new Error('this node has no generator registered for ' + g.worldGenerator)
  const w = g.worldW, h = g.worldH, n = w * h, bits = Math.ceil(n / 8)
  const blocked = Buffer.alloc(bits), road = Buffer.alloc(bits), country = Buffer.alloc(n)
  const names = []
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x
    if (t.blocked && t.blocked(g, x, y)) blocked[i >> 3] |= (1 << (i & 7))
    if (t.road && t.road(g, x, y)) road[i >> 3] |= (1 << (i & 7))
    const c = t.country ? t.country(g, x, y) : ''
    let k = names.indexOf(c); if (k < 0) { k = names.length; names.push(c) }
    country[i] = k
  }
  // §7k: the market square, by index. A citizen's stall may stand there and the
  // rules ask for it by name, so a window's own world has to be told where it is.
  const plaza = []
  if (t.ground) for (let i = 0; i < n; i++) if (t.ground(g, i % w, (i / w) | 0) === 'plaza') plaza.push(i)
  return {
    bin: Buffer.concat([blocked, road, country]),
    meta: { plaza, generator: g.worldGenerator, w, h, biomes: names,
            spawn: t.spawn ? t.spawn(g) : { x: w >> 1, y: h >> 1 },
            // the towns as the founder seated them, not as a window guesses
            settlements: t.settlements ? t.settlements(g) : null,
            // §6dj: THE HEIGHT OF THE LAND. Not decoration: this field routed
            // every road in the world, charging six for each unit a step climbs.
            elev: t.elevGrid ? t.elevGrid(g) : null,
            geographyHash: t.geographyHash ? t.geographyHash(g) : null },
  }
}
// §5g: the records of citizens long absent, beside the checkpoints they left.
const ARCHIVE = new Archive({ dir: DATA + '/archive', worldId: E.worldId(GENESIS), log: (m) => console.warn('[archive] ' + m) })
try {
  node = await new IntervalNode({ peerKeyFile: DATA + '/identities/peer-pillar.json',
    genesis: GENESIS, buildWorld, foundingCache, name: 'web', checkpointFile: CP_FILE,
    witnessKey: WITNESS,                      // the pillar proposes and attests
    archive: ARCHIVE,
    safetyDir: DATA + '/witness-safety',              // world-namespaced vote lock + frontier (rev5 §1)
    finalityBackend: process.env.INTERVAL_FINALITY_BACKEND || 'sqlite', // SQLite is the production default (final review §3); set 'flatfile' for the dev/compat backend
    // Every 200 ticks (2 min) rather than 1000 (10 min). A crash skips the
    // final write, so the newest checkpoint is up to one interval stale, and
    // that staleness is subtracted from however long the world may then be
    // left. Writing five times as often costs almost nothing (an atomic
    // rename of one JSON file) and narrows the loss to two minutes.
    checkpointInterval: Number(process.env.INTERVAL_CHECKPOINT_INTERVAL) || 200, // §1: checkpoints accelerate recovery; finality certs record every tick
    startupVerifyRecentN: process.env.INTERVAL_STARTUP_VERIFY_RECENT ? Number(process.env.INTERVAL_STARTUP_VERIFY_RECENT) : DEFAULT_STARTUP_VERIFY_RECENT_N, // §2: shared bounded default; env can override (Infinity = full audit)
    listen: `/ip4/0.0.0.0/tcp/${P2P_PORT}`,   // the pillar accepts peers
  }).start()
} catch (e) {
  if (e.code === 'ERR_WITNESS_LOCK_HELD') {
    console.error(`\n${e.message}\n\nAnother witness process is already operating this identity for this world. Stop it first, or run a different witness identity.`)
    process.exit(1)
  }
  throw e
}

console.log(`witnessed world ${node.worldId.slice(0, 12)}…, ${GENESIS.witnesses.length} witness(es), quorum ${GENESIS.quorum}, this witness ${WITNESS.playerId.slice(0, 12)}…`)
if (migrated) console.log(`world refounded (rules changed, clock lapsed, or checkpoint invalid): ${migrated} citizen(s) crossed into world ${node.worldId.slice(0, 12)}…`)
{
  const gap = node.scheduledTick - node.state.tick
  if (gap > 0) console.log(`catching up ${gap} ticks by certified proposal…`)
}
// every visitor is their own citizen: one identity per browser, keyed by a
// local ID the browser stores. The node custodies these keys (a friendly
// pillar); browser-held keys are the v1.0 light-client milestone.
function identityFor(uid) {
  const safe = String(uid).toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 40)
  if (!safe) return null
  return E.loadOrCreateIdentity(fs, DATA + '/identities/web-' + safe + '.json')
}

// ---- the readable world: JSON API (hiscores sites are just windows) ----
const lvl = E.levelForXp
// The board reads standing from the world and nothing else. It is given a
// lookup rather than the state itself, so it can be tested without a world and
// can never reach into one.
const board = makeBoard({
  // Keepers are citizen keys, named here and nowhere else. There is no
  // password: a keeper's instruction carries their signature exactly as their
  // words would, so this server holds no secret that could be stolen from it.
  moderators: (process.env.INTERVAL_BOARD_KEEPERS ?? '').split(',')
    .map(k => k.trim().toLowerCase()).filter(k => /^[0-9a-f]{64}$/.test(k)),
  lookup: (key) => {
    const p = node.state.players[key]
    if (!p) return null
    return { name: p.name ?? null, standing: E.standingOf(p), calling: E.callingOf(p) }
  },
})
// THE BOARD IS PASSED AROUND, NOT KEPT HERE. This pillar holds a copy like
// every other node, takes what peers hand it through the same checks as a
// post sent to its own door, and hands on whatever it accepts.
node.board = board
node.syncBoard().catch(() => {})

function hiscores() {
  return Object.entries(node.state.players).map(([pid, p]) => {
    const levels = Object.fromEntries(Object.entries(p.skills).map(([k, xp]) => [k, lvl(xp)]))
    // standing and calling come from the ENGINE, never recomputed on the page:
    // there is one definition of who a citizen is and it lives in the rules
    // called what the game calls them: the name they chose, or the one their
    // key gives them. A piece of a key is nobody's name.
    return { playerId: pid, name: E.callName(p, pid),
             levels, skillXp: { ...p.skills },
             calling: E.callingOf(p),
             // §5k: THE SWORN WORD, SEPARATE FROM THE COMPUTED ONE.
             // `callingOf` collapses two different facts into one string --
             // `CALLINGS.earthcraft` is 'smith' and so is `SWORN.smith`, so a
             // citizen who swore it and a citizen who merely has the most
             // experience there read identically. A calling is a thing a
             // citizen SAID and a page ranking callings must be able to tell
             // the difference, so the raw field travels beside the word.
             sworn: (typeof p.calling === 'string' ? p.calling : null),
             // §5x: WHETHER THE CRAFT ADMITTED THEM, and how many they raised.
             // A hundred alone is a journeyman; `raised` is the only number in
             // this world that measures a thing a citizen did FOR SOMEBODY
             // ELSE, and it is minted only by an apprentice finishing. It goes
             // out with the rest because a board that can rank it is the
             // natural home of the endgame §5x built.
             raised: p.raised ?? 0,
             grade: E.gradeOf ? E.gradeOf(node.state, { ...p, id: pid }) : null,
             sworn_by: p.sworn_by ? { calling: p.sworn_by.calling, at: p.sworn_by.at } : null,
             total: E.standingOf(p),
             // §7dk: THE UNAIDED HISCORE IS A FILTER, NOT A SECOND TABLE.
             //
             // These rankings are DERIVED -- every citizen, every skill, sorted
             // fresh from the state, nothing stored. So an unaided board is the
             // same board with one clause, at exactly the same shape and depth
             // and at no cost in state at all.
             //
             // That is the difference between a hiscore and a RECORD, and it is
             // worth being clear about. A level is in the state already, so it
             // can be ranked to any depth for ever. An elapsed band is not: the
             // interval a citizen crossed fifty is remembered, but what their
             // run TOOK exists only for the moment it is computed. That is why
             // the record boards keep three and these keep everybody.
             unaided: E.unaidedOf(p),   // §7dk: the engine's word, not the page's
             // §7dk: and the citizen's own fifty-to-ninety-nines, placed or
             // not. Eighteen at most, and they are what makes four friends
             // able to race each other without any of them being the fastest
             // on the island -- which is how most people will ever use this.
             bands: p.bands ? { ...p.bands } : undefined,
             // §7dm: the hardest rung ever worked, per skill. One comparison
             // settles "only the small net" for ever -- and half the genre is
             // free already, because a ten-hitpoint citizen and a one-defence
             // citizen read off `levels` with nothing stored at all.
             top: p.top ? { ...p.top } : undefined,
             xp: Object.values(p.skills).reduce((a, b) => a + b, 0) }
  }).sort((a, b) => b.total - a.total || b.xp - a.xp)
}

// §: `/quickstart` stood here and the page is gone. It told a reader what to do
// with their first hour -- walk to water, cook what you caught, fight something
// small -- which is the one thing this project says it will not do: the map page
// puts it as "the world is found rather than published", and the handbook says
// outright that it does not say what to do or how to get rich. The one rule on
// it that nobody could discover by playing, the wound and the wellspring, moved
// into the book before the page went.
const PAGES = { '/': 'index.html',
                '/manual': 'manual.html', '/standings': 'standings.html',
                '/board': 'board.html',
                '/windows': 'windows.html',
                '/map': 'map.html' }
const MIME = { html: 'text/html', css: 'text/css', js: 'text/javascript',
               png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp',
               svg: 'image/svg+xml', ico: 'image/x-icon',
               // the handbook, which the manual page links. It
               // was falling through to text/plain, so a browser rendered four
               // megabytes of PDF as characters instead of opening it.
               pdf: 'application/pdf' }

const server = http.createServer((req, res) => {
  const path = req.url.split('?')[0]
  const json = (obj) => { res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }); res.end(JSON.stringify(obj)) }
  try {
    if (path === '/api/genesis') return json({
      genesis: node.genesis, peerId: node.peerId(), p2pPort: P2P_PORT,
      note: 'run join.mjs against this URL to enter this world with your own node and keys',
    })

    // THE WORLD'S AFTERLIFE. A world stops when quorum is permanently gone,
    // and the only continuation is a successor world whose genesis `imported`
    // carries the citizens from the last certified checkpoint (CONSENSUS.md
    // §9). That path is already automatic above: point a node at a checkpoint
    // whose world it cannot resume and it seats every citizen who lived.
    //
    // But it needs the checkpoint, and until this endpoint existed the only
    // copy was on the founder's disk. A world meant to outlive the people
    // running it cannot keep its own continuation in one place. Served raw and
    // unmodified so anyone can rehash it and check `stateHash` themselves.
    // §5g-ii: A CITIZEN'S OWN PROOF OF THEMSELVES.
    //
    // A desktop player's bridge writes this beside their key every ten
    // minutes. A browser player has no filesystem, so they cannot build it:
    // the path is a walk over every living citizen and the window holds no
    // such tree. The node does, so it serves it.
    //
    // WHAT MAKES THIS SAFE TO BE SERVED BY SOMEBODY ELSE. The bundle proves
    // itself. The record folds through the path to a root the world's own
    // certificate covers, so a node that served a doctored one would be caught
    // by the holder the moment they checked it, and the window does check. It
    // is evidence, not a favour.
    //
    // It is PUBLIC, like the boards, and deliberately so: a citizen's skills,
    // name and calling are on every nameplate and hiscore already. The one
    // thing it never contains is a private key, which the world has never held.
    if (path === '/api/proof') {
      // The handler splits the path off by hand (line above), so the query
      // is read the same way rather than by introducing a URL object here.
      const q = new URLSearchParams(req.url.split('?')[1] ?? '')
      const pid = q.get('pid') ?? ''
      const who = node.state?.players?.[pid]
      if (!/^[0-9a-f]{64}$/.test(pid) || !who) {
        res.writeHead(404, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' })
        return res.end(JSON.stringify({ error: 'no such living citizen' }))
      }
      const root = node.state.livingRoot ?? (E.livingRootOf ? E.livingRootOf(node.state) : null)
      const proofPath = E.livingPathOf ? E.livingPathOf(node.state, pid) : null
      if (!root || !proofPath) {
        res.writeHead(503, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' })
        return res.end(JSON.stringify({ error: 'this world keeps no root over the living' }))
      }
      // NEVER SERVED UNCHECKED. A proof that does not fold is worse than none,
      // because whoever keeps it believes they are safe.
      if (E.provesLiving && !E.provesLiving(root, pid, who, proofPath)) {
        res.writeHead(500, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' })
        return res.end(JSON.stringify({ error: 'the proof did not fold; refusing to serve it' }))
      }
      // §5g-ii: and the seal, which is the half a citizen cannot compute for
      // themselves. Without it the file says "this record folds to root R",
      // which is true of any root they like. With it, it says the witnesses of
      // this founding put their names to R at this interval.
      const seal = node.seal && node.seal.tick === node.state.tick
        && node.seal.livingRoot === root ? node.seal : null
      return json({
        v: 1,
        note: 'THIS IS YOUR CITIZEN, PROVED. Keep it. It cannot be edited: the '
          + 'world certified the root this folds to.',
        worldId: E.worldId(node.state.genesis),
        tick: node.state.tick,
        livingRoot: root,
        playerId: pid,
        record: who,
        path: proofPath,
        seal,
        genesis: node.state.genesis,
      })
    }

    if (path === '/api/home') {
      const q = new URLSearchParams(req.url.split('?')[1] ?? '')
      const pid = q.get('pid') ?? ''
      if (!/^[0-9a-f]{64}$/.test(pid)) {
        res.writeHead(400, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' })
        return res.end(JSON.stringify({ error: 'name a citizen' }))
      }
      if (!homeTree) {
        res.writeHead(503, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' })
        return res.end(JSON.stringify({ error: homeWhy }))
      }
      const home = homeTree.path(pid)
      if (!home) {
        res.writeHead(404, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' })
        return res.end(JSON.stringify({ error: 'no such citizen in the world this one continues, '
          + 'or they have already come home' }))
      }
      return json({
        v: 1,
        note: 'The way home. File a `restore` carrying your own record and this '
          + 'path. The path goes stale the moment anybody else comes home, so '
          + 'ask again rather than keeping it; the record is the part worth keeping.',
        worldId: E.worldId(node.state.genesis),
        from: node.state.genesis.from,
        livingRoot: node.state.incomingRoot ?? node.state.genesis.from.livingRoot,
        playerId: pid,
        path: home,
      })
    }

    if (path === '/api/archive') {
      // §5g: the record of one citizen who was put away and the path that
      // proves it, which is what they sign to come back. Without `pid`, who is
      // put away, for a node of this world that was not here when it happened.
      const [code, body] = ARCHIVE.page(node.state, new URLSearchParams(req.url.split('?')[1] ?? '').get('pid'))
      if (code === 200) return json(body)
      res.writeHead(code, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' })
      return res.end(JSON.stringify(body))
    }

    if (path === '/api/incoming') {
      // §9b-iii: who has already come home. One node asks another when it
      // cannot work this out alone, which is any node that starts after more
      // than one citizen has returned: from the root by itself the spent set is
      // only recoverable a single step at a time.
      //
      // NOT A TRUSTED CHANNEL. Whoever asks rebuilds the tree with this and
      // keeps it only if it reaches the root their own world is holding, so a
      // hostile list, a stale list and an honest one are told apart by one hash
      // comparison. That is why it can be served to anybody at all.
      if (!node?.state?.genesis?.from) {
        res.writeHead(404, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' })
        return res.end(JSON.stringify({ error: 'this world continues no other' }))
      }
      if (!homeTree) {
        res.writeHead(503, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' })
        return res.end(JSON.stringify({ error: homeWhy }))
      }
      return json({
        v: 1,
        worldId: E.worldId(node.state.genesis),
        from: node.state.genesis.from,
        livingRoot: node.state.incomingRoot ?? null,
        spent: homeTree.spentList(),
        waiting: homeTree.size,
        note: 'Rebuild the tree with this and check the root before you believe it.',
      })
    }

    if (path === '/api/successor') {
      // §9b-iii: WHERE DID THE WORLD GO?
      //
      // Everything else about succession assumes a citizen already knows which
      // world continues theirs. Nothing told them, and that was the largest
      // hole left in the claim: a line nobody can find is a line nobody
      // inherits.
      //
      // So a node answers one question: do you know of a world that continues
      // this one? Two ways it can know, and it says which:
      //
      //   `self`  this node IS running such a world, and hands over its own
      //           founding and the handover beside it, if there was one.
      //   `told`  somebody left a note here (`successor.json`) naming one.
      //           A node relays it without vouching for it.
      //
      // NEITHER IS TRUSTED, and that is what makes it safe to ask strangers.
      // The answer is checked by whoever asked, against the founding their own
      // kept file carries: `protocol.mjs:eligible` demands the same rules, the
      // same engine, the same island, no backdating, and either a month of
      // silence or a quorum of the old world's own witnesses. A node that
      // lies sends a citizen nowhere, because the citizen's client refuses
      // it. The worst a liar achieves is wasting a request.
      const q = new URLSearchParams(req.url.split('?')[1] ?? '')
      const of = q.get('of') ?? ''
      if (!/^[0-9a-f]{64}$/.test(of)) {
        res.writeHead(400, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' })
        return res.end(JSON.stringify({ error: 'name the world you are looking for' }))
      }
      const mine = node?.state?.genesis
      if (mine?.from?.worldId === of) {
        let handover = null
        try {
          const hf = DATA + '/handover.json'
          if (fs.existsSync(hf)) handover = JSON.parse(fs.readFileSync(hf, 'utf8'))
        } catch { /* a note that cannot be read is no note */ }
        return json({
          v: 1, how: 'self', of,
          worldId: E.worldId(mine),
          genesis: mine,
          handover: Array.isArray(handover) ? handover : handover?.signatures ?? null,
          // NO ADDRESS OF ITS OWN HERE. Whoever asked this question already
          // holds the address they asked it at, and a self-reported one could
          // only be a lie or a mistake. A relayed note (`told`) names an
          // address because that is the whole content of a note.
          note: 'This world continues the one you named. Check it against the '
            + 'founding your own file carries before you believe it.',
        })
      }
      // a note left here by somebody who knew
      try {
        const nf = DATA + '/successor.json'
        if (fs.existsSync(nf)) {
          const told = JSON.parse(fs.readFileSync(nf, 'utf8'))
          if (told?.of === of) return json({ v: 1, how: 'told', ...told,
            note: 'Somebody left this note here. This node does not vouch for it.' })
        }
      } catch { /* likewise */ }
      res.writeHead(404, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' })
      return res.end(JSON.stringify({ error: 'this node knows of no world continuing that one' }))
    }

    if (path === '/api/handover') {
      // §9b-iii: the graceful ending, if there was one. A quorum of the
      // PREDECESSOR's witnesses signing this world's id, which is what lets a
      // successor be founded without waiting out the month of silence.
      //
      // Served from a file rather than from the genesis, and it cannot be in
      // the genesis: a handover signs the worldId, and the worldId is the hash
      // of the genesis, so putting it inside would be circular. It is checked
      // by whoever reads it, against the founding their own file carries, so
      // this node is only a courier.
      const f = DATA + '/handover.json'
      if (!fs.existsSync(f)) {
        res.writeHead(404, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' })
        return res.end(JSON.stringify({ error: 'no handover here: this world was not handed the line' }))
      }
      try { return json(JSON.parse(fs.readFileSync(f, 'utf8'))) }
      catch (e) {
        res.writeHead(500, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' })
        return res.end(JSON.stringify({ error: 'the handover here could not be read: ' + (e.message ?? e) }))
      }
    }

    if (path === '/api/checkpoint') {
      if (!fs.existsSync(CP_FILE)) {
        res.writeHead(404, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' })
        return res.end(JSON.stringify({ error: 'no checkpoint saved yet' }))
      }
      res.writeHead(200, {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Content-Length': fs.statSync(CP_FILE).size,
      })
      return fs.createReadStream(CP_FILE).pipe(res)
    }

    // THE ROADS THIS WORLD ACTUALLY HAS. Computed once here, from the founded
    // genesis, by the same router that laid them -- so every window draws the
    // real network (ring, passes, bridges) instead of guessing. Cached: roads
    // never change for a given founding.
    // THE TOWNS, AS THE FOUNDER SEATED THEM. A window cannot import a
    // generator, so it has always re-derived the town seats from a simplified
    // copy of the seater -- and a copy drifts. It drifted by up to ten tiles
    // under v6, and under v7 by twenty-seven, which is a whole town: a citizen
    // stood in Anchor's market square on grass, because the window had paved
    // somewhere else.
    //
    // The pillar already computes this for the practice world's terrain
    // packet. Serve it to the living one too. Told beats derived.
    if (path === '/api/settlements') {
      if (!_settleCache) {
        try { _settleCache = { settlements: packTerrain(node.state.genesis).meta.settlements ?? [] } }
        catch (e) { _settleCache = { settlements: [], error: e.message } }
      }
      return json(_settleCache)
    }
    // §7ec: THE GROUND, TOLD RATHER THAN GUESSED.
    //
    // Every window carries its own copy of the island's surfaces, and every
    // copy had drifted: measured tile by tile against the generator, the flat
    // window drew different ground from the one a citizen walks on in FIFTEEN
    // THOUSAND places. Not one floor tile was drawn anywhere on the island;
    // the chalk ways of the Downs, the peat ways of the Moor, the causey over
    // the fen and the beaches were all the bare country.
    //
    // The copies cannot be kept right by hand. `/api/settlements` and
    // `/api/roads` already exist because exactly this happened to the town
    // seats and the road network, and the answer was to be told. This is the
    // same answer applied to the whole surface, which ends the class.
    //
    // Run-length encoded by row, because ground comes in runs: 15,759 named
    // tiles, 94KB of JSON, 13KB gzipped, fetched once per world. A tile this
    // does not name has no named ground and the window may draw its biome.
    // §7ek: WHERE THE SEAMS ARE, because a Schelling point nobody can find is
    // not a Schelling point.
    //
    // The island carries ONE cluster per tier on purpose: the generator's own
    // margin says "this island already carries two or three clusters per tier
    // rather than the one a Schelling point wants. It cannot afford five."
    // That is the design and it is right. What it needs to work is for the
    // cluster to be KNOWN: an anvil is found because it is in a town, and a
    // copse of six trees in a forest of two thousand decorative ones is found
    // by walking the whole forest, which is what happened.
    //
    // So the chart is told. This adds no resource and moves none; it says
    // where the ones that exist are standing, which is the thing everybody
    // who wants logs has to agree on before they can meet at them.
    if (path === '/api/seams') {
      if (!_seamsCache) {
        const GATHERABLE = new Set(['tree', 'oak-tree', 'ironbark-tree', 'heartwood-tree',
          'gallows-oak', 'rock', 'iron-rock', 'coal-rock', 'gold-rock', 'quick-rock',
          'mother-lode', 'fishing-spot', 'eel-spot', 'deep-fish-spot', 'gibbet-shoal',
          'salt-pan', 'muck-heap', 'brimstone-vent', 'rockfall', 'grove-plot'])
        const out = []
        for (const n of Object.values(node.state?.nodes ?? {}))
          if (GATHERABLE.has(n.type)) out.push([n.type, n.x, n.y])
        _seamsCache = { seams: out }
      }
      return json(_seamsCache)
    }
    if (path === '/api/ground') {
      if (!_groundCache) {
        try {
          const gg = node.genesis
          const kindAt = groundKindOf(gg)
          const rows = []
          for (let y = 0; y < gg.worldH; y++) {
            const runs = []
            let cur = null, start = 0
            for (let x = 0; x <= gg.worldW; x++) {
              const k = x < gg.worldW ? kindAt(x, y) : null
              if (k !== cur) {
                if (cur !== null) runs.push([start, x - start, cur])
                cur = k; start = x
              }
            }
            if (runs.length) rows.push([y, runs])
          }
          // and the countries, in the same shape and the same fetch: 6KB
          // gzipped, and the window had them wrong on three land tiles in five
          // §7ek: and the water, in the same shape and the same fetch. See the
          // note beside waterOf: a window that cannot see water cannot offer
          // the one deed that asks for it.
          const wetAt = waterOf(gg)
          const wRows = []
          for (let y = 0; y < gg.worldH; y++) {
            const runs = []
            let cur = false, start = 0
            for (let x = 0; x <= gg.worldW; x++) {
              const k = x < gg.worldW ? wetAt(x, y) : false
              if (k !== cur) {
                if (cur) runs.push([start, x - start])
                cur = k; start = x
              }
            }
            if (runs.length) wRows.push([y, runs])
          }
          // §7ek: and what cannot be walked on. The window's own idea of a
          // blocked tile is NODES and nothing else, so it planned paths into
          // ridges and cliffs and the engine refused each step in silence.
          const wallAt = blockedOf(gg)
          const bl = []
          for (let y = 0; y < gg.worldH; y++) {
            const runs = []
            let cur = false, start = 0
            for (let x = 0; x <= gg.worldW; x++) {
              const k = x < gg.worldW ? wallAt(x, y) : false
              if (k !== cur) { if (cur) runs.push([start, x - start]); cur = k; start = x }
            }
            if (runs.length) bl.push([y, runs])
          }
          const biomeAt = biomeOf(gg)
          const bRows = []
          for (let y = 0; y < gg.worldH; y++) {
            const runs = []
            let cur = null, start = 0
            for (let x = 0; x <= gg.worldW; x++) {
              const k = x < gg.worldW ? biomeAt(x, y) : null
              if (k !== cur) {
                if (cur !== null) runs.push([start, x - start, cur])
                cur = k; start = x
              }
            }
            if (runs.length) bRows.push([y, runs])
          }
          _groundCache = { w: gg.worldW, h: gg.worldH, rows, biomes: bRows,
            // §7dq-iv: and where it is dark, so a window draws by the light a
            // citizen carries rather than guessing which places are caves
            locales: localesOf(gg), dark: darkTilesOf(gg), water: wRows, blocked: bl }
        } catch (e) { _groundCache = { w: 0, h: 0, rows: [], error: e.message } }
      }
      return json(_groundCache)
    }
    if (path === '/api/roads') {
      if (!_roadsCache) { try { _roadsCache = roadDataOf(node.genesis) } catch (e) { _roadsCache = { tiles: [], bridges: [], bends: [], error: e.message } } }
      return json(_roadsCache)
    }
    // §0: the SAME endpoint the boot server answered, so a page that polled
    // through the founding does not have to notice the handover. It 404'd
    // before, and the boot page only recovered because a failed fetch happens
    // to trigger its reload -- correct by accident is not correct.
    if (path === '/api/status') return json({
      booting: false, stage: 'ready', pct: 100,
      live: { tick: node.state.tick, worldId: node.worldId },
    })
    if (path === '/api/world') return json({
      tick: node.state.tick, finalizedTick: node.finalizedTick, scheduledTick: node.scheduledTick,
      worldId: node.worldId, witnesses: GENESIS.witnesses.length, quorum: GENESIS.quorum,
      // a window can tell "still coming up" from "gone" (§0)
      ready: noughtWorldJson !== null,
      halted: node.agreement?.halted ?? false,
      awake: Object.values(node.state.players).filter(p => E.isAwake(p, node.state.tick)).length,
      players: Object.keys(node.state.players).length,
      mobs: Object.values(node.state.mobs).filter(m => m.health > 0).length })
    if (path === '/api/announce' && req.method === 'POST') {
      // a peer announces its LISTENING port; we pair it with the address
      // we OBSERVED it calling from. Self-reported IPs lie; sockets do not.
      let body = ''
      req.on('data', (c) => { body += c })
      req.on('end', () => {
        try {
          const { peerId, port, http } = JSON.parse(body)
          if (!/^12D3Koo[1-9A-HJ-NP-Za-km-z]+$/.test(peerId ?? '') || !Number.isInteger(port)) { res.writeHead(400); res.end(); return }
          // A multiaddr is for NODES. A browser cannot dial one, so a window
          // that lost its pillar had nowhere to go even though this directory
          // was full of live peers of the same world. A pillar may therefore
          // also announce the public HTTP address it serves windows on.
          //
          // Optional, and validated rather than trusted: an http(s) origin with
          // no path, no credentials, no query. This list is handed to browsers,
          // so a peer that could write an arbitrary string here could point
          // every window at anything. The window checks worldId on arrival too;
          // this is the first of the two gates, not the only one.
          // behind nginx the socket says 127.0.0.1 about everyone: honor the
          // forwarded header first, or the directory fills with loopback ghosts
          const fwd = (req.headers['x-forwarded-for'] ?? '').split(',')[0].trim()
          const ip = (fwd || req.socket.remoteAddress || '').replace(/^::ffff:/, '')
          const fam = ip.includes(':') ? 'ip6' : 'ip4'
          let window = null
          if (typeof http === 'string' && http.length <= 200) {
            try {
              const u = new URL(http)
              if ((u.protocol === 'https:' || u.protocol === 'http:')
                  && !u.username && !u.password && u.pathname === '/' && !u.search) window = u.origin
            } catch { /* not a URL: recorded without one */ }
          }
          announced.set(peerId, { addr: '/' + fam + '/' + ip + '/tcp/' + port + '/p2p/' + peerId, window, at: Date.now() })
          res.writeHead(200, { 'Content-Type': 'application/json' })
          res.end(JSON.stringify({ ok: true, recorded: announced.get(peerId).addr }))
        } catch { res.writeHead(400); res.end() }
      })
      return
    }
    if (path === '/api/peers') {
      // the mesh directory (v2): ANNOUNCED addresses only. Connection
      // remoteAddrs were ephemeral outbound ports: dialing one is knocking
      // on the hole someone drilled outward. Announcements are doors.
      const fresh = Date.now() - 5 * 60 * 1000
      for (const [id2, e2] of announced) if (e2.at < fresh) announced.delete(id2)
      // `peers` is for nodes and `windows` is for browsers. A window caches the
      // second list, so after ONE successful connection a citizen knows every
      // pillar of this world and never depends on the one that served the page.
      return json({
        peers: [...announced.values()].map(e2 => e2.addr),
        windows: [...announced.values()].map(e2 => e2.window).filter(Boolean),
        count: announced.size,
      })
    }
    // ---- the board: coordination that does not belong inside the world ----
    // Public chat is for what is happening now, where you are standing. This
    // is for what is happening later, to someone who is not here. It has no
    // accounts because the world already gave everyone an identity: a post is
    // signed with the same key that swings an axe, and the node checks the
    // signature against the same public key the hiscores rank.
    //
    // Spam is answered by the only thing this world has that cannot be forged
    // in bulk: TIME. Posting requires a standing, which is minutes of real
    // work per identity, and there is a flat daily allowance above it. Flat,
    // not scaled: a newcomer with a question needs the board more than a
    // master does, and rationing speech by rank is how a forum becomes a
    // hierarchy.
    if (path === '/api/board') {
      if (req.method === 'GET') {
        // a post keeps the name its writer had chosen when they wrote it, and
        // one from somebody who had not chosen yet is signed as the game calls them
        return json({ posts: board.latest().map((p) => ({ ...p,
                        name: p.name ?? E.callName(node.state.players[p.key], p.key) })),
                      minStanding: board.config.minStanding, perDay: board.config.perDay,
                      keepers: board.config.moderators })
      }
      if (req.method === 'POST') {
        let body = ''
        req.on('data', (c) => { body += c; if (body.length > 65536) req.destroy() })
        req.on('end', async () => {
          try {
            const post = JSON.parse(body)
            const verdict = await board.accept(post)
            if (verdict.ok && verdict.record) node.publishBoard(verdict.record)
            if (verdict.ok) { res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }); res.end(JSON.stringify({ ok: true })) }
            else { res.writeHead(verdict.code ?? 400, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }); res.end(JSON.stringify({ error: verdict.why })) }
          } catch (e) {
            res.writeHead(400, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' })
            res.end(JSON.stringify({ error: 'that was not a post' }))
          }
        })
        return
      }
    }
    if (path === '/api/board/moderate' && req.method === 'POST') {
      let body = ''
      req.on('data', (c) => { body += c; if (body.length > 8192) req.destroy() })
      req.on('end', async () => {
        try {
          const verdict = await board.moderate(JSON.parse(body))
          if (verdict.ok && verdict.record) node.publishBoard(verdict.record)
          if (verdict.ok) { res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }); res.end(JSON.stringify({ ok: true })) }
          else { res.writeHead(verdict.code ?? 400, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }); res.end(JSON.stringify({ error: verdict.why })) }
        } catch {
          res.writeHead(400, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' })
          res.end(JSON.stringify({ error: 'that was not an instruction' }))
        }
      })
      return
    }
    if (path === '/api/races') {
      // One row per skill: a race that is over names its winner forever, and a
      // race still running names whoever is closest and how far they have come.
      const firsts = node.state.firsts ?? {}
      const nameOf = (pid) => E.callName(node.state.players[pid], pid)
      // §9b-iv: and whether the winner won it HERE or carried it in. The
      // genesis is the only thing that knows, and it is the thing that cannot
      // be edited: an import either listed that race at the founding or it did
      // not, and the worldId commits to which.
      const carriedIn = new Map()
      for (const imp of node.state.genesis?.imported ?? [])
        for (const sk of imp.firstToMaster ?? []) carriedIn.set(sk, imp.pid)
      const races = E.SKILLS.map((sk) => {
        const wonBy = firsts['master:' + sk]
        if (wonBy) {
          const row = { skill: sk, settled: true, name: nameOf(wonBy), playerId: wonBy }
          if (carriedIn.get(sk) === wonBy) row.carriedIn = true
          return row
        }
        let bestPid = null, bestXp = -1
        for (const [pid, p] of Object.entries(node.state.players)) {
          const xp = p.skills[sk] ?? 0
          if (xp > bestXp) { bestXp = xp; bestPid = pid }
        }
        if (!bestPid || bestXp <= 0) return { skill: sk, settled: false, name: null }
        const level = lvl(bestXp)
        // §7f: MASTERY IS ONE HUNDRED, and this measured against ninety-nine.
        //
        // §4b says it plainly and the engine exports it: `MASTERY = 100`. The
        // board took XP_TABLE[99], so a citizen standing at ninety-nine was
        // shown as 100% of the way and nothing left to go, when they are 89%
        // of the way with 376,436 still to climb. The comment beside it said
        // "mastery: 13,034,431", which is not XP_TABLE[99] either: it was
        // wrong about the number it was already using.
        //
        // Asked of the engine now, so it cannot be wrong twice.
        const atMastery = E.XP_TABLE[E.MASTERY]
        const toGo = Math.max(0, atMastery - bestXp)
        // §7f: AND SOMEBODY CAN ARRIVE ALREADY HOLDING IT.
        //
        // `master:<skill>` is claimed on CROSSING mastery, so a citizen
        // carried into a refounded world at a hundred arrives above the line
        // and never crosses it. The world is right to record nobody: nobody
        // did it HERE. But the board then showed the race as unclaimed with
        // that citizen at 100% and nothing to go, for ever, which reads as a
        // race that broke rather than one that was never run.
        //
        // Said plainly instead. A race somebody walked into already won is
        // not a race anybody can run, and the board should say which it is.
        if (bestXp >= atMastery) {
          return { skill: sk, settled: false, carried: true, name: nameOf(bestPid),
                   playerId: bestPid, level, xp: bestXp, toGo: 0, pct: 100 }
        }
        return { skill: sk, settled: false, name: nameOf(bestPid), playerId: bestPid,
                 level, xp: bestXp, toGo,
                 pct: Math.max(0, Math.min(100, Math.round((bestXp / atMastery) * 100))) }
      })
      return json({ tick: node.state.tick, worldId: node.worldId, races })
    }
    if (path === '/api/firsts') {
      // The world already remembers these forever (engine claimFirst): they are
      // hashed into state like everything else. They were simply never shown.
      return json({
        tick: node.state.tick,
        worldId: node.worldId,
        firsts: Object.entries(node.state.firsts ?? {}).map(([key, pid]) => ({
          key, playerId: pid, name: E.callName(node.state.players[pid], pid),
        })),
      })
    }
    if (path === '/api/hiscores') return json({ tick: node.state.tick, players: hiscores() })
    // §7dk: the record boards. Three deep, both kinds, every skill -- the whole
    // table is 108 entries however many citizens ever live here, so it is
    // served whole and a page can do what it likes with it.
    if (path === '/api/records') return json({ tick: node.state.tick, records: node.state.records ?? {} })
    if (path.startsWith('/api/player/')) {
      const q = decodeURIComponent(path.slice(12)).toLowerCase()
      const hit = Object.entries(node.state.players).find(([pid, p]) => p.name === q || pid === q)
      if (!hit) { res.writeHead(404, { 'Content-Type': 'application/json' }); return res.end('{"error":"no such citizen"}') }
      return json({ playerId: hit[0], ...hit[1] })
    }
    const NC = { 'Cache-Control': 'no-store, no-cache, must-revalidate', 'Pragma': 'no-cache' } // stale windows caused ghost bugs; iOS honors no-cache loosely, so we say it THREE ways
    // Read the file BEFORE the headers go out. It used to be the other way
    // round: writeHead(200), then readFileSync, so one missing file threw with
    // the response already begun, and the catch below then died trying to send
    // a 500 that could no longer be sent. A single absent asset took the whole
    // node down and the log named the error handler instead of the cause.
    const sendFile = (rel, type) => {
      let buf
      try { buf = fs.readFileSync(new URL(rel, import.meta.url)) }
      catch {
        console.warn('[web] missing file for ' + path + ': ' + rel)
        res.writeHead(404, { 'Content-Type': 'text/plain' })
        return res.end('nothing here')
      }
      res.writeHead(200, { 'Content-Type': type, ...NC })
      return res.end(buf)
    }
    // §0: NOUGHT. A window that wants to run the island itself needs two
    // things and no more: the engine's own source, and the world as the
    // founding made it.
    //
    // Both are pure functions of the genesis this node already holds, so
    // neither is a secret, neither can be personalised, and both are the same
    // bytes from every honest pillar -- which is what makes them checkable.
    // Nothing served here is ever sent back: a resident's Nought is computed
    // in their window and dies there.
    if (path === '/engine.js') return sendFile('./engine.js', 'text/javascript')
    // §0: THE ENGINE'S OWN DEPENDENCIES, served so a window can resolve them.
    //
    // engine.js requires '@noble/ed25519' and '@noble/hashes/sha2.js'. A browser
    // has no node resolution and this project has no bundler, so a bare
    // specifier is simply unresolvable there -- which is exactly how the first
    // run failed: "Importing a module script failed."
    //
    // These are served under one path so their RELATIVE imports keep working
    // (sha2.js reaches for ./_md.js, ./_u64.js and ./utils.js), and the shim
    // maps the bare names onto these URLs. Nothing is rewritten and nothing is
    // bundled: they are the same files this node runs.
    if (path.startsWith('/vendor/')) {
      const leaf = path.slice('/vendor/'.length)
      if (!/^[a-z0-9_.-]+\.js$/i.test(leaf)) { res.writeHead(404, NC); return res.end('no') }
      const VENDOR = {
        'noble-ed25519.js': './node_modules/@noble/ed25519/index.js',
        'sha2.js': './node_modules/@noble/hashes/sha2.js',
        '_md.js': './node_modules/@noble/hashes/_md.js',
        '_u64.js': './node_modules/@noble/hashes/_u64.js',
        'utils.js': './node_modules/@noble/hashes/utils.js',
      }
      if (!VENDOR[leaf]) { res.writeHead(404, NC); return res.end('no') }
      return sendFile(VENDOR[leaf], 'text/javascript')
    }
    if (path === '/engine-browser.mjs') return sendFile('./engine-browser.mjs', 'text/javascript')
    if (path === '/nought-run.mjs') return sendFile('./nought-run.mjs', 'text/javascript')
    // §7dv/§7dw: the dial. A window imports it; a window that cannot simply
    // has no clock, which is why the import is wrapped rather than assumed.
    if (path === '/dial.mjs') return sendFile('./dial.mjs', 'text/javascript')
    // The windows stopped carrying their own copy of the geography: the deep
    // and photo windows IMPORT the one mirror, so the pillar must serve it as
    // JavaScript. A module served as anything else is refused silently, which
    // is a window that does not start and a world that looks like it will not
    // answer. sky.mjs rides along for the same reason.
    if (path === '/terrain-mirror.mjs') return sendFile('./terrain-mirror.mjs', 'text/javascript')
    if (path === '/sky.mjs') return sendFile('./sky.mjs', 'text/javascript')
    // §0: THE GROUND ITSELF, packed. The engine fails closed without a
    // registered generator, and a window cannot import one, so it is served
    // the generator's ANSWERS instead: blocked and road as bitmaps, country as
    // a byte, evaluated once over a grid that can never change.
    if (path === '/nought/terrain.bin' || path === '/nought/terrain.json') {
      if (!noughtTerrain) {
        try { noughtTerrain = packTerrain(node.state.genesis) }
        catch (e) { res.writeHead(503, NC); return res.end('cannot pack the ground: ' + e.message) }
      }
      // REVALIDATE, DO NOT PIN.
      //
      // These were served `immutable, max-age=31536000` on the reasoning that a
      // founding cannot change. The founding cannot; what this node BUILDS from
      // it can, and did -- the day the practice world stopped seating imported
      // citizens, every window that had already fetched it went on loading the
      // populated one from disk cache, for a year, with no way to notice.
      //
      // An ETag makes revalidation a 304 and costs nothing, and correctness is
      // worth more than a cache hit on forty kilobytes.
      // Any origin may read it: the site's window is served from a static host
      // and asks a node for the practice island, as it asks for everything else.
      const immutable = { 'Cache-Control': 'no-cache', 'ETag': '"' + noughtTag() + '"', 'Access-Control-Allow-Origin': '*' }
      if (path.endsWith('.json')) {
        res.writeHead(200, { 'Content-Type': 'application/json', ...immutable })
        return res.end(JSON.stringify(noughtTerrain.meta))
      }
      res.writeHead(200, { 'Content-Type': 'application/octet-stream', ...immutable })
      return res.end(noughtTerrain.bin)
    }
    if (path === '/nought/world.json') {
      res.setHeader('Cache-Control', 'no-cache')
      res.setHeader('ETag', '"' + noughtTag() + '"')
      // Computed once and cached: it cannot change, because a changed world is
      // a different world (§9d).
      if (!noughtWorldJson) {
        // Startup did not manage it. Do NOT build here: this handler runs on
        // the same thread as the tick, and a minute of blocking is worse for
        // everyone than a minute of one window watching from outside.
        res.writeHead(503, NC)
        return res.end('the practice island is not built on this node')
      }
      // headers already set above: no-cache + ETag, so a founding that changes
      // reaches every window instead of sitting in a year-long disk cache.
      res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' })
      return res.end(noughtWorldJson)
    }
    // /play is the doorway: a window is a choice, and the choice is shown.
    // The old paths keep working, since links live longer than layouts.
    // §: AND `/play` PLAYS. It used to serve the chooser, so the word PLAY in
    // the nav opened a page listing six renderers and asked you to pick one
    // before you had seen the island -- a decision with nothing behind it. The
    // homepage's door was moved off the chooser and the nav was left behind,
    // which made the site disagree with itself about what the first click does.
    //
    // There are two doors and they are both on the homepage: play here, or
    // download the window that draws it properly. The chooser is neither; it
    // is an argument, and it still stands at `/windows`.
    if (path === '/play' || path === '/play/flat' || path === '/window-web') return sendFile('./window-web.html', 'text/html')
    if (path === '/play/deep' || path === '/deluxe') return sendFile('./window-3d.html', 'text/html')
    if (path === '/play/mist' || path === '/mist') return sendFile('./window-mist.html', 'text/html')
    if (path === '/play/hill' || path === '/hill') return sendFile('./window-hill.html', 'text/html')
    if (path === '/play/writ' || path === '/writ') return sendFile('./window-writ.html', 'text/html')
    if (path === '/play/photo' || path === '/photo') return sendFile('./window-photo.html', 'text/html')
    if (path === '/play/holo' || path === '/holo') return sendFile('./window-holo.html', 'text/html')
    if (path === '/play/lantern' || path === '/lantern' || path === '/diablo')
      return sendFile('./window-diablo.html', 'text/html')
    // Music, if the world has any. Nothing here ships with a tune: a node with
    // an empty audio/ directory simply plays nothing, and the windows fall
    // silent without complaint. Drop files in and they are found.
    if (path.startsWith('/audio/')) {
      const f = path.slice(7).replace(/[^A-Za-z0-9._-]/g, '')
      const AUDIO_MIME = { mp3: 'audio/mpeg', ogg: 'audio/ogg', m4a: 'audio/mp4',
                           wav: 'audio/wav', opus: 'audio/opus', flac: 'audio/flac' }
      const ext = f.split('.').pop().toLowerCase()
      if (!AUDIO_MIME[ext]) { res.writeHead(404); return res.end('nothing here') }
      let buf
      try { buf = fs.readFileSync(new URL('./audio/' + f, import.meta.url)) }
      catch { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('no such piece') }
      // music is large and never changes: let it cache, unlike the windows.
      // And it must speak RANGE: iOS Safari's media stack probes with
      // byte-ranges and refuses players that answer a whole file to a
      // partial question, which is a door with music behind it and
      // silence in front.
      const range = req.headers.range
      const base = { 'Content-Type': AUDIO_MIME[ext], 'Cache-Control': 'public, max-age=86400',
        'Accept-Ranges': 'bytes' }
      if (range) {
        const m2 = /bytes=(\d*)-(\d*)/.exec(range)
        let a2 = m2 && m2[1] !== '' ? parseInt(m2[1], 10) : 0
        let b2 = m2 && m2[2] !== '' ? Math.min(parseInt(m2[2], 10), buf.length - 1) : buf.length - 1
        if (a2 > b2 || a2 >= buf.length) {
          res.writeHead(416, { 'Content-Range': 'bytes */' + buf.length }); return res.end()
        }
        res.writeHead(206, { ...base, 'Content-Range': 'bytes ' + a2 + '-' + b2 + '/' + buf.length,
          'Content-Length': b2 - a2 + 1 })
        return res.end(buf.subarray(a2, b2 + 1))
      }
      res.writeHead(200, { ...base, 'Content-Length': buf.length })
      return res.end(buf)
    }
    // what music this node actually has, so a window need not guess at names
    // §6dj: THE TABLES, SERVED, SO NO WINDOW HAS TO KEEP A COPY.
    //
    // window-mist had a hand-copied forge table and twenty of its fifty-eight
    // costs had drifted from the engine's: it offered recipes that could not be
    // made and hid ones that could, and named two ingredients (`steel-ingot`)
    // that do not exist. A copy of another file's constants, kept by hand in a
    // third file, is a copy, and copies drift. The engine already exports all
    // of this; the only thing missing was a door.
    if (path === '/api/tables') {
      // a Set does not survive JSON, so the tools become lists
      const tools = {}
      for (const [sk, set] of Object.entries(E.GATHER_TOOLS || {})) tools[sk] = [...set]
      return json({
        specVersion: E.SPEC_VERSION, tickMs: E.TICK_MS, vigilTicks: E.VIGIL_TICKS,
        invSlots: E.INV_SLOTS, skills: E.SKILLS, equipSlots: E.EQUIP_SLOTS,
        recipes: E.RECIPES, prices: E.PRICES, weapons: E.WEAPONS,
        smithReqs: E.SMITH_REQS, wieldReqs: E.WIELD_REQS, mobs: E.MOB_STATS,
        // §7f-viii: A SET DOES NOT SURVIVE JSON, AND FIVE OF THESE WERE SETS.
        //
        // `JSON.stringify(new Set(['a']))` is `{}`. So `items`, `equippable`,
        // `stackable` and `twoHanded` went down the wire as empty objects --
        // served, fetched, and worth nothing -- and a window that took them
        // would have ended up knowing that NOTHING is equippable. The note at
        // the top of this handler said "a Set does not survive JSON, so the
        // tools become lists" and then did it for the tools alone.
        //
        // `smelted` was right only by accident: it appeared TWICE in this
        // object, as a Set and then as a list, and the second one won.
        smelted: [...(E.SMELTED || [])],
        items: [...(E.ITEMS || [])], equippable: [...(E.EQUIPPABLE || [])],
        stackable: [...(E.STACKABLE || [])], twoHanded: [...(E.TWO_HANDED || [])],
        armour: E.ARMOUR, nodeTypes: E.NODE_TYPES,
        // §7ep-iii: THE CROSSING'S OWN RULES, so a window can say why a boat
        // refused it. `sail` has eight ways to be refused and the window knew
        // none of them: it announced "the boat takes you across" and the
        // pillar threw the deed away in silence.
        ferryPair: E.FERRY_PAIR, listsFerry: E.LISTS_FERRY,
        sailAfterBlow: E.SAIL_AFTER_BLOW,
        // §7f-ix: and the words a landmark may be, so a window can be held to
        // the whole list rather than to whatever the island happened to grow
        landmarkKinds: [...(E.LANDMARK_KINDS || [])],
        // §7ek: and which of them will take a name cut into it
        gravable: [...(E.GRAVABLE || [])],
        keeperKinds: E.KEEPER_KINDS, stalls: E.STALL_SELLS,
        // §the callings: which trades a skill opens, what they are called, the
        // level they want, and the ceiling. A window may not invent a calling.
        // §5k-iii: `callings` went with the table. It was the nine generic
        // craft words, which no citizen can be called any more; `sworn` is
        // what a page wants and always was.
        sworn: E.SWORN, swearLevel: E.SWEAR_LEVEL, mastery: E.MASTERY,
        // §7ek: and the travel the oath wants, which is not a level and so had
        // nowhere else to be read from
        swearCountries: E.SWEAR_COUNTRIES,
        // §5k: what a citizen may not become. Unsworn nothing passes the first;
        // sworn, your own trade has no ceiling and every other stops at the second.
        capUnsworn: E.CAP_UNSWORN, capOther: E.CAP_OTHER,
        // §5m: how many a master may take on at once, and how long a forgotten
        // apprenticeship stands before it lapses
        apprenticeSlots: E.APPRENTICE_SLOTS, apprenticeLapse: E.APPRENTICE_LAPSE,
        // §5o: where the tail past a hundred buys another apprentice
        apprenticeMilestones: E.APPRENTICE_MILESTONES,
        // §5k: what a mastery is worth in the pack
        masterYield: E.MASTER_YIELD, gatherCalling: E.GATHER_CALLING,
        // §6dj: what a seam wants of you, and what it gives back
        nodeGate: E.NODE_GATE, nodeYield: E.NODE_YIELD, gatherTools: tools,
        // §7ek: what a stall costs to raise. A window that guesses offers the
        // option to citizens who cannot take it and hides it from the ones who
        // can; see the note beside the export.
        marketPlanks: E.MARKET_PLANKS, marketOre: E.MARKET_ORE, marketOwned: E.MARKET_OWNED,
        marketStock: E.MARKET_STOCK, marketDecay: E.MARKET_DECAY,
        // §7q: and what the Millbrook bar takes. The window asked for a LOG,
        // which the toll stopped taking when the sawpit arrived and a deck
        // became sawn boards, so it refused a citizen carrying exactly what
        // the engine wanted and sent them to the Greenwood for a thing that
        // would not open the bar.
        tollPlanks: E.TOLL_PLANKS,
        // §6ao: WHICH TOOL EACH GROUND WANTS IN THE HAND. A tool-gated
        // founding refuses a gather with nothing wielded, in silence, and
        // the window had no idea: it said "you swing your pickaxe at it" to
        // a citizen holding no pickaxe and then nothing happened, for ever.
        // Sets are sent as ARRAYS: JSON.stringify(new Set()) is {}, and four
        // tables have already arrived empty that way.
        gatherTools: Object.fromEntries(Object.entries(E.GATHER_TOOLS)
          .map(([sk, set]) => [sk, [...set]])),
        nodeSkill: Object.fromEntries(Object.entries(E.NODE_YIELD)
          .map(([t, y]) => [t, y.skill]).filter(([, sk]) => sk)),
        // §7ek: the three deferred works. See the note beside the exports.
        grovePlantLevel: E.GROVE_PLANT_LEVEL, groveSpecies: E.GROVE_SPECIES,
        bucksAt: E.BUCKS_AT, buckFill: E.BUCK_FILL_TICKS, buckSpoils: E.BUCK_SPOILS_AFTER,
        smokeTicks: E.SMOKE_TICKS, smokeWindow: E.SMOKE_WINDOW,
        xpTable: E.XP_TABLE, mastery: E.MASTERY
      })
    }
    if (path === '/api/audio') {
      let names = []
      try { names = fs.readdirSync(new URL('./audio/', import.meta.url))
        .filter(n => /\.(mp3|ogg|m4a|wav|opus|flac)$/i.test(n) && !/^sfx-/.test(n)) } catch {}   // effects are not music
      // A large uncompressed file is a minute of silence at the door on mobile
      // data, for music whose whole purpose is to be playing already. Say so
      // once, at startup, rather than letting visitors discover it.
      if (!AUDIO_WARNED) {
        AUDIO_WARNED = true
        for (const n of names) {
          try {
            const mb = fs.statSync(new URL('./audio/' + n, import.meta.url)).size / 1048576
            if (mb > 6) console.warn('[web] audio/' + n + ' is ' + mb.toFixed(0)
              + 'MB. Visitors download it before they hear anything: see audio/convert.sh')
          } catch {}
        }
      }
      return json({ tracks: names })
    }
    if (path.startsWith('/site/')) {
      const f = path.slice(6).replace(/[^a-z0-9.-]/g, '')
      const ext = f.split('.').pop()
      return sendFile('./site/' + f, MIME[ext] ?? 'text/plain')
    }
    // ---- THE DOWNLOAD IS GONE ----
    //
    // `/download` offered a macOS build of the Unreal window, which was never
    // finished and will not be. The browser window is the one kept up, so an
    // old link to the download, or to the file itself, is sent there rather
    // than to a page about a client nobody should fetch.
    if (path === '/download' || path.startsWith('/download/')) {
      res.writeHead(302, { Location: '/play/flat' })
      return res.end()
    }
    // the standings were called the hiscores once, and old links say so
    if (path === '/hiscores') {
      res.writeHead(301, { Location: '/standings' + (req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '') })
      return res.end()
    }
    if (PAGES[path]) return sendFile('./site/' + PAGES[path], 'text/html')
    { // root assets: the chart of Tallyholm and its kin live in ./site
      const am = /^\/([a-z0-9_-]+)\.(png|jpg|webp|svg|ico|css|js)$/.exec(path)
      if (am) return sendFile('./site/' + am[1] + '.' + am[2], MIME[am[2]])
    }
    res.writeHead(404, { 'Content-Type': 'text/plain' }); res.end('nothing here')
  } catch (e) {
    // A handler that has already begun its response cannot be given a 500, and
    // trying was itself the crash. Report, close what is open, stay alive: a
    // world should not fall over because one request went wrong.
    console.error('[web] request failed: ' + (e?.stack ?? e))
    if (res.headersSent) { try { res.end() } catch {} return }
    try { res.writeHead(500, { 'Content-Type': 'text/plain' }); res.end('error') } catch {}
  }
})
const wss = new WebSocketServer({ server })
const sockets = new Map() // ws -> IntervalClient (per-visitor identity)

// ---- delta fan-out bookkeeping (see node.onTick) ----
// A patch is only meaningful to a socket that already holds the world it
// patches, so `patched` is the set that has had its snapshot. `needsSnapshot`
// is the resync request: set on demand by the client, and on any socket we had
// to skip, since a skipped interval leaves a hole a later delta cannot fill.
const patched = new Set()
const needsSnapshot = new Set()
const watching = new Map()   // ws -> Set of zone keys it currently holds
const HOLDS_ALL = { has: () => true }   // what a fresh snapshot leaves behind
const tracker = makeTracker()
// pre-built framing, so the per-socket cost is a concat of buffers that
// already exist rather than a JSON.stringify per socket
const P_OPEN = Buffer.from('{"type":"patch","d":[')
const P_SEP = Buffer.from(',')
const P_CLOSE = Buffer.from(']}')

wss.on('connection', (ws) => {
  sockets.set(ws, null)
  ws.on('close', () => { sockets.delete(ws); patched.delete(ws); needsSnapshot.delete(ws); watching.delete(ws) })
  ws.on('message', (buf) => {
    try { handle(ws, buf) } catch (err) { console.error('ws action error:', err.message) }
  })
})

function handle(ws, buf) {
  // A window that has lost its place -- reconnected, backgrounded, or found a
  // gap in the tick sequence -- asks for a fresh snapshot rather than trying
  // to patch a world it no longer holds.
  try {
    const peek = JSON.parse(buf)
    if (peek && peek.type === 'resync') { needsSnapshot.add(ws); return }
  } catch {}

    let m; try { m = JSON.parse(buf) } catch { return }
    if (m.type === 'adopt') {
      // browser-held keys (v1.0): the pillar holds NOTHING for this citizen.
      // It merely relays inputs the browser signed; the engine judges them.
      if (!/^[0-9a-f]{64}$/.test(m.pub ?? '')) return
      sockets.set(ws, { external: true, playerId: m.pub })
      ws.send(JSON.stringify({ type: 'hello', playerId: m.pub, external: true }))
      return
    }
    // §0: NOUGHT PRESENCE. Residents each compute their own private island, so
    // nothing about them is consensus and nothing here is judged: this relays
    // a position to whoever else is standing on the same geography, and that
    // is all it does.
    //
    // It exists because a practice world nobody else is ever in is a lonelier
    // thing than the one it is practice for, and because the point of Nought
    // was never solitude -- it was the island, with the people who are also
    // about to arrive on it.
    //
    // A resident may lie about where they are standing. This is permitted and
    // uninteresting: nothing in Nought is scarce, contested or recorded, so
    // there is no claim a liar could profit from.
    if (m.type === 'nought') {
      const p = m.at
      if (!p || !/^[0-9a-f]{64}$/.test(p.id ?? '') ) return
      if (!Number.isFinite(p.x) || !Number.isFinite(p.y)) return
      const out = JSON.stringify({ type: 'nought', at: { id: p.id, x: p.x | 0, y: p.y | 0, look: p.look | 0 } })
      for (const other of sockets.keys()) {
        if (other !== ws && other.readyState === 1) { try { other.send(out) } catch {} }
      }
      return
    }
    if (m.type === 'rawsay') {
      const ext = sockets.get(ws)
      if (!ext?.external || m.msg?.playerId !== ext.playerId) return
      node.publishSignedChat(m.msg).catch(() => {})
      return
    }
    if (m.type === 'raw') {
      const ext = sockets.get(ws)
      if (!ext?.external) return
      const inp = m.input
      if (!inp || inp.playerId !== ext.playerId || typeof inp.sig !== 'string') return
      // TELL THE CLIENT WHY.
      //
      // A refusal used to be observable only as `p.lastInput` failing to
      // advance -- which is indistinguishable from the client never having
      // sent anything. Diagnosing a refused move meant inferring it, and the
      // wrong inference is available and tempting: a client that cannot tell
      // a transient collision from real terrain will conclude the map is
      // wrong and stop trusting its own routing.
      //
      // That matters more than it sounds because of the tick window. An input
      // is stamped for the tick AFTER the frame it was planned from, and mobs
      // wander every tick, so a legitimate move can be refused through
      // nobody's fault -- measured at 671 such windows in 600 ticks with 49
      // goblins in an open field. Those are transient and a client should
      // simply try again. Terrain is permanent and it should not.
      //
      // This is out of band and non-consensus, like chat (§9c): the world
      // does not record that anyone was refused, and no state hash moves.
      // Honest clients get to see their own errors; a hostile one learns
      // nothing it could not learn by trying.
      node.submitInput(inp).catch((e) => {
        const why = String(e?.message ?? e).slice(0, 120)
        console.error('input refused (' + (inp.type ?? '?') + ' from '
          + String(inp.playerId).slice(0, 8) + '): ' + why)
        try {
          if (ws.readyState === 1 && (ws.bufferedAmount ?? 0) < 2 * 1024 * 1024)
            ws.send(JSON.stringify({ type: 'refused', of: inp.type ?? '?', tick: inp.tick ?? null, why }))
        } catch {}
      })
      return
    }
    if (m.type === 'auth') {
      const id = identityFor(m.uid)
      if (!id) return
      sockets.set(ws, new IntervalClient({ node, identity: id }))
      ws.send(JSON.stringify({ type: 'hello', playerId: id.playerId }))
      return
    }
    if (m.type !== 'act') return
    const client = sockets.get(ws)
    if (!client || client.external) return // externals speak only in signatures
    const a = m.action
    // one input per tick, exactly as the constitution demands
    if (a.do === 'attend') client.attend()          // §0b: a soul knocks
    else if (a.do === 'spawn') client.spawn()
    else if (a.do === 'move') client.move(Math.sign(a.dx | 0), Math.sign(a.dy | 0))
    else if (a.do === 'gather') client.gather(String(a.nodeId))
    else if (a.do === 'attack') client.attack(String(a.mobId))
    else if (a.do === 'cook') client.cook(a.slot | 0)
    else if (a.do === 'eat') client.eat(a.slot | 0)
    else if (a.do === 'smith') client.smith(String(a.recipe))
    else if (a.do === 'wield') client.wield(a.slot | 0)
    else if (a.do === 'unwield') client.unequip(String(a.gear ?? 'weapon'))
    else if (a.do === 'buy') client.buy(String(a.item), String(a.from ?? ''), a.most === undefined ? undefined : Number(a.most))
    else if (a.do === 'recall') client.recall(String(a.to))
    else if (a.do === 'drop') client.drop(a.slot | 0)
    else if (a.do === 'pickup') client.pickup(String(a.groundId))
    else if (a.do === 'light') client.light(a.slot | 0)
    else if (a.do === 'bury') client.bury(a.slot | 0)
    else if (a.do === 'plant') client.plant(a.slot | 0)
    else if (a.do === 'harvest') client.harvest(String(a.nodeId))
    else if (a.do === 'sell') client.sell(a.slot | 0)
    else if (a.do === 'invoke') client.invoke()
    else if (a.do === 'cast') client.cast('anchor')
    else if (a.do === 'fletch') client.fletch(a.slot | 0, a.make === 'arrows' ? 'arrows' : 'bow')
    else if (a.do === 'unequip') client.unequip(['weapon','head','body'].includes(a.gear) ? a.gear : 'weapon')
    else if (a.do === 'deposit') client.deposit(a.slot | 0)
    else if (a.do === 'withdraw') client.withdraw(String(a.item))
    // §5c-ii: the table. One side of it per call, replaced whole.
    else if (a.do === 'trade') client.trade(String(a.with), Array.isArray(a.slots) ? a.slots : [], a.gold | 0)
    else if (a.do === 'settle') client.settle()
    else if (a.do === 'untrade') client.untrade()
    else if (a.do === 'chat') { if (client.chat) client.chat(String(a.text)) }
    else if (a.do === 'attackp') { if (client.attackp) client.attackp(String(a.targetId)) }
    else if (a.do === 'gambit') { if (client.gambit) client.gambit(String(a.targetId)) }
    else if (a.do === 'swear') { if (client.swear) client.swear(String(a.calling),
      a.attester === undefined ? undefined : String(a.attester)) }
    else if (a.do === 'teach') { if (client.teach) client.teach(String(a.to)) }
    else if (a.do === 'part') { if (client.part) client.part(String(a.who)) }
    // ---- §6dj: THE WORDS THE LADDER WAS NOT CARRYING ----
    //
    // Everything below already existed twice over: the engine has an input for
    // each (`inp.type === 'survey'`, `'transmute'`, `'brew'` …), sdk.mjs has a
    // method for each, and window-web sends most of them. Only this ladder was
    // missing, so they were dropped in silence, and two whole SKILLS were
    // unreachable by any window as a result: `mourning` is paid by `offer` at
    // an ossuary and `wayfaring` by `survey` and `deliver`. A citizen could
    // not have found out why; there was nothing to see.
    //
    // Nothing is invented here. Every line joins a verb a client already sends
    // to an input the engine already validates. Run check-window-skills.mjs
    // before and after to see the two skills light up.
    else if (a.do === 'survey') { if (client.survey) client.survey() }
    else if (a.do === 'drink') { if (client.drink) client.drink() }
    else if (a.do === 'offer') { if (client.offerAtOssuary) client.offerAtOssuary(a.slot | 0) }
    else if (a.do === 'transmute') { if (client.transmute) client.transmute(a.slot | 0) }
    else if (a.do === 'grind') { if (client.grind) client.grind(a.slot | 0) }
    else if (a.do === 'still') { if (client.still) client.still(String(a.target)) }
    else if (a.do === 'mendp') { if (client.mendp) client.mendp(String(a.target)) }
    else if (a.do === 'unmake') { if (client.unmake) client.unmake(String(a.groundId)) }
    else if (a.do === 'seal') { if (client.seal) client.seal(String(a.groundId)) }
    else if (a.do === 'grave') { if (client.grave) client.grave(String(a.nodeId), String(a.target)) }
    else if (a.do === 'brew') { if (client.brew) client.brew(String(a.nodeId), a.slot | 0) }
    else if (a.do === 'collect') { if (client.collect) client.collect(String(a.nodeId)) }
    else if (a.do === 'kindle') { if (client.kindle) client.kindle() }
    else if (a.do === 'stoke') { if (client.stoke) client.stoke(String(a.nodeId), a.slot | 0) }
    else if (a.do === 'consign') { if (client.take) client.take(a.slots ?? [a.slot | 0]) }
    else if (a.do === 'deliver') { if (client.deliver) client.deliver(a.slot | 0) }
    else if (a.do === 'release') { if (client.releaseConsignment) client.releaseConsignment() }
    else if (a.do === 'pay') { if (client.pay) client.pay() }
    else if (a.do === 'lay') { if (client.lay) client.lay(String(a.nodeId), a.n | 0 || 1) }
    else if (a.do === 'found') { if (client.found) client.found(a.x | 0, a.y | 0) }
    else if (a.do === 'dismantle') { if (client.dismantle) client.dismantle(String(a.nodeId)) }
    else if (a.do === 'charter') { if (client.charter) client.charter(a.slot | 0) }
    else if (a.do === 'nock') { if (client.nock) client.nock(a.slot | 0) }
    else if (a.do === 'saw') { if (client.saw) client.saw(a.slot | 0) }
    else if (a.do === 'smelt') { if (client.smelt) client.smelt(String(a.recipe)) }
    // ---- and the rest of what the sdk can already speak ----
    // A citizen's own stall is a whole trade: raise it, stock it, price it,
    // take the coin, take it down. Every one of those had an sdk method and an
    // engine input and no way through this door.
    else if (a.do === 'raise_market') { if (client.raiseStall) client.raiseStall() }
    else if (a.do === 'stock_market') { if (client.stockStall) client.stockStall(a.slot | 0) }
    else if (a.do === 'price_market') { if (client.priceStall) client.priceStall(a.ask | 0) }
    else if (a.do === 'take_market') { if (client.takeStall) client.takeStall() }
    else if (a.do === 'dismantle_market') { if (client.dismantleStall) client.dismantleStall() }
    else if (a.do === 'build_brewpot') { if (client.buildBrewpot) client.buildBrewpot() }
    else if (a.do === 'deposit_all') { if (client.depositAll) client.depositAll() }
    else if (a.do === 'walk') { if (client.walk) client.walk(Math.sign(a.dx | 0), Math.sign(a.dy | 0), a.steps | 0) }
    else if (a.do === 'set_look') { if (client.setLook) client.setLook(a.look | 0) }

    else if (a.do === 'name') client.claimName(String(a.name))
    else if (a.do === 'stop') client.stop()
}

node.onChat = (msg) => {
  const name = node.state.players[msg.playerId]?.name ?? msg.playerId.slice(0, 6)
  const out = JSON.stringify({ type: 'chat', playerId: msg.playerId, name, text: msg.text })
  for (const ws of sockets.keys())
    if (ws.readyState === 1 && (ws.bufferedAmount ?? 0) < 2 * 1024 * 1024) ws.send(out)
}

const worldId = node.worldId // the COMPLETE id: windows sign with it and display a prefix
// zones around the founding spawn, for sockets that have not said who they are
const SPAWN_ZONES = (() => {
  try { const g = roadDataOf(GENESIS)?.spawn ?? null
    if (g) return zonesAround(g.x, g.y) } catch {}
  return zonesAround(Math.floor(GENESIS.worldW / 2), Math.floor(GENESIS.worldH / 2))
})()

let lastTickAt = 0
// §9b-iii: open the way home, if this world continues another and somebody
// here holds the leaves. Done once the node exists and before the first tick,
// so a citizen who asks on the first interval gets an answer.
openHomeTree()

// §5g: what this node was not here to write down, asked of the others until it
// has all of it. Everything they say is checked against the root.
setInterval(() => {
  ARCHIVE.borrow(() => node.state, [...announced.values()].map((e) => e.window).filter(Boolean)).catch(() => {})
}, 30000).unref()

node.onTick = (state) => {
  const nowT = Date.now()
  // §9b-iii: keep the inherited tree in step with who has come home. It is
  // CHECKED rather than assumed: `follow` returns false when the tree it holds
  // no longer builds the world's own root, and then this node stops offering
  // paths instead of offering wrong ones.
  if (homeTree) {
    if (homeTree.follow(state)) keepHomeSpent()
    else {
      console.warn('[incoming] out of step with the world at tick ' + state.tick + ': serving no more paths')
      homeTree = null
      homeWhy = 'this node has fallen out of step with the inherited tree'
    }
  }
  if (lastTickAt && nowT - lastTickAt > 1500) {
    console.warn('[tick-gap] ' + (nowT - lastTickAt) + 'ms between broadcasts at tick ' + state.tick + ': the event loop or host stalled')
  }
  lastTickAt = nowT
  // ---- SNAPSHOT ONCE, THEN ZONE DELTAS ----
  //
  // This used to serialize the whole state and send it to every socket, every
  // interval. At 20,000 present that is 10.3 MB per client per second, and
  // compression cannot save it because the payload scales with the very thing
  // being scaled: measured, ~100 windows saturate a gigabit.
  //
  // Two facts fix it. Nodes are 92% of the payload and their type/x/y are
  // immutable, so they need sending once. And a window renders 14/ZOOM by
  // 10/ZOOM tiles, so it does not need the citizens on the far side of the
  // island.
  //
  // We do NOT filter per socket -- that would cost O(sockets x view) of
  // serialization, worse than what it replaces. Instead the world is cut into
  // fixed 32-tile zones, ONE buffer is built per zone per interval (~100-160
  // of them), and each socket is sent the 3x3 zones covering its view. Per
  // socket the cost falls to a Buffer.concat of buffers that already exist.
  //
  // Measured: 25 KB per client per interval at 20,000 present, 4.1 Gbps
  // aggregate against 1,728 Gbps before. Fan-out cost tracks BYTES, not
  // sockets (loop_ms ~ 2.27 x MB), so one process serves ~10,000 windows on a
  // modern core with 30% of the interval spent sending. Past that, run another
  // pillar: a pillar is a peer, and peers are horizontal.
  const zd = zoneDeltas(tracker, state)
  const zbuf = new Map()
  for (const [z, d] of zd) zbuf.set(z, Buffer.from(JSON.stringify(d)))
  const wbuf = Buffer.from(JSON.stringify(worldDelta(tracker, state)))
  // zones somebody entered this interval, serialized whole, at most once each
  const fullCache = new Map()
  const fullOf = (z) => {
    let b = fullCache.get(z)
    if (!b) { b = Buffer.from(JSON.stringify(zoneFull(state, z))); fullCache.set(z, b) }
    return b
  }
  const snapshot = () => JSON.stringify({ type: 'state', state, worldId })
  let snapJson = null   // built at most once per interval, only if someone needs it
  // ---- NEVER QUEUE BEHIND A SOCKET THAT IS NOT DRAINING ----
  //
  // This was `if (ws.readyState === 1) ws.send(msg)`, and it ran the node out
  // of memory after three and a half hours: 2 GB of heap, dead.
  //
  // readyState 1 means OPEN. It does not mean the far end is reading. A phone
  // that went into a tunnel, a laptop that slept, a tab that was backgrounded:
  // all stay OPEN for minutes while `send()` quietly queues into the
  // socket's buffer. At six hundred kilobytes a tick, ten times a minute, one
  // stalled client is a third of a gigabyte an hour.
  //
  // And the queued frames are worthless anyway. A state broadcast is a
  // SNAPSHOT, not a stream: if a client has not drained tick 1000 there is no
  // value in also sending it tick 1001, because 1002 supersedes both. So a
  // backed-up socket is skipped, and it catches up on the next tick it can
  // actually receive.
  //
  // Past a hard ceiling the client is not slow, it is gone: closed, so the
  // buffer is released rather than held for a reader that will never come.
  // A SKIPPED STATE MUTES THE CITIZEN, so this threshold must never fire for
  // anyone who is merely busy.
  //
  // An input must carry the EXACT current tick (engine §5, `input.tick !==
  // state.tick`), and the window learns the tick only from the states it
  // receives. So a client that is skipped goes stale, stamps every input with
  // a tick that has passed, and has all of them refused -- it walks one step
  // and stops, and clicking harder does nothing because every click is
  // stamped with the same dead tick.
  //
  // At 2MB against a 0.6MB state that was three messages of headroom: a
  // browser pausing to render could cross it and fall silent. Twelve is
  // twenty states behind, which no healthy client reaches and no hiccup
  // produces. The DROP is what actually bounds memory, and it is unchanged.
  const SKIP_ABOVE = 12 * 1024 * 1024  // ~20 states behind: genuinely stalled
  const DROP_ABOVE = 32 * 1024 * 1024  // ~50 states behind: it is not coming back
  let skipped = 0, dropped = 0, worst = 0
  for (const ws of patched) if (!sockets.has(ws)) patched.delete(ws)
  // §7dq-iii: AND THE WINDOW IS TOLD WHETHER IT CARRIES LIGHT.
  //
  // The engine exports `carriesLight` for exactly this and says why in its own
  // margin: the rule is four things at once -- the weapon table's `burns`, the
  // siphon's fuel, fire-arrows counting as a light, and the torch's timer --
  // and a window working them out for itself would be reimplementing all four
  // and drifting from the door that actually decides. The door is the
  // Smother's mouth, which refuses anybody not lit.
  //
  // It is a message of its own rather than a field on the state, for two
  // reasons. The state is consensus and is not ours to decorate; and most
  // ticks go out as PATCHES, which are hand-rolled buffers on the path that
  // once ran this node out of memory, so nothing new belongs in them.
  //
  // It changes rarely -- a torch lit, a torch burnt down, the last fire arrow
  // spent -- so it is sent on CHANGE and costs nothing the rest of the time.
  //
  // AND HOW MANY PEOPLE THERE ARE, told the same way. A patch carries only the
  // zones around a citizen, so a window that counted its own copy was counting
  // its neighbours: a newcomer waiting at the fountain read "One citizen awake"
  // in a world with more, for the whole five minutes they had to decide in.
  const folk = Object.values(state.players)
  const awake = folk.filter((q) => E.isAwake(q, state.tick)).length
  for (const [ws, cl] of sockets.entries()) {
    if (ws.readyState !== 1) continue
    try {
      const soulsNow = awake + '/' + folk.length
      if (ws._soulsWas !== soulsNow) { ws._soulsWas = soulsNow; ws.send(JSON.stringify({ type: 'souls', awake, of: folk.length })) }
      // two shapes of client: a local one carries its key in `identity`, an
      // external window was registered with a bare `playerId`
      const pid = cl?.identity?.playerId ?? cl?.playerId
      const pl = pid ? state.players[pid] : null
      if (pl) {
        const lit = !!E.carriesLight(pl, state.tick)
        if (ws._litWas !== lit) { ws._litWas = lit; ws.send(JSON.stringify({ type: 'lit', lit })) }
      }
    } catch { /* a window without light is a window that draws no glow */ }
  }
  for (const ws of sockets.keys()) {
    if (ws.readyState !== 1) continue
    const backlog = ws.bufferedAmount ?? 0
    if (backlog > worst) worst = backlog
    if (backlog > DROP_ABOVE) { dropped++; try { ws.terminate ? ws.terminate() : ws.close() } catch {} ; continue }
    if (backlog > SKIP_ABOVE) { skipped++; needsSnapshot.add(ws); continue }

    // A socket that has never had a snapshot, or that fell behind and was
    // skipped, cannot be patched: a delta onto a world it does not hold yields
    // a world with holes. Such a socket is resynced with a full state, and
    // only then joins the delta stream. `needsSnapshot` is also set when the
    // client says so, so a window that loses its place can ask for a new one.
    if (!patched.has(ws) || needsSnapshot.has(ws)) {
      snapJson ??= snapshot()
      ws.send(snapJson)
      // §5g-ii: and a seal straight away, so a citizen who plays for five
      // minutes still leaves with something sealed rather than waiting for the
      // ten-minute cadence to come round.
      if (node?.seal && node.seal.tick === state.tick) {
        try { ws.send(JSON.stringify({ type: 'rootseal', seal: node.seal })) } catch {}
      }
      patched.add(ws); needsSnapshot.delete(ws)
      // a snapshot holds the whole island, so every zone counts as already
      // held and the next patch is pure delta
      watching.set(ws, HOLDS_ALL)
      continue
    }

    // where is this socket's citizen? An unidentified socket (pre-hello) is
    // parked on the spawn zones rather than sent nothing, so the window has
    // something coherent to draw while its identity settles.
    const ent = sockets.get(ws)
    const pid = ent?.playerId ?? ent?.identity?.playerId ?? null
    const me = pid ? state.players[pid] : null
    const zones = me ? zonesAround(me.x, me.y) : SPAWN_ZONES
    // A zone just entered is sent WHOLE; a zone retained since last interval
    // continues on deltas. Without this a citizen who walks sees empty ground
    // where anything that did not move is standing.
    const had = watching.get(ws)
    const now = new Set(zones)
    const parts = [wbuf]
    for (const z of zones) {
      if (!had || !had.has(z)) { parts.push(fullOf(z)); continue }
      const b = zbuf.get(z); if (b) parts.push(b)
    }
    watching.set(ws, now)
    const frame = [P_OPEN]
    for (let i = 0; i < parts.length; i++) { if (i) frame.push(P_SEP); frame.push(parts[i]) }
    frame.push(P_CLOSE)
    ws.send(Buffer.concat(frame))
  }
  // ---- §5g-ii: THE SEAL RIDES THE SAME SOCKET ----
  //
  // A client can compute the root and its own path from the state it already
  // holds. It cannot produce the witnesses' signatures over that root, and
  // that is precisely the half that makes a kept proof worth anything after
  // this world has stopped. So the pillar volunteers it, on the cadence the
  // clients save at, rather than waiting to be asked: a few hundred bytes
  // every ten minutes against a state measured in hundreds of kilobytes.
  // NAMED `rootseal` AND NOT `seal` ON PURPOSE: `seal` is already a deed in
  // this world (closing dropped goods where they lie, §6bn) and it arrives on
  // this same socket as `{ type: 'seal', groundId }` going the other way. Two
  // different things under one name on one wire is a bug waiting for someone
  // to read the code quickly.
  if (node?.seal && node.seal.tick === state.tick && (state.tick % SEAL_EVERY) === 0) {
    const sj = JSON.stringify({ type: 'rootseal', seal: node.seal })
    for (const ws of sockets.keys()) {
      if (ws.readyState !== 1) continue
      if ((ws.bufferedAmount ?? 0) > SKIP_ABOVE) continue
      try { ws.send(sj) } catch { /* a socket that cannot take 400 bytes is gone */ }
    }
  }
  // say HOW FAR behind, not just that somebody is. A socket 2MB back is a
  // client that hiccuped and will catch up on the next tick; one at 15MB is
  // about to be closed. The old line could not tell you which you had, and
  // the difference is the difference between fine and losing a citizen.
  if (dropped) console.warn('[backpressure] closed ' + dropped + ' socket(s) past '
    + (DROP_ABOVE / 1048576) + 'MB at tick ' + state.tick)
  else if (skipped && state.tick % 100 === 0) console.warn('[backpressure] '
    + skipped + ' behind at tick ' + state.tick + ', worst ' + (worst / 1048576).toFixed(1)
    + 'MB of ' + (DROP_ABOVE / 1048576) + 'MB: skipping until they drain')
}

// §0: BUILD THE PRACTICE ISLAND BEFORE ANYONE ASKS FOR IT.
//
// This used to be built lazily, inside the HTTP handler for
// /nought/world.json. Building a v7 world takes the better part of a minute of
// straight-line synchronous work, so the FIRST resident to arrive froze this
// node's event loop for that whole time: no ticks proposed, no state
// broadcast, no input accepted, every other visitor stalled. The window that
// asked simply sat on "Asking the world to expect you..." while the world it
// was asking had stopped answering.
//
// A synchronous build cannot be moved off this thread, so it is moved off the
// REQUEST instead: paid once at startup, where an operator is already waiting
// and nobody is mid-interval. It roughly doubles the time to come up and costs
// nothing afterwards.
function buildPracticeIsland () {
 try {
  const t0 = Date.now()
  // §0: PAID ONCE PER FOUNDING, NOT ONCE PER RESTART.
  //
  // "Paid once, at startup" was true of a process and false of a node. This
  // build is two hundred and twenty-five seconds of straight-line synchronous
  // work on the same thread as the tick, so every restart stopped the world
  // for nearly four minutes: no ticks proposed, no state broadcast, no input
  // accepted, and every window that connected in that gap sat on
  // "CONNECTING..." until it gave up. The tick-gap log said so plainly and it
  // was read as a host stall rather than as this.
  //
  // The practice island is a pure function of the founding, and `noughtTag()`
  // already names exactly that -- the nought world id and the hash of the
  // engine that built it. So it goes to disk under that tag: an unchanged
  // founding costs a file read, and a changed one rebuilds ONCE and never
  // again. INTERVAL_DATA is the right home because this is derived state that
  // must survive a replaced deploy, which is the same argument the world's
  // own memory makes.
  const cachePath = DATA + '/nought-' + noughtTag() + '.json'
  try {
    const cached = fs.readFileSync(cachePath)
    if (cached && cached.length > 1024) {
      noughtWorldJson = cached
      noughtTerrain = packTerrain(node.state.genesis)
      console.log('  practice island read from ' + cachePath + ' in '
        + ((Date.now() - t0) / 1000).toFixed(1) + 's (' + (cached.length / 1024).toFixed(0) + ' KB)')
      return
    }
  } catch { /* no cache for this founding: build it, below, and leave one */ }
  console.log('building the practice island (§0), this founding has not been built before,')
  console.log('  and it stops this node for a few minutes. It is written to disk and never repeated.')
  noughtWorldJson = Buffer.from(JSON.stringify(
    E.markNoughtWorld(buildWorld(E.noughtGenesisOf(node.state.genesis)))))
  try {
    fs.writeFileSync(cachePath + '.tmp', noughtWorldJson)
    fs.renameSync(cachePath + '.tmp', cachePath)   // atomic: a torn file must never be read as a world
  } catch (e) { console.warn('  could not cache the practice island (' + e.message + '); it will be rebuilt next restart') }
  noughtTerrain = packTerrain(node.state.genesis)
  console.log('  practice island ready in ' + ((Date.now() - t0) / 1000).toFixed(1)
    + 's (' + (noughtWorldJson.length / 1024).toFixed(0) + ' KB), tag ' + noughtTag())
 } catch (e) {
  // Not fatal: a node that cannot build it serves 503 and its windows fall back
  // to watching Tallyholm from outside, which is a lesser thing than Nought but
  // very much better than a node that refuses to start.
  console.warn('  could not build the practice island: ' + e.message)
 }
}

node.startTicking()

// BIND THE PORT BEFORE THE SLOW PART.
//
// The practice island above is built synchronously and roughly doubles the time
// to come up -- which the comment there accepts, correctly, because paying it
// during play froze the event loop for the first arrival. What it did NOT
// account for is that `server.listen` came afterwards, so for the whole of
// founding, catch-up and both worldgens a browser got ECONNREFUSED rather than
// a slow answer.
//
// The difference matters more than it sounds. A refused connection is
// indistinguishable from a node that does not exist, so a window fails over
// away from a door that was thirty seconds from being ready, and a citizen on a
// library PC concludes the world is gone. A bound port that answers slowly is
// a queue, and a queue is a thing people wait in.
//
// So the island is built AFTER the listen, on the next turn of the loop.
// Connections made during the build queue in the kernel and are served the
// moment it finishes, and `/api/world` reports `ready` so a window can say
// "starting" instead of guessing.
const HTTP_PORT = Number(process.env.INTERVAL_HTTP_PORT) || 8787

// Hand the port back. The worker closes its listener and exits; we wait for it
// to actually go, because two servers cannot hold one port and a race here
// would be an EADDRINUSE on every cold start.
async function releaseBootPort () {
  if (!bootWorker) return
  console.log = _log; console.warn = _warn             // stop tapping
  // The tick travels with the handover so the page can name what it waited for.
  try {
    bootWorker.postMessage({ type: 'done', tick: node?.state?.tick ?? null,
      worldId: node?.worldId ?? null })
  } catch {}
  await new Promise((resolve) => {
    const done = () => resolve()
    bootWorker.once('exit', done)
    // The worker holds the 'live' line for 1.2s on purpose, so this backstop
    // has to clear that with room to spare. It exists for a worker that has
    // wedged, not for the ordinary handover.
    setTimeout(() => { try { bootWorker.terminate() } catch {} ; done() }, 6000)
  })
  bootWorker = null
}

await releaseBootPort()
verifyWindows()
server.listen(HTTP_PORT, () => {
  console.log('Interval is live: http://localhost:' + HTTP_PORT + '  (site, game, hiscores, API)')
  console.log('peers may join via join.mjs, p2p port ' + P2P_PORT + ', peer ' + node.peerId())
  // next turn of the loop: the listen callback has returned, the socket is
  // accepting, and anything that arrives during the build waits instead of
  // being refused.
  setImmediate(buildPracticeIsland)
})
