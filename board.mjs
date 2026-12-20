// THE BOARD
//
// Coordination that does not belong inside the world. Public chat is for what
// is happening now, where you are standing; this is for what is happening
// later, to someone who is not here. Selling four hundred logs, asking how
// smithing works, arranging to meet.
//
// It has no accounts, because the world already gave everyone an identity. A
// post is signed with the same key that swings an axe, and the node checks
// that signature against the same public key the hiscores rank. Nobody can
// post as someone else, and nobody has to be trusted for that to be true.
//
// Spam is answered by the one thing this world has that cannot be forged in
// bulk: TIME. Posting asks for a standing, and standing is minutes of real
// work per identity, charged at 600ms an action with no way to hurry it. Above
// that line there is a FLAT daily allowance. Flat, not scaled by standing: a
// newcomer with a question needs the board more than a master does, and
// rationing speech by rank is how a forum turns into a hierarchy.
//
// This module is Class C. It knows nothing about the rules of the world and
// the world knows nothing about it: it reads standing, and that is all.
//
// IT IS HELD BY EVERY NODE, NOT BY ONE. The board used to be one file on one
// pillar, which made it the first thing to fall: the world outlives any
// machine, and the board did not. Every post and every keeper's instruction
// carries its author's signature, so a node can take one from a stranger and
// check it without trusting the stranger. So the board is passed around the
// same network the world is, each node keeps its own bounded copy, and each
// node applies the same rules to what it is handed as to what is posted to it
// directly. Nothing here is consensus: two nodes may disagree about a post at
// the edge of a daily allowance, and that is fine for a noticeboard.
import fs from 'node:fs'
import { webcrypto } from 'node:crypto'

export const BOARD_DEFAULTS = {
  file: 'board/posts.json',
  moderators: [],       // citizen keys allowed to remove and silence
  minStanding: 50,      // roughly a quarter hour of actually being here
  perDay: 10,
  max: 5000,            // the file is bounded; the oldest fall off the end
  page: 200,
  subjectMax: 80,
  bodyMax: 2000,
  skewMs: 600000,       // ten minutes either side of now
  keepMs: 90 * 86400000, // a post older than this is not taken from the network
}
const DAY_MS = 86400000

// The exact bytes a citizen signs. The browser builds this same string; if the
// two ever disagree, every post fails to verify loudly rather than something
// subtler going wrong quietly.
export const boardSigned = (p) =>
  JSON.stringify({ body: p.body, key: p.key, subject: p.subject, ts: p.ts })

// Moderation is signed the same way an ordinary post is. There is no password
// and no admin session: a moderator is a citizen key named in the config, and
// their instruction carries their signature exactly as their words would. So
// the board has no secret to leak, and every removal has an author.
export const modSigned = (m) =>
  JSON.stringify({ act: m.act, key: m.key, target: m.target, ts: m.ts, why: m.why ?? '' })

export async function verifySigned(bytes, keyHex, sigHex) {
  try {
    const raw = Buffer.from(String(keyHex), 'hex')
    if (raw.length !== 32) return false
    const pub = await webcrypto.subtle.importKey('raw', raw, { name: 'Ed25519' }, true, ['verify'])
    return await webcrypto.subtle.verify({ name: 'Ed25519' }, pub,
      Buffer.from(String(sigHex), 'hex'), Buffer.from(bytes, 'utf8'))
  } catch { return false }
}

export const verifyPost = (post) => verifySigned(boardSigned(post), post.key, post.sig)

// A post's name is the hash of its own signature: unique, deterministic, and
// derived from something nobody but its author could have produced.
async function postId(sig) {
  const h = await webcrypto.subtle.digest('SHA-256', Buffer.from(String(sig), 'hex'))
  return Buffer.from(h).toString('hex').slice(0, 16)
}

