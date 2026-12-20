// THE BOARD IS HELD BY EVERY NODE.
//
// It used to be one file on one pillar, so the board was the first thing to
// fall when that machine did. These check the two halves of carrying it
// instead: that a board takes from a stranger exactly what it would take from
// a citizen at its own door and nothing more, and that two real nodes on the
// real network end up holding the same board.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { webcrypto } from 'node:crypto'
import E from '../engine.js'
import { IntervalNode } from '../node.mjs'
import { makeBoard, boardSigned, modSigned } from '../board.mjs'

const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'board-'))
const hex = (b) => Buffer.from(b).toString('hex')

async function citizen() {
  const k = await webcrypto.subtle.generateKey({ name: 'Ed25519' }, true, ['sign', 'verify'])
  const pub = hex(await webcrypto.subtle.exportKey('raw', k.publicKey))
  const sign = async (bytes) => hex(await webcrypto.subtle.sign({ name: 'Ed25519' }, k.privateKey,
    Buffer.from(bytes, 'utf8')))
  return {
    pub,
    post: async (body, ts = Date.now()) => {
      const p = { key: pub, subject: '', body, ts }
      return { ...p, sig: await sign(boardSigned(p)) }
    },
    mod: async (act, target, ts = Date.now()) => {
      const m = { key: pub, act, target, ts, why: 'test' }
      return { ...m, sig: await sign(modSigned(m)) }
    },
  }
}

const mkBoard = (keepers = [], extra = {}) => makeBoard({
  file: path.join(tmp(), 'posts.json'),
  moderators: keepers,
  lookup: (key) => ({ name: 'c-' + key.slice(0, 4), standing: 100 }),
  ...extra,
})

test('a post with no subject is taken: the page has not sent one since July', async () => {
  const a = await citizen()
  const v = await mkBoard().accept(await a.post('selling logs'))
  assert.equal(v.ok, true, v.why)
})

test('a citizen\'s door holds a post to now; the network takes it days late', async () => {
  const a = await citizen()
  const old = await a.post('three days ago', Date.now() - 3 * 86400000)
  assert.equal((await mkBoard().accept(old)).code, 400)
  const b = mkBoard()
  assert.equal((await b.ingest({ kind: 'post', ...old })).ok, true)
  // but not from the future, and not older than the board keeps
  assert.equal((await b.ingest({ kind: 'post', ...await a.post('soon', Date.now() + 3600000) })).ok, undefined)
  assert.equal((await b.ingest({ kind: 'post', ...await a.post('ancient', Date.now() - 400 * 86400000) })).ok, undefined)
})

test('the same post handed over twice is kept once', async () => {
  const a = await citizen()
  const b = mkBoard()
  const p = { kind: 'post', ...await a.post('once') }
  await b.ingest(p)
  const again = await b.ingest(p)
  assert.equal(again.seen, true)
  assert.equal(b.read().length, 1)
})

test('a forged post is refused wherever it comes from', async () => {
  const a = await citizen()
  const p = await a.post('mine')
  const forged = { kind: 'post', ...p, body: 'not mine' }
  assert.equal((await mkBoard().ingest(forged)).code, 403)
})

test('a removed post cannot be handed back, even when the removal arrives first', async () => {
  const keeper = await citizen(), a = await citizen()
  const b = mkBoard([keeper.pub])
  const p = { kind: 'post', ...await a.post('remove me') }
  // the post's id is the first sixteen hex of the sha-256 of its signature
  const id = hex(await webcrypto.subtle.digest('SHA-256', Buffer.from(p.sig, 'hex'))).slice(0, 16)
  const rm = await b.ingest({ kind: 'mod', ...await keeper.mod('remove', id) })
  assert.equal(rm.ok, true, rm.why)
  assert.equal((await b.ingest(p)).code, 410)
  assert.equal(b.read().length, 0)
})

