// COOKING, WHEREVER THE WORLD SAYS A FIRE IS. Found by a newcomer standing at
// the hearth in Eastmere with six raw fish and a feed that said "You start
// cooking your catch".
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import E from '../engine.js'

const G = E.makeGenesis('cooking-seed', 'a'.repeat(64), 0, 40, 30)
const WID = E.worldId(G)
const win = fs.readFileSync(new URL('../window-web.html', import.meta.url), 'utf8')

function cookAt(type, item, more = {}, on = false) {
  const s = E.newWorld(G), a = E.generateIdentity()
  E.addPlayer(s, a.playerId, 36, 25)
  if (type) { E.addNode(s, 'fire-1', type, on ? 36 : 37, 25); Object.assign(s.nodes['fire-1'], more) }
  s.players[a.playerId].skills.shorecraft = E.XP_TABLE[60]
  s.players[a.playerId].inventory[0] = { item, qty: 1 }
  const t = E.nextState(s, [E.signInput({ worldId: WID, playerId: a.playerId, tick: s.tick, type: 'cook', slot: 0 }, a.privateKey)])
  return t.players[a.playerId].inventory.filter(Boolean).map((sl) => sl.item)[0]
}

test('a hearth cooks, and an open field does not', () => {
  assert.match(cookAt('hearth', 'raw-fish'), /^(cooked|charred)-fish$/)
  assert.match(cookAt('hearth', 'flour'), /bread$/)
  assert.equal(cookAt(null, 'raw-fish'), 'raw-fish')
})

test('§20a: a burning watchfire cooks, and a cold one does not', () => {
  assert.match(cookAt('watchfire', 'raw-fish', { fuelUntil: 500 }), /^(cooked|charred)-fish$/)
  assert.match(cookAt('watchfire', 'raw-fish', { fuelUntil: 500 }, true), /^(cooked|charred)-fish$/, 'nor standing in it')
  assert.equal(cookAt('watchfire', 'raw-fish', { fuelUntil: 0 }), 'raw-fish')
})

test('the window cooks at every fire the world does', () => {
  const at = win.indexOf('const besideFire =')
  const body = win.slice(at, win.indexOf('\n', win.indexOf('<= 1)', at)))
  for (const t of ['campfire', 'fire', 'hearth', 'watchfire']) assert.ok(body.includes("'" + t + "'"), t)
  const go = win.indexOf("intent?.kind === 'cookall'")
  assert.match(win.slice(go, go + 700), /besideFire\(me, s\)/, 'the cooking looks for a fire of its own again')
})