export function makeBoard(opts = {}) {
  const C = { ...BOARD_DEFAULTS, ...opts }
  // how the board learns who someone is. Injected, so this module never
  // reaches into the world's state itself.
  const lookup = opts.lookup ?? (() => null)
  const now = opts.now ?? (() => Date.now())

  // HELD IN MEMORY, written through. A node catching up from a peer takes in
  // thousands of records at once, and reading and rewriting the whole file for
  // each one of them was quadratic in the size of the board.
  let D = null
  let batching = false, dirty = false
  const load = () => {
    if (D) return D
    try {
      const j = JSON.parse(fs.readFileSync(C.file))
      D = {
        posts: Array.isArray(j.posts) ? j.posts : [],
        silenced: j.silenced && typeof j.silenced === 'object' ? j.silenced : {},
        removals: Array.isArray(j.removals) ? j.removals : [],
      }
    } catch { D = { posts: [], silenced: {}, removals: [] } }
    return D
  }
  const save = (d) => {
    // posts arrive from the network out of order, so the board is kept in the
    // order they were WRITTEN, and the oldest are the ones that fall off
    d.posts.sort((x, y) => x.ts - y.ts)
    if (d.posts.length > C.max) d.posts = d.posts.slice(-C.max)
    // the removal log is kept, and kept longer than the posts: a board whose
    // moderator can quietly unmake things is worse than one with no moderator
    if (d.removals.length > C.max) d.removals = d.removals.slice(-C.max)
    if (batching) { dirty = true; return }
    fs.mkdirSync(C.file.replace(/\/[^/]*$/, '') || '.', { recursive: true })
    const tmp = C.file + '.tmp-' + process.pid
    fs.writeFileSync(tmp, JSON.stringify({ posts: d.posts, silenced: d.silenced, removals: d.removals }))
    fs.renameSync(tmp, C.file)   // atomic: a crash never leaves half a board
  }
  const read = () => load().posts
  const isMod = (k) => C.moderators.includes(String(k))

  // THE SHAPE OF A POST, checked the same way wherever it came from.
  function shape(post) {
    for (const k of ['key', 'subject', 'body', 'ts', 'sig']) {
      if (typeof post?.[k] === 'undefined') return { code: 400, why: 'a post needs ' + k }
    }
    if (!/^[0-9a-f]{64}$/.test(String(post.key))) return { code: 400, why: 'that is not a citizen key' }
    if (!/^[0-9a-f]{128}$/.test(String(post.sig))) return { code: 400, why: 'that is not a signature' }
    const subject = String(post.subject).trim(), body = String(post.body).trim()
    if (subject.length > C.subjectMax) return { code: 400, why: 'the subject is too long' }
    if (!body) return { code: 400, why: 'the post is empty' }
    if (body.length > C.bodyMax) return { code: 400, why: 'the post is too long (' + C.bodyMax + ' characters)' }
    const ts = Number(post.ts)
    if (!Number.isFinite(ts)) return { code: 400, why: 'that post has no time' }
    return { subject, body, ts }
  }

  // EVERYTHING AFTER THE CLOCK, shared by both doors. `ts` is the post's own
  // time, and the daily allowance is counted back from it rather than from
  // now: a post handed on by a node that was asleep for a day must be judged
  // by the day it was written in.
  async function admit(post, { subject, body, ts }) {
    // the signature is checked over the TRIMMED text, which is what gets
    // stored: otherwise a post could be signed as one thing and kept as another
    if (!(await verifyPost({ ...post, subject, body })))
      return { code: 403, why: 'that signature does not belong to that key' }

    const id = await postId(post.sig)
    const d = load()
    if (d.posts.some(p => p.id === id)) return { ok: true, seen: true }
    // A REMOVED POST STAYS REMOVED. Without this, any node that kept a copy
    // could hand it back and undo a keeper's removal everywhere.
    if (d.removals.some(r => r.id === id)) return { code: 410, why: 'that post was removed' }

    const sil = d.silenced[String(post.key)]
    if (sil && !sil.lifted && (!sil.until || sil.until > ts)) {
      return { code: 403, why: 'this key is silenced on the board' + (sil.why ? ': ' + sil.why : '') }
    }

    const who = lookup(String(post.key))
    if (!who) return { code: 403, why: 'no such citizen in this world. Enter it first, then post.' }
    if (who.standing < C.minStanding) {
      return { code: 403, why: 'the board asks for a standing of ' + C.minStanding
        + '. Yours is ' + who.standing + '. Spend a little time in the world and come back.' }
    }
    // removals count against the day's allowance too: deleting a post must not
    // hand its author a fresh one to replace it with
    const inDay = (t) => t <= ts && ts - t < DAY_MS
    const spent = d.posts.filter(p => p.key === post.key && inDay(p.ts)).length
      + d.removals.filter(r => r.author === post.key && inDay(r.wrote ?? r.ts)).length
    if (spent >= C.perDay) {
      return { code: 429, why: 'that is ' + C.perDay + ' posts today. The board keeps its own pace.' }
    }
    // THE SIGNATURE IS KEPT, because it is what lets this node hand the post
    // on: a post without one is a claim, and no other node could check it.
    const rec = { key: String(post.key), subject, body, ts, sig: String(post.sig) }
    d.posts.push({ id, ...rec, name: who.name ?? null, standing: who.standing, calling: who.calling ?? null })
    save(d)
    return { ok: true, id, record: { kind: 'post', ...rec } }
  }

  // FROM A CITIZEN, through this node's own door. Held to now, because an old
  // timestamp sent straight to a node is a replay and a future one is a clock
  // that cannot be trusted to order anything.
  async function accept(post) {
    const sh = shape(post)
    if (sh.code) return sh
    if (Math.abs(now() - sh.ts) > C.skewMs)
      return { code: 400, why: 'that post is not from now (check your clock)' }
    return admit(post, sh)
  }

  // FROM ANOTHER NODE. A post may be days old by the time it arrives, so the
  // clock is only held to a window: nothing from the future, and nothing older
  // than the board keeps. Replaying an old post is harmless, because a post is
  // named by its own signature and the same one is only ever kept once.
  async function ingestPost(post) {
    const sh = shape(post)
    if (sh.code) return sh
    if (sh.ts - now() > C.skewMs) return { code: 400, why: 'that post is from the future' }
    if (now() - sh.ts > C.keepMs) return { code: 400, why: 'that post is older than the board keeps' }
    return admit(post, sh)
  }

  // ---- moderation ----
  // Signed like any other post, by a key named in the config. No password, no
  // session, nothing to leak. Every removal is recorded with its author, and
  // the record outlives the thing removed. The signed instruction itself is
  // kept, so that it can be handed on and checked by every other node.
  //
  // A NODE HONOURS ONLY ITS OWN KEEPERS. An instruction signed by a key this
  // node does not name is refused here, however many other nodes took it.
  async function apply(m, fresh) {
    for (const k of ['key', 'act', 'target', 'ts', 'sig']) {
      if (typeof m?.[k] === 'undefined') return { code: 400, why: 'that instruction needs ' + k }
    }
    if (!/^[0-9a-f]{64}$/.test(String(m.key))) return { code: 400, why: 'that is not a citizen key' }
    if (!/^[0-9a-f]{128}$/.test(String(m.sig))) return { code: 400, why: 'that is not a signature' }
    const ts = Number(m.ts)
    if (!Number.isFinite(ts)) return { code: 400, why: 'that instruction has no time' }
    if (fresh && Math.abs(now() - ts) > C.skewMs) return { code: 400, why: 'that instruction is not from now' }
    if (!fresh && ts - now() > C.skewMs) return { code: 400, why: 'that instruction is from the future' }
    if (!isMod(m.key)) return { code: 403, why: 'that key does not keep this board' }
    if (!(await verifySigned(modSigned(m), m.key, m.sig)))
      return { code: 403, why: 'that signature does not belong to that key' }

    const signed = { kind: 'mod', key: String(m.key), act: String(m.act), target: String(m.target),
                     ts, why: String(m.why ?? ''), sig: String(m.sig) }
    if (m.until !== undefined) signed.until = m.until
    const d = load()
    const why = String(m.why ?? '').slice(0, 200)
    if (m.act === 'remove') {
      const target = String(m.target)
      if (d.removals.some(r => r.id === target)) return { ok: true, seen: true }
      const i = d.posts.findIndex(p => p.id === target)
      // A REMOVAL MAY ARRIVE BEFORE ITS POST. The tombstone is written either
      // way, so the post is refused when it does turn up.
      if (i === -1 && fresh) return { code: 404, why: 'no such post' }
      const gone = i === -1 ? null : d.posts.splice(i, 1)[0]
      d.removals.push({ id: target, author: gone?.key ?? null, subject: gone?.subject ?? null,
                        wrote: gone?.ts ?? null, by: String(m.key), ts, why, signed })
      save(d)
      return { ok: true, removed: target, record: signed }
    }
    if (m.act === 'silence' || m.act === 'unsilence') {
      const target = String(m.target)
      if (!/^[0-9a-f]{64}$/.test(target)) return { code: 400, why: 'silence names a citizen key' }
      // THE LATER INSTRUCTION WINS, whatever order they arrive in, so two nodes
      // that hear a silence and its lifting in opposite orders still agree.
      const last = d.silenced[target]
      if (last && last.ts >= ts) return { ok: true, seen: true }
      if (m.act === 'unsilence') d.silenced[target] = { by: String(m.key), ts, lifted: true, signed }
      else d.silenced[target] = { by: String(m.key), ts, why, until: Number(m.until) || null, signed }
      save(d)
      return { ok: true, record: signed }
    }
    return { code: 400, why: 'no such instruction' }
  }
  const moderate = (m) => apply(m, true)

  // ONE DOOR FOR EVERYTHING THE NETWORK HANDS OVER.
  async function ingest(rec) {
    if (rec?.kind === 'post') return ingestPost(rec)
    if (rec?.kind === 'mod') return apply(rec, false)
    return { code: 400, why: 'not a board record' }
  }
  // A WHOLE PEER'S BOARD AT ONCE, written to disk once. Keepers' instructions
  // go first, so a removal is on file before the post it removes can arrive.
  async function ingestMany(recs) {
    const list = (Array.isArray(recs) ? recs : [])
    list.sort((x, y) => (x?.kind === 'mod' ? 0 : 1) - (y?.kind === 'mod' ? 0 : 1))
    let taken = 0
    batching = true
    try {
      for (const r of list) {
        const v = await ingest(r).catch(() => null)
        if (v?.ok && !v.seen) taken++
      }
    } finally {
      batching = false
      if (dirty) { dirty = false; save(load()) }
    }
    return taken
  }

  // WHAT THIS NODE CAN HAND A PEER: every post that still has its signature,
  // and every keeper's instruction. Posts written before the board was passed
  // around were stored without one, so they stay on the node that has them.
  function snapshot() {
    const d = load()
    const out = []
    for (const r of d.removals) if (r.signed) out.push(r.signed)
    for (const s of Object.values(d.silenced)) if (s.signed) out.push(s.signed)
    for (const p of d.posts) if (p.sig) out.push({ kind: 'post', key: p.key, subject: p.subject,
                                                   body: p.body, ts: p.ts, sig: p.sig })
    return out
  }

  // a lifted silence is kept so its time can be compared, but it silences nobody
  const silencedNow = () => Object.fromEntries(
    Object.entries(load().silenced).filter(([, s]) => !s.lifted))

  return {
    config: C,
    read,
    silenced: silencedNow,
    removals: () => load().removals,
    latest: () => read().slice(-C.page).reverse(),
    isMod,
    accept,
    moderate,
    ingest,
    ingestMany,
    snapshot,
  }
}
