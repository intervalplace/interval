// THE SITE IS FILES.
//
// build-site.mjs writes the website for a static host, so that the front page,
// the handbook and the board's page stay up when the pillar does not. That only
// holds while no page asks the machine that served it for the world. This
// builds the site and checks the build, and the build's own check, both hold.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))

test('the site builds as files that ask a named node for the world', () => {
  const out = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'site-')), 'site')
  execFileSync(process.execPath, [path.join(root, 'build-site.mjs'), '--out=' + out,
    '--nodes=https://a.example,https://b.example'], { stdio: 'pipe' })
  for (const f of ['index.html', 'standings.html', 'board.html', 'map.html', 'manual.html',
                   'play/flat.html', 'play/peers.json', '_redirects', 'site/nav.js',
                   'node.html', 'node.sh', 'node.ps1'])
    assert.ok(fs.existsSync(path.join(out, f)), f + ' is in the build')
  assert.match(fs.readFileSync(path.join(out, 'site/nav.js'), 'utf8'),
    /const SITE_NODES = \['https:\/\/a\.example', 'https:\/\/b\.example'\]/)
  // PowerShell is handed words rather than a download
  assert.match(fs.readFileSync(path.join(out, '_headers'), 'utf8'), /^\/node\.ps1\n  Content-Type: text\/plain/m)
  // a retired window is sent to a node, because it only works from one
  assert.match(fs.readFileSync(path.join(out, '_redirects'), 'utf8'),
    /^\/play\/mist https:\/\/a\.example\/play\/mist 302$/m)
  // the window's music, dial and engine come from its own origin, so they are files here
  for (const f of ['audio/theme-flat.m4a', 'dial.mjs', 'engine.js', 'engine-browser.mjs', 'nought-run.mjs', 'vendor/sha2.js'])
    assert.ok(fs.existsSync(path.join(out, f)), f + ' is in the build')
  assert.ok(fs.existsSync(out + '.zip'), 'and a zip of it')
})

test('a page served by a node still asks that node', () => {
  // SITE_NODES is empty in the source, which is what the pillar serves
  assert.match(fs.readFileSync(path.join(root, 'site/nav.js'), 'utf8'), /const SITE_NODES = \[\]/)
})
