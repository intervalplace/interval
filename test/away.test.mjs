// away.test.mjs: SOMEBODY PUT AWAY COMES BACK THROUGH THE WINDOW.
//
// They are in nobody's roll of the living, which is how a newcomer looks, and
// the window walked them into Nought to wait for a birth the world refuses.
// These are the window's own functions, a real archive behind the address they
// ask, and the engine judging what they sign.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import E from '../engine.js'
import { Archive } from '../archive.mjs'

E.initCrypto()
const win = fs.readFileSync(new URL('../window-web.html', import.meta.url), 'utf8')
const cut = (a, b) => { const i = win.indexOf(a), j = win.indexOf(b, i); assert.ok(i > 0 && j > i, a); return win.slice(i, j) }
const G = E.makeGenesis('away', 'rules', 0, 40, 30), WORLD = E.worldId(G)

function window9 (who, W) {
  return new Function('W', 'ownKey', 'curWorldId', 'DOMAIN_INPUT', 'canonicalJS', 'provesLivingWeb', 'fetch', 'localStorage', `
    const SANDBOX = false, entered = false, api = (p) => p, toHex = (b) => Buffer.from(b).toString('hex')
    const console = { warn: (m) => W.warned.push(m) }
    const worldId_me = () => ownKey.pub, liveWorld = () => W.state, updateGate = () => {}
    const allocTick = () => W.state.tick, feed = (m) => W.said.push(m), ws = { send: (m) => W.sent.push(JSON.parse(m).input) }
    ${cut('let away = null, awayAt', 'function keepAttending(')}
    return { see: (s) => comeBackIfAway(s, curWorldId), at: () => away, holds: awayHolds }`)(
    W, who, WORLD, 'INTERVAL_INPUT_V1|', E.canonical,
    async (root, pid, rec, p) => E.provesDigest(root, pid, E.recordDigest(rec), p), W.fetch, W.store)
}
async function keyOf (k) {
  const priv = await crypto.subtle.importKey('pkcs8', Buffer.concat([Buffer.from('302e020100300506032b657004220420', 'hex'), Buffer.from(k.privateKey)]), 'Ed25519', false, ['sign'])
  return { pub: k.playerId, priv }
}
const settle = () => new Promise((r) => setTimeout(r, 30))

async function scene (kept = {}) {
  const a = new Archive({ dir: fs.mkdtempSync(path.join(os.tmpdir(), 'away-')), worldId: WORLD })
  const K = [0, 1, 2].map(() => E.generateIdentity())
  const st = E.newWorld(G)
  K.forEach((k, i) => { E.addPlayer(st, k.playerId, 10 + i, 10); st.players[k.playerId].gold = 70 + i })
  st.tick += 1008001
  for (const p of Object.values(st.players)) p.lastInput = 0
  st.players[K[0].playerId].lastInput = st.tick
  const W = { state: st, said: [], sent: [], warned: [], down: false,
    store: { getItem: () => kept.proof?.(K) ?? null },
    fetch: async (u) => { if (W.down) throw new Error('down')
      const [status, body] = a.page(W.state, new URL(u, 'http://x').searchParams.get('pid'))
      return { status, ok: status === 200, json: async () => JSON.parse(JSON.stringify(body)) } } }
  const run = (inputs) => { const next = E.nextState(W.state, inputs); a.step(W.state, next, inputs); W.state = next }
  const put = (k) => run([E.signInput({ worldId: WORLD, tick: W.state.tick, playerId: K[0].playerId, type: 'archive',
    subject: k.playerId, path: a.tree.path(k.playerId) }, K[0].privateKey)])
  return { a, K, W, run, put }
}

test('they are brought back with everything, and never asked to be born', async () => {
  const { K, W, run, put } = await scene()
  put(K[1])
  assert.ok(!W.state.players[K[1].playerId] && W.state.archiveRoot)
  const w = window9(await keyOf(K[1]), W)
  w.see(W.state)
  assert.ok(w.holds(), 'the gate waits for the answer')
  await settle()
  assert.equal(w.at(), 'held'); assert.equal(W.sent.length, 1, W.warned.join())
  run(W.sent.splice(0))
  assert.equal(W.state.players[K[1].playerId]?.gold, 71)
  w.see(W.state)
  assert.equal(w.holds(), false)
  assert.equal(W.said.length, 2, 'said once that it is happening, once that it has')
})

test('a deed that was lost is filed again', async () => {
  const { K, W, run, put } = await scene()
  put(K[1])
  const w = window9(await keyOf(K[1]), W)
  w.see(W.state); await settle(); W.sent.length = 0
  put(K[2])                                    // the root moved under the first
  // each deed is judged in the interval it was signed for
  for (let i = 0; i < 7; i++) { run(W.sent.splice(0)); w.see(W.state); await settle() }
  assert.ok(W.state.players[K[1].playerId])
})

test('a newcomer waits for nobody', async () => {
  const { K, W, put, run } = await scene()
  const me = await keyOf(E.generateIdentity())
  const w = window9(me, W)
  w.see(W.state); assert.equal(w.holds(), false, 'nobody is put away, so nothing is asked')
  put(K[1])
  w.see(W.state); await settle()
  assert.equal(w.at(), 'none'); assert.equal(w.holds(), false)
  // a node that cannot answer keeps no newcomer at the door, and nobody is
  // born until it has answered
  W.down = true
  const w2 = window9(me, W)
  w2.see(W.state); await settle()
  assert.equal(w2.holds(), false); assert.equal(w2.at(), 'unsure')
  W.down = false
  for (let i = 0; i < 31; i++) run([])
  w2.see(W.state); await settle()
  assert.equal(w2.at(), 'none')
})

test('somebody who lived here is told to wait when no record can be had', async () => {
  const { W, K, put, run } = await scene({ proof: (K) => JSON.stringify({ playerId: K[1].playerId, worldId: WORLD }) })
  put(K[1]); W.down = true
  const w = window9(await keyOf(K[1]), W)
  w.see(W.state); await settle()
  assert.equal(w.at(), 'cannot'); assert.ok(w.holds()); assert.equal(W.sent.length, 0)
  W.down = false
  for (let i = 0; i < 31; i++) run([])
  w.see(W.state); await settle()
  assert.equal(w.at(), 'held')
})
