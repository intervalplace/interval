// What any node of a world can tell a window about it.
//
// A pillar (serve.mjs) and a door (door.mjs) both hold the whole world and both
// serve the same window, so they answer it from here. The door used to keep a
// few of these answers of its own, and the window grew past them: a person who
// ran a node opened it onto a page with no practice island, no roads and no
// ground.
//
// Everything here is read only and public. What only a pillar does (the board,
// the standings, the site, the way home for the world before this one) stays in
// serve.mjs.

import fs from 'node:fs'
import crypto from 'node:crypto'
import { Worker } from 'node:worker_threads'
import E from './engine.js'
import { roadDataOf, groundKindOf, biomeOf, waterOf, blockedOf, localesOf, darkTilesOf } from './worldgen-any.mjs'

const NC = { 'Cache-Control': 'no-store, no-cache, must-revalidate', 'Pragma': 'no-cache' } // stale windows caused ghost bugs; iOS honors no-cache loosely, so we say it THREE ways

export const sayJson = (res) => (obj) => {
  res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' })
  res.end(JSON.stringify(obj))
}

export function fileSender (res, path) {
  // Read the file BEFORE the headers go out. It used to be the other way
  // round: writeHead(200), then readFileSync, so one missing file threw with
  // the response already begun, and the catch below then died trying to send
  // a 500 that could no longer be sent. A single absent asset took the whole
  // node down and the log named the error handler instead of the cause.
  return (rel, type) => {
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
}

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

// `says` is what this kind of node adds to its own /api/world.
export function worldDoor ({ node, dataDir, says = () => ({}) }) {
  const genesis = node.genesis
  let AUDIO_WARNED = false
  let _roadsCache = null   // /api/roads: the founded world's road tiles, computed once
  let _seamsCache = null
  let _groundCache = null  // /api/ground: every tile whose ground the world names
  let _settleCache = null  // /api/settlements: the towns as the founder seated them
  let noughtTerrain = null // §0: the ground, packed once, never changing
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
  function buildPractice (buildWorld) {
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
    const cachePath = dataDir + '/nought-' + noughtTag() + '.json'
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

  // THE SAME BUILD, OFF THIS THREAD. A door has somebody sitting in front of
  // it and a world to keep step with while it builds, so its practice island is
  // made beside it (practice-build.mjs) and read back from the same file.
  function buildPracticeApart () {
    const cachePath = dataDir + '/nought-' + noughtTag() + '.json'
    const read = () => {
      const held = fs.readFileSync(cachePath)
      if (held.length <= 1024) throw new Error('it was cut short')
      noughtTerrain = packTerrain(genesis)
      noughtWorldJson = held
    }
    try { read(); return Promise.resolve(true) } catch { /* not built for this founding yet */ }
    return new Promise((resolve) => {
      const done = (why) => {
        try { if (why) throw why; read(); resolve(true) }
        catch (e) { console.warn('  could not build the practice island: ' + e.message); resolve(false) }
      }
      const w = new Worker(new URL('./practice-build.mjs', import.meta.url), { workerData: { genesis, cachePath },
        stdout: true, stderr: true })   // what the generator says has been said once already
      w.once('error', done)
      w.once('exit', (code) => done(code ? new Error('the build stopped with ' + code) : null))
    })
  }

  function respond (req, res, path) {
    const json = sayJson(res), sendFile = fileSender(res, path)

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
          const hf = dataDir + '/handover.json'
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
        const nf = dataDir + '/successor.json'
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
      const f = dataDir + '/handover.json'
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
      worldId: node.worldId, witnesses: genesis.witnesses.length, quorum: genesis.quorum,
      // a window can tell "still coming up" from "gone" (§0)
      ready: noughtWorldJson !== null,
      halted: node.agreement?.halted ?? false,
      awake: Object.values(node.state.players).filter(p => E.isAwake(p, node.state.tick)).length,
      players: Object.keys(node.state.players).length,
      mobs: Object.values(node.state.mobs).filter(m => m.health > 0).length,
      ...says() })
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
  }

  return {
    buildPractice, buildPracticeApart,
    // every answer above is finished before it returns, so what was answered
    // is what was ended
    answer (req, res, path) { respond(req, res, path); return res.writableEnded },
  }
}
