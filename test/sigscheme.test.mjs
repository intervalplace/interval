// THE SIGNATURE SCHEME IS NAMED, SO IT CAN BE CHANGED.
//
// ed25519 falls to a large quantum computer. The way out is a refounding that
// names a post-quantum scheme, and these check the parts fixed now so that day
// needs no redesign: a genesis names its scheme in one way only, a key file
// says what it holds, and a key of a scheme the engine lacks is refused rather
// than read as ed25519.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import E from '../engine.js'

const g = () => E.makeGenesis('sig-scheme', 'a'.repeat(64), 0, 20, 20)

test('this constitution knows ed25519, and a genesis that says nothing means it', () => {
  assert.deepEqual([...E.SIG_SCHEMES], ['ed25519'])
  assert.equal(E.sigSchemeOf(g()), 'ed25519')
  assert.equal(E.validateGenesis(g()), null)
})

test('ed25519 has one representation: the field left out', () => {
  assert.match(E.validateGenesis({ ...g(), sigScheme: 'ed25519' }), /leaving the field out/)
})

test('a scheme this constitution does not have is refused at genesis', () => {
  for (const v of ['ml-dsa-44', '', 7, null]) assert.match(String(E.validateGenesis({ ...g(), sigScheme: v })), /sigScheme/)
})

test('a key file says which scheme it holds, and one from before still loads', () => {
  const id = E.generateIdentity()
  const out = E.exportIdentity(id)
  assert.equal(out.alg, 'ed25519')
  assert.equal(E.importIdentity(out).playerId, id.playerId)
  const { alg, ...old } = out
  assert.equal(E.importIdentity(old).playerId, id.playerId)
})

test('a key of another scheme is refused by name, never tried as ed25519', () => {
  const out = E.exportIdentity(E.generateIdentity())
  assert.throws(() => E.importIdentity({ ...out, alg: 'ml-dsa-44' }), /ml-dsa-44/)
})

test('a key file of another scheme is not minted over', () => {
  const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'sig-')), 'id.json')
  const held = { ...E.exportIdentity(E.generateIdentity()), alg: 'ml-dsa-44' }
  fs.writeFileSync(file, JSON.stringify(held))
  assert.throws(() => E.loadOrCreateIdentity(fs, file))
  assert.deepEqual(JSON.parse(fs.readFileSync(file, 'utf8')), held)
})
