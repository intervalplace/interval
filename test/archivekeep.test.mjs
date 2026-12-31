// archivekeep.test.mjs: THE RECORD OF A CITIZEN WHO WAS PUT AWAY IS KEPT.
//
// The engine holds one root for everybody long absent (§5g) and says the
// records are kept by every node on disk. archive.mjs is what keeps them. Each
// test here is a way a citizen could have been put away and never got back.
import test from 'node:test'
import assert from 'node:assert/strict'
import crypto from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import E from '../engine.js'
import { Archive, ArchiveTree, putAwayIn, digestOf } from '../archive.mjs'
import { carry } from '../crossing.mjs'
import { IntervalNode } from '../node.mjs'

E.initCrypto()
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'archive-'))
const G = E.makeGenesis('archive-keep', 'rules', 0, 40, 30)
const WORLD = E.worldId(G)
const K = Array.from({ length: 6 }, () => E.generateIdentity())
const deed = (st, k, o) => E.signInput({ worldId: WORLD, tick: st.tick, playerId: k.playerId, ...o }, k.privateKey)
// six citizens, all of them away long enough but the first
function world () {
  const st = E.newWorld(G)
  K.forEach((k, i) => { E.addPlayer(st, k.playerId, 10 + i, 10); st.players[k.playerId].gold = 10 + i })
  st.tick += 1008001
  for (const p of Object.values(st.players)) p.lastInput = 0
  st.players[K[0].playerId].lastInput = st.tick
  return st
}
// one interval, with the archive told of it the way a node tells it
function run (a, st, inputs) { const next = E.nextState(st, inputs); a.step(st, next, inputs); return next }
const putAway = (a, st, k, by = K[0]) => run(a, st, [deed(st, by, { type: 'archive', subject: k.playerId, path: a.tree.path(k.playerId) })])
const comeBack = (a, st, k) => { const got = a.ask(st, k.playerId); return run(a, st, [deed(st, k, { type: 'restore', record: got.record, path: got.path })]) }

test('the tree is the engine\'s tree, through every put and every take', () => {
  const t = new ArchiveTree(), held = new Map()
  const rnd = (i) => crypto.createHash('sha256').update('x' + i).digest('hex')
  const ids = Array.from({ length: 40 }, (_, i) => rnd(i))
  ids.push(ids[0].slice(0, 15) + (ids[0][15] === 'a' ? 'b' : 'a') + ids[0].slice(16))   // alike for sixty levels
  let n = 7
  for (let i = 0; i < 200; i++) {
    n = (n * 1103515245 + 12345) % 2147483648
    const pid = ids[(n >> 8) % ids.length]
    if (held.has(pid) && n % 3) { held.delete(pid); t.delete(pid) } else { held.set(pid, rnd('d' + i)); t.set(pid, held.get(pid)) }
    const pairs = [...held].sort((a, b) => a[0] < b[0] ? -1 : 1)
    assert.equal(t.root(), pairs.length ? E.rootOfLeaves(pairs) : E.EMPTY_ROOT)
    const who = ids[i % ids.length]
    assert.ok(E.provesDigest(t.root(), who, held.get(who) ?? null, t.path(who)), 'a path for ' + (held.has(who) ? 'a leaf' : 'an empty slot'))
    if (held.has(who)) assert.deepEqual(t.path(who), E.pathInLeaves(pairs, who))
  }
})

test('put away, written down, and back again with everything', () => {
  const dir = tmp(), a = new Archive({ dir, worldId: WORLD })
  let st = world()
  const was = structuredClone(st.players[K[1].playerId])
  assert.equal(a.ask(st, K[1].playerId).held, false)
  st = putAway(a, st, K[1]); st = putAway(a, st, K[2]); st = putAway(a, st, K[3])
  for (const k of K.slice(1, 4)) assert.ok(!st.players[k.playerId])
  assert.ok(a.ready(st))
  assert.equal(a.page(st, K[1].playerId)[1].record.gold, was.gold)
  assert.equal(a.page(st, K[4].playerId)[1].held, false)
  assert.equal(a.page(st, 'nobody')[0], 400)
  st = comeBack(a, st, K[2])
  assert.equal(st.players[K[2].playerId].gold, 12)
  assert.ok(a.ready(st)); assert.equal(a.tree.size, 2)
  // the used record is set aside and not destroyed
  assert.equal(fs.readdirSync(path.join(a.folder, 'returned')).length, 1)
  st = comeBack(a, st, K[1]); st = comeBack(a, st, K[3])
  assert.equal(st.archiveRoot, undefined)
  assert.ok(a.ready(st))
})

test('the record is the one that was sealed, not the one the interval opened with', () => {
  // somebody befriends or trades with them in the same interval; whatever that
  // interval had already done to them is in the seal
  const a = new Archive({ dir: tmp(), worldId: WORLD })
  const st = world(), p = st.players[K[1].playerId]
  p.equipment = { ...p.equipment, weapon: { item: 'dragonbow' } }
  const next = putAway(a, st, K[1])
  assert.ok(!next.players[K[1].playerId])
  assert.ok(a.ready(next), 'the digest is the one in the root')
  const rec = a.record(K[1].playerId)
  assert.notEqual(rec.equipment?.weapon?.item, 'dragonbow', 'the bow stayed in the world, and the record says so')
  assert.ok(comeBack(a, next, K[1]).players[K[1].playerId])
})

