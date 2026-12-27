// EVERY SHAPE THE RULES NAME CAN BE MADE, AND THE WINDOW OFFERS IT.
//
// The four rods and the fire arrows were in the executor and in the skill
// guide, and the validator refused them, so nothing anybody pressed could make
// one. Found by playing an evening as a woodworker.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import E from '../engine.js'

const G = E.makeGenesis('fletching-seed', 'a'.repeat(64), 0, 40, 30)
const WID = E.worldId(G)
const win = fs.readFileSync(new URL('../window-web.html', import.meta.url), 'utf8')

const MAKES = {
  'bow': ['logs'], 'staff': ['logs'], 'wand': ['logs'], 'torch': ['logs'], 'arrows': ['bones'],
  'rod': ['logs', 'logs'], 'oak-rod': ['oak-logs', 'oak-logs'],
  'ironbark-rod': ['ironbark', 'ironbark'], 'heartwood-rod': ['heartwood', 'heartwood'],
  'fire-arrows': ['arrows', 'brimstone'],
  'heartwood-staff': ['heartwood', 'heartwood', 'sigil'],
  'heartwood-bow': ['heartwood', 'heartwood', 'heartwood', 'sigil'],
}

function fletch(make, items, level = 95) {
  const s = E.newWorld(G), a = E.generateIdentity()
  E.addPlayer(s, a.playerId, 36, 25)
  const p = s.players[a.playerId]
  p.skills.woodcraft = E.XP_TABLE[level]
  p.inventory = p.inventory.map((_, i) => items[i] ? { item: items[i], qty: /arrows/.test(items[i]) ? 8 : 1 } : null)
  const t = E.nextState(s, [E.signInput({ worldId: WID, playerId: a.playerId, tick: s.tick,
    type: 'fletch', slot: 0, make }, a.privateKey)])
  return t.players[a.playerId].inventory.filter(Boolean).map((sl) => sl.item)
}

test('every shape can be made of what it is made of', () => {
  for (const [make, items] of Object.entries(MAKES)) {
    const want = make === 'bow' ? /bow$/ : new RegExp('^' + make + '$')
    assert.ok(fletch(make, items).some((i) => want.test(i)), make + ' came to nothing')
  }
})

test('a rod still asks for its level and its wood', () => {
  assert.ok(!fletch('oak-rod', ['oak-logs', 'oak-logs'], 9).includes('oak-rod'), 'oak at nine')
  assert.ok(!fletch('rod', ['logs'], 95).includes('rod'), 'a rod of one log')
  assert.ok(!fletch('oak-rod', ['logs', 'logs'], 95).includes('oak-rod'), 'oak out of plain logs')
})

test('the window offers every shape', () => {
  for (const make of Object.keys(MAKES)) {
    const offered = win.includes("make: '" + make + "'") || win.includes("['" + make + "', ")
    assert.ok(offered, make + ' is not offered anywhere in the window')
  }
})
