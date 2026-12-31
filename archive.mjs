// archive.mjs: THE CITIZENS WHO WERE PUT AWAY, KEPT.
//
// §5g takes a citizen long absent out of the tick and leaves one root behind.
// The engine says the record itself "is kept by every node on disk", and until
// this file existed no node kept it: a citizen put away was provable by nobody
// and could not come back. This keeps the record, and hands it to whoever asks
// for it together with the path that proves it.
//
// NOBODY HAS TO BE TRUSTED TO HOLD IT. The digest of the record is in the
// world's own root, so an altered one is refused at the door, and only the
// citizen's own key can file the `restore` that uses it. It is public for the
// same reason the living are: a record holds no secret.
//
// The rules this keeps:
//   - A record is written down before anything else happens to that interval.
//   - Nothing is served unless the tree here builds the root the world holds.
//   - A record that has been used is moved aside, never deleted.
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import E from './engine.js'

const nc = createRequire(import.meta.url)('crypto')
const H = (s) => nc.createHash('sha256').update(s).digest('hex')
const D = E.SMT_DEPTH
const isPid = (s) => typeof s === 'string' && /^[0-9a-f]{64}$/.test(s)
const bitOf = (pid, d) => (parseInt(pid[d >> 2], 16) >> (3 - (d % 4))) & 1
const join = (l, r) => H('interval:smt:node' + l + r)
// the root of an empty subtree, by how many levels it has under it
const NONE = [H('interval:smt:empty')]
for (let i = 0; i < D; i++) NONE.push(join(NONE[i], NONE[i]))

export const digestOf = (record) => H(E.canonical(record))

// ---- the tree ----
//
// The same tree the engine folds, held so that putting one citizen in or
// taking one out costs sixty four hashes rather than a rebuild. A subtree with
// one citizen in it is kept as that citizen and nothing under them, which is
// what makes it small.
function leafAt (pid, digest, depth) {
  let h = H('interval:smt:leaf' + pid + digest)
  for (let d = D - 1; d >= depth; d--) h = bitOf(pid, d) ? join(NONE[D - 1 - d], h) : join(h, NONE[D - 1 - d])
  return { pid, digest, h }
}
const hashAt = (n, depth) => n ? n.h : NONE[D - depth]
const forkAt = (l, r, depth) => ({ l, r, h: join(hashAt(l, depth + 1), hashAt(r, depth + 1)) })

function put (n, pid, digest, depth) {
  if (!n || n.pid === pid) return leafAt(pid, digest, depth)
  // two ids alike in every level of the tree share one slot, and the world
  // itself never puts the second one away
  if (depth === D) return n
  if (n.pid) {
    const down = leafAt(n.pid, n.digest, depth + 1)
    n = bitOf(n.pid, depth) ? { l: null, r: down } : { l: down, r: null }
  }
  return bitOf(pid, depth)
    ? forkAt(n.l, put(n.r, pid, digest, depth + 1), depth)
    : forkAt(put(n.l, pid, digest, depth + 1), n.r, depth)
}
function drop (n, pid, depth) {
  if (!n) return null
  if (n.pid) return n.pid === pid ? null : n
  const l = bitOf(pid, depth) ? n.l : drop(n.l, pid, depth + 1)
  const r = bitOf(pid, depth) ? drop(n.r, pid, depth + 1) : n.r
  const only = !l ? r : !r ? l : null
  if (!l && !r) return null
  return only?.pid ? leafAt(only.pid, only.digest, depth) : forkAt(l, r, depth)
}

export class ArchiveTree {
  constructor (leaves = []) {
    this.top = null
    this.leaves = new Map()
    for (const [pid, digest] of leaves) this.set(pid, digest)
  }

  get size () { return this.leaves.size }
  root () { return hashAt(this.top, 0) }
  set (pid, digest) { this.top = put(this.top, pid, digest, 0); this.leaves.set(pid, digest) }
  delete (pid) { this.top = drop(this.top, pid, 0); this.leaves.delete(pid) }

  // The path for a citizen in the tree, or for the empty slot of one who is
  // not: the first is what a `restore` carries and the second an `archive`.
  path (pid) {
    let bits = '', n = this.top
    const sibs = []
    for (let d = 0; d < D; d++) {
      let sib = null
      if (n?.pid) {
        if (n.pid !== pid && bitOf(n.pid, d) !== bitOf(pid, d)) { sib = leafAt(n.pid, n.digest, d + 1); n = null }
      } else if (n) {
        sib = bitOf(pid, d) ? n.l : n.r
        n = bitOf(pid, d) ? n.r : n.l
      }
      bits += sib ? '1' : '0'
      if (sib) sibs.push(sib.h)
    }
    return { bits, sibs: sibs.reverse() }
  }
}

