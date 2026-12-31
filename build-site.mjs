#!/usr/bin/env node
// Interval: build the website as files, for a static host.
// ===========================================================================
// The pillar used to serve the site from the same machine it ran the world on,
// so when that one machine went down the front page, the handbook and the
// board's page went with it, while the world itself went on without them.
//
// Nothing on the site is computed by the server. Every page is a file, and
// the parts that read the world (the tick on the front page, the hiscores, the
// board, the map) ask a node for it from the browser. So the site can live on
// a static host that does not share a failure with any one node, and the nodes
// it asks are named here, in the same way build-window.mjs names them for the
// window.
//
//   node build-site.mjs --nodes=https://node.interval.place
//   node build-site.mjs --nodes=https://a.example,https://b.example --out=dist-site
//
// It writes a folder and a zip of it. The folder is laid out for Cloudflare
// Pages, which serves /manual from manual.html and reads redirects from a file
// called _redirects, but any static host that does the same will do.
//
// THE SITE AND THE WINDOW MUST SHARE A DOMAIN. A citizen's key lives in the
// browser's storage for the domain the window was opened on. Move the site and
// the window to a domain the players have not used, and every one of them
// arrives as a stranger with no key. So the site goes where the window already
// is, and the node moves to a name of its own.
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const arg = (k, d) => {
  const hit = process.argv.find((a) => a.startsWith(`--${k}=`))
  return hit ? hit.slice(k.length + 3) : d
}
const out = arg('out', 'dist-site')
const nodesArg = arg('nodes', '')
if (!nodesArg) {
  console.error('name the nodes the site reads the world from:\n'
    + '  node build-site.mjs --nodes=https://node.interval.place\n'
    + 'Not the site\'s own address: once the site is on a static host, that address serves files and nothing else.')
  process.exit(1)
}
const nodes = nodesArg.split(',').map((s) => s.trim().replace(/\/$/, '')).filter(Boolean)
for (const n of nodes) {
  try {
    const u = new URL(n)
    if (u.protocol !== 'https:' && u.protocol !== 'http:') throw new Error('scheme')
  } catch { console.error(`not a usable node address: ${n}`); process.exit(1) }
}
const here = (p) => fileURLToPath(new URL('./' + p, import.meta.url))
fs.rmSync(out, { recursive: true, force: true })
fs.mkdirSync(out, { recursive: true })
const put = (rel, data) => {
  const f = path.join(out, rel)
  fs.mkdirSync(path.dirname(f), { recursive: true })
  fs.writeFileSync(f, data)
}

// ---- the pages ----
// The same table serve.mjs answers from, so a page the pillar serves and a page
// the static host serves are the same file.
const serve = fs.readFileSync(here('serve.mjs'), 'utf8')
const table = /const PAGES = \{([^}]*)\}/.exec(serve)
if (!table) { console.error('serve.mjs has no PAGES table'); process.exit(1) }
const pages = [...table[1].matchAll(/'(\/[a-z]*)':\s*'([a-z-]+\.html)'/g)].map((m) => [m[1], m[2]])
const built = []
for (const [route, file] of pages) {
  const html = fs.readFileSync(here('site/' + file), 'utf8')
  const name = route === '/' ? 'index.html' : route.slice(1) + '.html'
  put(name, html)
  built.push(name)
}

// ---- the lines on /node fetch these ----
const scripts = /const SCRIPTS = \{([^}]*)\}/.exec(serve)
if (!scripts) { console.error('serve.mjs has no SCRIPTS table'); process.exit(1) }
const headers = []
for (const [, route, file] of scripts[1].matchAll(/'(\/[a-z0-9.]+)':\s*'([a-z0-9.]+)'/g)) {
  put(route.slice(1), fs.readFileSync(here('site/' + file)))
  // as words, so PowerShell reads it as words and a browser shows it
  headers.push(route, '  Content-Type: text/plain; charset=utf-8')
}
put('_headers', headers.join('\n') + '\n')

// ---- the shared script, told which nodes to ask ----
let nav = fs.readFileSync(here('site/nav.js'), 'utf8')
if (!/const SITE_NODES = \[\]/.test(nav)) { console.error('site/nav.js has no SITE_NODES'); process.exit(1) }
nav = nav.replace('const SITE_NODES = []', 'const SITE_NODES = [' + nodes.map((n) => `'${n}'`).join(', ') + ']')
put('site/nav.js', nav)

