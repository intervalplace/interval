// RUNNING A NODE YOURSELF, FROM ONE LINE.
//
// Somebody who pastes that line has never read a word of this repository, so
// nothing on the way can be left for them to work out: the address must be a
// node's, the node must answer everything the window asks of it, and the two
// scripts must be the ones the page shows.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8')

test('a node somebody runs at home answers everything the window asks for', () => {
  const win = read('window-web.html')
  const asked = new Set()
  for (const m of win.matchAll(/(?:api\(|import\(|fetch\(|(?:base|cand) \+ |new Audio\(|loadEngine\()\s*['"`](\/[a-z][A-Za-z0-9._/-]*)/g)) asked.add(m[1])
  assert.ok(asked.size >= 12, 'found only ' + [...asked].join(' '))
  assert.ok(asked.has('/api/tables') && asked.has('/dial.mjs') && asked.has('/api/home'))
  const answers = read('world-http.mjs') + read('door.mjs')
  const silent = [...asked].filter((p) => !answers.includes(p.endsWith('/') ? `'${p}` : `'${p}'`) && !answers.includes(p.replace(/\//g, '\\/')))
  assert.deepEqual(silent, [], 'the window asks for these and a door has no answer: ' + silent.join(' '))
})

test('a door opens the window that is kept up', () => {
  const door = read('door.mjs')
  const sent = [...door.matchAll(/sendFile\('\.\/(window-[a-z0-9-]+\.html)'/g)].map((m) => m[1])
  assert.deepEqual([...new Set(sent)], ['window-web.html'])
})

test('nothing joins the world by the address of its web page', () => {
  // interval.place is files. A node is asked for the founding, so it must be one
  for (const f of ['door.mjs', 'join.mjs'])
    assert.match(read(f), /INTERVAL_WORLD \|\| 'node\.interval\.place'/, f)
  assert.match(read('window-web.html'), /const NODE_FALLBACKS = \['https:\/\/node\.interval\.place'\]/)
  assert.match(read('build-window.mjs'), /arg\('nodes', 'https:\/\/node\.interval\.place'\)/)
})

test('the page, the scripts and the door agree', () => {
  const page = read('site/node.html'), sh = read('site/node.sh'), ps = read('site/node.ps1')
  for (const [src, line] of [[sh, 'curl -fsSL https://interval.place/node.sh | sh'], [ps, 'irm https://interval.place/node.ps1 | iex']]) {
    assert.ok(page.includes(line), 'the page shows ' + line)
    assert.ok(src.includes(line), 'and the script says so of itself')
    assert.match(src, /door\.mjs'? '?--open/)
    assert.ok(!/[^\n\x20-\x7e]/.test(src), 'plain letters only: old PowerShell reads anything else wrong')
  }
  const of = (s) => /v(\d+)\.(\d+)\.\d+/.exec(s)
  assert.equal(of(sh)[0], of(ps)[0], 'one Node.js for everybody')
  const [, need, needMinor] = /(\d+)\.(\d+)/.exec(JSON.parse(read('package.json')).engines.node)
  const [, got, gotMinor] = of(sh)
  assert.ok(+got > +need || (+got === +need && +gotMinor >= +needMinor), 'and new enough')
  assert.equal([...sh.matchAll(/want=[0-9a-f]{64} /g)].length, 4)
  assert.equal([...ps.matchAll(/\$want = '[0-9a-f]{64}'/g)].length, 2)
  if (process.platform !== 'win32') execFileSync('sh', ['-n', path.join(root, 'site/node.sh')])
})

test('the page is quiet and says only what is true', () => {
  assert.ok(!/href="\/node"/.test(read('site/index.html')), 'the front page does not lead with it')
  const nav = read('site/nav.js')
  assert.ok(!/\/node"/.test(nav.slice(nav.indexOf('<nav'), nav.indexOf('</nav>'))), 'and it is not on the bar')
  assert.match(nav.slice(nav.indexOf('function addFootLink')), /<a href="\/node">/, 'it is at the foot')
  // the world pauses without its witness, so an ordinary node does not keep it going
  assert.ok(!/keeps? (the world|it) (running|going|alive)/i.test(read('site/node.html')))
})
