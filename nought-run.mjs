// nought-run.mjs -- the practice world, off the page's own thread.
//
// §0: Nought is the real engine on the real island, and one interval of it is
// some sixty milliseconds of arithmetic. That is nothing to a node. To a page
// it is four frames that are never drawn, once a second, for as long as anybody
// practises: the citizen hitches, the camera hitches, and the music, which is
// faded and fed from the same thread, tears. Tallyholm never had it because in
// Tallyholm the arithmetic is somebody else's.
//
// So the engine runs here, in a worker, and the page is told what changed. The
// state never leaves this file whole after the first time: ten thousand things
// stand on the island and in most intervals none of them has moved, so the page
// is sent the handful that did and keeps the rest as the objects it already has.
//
// The same file runs in the page where a worker will not start, which is slower
// and otherwise the same thing. There is one copy of the practice world, not a
// fast one and a safe one.

const MAPS = ['nodes', 'mobs', 'players']

/** what changed since the page was last told, by the bytes and not by identity */
function makeTeller () {
  const told = new Map()      // 'nodes/oak-3' -> its JSON
  const last = {}             // and the object that JSON was made from
  for (const m of MAPS) last[m] = {}
  return (s) => {
    const top = {}, maps = {}
    for (const k of Object.keys(s)) {
      if (MAPS.includes(k)) continue
      const j = JSON.stringify(s[k])
      if (told.get(k) !== j) { told.set(k, j); top[k] = s[k] }
    }
    const gone = [...told.keys()].filter((k) => !k.includes('/') && !(k in s))
    for (const k of gone) told.delete(k)
    for (const m of MAPS) {
      const set = {}, del = [], now = s[m] ?? {}
      for (const id of Object.keys(now)) {
        if (last[m][id] === now[id]) continue      // the engine never touched it
        const j = JSON.stringify(now[id])
        if (told.get(m + '/' + id) !== j) { told.set(m + '/' + id, j); set[id] = now[id] }
      }
      for (const id of Object.keys(last[m])) if (!(id in now)) { del.push(id); told.delete(m + '/' + id) }
      last[m] = { ...now }
      if (Object.keys(set).length || del.length) maps[m] = { set, del }
    }
    return { top, gone, maps }
  }
}

/** the page's half: the state it holds, with what it was just told laid over it */
export function hearNought (was, d) {
  const s = { ...was, ...d.top }
  for (const k of d.gone) delete s[k]
  for (const m of MAPS) {
    const c = d.maps[m]
    if (!c) { s[m] = was?.[m] ?? {}; continue }    // the very same object: nothing here moved
    s[m] = { ...was?.[m], ...c.set }
    for (const id of c.del) delete s[m][id]
  }
  return s
}

// WHAT canonical() IS CHOKING ON, named once.
//
// `canonical: unsupported object type` says only that SOMETHING in the state
// has a prototype that is neither Object.prototype nor null. That message has
// cost several rounds of guessing, so this walks the state it failed on and
// says exactly which key it was and what the thing is.
function badPath (o, path, out = [], seen = new Set(), d = 0) {
  if (o === null || typeof o !== 'object' || d > 10 || out.length > 3 || seen.has(o)) return out
  seen.add(o)
  if (!Array.isArray(o)) {
    const p = Object.getPrototypeOf(o)
    if (p !== Object.prototype && p !== null) {
      out.push(path + ' <' + ((o.constructor && o.constructor.name) || 'unknown') + '>')
      return out
    }
  }
  for (const k of Object.keys(o)) badPath(o[k], path + '.' + k, out, seen, d + 1)
  return out
}

/** the practice world itself: a state, a queue, and somebody to tell */
export function makeNought ({ E, state, key, post }) {
  const wid = E.worldId(state.genesis), me = key.playerId
  const tell = makeTeller()
  let inputs = [], held = null, stumbled = false
  const say = () => post({ t: 'state', d: tell(state) })

  // a resident's input: signed with the local body's key, queued for the next
  // local interval, and never sent anywhere.
  //
  // ONE DEED AN INTERVAL, HERE AS THERE. Two signed for the same interval are a
  // forked pair and the engine drops both, so a butt pressed and then the
  // ground inside one second did neither. In Tallyholm the allocator spaces
  // them out. A deed beats a step, a step never beats a deed, and the last of
  // two deeds waits for the next interval.
  function deed (f) {
    if (inputs.length) {
      const step = (t) => t === 'move' || t === 'walk'
      if (step(f.type)) return
      if (!step(inputs[0].type)) { held = f; return }
      inputs = []
    }
    try {
      inputs.push(E.signInput({ worldId: wid, playerId: me, tick: state.tick, ...f }, key.privateKey))
    } catch (e) { post({ t: 'err', text: 'Nought refused that: ' + e.message }) }
  }

  // one interval, privately
  function tick () {
    const ins = inputs
    try {
      // ONLY CLEAR THE QUEUE ON SUCCESS. This used to empty `inputs` before the
      // call, so a tick that threw swallowed whatever the person had just done
      // -- which is why a stumbling Nought also felt like a Nought you could
      // not move in, even though only one interval in ten was failing.
      state = E.nextState(state, ins)
      inputs = []
      if (held) { const h = held; held = null; deed(h) }
    } catch (e) {
      if (!stumbled) {
        stumbled = true
        const bad = badPath(state, 'state')
        ins.forEach((i, n) => badPath(i, 'input[' + n + ']', bad))
        post({ t: 'err', text: 'Nought stumbled: ' + e.message + ' ('
          + (bad.length ? 'the offending value is at ' + bad.join(' and ') : 'nothing in the state looks wrong') + ')' })
      }
      inputs = []           // a poisoned input must not be retried forever
    }
    say()
  }

  // §0h: THE HAND THAT GIVES. The window decides what may be given and says so;
  // this only lays it on the body. ON A FRESH COPY OF THE BODY, because the
  // engine remembers a citizen's bytes by the object they were, and one written
  // into afterwards is remembered as they were before.
  function kit ({ wear, take }) {
    const was = state.players[me]
    if (!was) return
    const p = { ...was, equipment: { ...was.equipment, ...wear }, inventory: [...was.inventory] }
    if (take) {
      const free = p.inventory.findIndex((sl) => !sl)
      if (free === -1) return
      p.inventory[free] = take
    }
    state = { ...state, players: { ...state.players, [me]: p } }
    say()
  }

  return { me, tick, deed, kit, say, get state () { return state }, get queue () { return inputs } }
}