test('a node honours only its own keepers', async () => {
  const stranger = await citizen(), a = await citizen()
  const b = mkBoard([])
  const p = await a.post('stays')
  await b.accept(p)
  const id = b.read()[0].id
  assert.equal((await b.ingest({ kind: 'mod', ...await stranger.mod('remove', id) })).code, 403)
  assert.equal(b.read().length, 1)
})

test('a silence and its lifting agree in either order', async () => {
  const keeper = await citizen(), a = await citizen()
  const t = Date.now()
  const sil = { kind: 'mod', ...await keeper.mod('silence', a.pub, t - 2000) }
  const lift = { kind: 'mod', ...await keeper.mod('unsilence', a.pub, t - 1000) }
  const one = mkBoard([keeper.pub]), two = mkBoard([keeper.pub])
  await one.ingest(sil); await one.ingest(lift)
  await two.ingest(lift); await two.ingest(sil)
  assert.deepEqual(Object.keys(one.silenced()), [])
  assert.deepEqual(Object.keys(two.silenced()), [])
  assert.equal((await two.accept(await a.post('free again'))).ok, true)
})

test('the daily allowance is counted from the day a post was written', async () => {
  const a = await citizen()
  const b = mkBoard([], { perDay: 2 })
  const day = 86400000
  // two posts two days ago and two today: neither day is over its allowance
  for (const ts of [Date.now() - 2 * day, Date.now() - 2 * day + 1000, Date.now() - 2000, Date.now() - 1000])
    assert.equal((await b.ingest({ kind: 'post', ...await a.post('at ' + ts, ts) })).ok, true)
  assert.equal((await b.ingest({ kind: 'post', ...await a.post('a third today') })).code, 429)
})

test('one board handed to another arrives whole, removals first', async () => {
  const keeper = await citizen(), a = await citizen()
  const from = mkBoard([keeper.pub]), to = mkBoard([keeper.pub])
  await from.accept(await a.post('one'))
  await from.accept(await a.post('two'))
  const gone = from.read()[0].id
  await from.moderate(await keeper.mod('remove', gone))
  const taken = await to.ingestMany(from.snapshot())
  assert.equal(taken, 2)              // the removal and the post that survived it
  assert.deepEqual(to.read().map(p => p.body), ['two'])
})

// ---- and on the real network ----

const RULES = 'b'.repeat(64)
const GENESIS = E.makeGenesis('board-mesh', RULES, 0, 20, 20)
const buildWorld = (g) => E.newWorld(g)
const until = async (f, ms = 8000) => {
  const end = Date.now() + ms
  while (Date.now() < end) { if (await f()) return true; await new Promise(r => setTimeout(r, 50)) }
  return false
}

test('two nodes hold the same board: what one was told, the other learns', async () => {
  const dir = tmp()
  const mk = (n) => new IntervalNode({ genesis: GENESIS, buildWorld, name: n,
    peerKeyFile: path.join(dir, n + '-peer.json'), listen: '/ip4/127.0.0.1/tcp/0' }).start()
  const A = await mk('a'), B = await mk('b')
  try {
    A.board = mkBoard(); B.board = mkBoard()
    const c = await citizen()
    // said before they ever met: B learns it by asking A when they connect
    await A.board.accept(await c.post('before we met'))
    await B.dial(A.p2p.getMultiaddrs()[0])
    assert.ok(await until(() => B.board.read().length === 1), 'B asked A for its board on meeting it')
    // said after: carried on the topic
    await until(() => B.p2p.services.pubsub.getSubscribers(A.boardTopic).length > 0
      && A.p2p.services.pubsub.getSubscribers(A.boardTopic).length > 0)
    const v = await A.board.accept(await c.post('after'))
    await A.publishBoard(v.record)
    assert.ok(await until(() => B.board.read().length === 2), 'B heard the post A was given')
    assert.deepEqual(B.board.read().map(p => p.body).sort(), ['after', 'before we met'])
  } finally {
    await A.stop(); await B.stop()
  }
})
