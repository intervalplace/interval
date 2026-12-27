// §5m: THE MOURNER'S GRACE READ A SKILL THAT DOES NOT EXIST.
//
// `prayerKeeps` decided what a dying citizen keeps from `p.skills.prayer`.
// §5m renamed that trade `mourning` and this one read did not follow, so the
// level was always `effLevel(undefined ?? 0)`, which is 1, which is below
// PRAYER_KEEP (70), so the function returned an empty list to everybody who
// ever died. The whole reward of the mourning trade had never once been paid.
//
// It is the ONE thing mourning buys: the guide promises "the dearest priced
// thing you carry survives your death" at seventy and "the two dearest do" at
// mastery, and the trade grants no other power by design. The only thing that
// worked was the king-shroud, which spares its wearer down a separate path, so
// the fault read as "the shroud is good" rather than as a bug.
//
// Through the real death site, because the grace is applied where the killing
// blow lands and a test that fakes `health = 0` skips it entirely.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import E from '../engine.js'

const RULES = 'a'.repeat(64)
const GENESIS = E.makeGenesis('mourn-seed', RULES, 0, 40, 30)
const WID = E.worldId(GENESIS)
const alice = E.generateIdentity()
const bob = E.generateIdentity()

const sign = (fields, who = alice) =>
  E.signInput({ worldId: WID, playerId: who.playerId, ...fields }, who.privateKey)

/** bob, at the given mourning level, carrying one dear thing and one cheap one.
 *  §2b (v8): he stands OUTSIDE the Wilds (which end at 34, 22 on this map),
 *  because nothing comes home from inside them. */
function worldWith(level, at = [36, 25]) {
  const w = E.newWorld(GENESIS)
  E.addPlayer(w, alice.playerId, at[0] - 1, at[1])
  E.addPlayer(w, bob.playerId, at[0], at[1])
  const b = w.players[bob.playerId]
  b.inventory[0] = { item: 'quick-sword', qty: 1 }
  b.inventory[1] = { item: 'logs', qty: 1 }
  if (level !== null) b.skills.mourning = E.XP_TABLE[level]
  return w
}

// The death is real: bob strikes a troll, the troll answers, and bob falls
// where he stands -- the same death site every beast kill goes through.
function killBob(s) {
  const b0 = s.players[bob.playerId]
  E.addMob(s, 'troll-1', 'troll', b0.x + 1, b0.y)
  s = E.nextState(s, [])
  s = E.nextState(s, [sign({ tick: s.tick, type: 'attack', mobId: 'troll-1' }, bob)])
  for (let i = 0; i < 400 && s.players[bob.playerId].deaths === undefined; i++) {
    s.players[bob.playerId].health = Math.min(s.players[bob.playerId].health, 1)
    s = E.nextState(s, [])
  }
  assert.equal(s.players[bob.playerId].deaths, 1, 'bob actually died at the engine path')
  return (s.players[bob.playerId].inventory ?? []).filter(Boolean).map((x) => x.item)
}

// and inside the Wilds, struck down by a citizen, a master keeps nothing
function killBobInTheWilds(s) {
  s = E.nextState(s, [])
  s = E.nextState(s, [sign({ tick: s.tick, type: 'attackp', targetId: bob.playerId })])
  for (let i = 0; i < 400 && s.players[bob.playerId].deaths === undefined; i++) {
    s.players[bob.playerId].health = Math.min(s.players[bob.playerId].health, 2)
    s = E.nextState(s, [])
  }
  assert.equal(s.players[bob.playerId].deaths, 1, 'bob actually died at the engine path')
  return (s.players[bob.playerId].inventory ?? []).filter(Boolean).map((x) => x.item)
}

test('nothing comes home from the Wilds, not even to a master mourner', () => {
  assert.deepEqual(killBobInTheWilds(worldWith(100, [6, 5])), [], 'the Wilds keep everything')
})

test('a mourner below the threshold keeps nothing, as the rule says', () => {
  assert.deepEqual(killBob(worldWith(50)), [], 'under seventy, death takes the pack')
})

test('at the threshold the dearest thing survives the death', () => {
  const kept = killBob(worldWith(70))
  assert.deepEqual(kept, ['quick-sword'],
    'the dearest PRICED thing, and only that one. This was [] for every citizen '
    + 'in every world until `skills.prayer` was corrected to `skills.mourning`.')
})

test('at mastery the two dearest do', () => {
  const kept = killBob(worldWith(100))
  assert.equal(kept.length, 2, 'mastery holds two')
  assert.ok(kept.includes('quick-sword') && kept.includes('logs'))
})

// §6c-iii: AND THE NEWLY ARRIVED KEEP ONE THING. A newcomer spends twenty of
// twenty-two gold on a hatchet; if one death took it they had no way to earn
// another alone. With no standing for a name, the dearest priced thing comes home.
test('a newcomer keeps their dearest priced thing, and only that', () => {
  const w = worldWith(null)
  const b = w.players[bob.playerId]
  b.inventory[0] = { item: 'iron-hatchet', qty: 1 }
  b.inventory[1] = { item: 'logs', qty: 1 }
  assert.deepEqual(killBob(w), ['iron-hatchet'], 'the hatchet comes home and the logs do not')
  // one haul round three counters teaches fifteen levels of wayfaring, and it
  // used to end the keeping in the middle of a first evening
  const h = worldWith(null)
  h.players[bob.playerId].skills.wayfaring = E.XP_TABLE[20]
  h.players[bob.playerId].skills.woodcraft = E.XP_TABLE[8]
  h.players[bob.playerId].inventory[0] = { item: 'iron-hatchet', qty: 1 }
  assert.deepEqual(killBob(h), ['iron-hatchet'], 'and one long haul does not make a settled citizen')
})