// ---- everything the pages load from /site/, and nothing else ----
// Read from the pages themselves rather than listed by hand, so a picture added
// to a page is published with it, and a picture nobody uses is not.
const wanted = new Set()
for (const name of built) {
  const html = fs.readFileSync(path.join(out, name), 'utf8')
  for (const m of html.matchAll(/["'(]\/site\/([A-Za-z0-9._-]+)/g)) wanted.add(m[1])
}
for (const css of ['site.css', 'paper.css']) {
  for (const m of fs.readFileSync(here('site/' + css), 'utf8').matchAll(/\/site\/([A-Za-z0-9._-]+)/g)) wanted.add(m[1])
}
wanted.delete('nav.js')
const missing = []
for (const f of wanted) {
  if (!fs.existsSync(here('site/' + f))) { missing.push(f); continue }
  put('site/' + f, fs.readFileSync(here('site/' + f)))
}
if (missing.length) { console.error('pages load files that are not in site/: ' + missing.join(', ')); process.exit(1) }

// ---- the window ----
// Built by its own script, which already knows how to make it stand alone.
const tmp = fs.mkdtempSync(path.join(out, '.window-'))
execFileSync(process.execPath, [here('build-window.mjs'), '--out=' + tmp, '--nodes=' + nodes.join(',')],
  { stdio: ['ignore', 'ignore', 'inherit'] })
const win = fs.readFileSync(path.join(tmp, 'index.html'))
const peers = fs.readFileSync(path.join(tmp, 'peers.json'))
fs.rmSync(tmp, { recursive: true, force: true })
// /play and /play/flat are the same window. It reads peers.json from beside
// itself, so each copy gets one.
put('play.html', win)
put('play/flat.html', win)
put('window-web.html', win)
put('peers.json', peers)
put('play/peers.json', peers)

// ---- what the window loads from the machine that served it ----
// The music, the dial and the engine the practice world runs on are loaded
// from the page's own origin, because under a pillar that is where they are.
// Here the origin serves files and nothing else, so they are files: the same
// ones the pillar serves, taken from the same tables. The vendor list is read
// from world-http.mjs rather than copied, so the two cannot drift.
for (const f of fs.readdirSync(here('audio'))) {
  if (/\.(mp3|ogg|m4a|wav|opus|flac)$/i.test(f)) put('audio/' + f, fs.readFileSync(here('audio/' + f)))
}
for (const f of ['engine.js', 'engine-browser.mjs', 'nought-run.mjs', 'dial.mjs']) put(f, fs.readFileSync(here(f)))
const vendorTable = /const VENDOR = \{([^}]*)\}/.exec(fs.readFileSync(here('world-http.mjs'), 'utf8'))
if (!vendorTable) { console.error('world-http.mjs has no VENDOR table'); process.exit(1) }
for (const [, leaf, src] of vendorTable[1].matchAll(/'([a-z0-9_.-]+\.js)':\s*'([^']+)'/gi))
  put('vendor/' + leaf, fs.readFileSync(here(src.replace(/^\.\//, ''))))

// ---- redirects ----
// The retired windows are not built here: they ask whichever machine served
// them for the world, so they only work from a node, and are sent to one.
const first = nodes[0]
const retired = [...serve.matchAll(/path === '(\/play\/[a-z]+)'/g)].map((m) => m[1])
  .filter((r) => r !== '/play/flat')
const lines = [
  '# old links to the Unreal download land in the browser window',
  '/download /play/flat 302',
  '# the standings were called the hiscores once',
  '/hiscores /standings 301',
  '# there was a shop, and it never opened',
  '/shop / 301',
  '/download/* /play/flat 302',
  '# retired windows read the world from the machine that serves them, so a node serves them',
  ...[...new Set(retired)].map((r) => `${r} ${first}${r} 302`),
]
put('_redirects', lines.join('\n') + '\n')

// ---- and nothing in it may still assume the server is a node ----
const leaks = []
for (const name of built) {
  const html = fs.readFileSync(path.join(out, name), 'utf8')
  if (/fetch\(\s*['"`]\/api\//.test(html)) leaks.push(name + ': asks the machine that served it for /api/')
  if (/new WebSocket\([^)]*location\.host/.test(html)) leaks.push(name + ': opens a socket to the machine that served it')
}
// and every path the window loads from its own origin is here, or asks a node
const winSrc = fs.readFileSync(path.join(out, 'play/flat.html'), 'utf8')
for (const m of winSrc.matchAll(/(?:fetch|import|new Audio|loadEngine)\(\s*['"`](\/[a-z][A-Za-z0-9._/-]*)/g)) {
  const p = m[1]
  if (p.endsWith('/')) { if (!fs.existsSync(path.join(out, p))) leaks.push('play/flat.html: loads ' + p + ' and the build has no such folder'); continue }
  if (!fs.existsSync(path.join(out, p))) leaks.push('play/flat.html: loads ' + p + ' from the machine that served it, and the build has no such file')
}
if (leaks.length) { console.error('this site is not static yet:\n  ' + leaks.join('\n  ')); process.exit(1) }

// ---- the zip ----
const zip = path.resolve(out + '.zip')
fs.rmSync(zip, { force: true })
execFileSync('zip', ['-qr', zip, '.'], { cwd: out })

const size = (f) => (fs.statSync(f).size / 1024 / 1024).toFixed(1) + ' MB'
console.log(`wrote ${out}/  (${built.length} pages, ${wanted.size + 1} files under site/, the window and what it loads, _redirects)`)
console.log(`wrote ${zip}  (${size(zip)})`)
console.log(`nodes: ${nodes.join(', ')}`)
console.log('')
console.log('Upload the zip to Cloudflare Pages (Workers & Pages, Create, Pages,')
console.log('Upload assets), or point any static host at the folder.')