// ---- the record exactly as it was sealed ----
//
// A citizen is put away in the middle of an interval, after whatever else that
// interval had already done to them, so the record is in neither the state
// before nor the state after. The engine hashes it, though, and hashing it is
// the only thing it does with it. So the interval is run once more with the
// hashing listened to, and what was hashed under the digest in the tree is the
// record. Only an interval in which somebody was put away pays for this.
function sealedIn (prev, inputs, beacon, subjects) {
  const texts = new Map(), digests = new Map()
  const real = nc.createHash
  nc.createHash = (...a) => {
    const h = real.call(nc, ...a), parts = []
    const update = h.update.bind(h), digest = h.digest.bind(h)
    h.update = (d, enc) => { parts.push(typeof d === 'string' ? Buffer.from(d, enc) : Buffer.from(d)); update(d, enc); return h }
    h.digest = (enc) => {
      const out = digest(), whole = Buffer.concat(parts)
      if (whole[0] === 0x7b) texts.set(out.toString('hex'), whole.toString())       // {
      else if (whole.length === LEAF.length + 128 && whole.toString('latin1', 0, LEAF.length) === LEAF) {
        const s = whole.toString('latin1', LEAF.length)
        if (subjects.has(s.slice(0, 64))) digests.set(s.slice(0, 64), s.slice(64))
      }
      return enc ? out.toString(enc) : out
    }
    return h
  }
  try { E.nextState(prev, inputs, beacon) } finally { nc.createHash = real }
  const out = new Map()
  for (const [pid, digest] of digests) if (texts.has(digest)) out.set(pid, { digest, text: texts.get(digest) })
  return out
}
const LEAF = 'interval:smt:leaf'

const askFor = async (url) => {
  const r = await fetch(url, { signal: AbortSignal.timeout(5000) })
  return r.ok ? r.json() : null
}

const folderOf = (dir, worldId) => path.join(dir, String(worldId).slice(0, 16))

// THE FILE'S NAME CARRIES THE DIGEST, so the folder's own listing is the tree.
// One file that has gone bad then costs one citizen their record until another
// node lends it, rather than costing everybody the tree it stood in.
function listOf (folder) {
  let names = []
  try { names = fs.readdirSync(folder) } catch { return [] }
  return names.sort().map((f) => /^([0-9a-f]{64})\.([0-9a-f]{64})\.json$/.exec(f)).filter(Boolean).map((m) => [m[1], m[2]])
}

// Everybody put away in a world that has stopped, for the crossing to carry.
// `sound` says whether they are exactly the ones that world's root names.
export function putAwayIn (dir, worldId, state) {
  const folder = folderOf(dir, worldId), players = {}
  const root = state?.archiveRoot ?? E.EMPTY_ROOT
  const leaves = listOf(folder)
  for (const [pid, digest] of leaves) {
    try {
      const r = JSON.parse(fs.readFileSync(path.join(folder, pid + '.' + digest + '.json'), 'utf8'))
      if (digestOf(r) === digest) players[pid] = r
    } catch { /* said by `sound` */ }
  }
  return { players, sound: Object.keys(players).length === leaves.length && new ArchiveTree(leaves).root() === root }
}

export class Archive {
  constructor ({ dir, worldId, log = () => {} }) {
    this.worldId = worldId
    this.log = log
    this.folder = folderOf(dir, worldId)
    this.unsaved = new Map()          // pid -> [digest, text]: a record the disk would not take yet
    this.tree = new ArchiveTree(listOf(this.folder))
  }

  ready (state) { return this.tree.root() === (state.archiveRoot ?? E.EMPTY_ROOT) }

  fileOf (pid, digest) { return path.join(this.folder, pid + '.' + digest + '.json') }

  keep (pid, digest, text) {
    this.unsaved.set(pid, [digest, text])
    try {
      fs.mkdirSync(this.folder, { recursive: true })
      const tmp = this.fileOf(pid, digest) + '.tmp'
      const fd = fs.openSync(tmp, 'w')
      try { fs.writeSync(fd, text); fs.fsyncSync(fd) } finally { fs.closeSync(fd) }
      fs.renameSync(tmp, this.fileOf(pid, digest))
      for (const [p, d] of listOf(this.folder)) if (p === pid && d !== digest) fs.rmSync(this.fileOf(p, d))
      try { const dd = fs.openSync(this.folder, 'r'); try { fs.fsyncSync(dd) } finally { fs.closeSync(dd) } } catch { /* not every disk can */ }
      this.unsaved.delete(pid)
      return true
    } catch (e) {
      this.log('COULD NOT WRITE the record of ' + pid.slice(0, 12) + '… (' + e.message
        + '): it is held in memory only, and tried again every interval')
      return false
    }
  }