test('a node that starts again has them, and running an interval twice changes nothing', () => {
  const dir = tmp(), a = new Archive({ dir, worldId: WORLD })
  const s0 = world()
  const i1 = [deed(s0, K[0], { type: 'archive', subject: K[1].playerId, path: a.tree.path(K[1].playerId) })]
  const s1 = run(a, s0, i1)
  const got = a.ask(s1, K[1].playerId)
  const i2 = [deed(s1, K[1], { type: 'restore', record: got.record, path: got.path })]
  const s2 = run(a, s1, i2)
  // the disk is ahead of the checkpoint: the whole of it is run again
  const b = new Archive({ dir, worldId: WORLD })
  assert.ok(b.ready(s2))
  const t1 = run(b, s0, i1)
  assert.ok(b.ready(t1)); assert.ok(b.record(K[1].playerId))
  assert.ok(b.ready(run(b, t1, i2)))
  const c = new Archive({ dir, worldId: WORLD })
  assert.ok(c.ready(s2)); assert.equal(c.tree.size, 0)
})

test('one bad file costs one citizen, and another node lends it back', async () => {
  const dir = tmp(), a = new Archive({ dir, worldId: WORLD })
  let st = world()
  st = putAway(a, st, K[1]); st = putAway(a, st, K[2])
  fs.writeFileSync(a.fileOf(K[1].playerId, a.tree.leaves.get(K[1].playerId)), '{"gold":999999}')
  const other = new Archive({ dir: tmp(), worldId: WORLD })
  assert.equal(other.page(st, null)[0], 503, 'a node that was not here says so')
  const b = new Archive({ dir, worldId: WORLD })
  assert.equal(b.page(st, K[1].playerId)[0], 503)
  assert.equal(b.page(st, K[2].playerId)[0], 200)
  // a third node, sound; a liar asked first
  const sound = new Archive({ dir: tmp(), worldId: WORLD })
  let s = world(); s = putAway(sound, s, K[1]); s = putAway(sound, s, K[2])
  assert.equal(s.archiveRoot, st.archiveRoot)
  const net = async (url) => {
    const u = new URL(url), pid = u.searchParams.get('pid')
    if (u.host === 'liar') return pid ? { record: { gold: 5 } } : { leaves: [[K[1].playerId, 'a'.repeat(64)]] }
    return JSON.parse(JSON.stringify(sound.page(s, pid)[1]))
  }
  assert.equal(await other.borrow(() => st, ['http://liar'], net), false)
  for (const n of [b, other]) {
    assert.equal(await n.borrow(() => st, ['http://liar', 'http://good/'], net), true)
    assert.ok(n.ready(st)); assert.equal(n.missing().length, 0)
    assert.equal(n.page(st, K[1].playerId)[1].record.gold, 11)
  }
  assert.ok(comeBack(other, st, K[1]).players[K[1].playerId])
})

test('a disk that will not write is said, tried again, and stops nothing', () => {
  const dir = tmp(), said = []
  fs.writeFileSync(path.join(dir, WORLD.slice(0, 16)), 'in the way')
  const a = new Archive({ dir, worldId: WORLD, log: (m) => said.push(m) })
  let st = putAway(a, world(), K[1])
  assert.match(said[0], /COULD NOT WRITE/)
  assert.ok(a.ask(st, K[1].playerId).record, 'still held, and still served')
  fs.rmSync(path.join(dir, WORLD.slice(0, 16)))
  st = run(a, st, [])
  assert.equal(a.unsaved.size, 0)
  assert.ok(new Archive({ dir, worldId: WORLD }).record(K[1].playerId))
})

test('a refounding carries the ones who were put away as well', () => {
  const dir = tmp(), a = new Archive({ dir, worldId: WORLD })
  let st = world()
  st.players[K[1].playerId].skills.mining = 4000
  st = putAway(a, st, K[1])
  const away = putAwayIn(dir, WORLD, st)
  assert.ok(away.sound)
  const came = carry({ ...away.players, ...st.players }, st.genesis)
  assert.equal(came.find((p) => p.pid === K[1].playerId)?.skills.mining, 4000)
  // and says when it does not hold them all
  assert.equal(putAwayIn(tmp(), WORLD, st).sound, false)
  assert.equal(digestOf(away.players[K[1].playerId]), a.tree.leaves.get(K[1].playerId))
})

test('a node tells its archive of every interval, and a fault in it stops none', () => {
  const seen = []
  const n = Object.create(IntervalNode.prototype)
  n.name = 't'; n.archive = { step: (...a) => { seen.push(a); throw new Error('no') } }
  const err = console.error; console.error = () => {}
  try { n.stepped(1, 2, [], 'b') } finally { console.error = err }
  assert.deepEqual(seen, [[1, 2, [], 'b']])
  // every place a node or its agreement runs the rules forward and keeps the result
  const node = fs.readFileSync(new URL('../node.mjs', import.meta.url), 'utf8')
  const agr = fs.readFileSync(new URL('../agreement.mjs', import.meta.url), 'utf8')
  assert.equal(node.match(/this\.stepped\(/g).length, 4)
  assert.equal(agr.match(/this\.onStep\(/g).length, 2)
})