// §63: WHAT THE PLACES ARE CALLED, so a keeper here says "at Millbrook" as one
// in Tallyholm does. The table carries the ground and not the names; the window
// was told the towns and the locales, and sends them along with a word to a
// keeper. Answered in the generator's order (placeOf): a town, then the
// smallest locale that holds the tile, then the country.
let names = { towns: [], locales: [], countries: {} }
function placeOf (T, g, x, y) {
  for (const t of names.towns)
    if (t.name && Math.abs(x - t.x) <= (t.w >> 1) + 3 && Math.abs(y - t.y) <= (t.h >> 1) + 3)
      return { name: t.name, country: false }
  let best = null
  for (const L of names.locales) {
    const dx = (x - L.x) / L.rx, dy = (y - L.y) / L.ry
    if (dx * dx + dy * dy <= 1 && (!best || L.rx * L.ry < best.rx * best.ry)) best = L
  }
  if (best) return { name: best.name, country: false }
  const r = names.countries[T.country(g, x, y)]
  return r ? { name: r, country: true } : null
}

/** fetch the founding, build it, and stand somebody in it */
async function openNought ({ at, gold, pack, worn }, post) {
  const mod = await import('./engine-browser.mjs')
  const E = await mod.loadEngine('/engine.js')
  // THE GROUND FIRST. The engine fails closed on an unregistered generator --
  // every tile reads as blocked -- so a Nought without this is an island
  // nobody can take one step on.
  const [tRes, mRes, res] = await Promise.all(['terrain.bin', 'terrain.json', 'world.json']
    .map((f) => fetch(at + f, { cache: 'no-cache' })))
  if (!tRes.ok || !mRes.ok || !res.ok) throw new Error('the founding was not served')
  const tMeta = await mRes.json()
  mod.registerTerrainTable(E, mod.parseTerrainTable(await tRes.arrayBuffer(), tMeta))
  const T = E.TERRAINS?.[tMeta.generator]
  if (T) T.place = (g, x, y) => placeOf(T, g, x, y)
  const state = await res.json()
  // §0: CHECK WHAT WE WERE HANDED. A practice world is a different world by
  // id, and a pillar that served the REAL founding here would have this
  // window quietly running a private copy of Tallyholm and calling it
  // practice. Refuse it rather than render it.
  if (!E.isNought(state)) throw new Error('that pillar served the world itself, not a practice of it')
  // §0a: THIS WINDOW writes the notice into the world, not the pillar. A
  // pillar that served an unmarked founding cannot strip it, because it was
  // never the pillar's to strip: every signpost on the island and every
  // crier in every town will say where you are, in the same place a citizen
  // already looks to find out where they are.
  E.markNoughtWorld(state)
  const key = E.generateIdentity(), sp = E.spawnOf(state.genesis)
  E.addPlayer(state, key.playerId, sp.x, sp.y)
  const p = state.players[key.playerId]
  pack.forEach(([item, qty], i) => { if (i < p.inventory.length) p.inventory[i] = { item, qty } })
  p.gold = gold
  for (const [where, item] of Object.entries(worn)) if (where in p.equipment) p.equipment[where] = { item, qty: 1 }
  E.nameNoughtBody(state, key.playerId)   // §0a: the body says what it is, wherever a name is drawn
  return makeNought({ E, state, key, post })
}

/** one door for both homes: feed it what the page says, it posts what happened */
export function runNought (post) {
  let n = null, timer = null
  return async (m) => {
    if (m.t === 'open') {
      try { n = await openNought(m, post) }
      catch (e) { post({ t: 'failed', text: e.message }); return }
      post({ t: 'born', me: n.me })
      n.say()
      // §0: the SAME interval as the world. Nought running faster than
      // Tallyholm taught a newcomer a rhythm they would have to unlearn on
      // arrival, which is the one thing a practice world must never do.
      timer = setInterval(n.tick, 1000)
    } else if (m.t === 'close') { clearInterval(timer); n = null }
    else if (!n) return
    else if (m.t === 'deed') { if (m.names) names = m.names; n.deed(m.f) }
    else if (m.t === 'kit') n.kit(m)
  }
}

if (typeof WorkerGlobalScope !== 'undefined' && globalThis instanceof WorkerGlobalScope) {
  const hear = runNought((m) => postMessage(m))
  onmessage = (ev) => hear(ev.data)
  postMessage({ t: 'here' })
}