  // ONE INTERVAL. Called with the world before it and after it, for every
  // interval a node runs or runs again. Doing the same one twice is harmless,
  // which is what a node that restarts behind its own disk needs.
  step (prev, next, inputs, beacon) {
    for (const [pid, [digest, text]] of [...this.unsaved]) this.keep(pid, digest, text)
    if (prev.archiveRoot === next.archiveRoot) return
    const was = this.ready(prev)
    const gone = new Set((inputs ?? []).filter((i) => i?.type === 'archive' && prev.players[i.subject] && !next.players[i.subject])
      .map((i) => i.subject))
    if (gone.size) {
      const sealed = sealedIn(prev, inputs, beacon, gone)
      for (const pid of gone) {
        const got = sealed.get(pid)
        if (!got) { this.log('the record of ' + pid.slice(0, 12) + '… was not found in the interval that put them away'); continue }
        this.keep(pid, got.digest, got.text)
        this.tree.set(pid, got.digest)
      }
    }
    for (const i of inputs ?? []) {
      if (i?.type !== 'restore' || prev.players[i.playerId] || !next.players[i.playerId]) continue
      const digest = this.tree.leaves.get(i.playerId)
      if (!digest || digest !== digestOf(i.record)) continue
      this.tree.delete(i.playerId)
      this.unsaved.delete(i.playerId)
      try {
        const back = path.join(this.folder, 'returned')
        fs.mkdirSync(back, { recursive: true })
        fs.renameSync(this.fileOf(i.playerId, digest), path.join(back, path.basename(this.fileOf(i.playerId, digest))))
      } catch { /* it was never on this disk */ }
    }
    if (was && !this.ready(next)) this.log('out of step with the archive the world holds at tick ' + next.tick)
  }

  record (pid) {
    const digest = this.tree.leaves.get(pid)
    if (!digest) return null
    try {
      const r = JSON.parse(this.unsaved.get(pid)?.[1] ?? fs.readFileSync(this.fileOf(pid, digest), 'utf8'))
      if (digestOf(r) === digest) return r
    } catch { /* below */ }
    // gone bad on this disk: put out of the way, so that it is asked for again
    try { fs.renameSync(this.fileOf(pid, digest), this.fileOf(pid, digest) + '.bad') } catch { /* it is not there at all */ }
    return null
  }

  // Who is in the tree and is not on this disk, which is a node that joined
  // after they were put away.
  missing () {
    const here = new Set(listOf(this.folder).map(([pid, digest]) => pid + digest))
    return [...this.tree.leaves].filter(([pid, digest]) => !this.unsaved.has(pid) && !here.has(pid + digest)).map(([pid]) => pid)
  }

  // THE ANSWER TO SOMEBODY ASKING, checked before it is given.
  //   { ready: false }                       this node cannot say
  //   { ready: true, held: false, path }     nobody put them away; their empty slot
  //   { ready: true, held: true, record, path }
  // `record` is null when they are in the tree and their file is elsewhere.
  ask (state, pid) {
    if (!this.ready(state)) return { ready: false }
    const held = this.tree.leaves.has(pid), p = this.tree.path(pid)
    const root = state.archiveRoot ?? E.EMPTY_ROOT
    if (!E.provesDigest(root, pid, held ? this.tree.leaves.get(pid) : null, p)) return { ready: false }
    return held ? { ready: true, held, record: this.record(pid), path: p } : { ready: true, held, path: p }
  }

  // The same answer as a page: [status, body]. `pid` may be null, which asks
  // for the list a node that joined late builds its own tree from.
  page (state, pid) {
    const base = { worldId: this.worldId, tick: state.tick, archiveRoot: state.archiveRoot ?? E.EMPTY_ROOT }
    if (pid !== null && !isPid(pid)) return [400, { error: 'pid is a citizen id: 64 hex digits' }]
    if (!this.ready(state)) return [503, { ...base, error: 'this node was not here when they were put away, and is still asking the others for the records' }]
    if (pid === null) return [200, { ...base, leaves: [...this.tree.leaves] }]
    const a = this.ask(state, pid)
    if (!a.ready || (a.held && !a.record)) return [503, { ...base, held: a.held ?? null, error: 'this node knows they were put away and does not hold the record' }]
    return [200, { ...base, held: a.held, record: a.record ?? null, path: a.path }]
  }

  // ---- asking the other nodes of this world ----
  //
  // For a node that was not there when it happened. Their list is believed only
  // if it builds the root this world holds, and each record only if it hashes
  // to the digest in that list. `fetchJson(url)` gives the answer or null.
  async borrow (getState, peers, fetchJson = askFor) {
    peers = peers.map((at) => at.replace(/\/+$/, ''))
    if (this.ready(getState()) && !this.missing().length) return true
    for (const at of peers) {
      if (this.ready(getState())) break
      const j = await fetchJson(at + '/api/archive').catch(() => null)
      if (!Array.isArray(j?.leaves) || !j.leaves.every((l) => Array.isArray(l) && isPid(l[0]) && isPid(l[1]))) continue
      const t = new ArchiveTree(j.leaves)
      if (t.root() !== (getState().archiveRoot ?? E.EMPTY_ROOT)) continue
      this.tree = t
      this.log(at + ' said who is put away and the root agrees: ' + t.size)
    }
    if (!this.ready(getState())) return false
    for (const pid of this.missing()) {
      for (const at of peers) {
        const j = await fetchJson(at + '/api/archive?pid=' + pid).catch(() => null)
        if (!j?.record) continue
        let text
        try { text = E.canonical(j.record) } catch { continue }
        if (H(text) !== this.tree.leaves.get(pid)) continue
        this.keep(pid, H(text), text)
        break
      }
    }
    return true
  }
}

export default { Archive, ArchiveTree, putAwayIn, digestOf }
