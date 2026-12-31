// Shared header: nav, marking the current page.
//
// ---- THE GUIDE AND THE WEB MANUAL CAME OFF THE BAR ----
//
// The reason is not room on a phone, it is what a bar full of documentation
// SAYS. A world whose front door offers a manual is telling you it needs
// explaining, and explaining spends the one thing this world has that the
// others do not -- "even a manual and explaining everything takes away the
// sense of exploring too doesn't it". The front page argues, the world is
// entered, and the reading is there for anybody who goes looking.
//
// AND "the long version" BECAME "the handbook", because it is not a long
// version of anything any more. What that link used to open was a web manual,
// which is a wiki with better manners: you hit a wall, you search the page,
// you get the answer, and nothing was learned. It opens a book to print now.
// Once it is paper it cannot be searched, which is the whole of the point.
//
// Six doors, short words. "New Player Guide" was the widest
// thing on the bar by a distance and the file behind it is called quickstart;
// Source moved to the foot of every page, where the same link already lived.
// Six long labels wrapped to three rows on a phone and took a third of the
// screen before the world's own name appeared.
// ---- THE WINTER EDITION ----
//
// From the first of December to the tenth of January the island is under snow
// (WINDOW.md, 7ep-vii), and the site is the same book in its winter printing.
// The world's calendar runs on real days, so the reader's clock gives the same
// answer as the world's. Set here, before anything is drawn, so no page starts
// in one season and changes to the other. ?season=winter and ?season=plain show
// either at any time of year.
function siteWinter (d = new Date()) {
  const m = d.getUTCMonth(), day = d.getUTCDate()
  return m === 11 || (m === 0 && day <= 10)
}
const askedSeason = new URLSearchParams(location.search).get('season')
if (askedSeason ? askedSeason === 'winter' : siteWinter()) document.documentElement.classList.add('winter')

document.body.insertAdjacentHTML('afterbegin', `
<div class="page">
  <nav class="stone">
    <a href="/">Interval</a>
    <a href="/play">Play</a>
    <a href="/manual">Handbook</a>
    <a href="/standings">Standings</a>
    <a href="/board">Board</a>
    <a href="/map">Map</a>
  </nav>
</div>`)
// ---- WHICH NODE THE PAGE ASKS ----
//
// Every page here reads the world from a node: the tick on the front page, the
// hiscores, the board. They used to ask whichever machine served the page,
// which tied the site to one pillar: when it went down, the pages went with it
// even though the world did not.
//
// A page served BY a node still asks that node. A page built for a static
// host has SITE_NODES filled in by build-site.mjs, and asks those instead,
// after any node the browser window has already found and remembered here.
// The window and the site share an origin, so they share that memory.
//
// A node that does not answer at all is skipped for the next. A node that
// answers, even with a refusal, has answered: a post the board refused must
// not be sent again somewhere else.
const SITE_NODES = []
// What a page says when no node answers. It is read by a visitor, who has no
// node and cannot start one, so it does not ask them whether theirs is on.
const WORLD_AWAY = 'The world cannot be reached just now. Try again in a little while.'
function intervalNodes () {
  const out = []
  const q = new URLSearchParams(location.search).get('node')
  if (q && /^https?:\/\//.test(q)) out.push(q.replace(/\/$/, ''))
  if (!SITE_NODES.length) { out.push(location.origin); return [...new Set(out)] }
  try { const saved = localStorage.getItem('interval-node'); if (saved) out.push(saved) } catch {}
  for (const n of SITE_NODES) out.push(n)
  try {
    const learned = JSON.parse(localStorage.getItem('interval-peers') || '[]')
    if (Array.isArray(learned)) for (const u of learned) if (typeof u === 'string' && /^https?:\/\//.test(u)) out.push(u)
  } catch {}
  return [...new Set(out.map(u => u.replace(/\/$/, '')))]
}
let NODE_HERE = null
async function intervalApi (path, opts) {
  const list = intervalNodes()
  if (NODE_HERE) list.unshift(NODE_HERE)
  let last = null
  for (const base of [...new Set(list)]) {
    try {
      const r = await fetch(base + path, opts)
      NODE_HERE = base
      return r
    } catch (e) { last = e }
  }
  throw last ?? new Error('no node answered')
}
// the node the last answer came from, for a page that wants a live socket
async function intervalNode () {
  if (!NODE_HERE) { try { await intervalApi('/api/world') } catch {} }
  return NODE_HERE ?? intervalNodes()[0]
}

const here = location.pathname.replace(/\/$/, '') || '/'
document.querySelectorAll('nav a').forEach(a => {
  if (a.getAttribute('href') === here) a.classList.add('here')
})

// The source belongs at the end of the reading, not the top of it. This script
// runs at the START of <body>, so appending immediately put the footer directly
// under the nav: at that moment there was nothing else in the document to be
// below. Wait for the page to exist first.
function addFootLink() {
  document.body.insertAdjacentHTML('beforeend', `
<div class="page">
  <p class="footlink">
    The world's constitution and every line that runs it:
    <a href="https://github.com/intervalplace/interval" id="ghlink">github.com/intervalplace/interval</a>
    <br><a href="/node">Run a node yourself</a></p>
</div>`)
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', addFootLink, { once: true })
} else addFootLink()

// Snow lying along the top of the page's frame, and on the cover the garland
// and wreath that hang on the game's own door at midwinter (dressDoor in
// window-web.html), so the page and the door it opens are dressed alike.
function dressPage () {
  const page = document.querySelector('main.stone')
  if (!page || !document.documentElement.classList.contains('winter')) return
  const W = page.offsetWidth, old = document.getElementById('pagewinter')
  if (old && old.dataset.w === String(W)) return
  if (old) old.remove()
  const h = (i, k) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1   // fixed scatter, same every time
  const f = (v) => v.toFixed(1)
  let out = ''
  if (page.classList.contains('cover')) {
    const swag = (t) => {                                // t from 0 to 2: corner, wreath, corner
      const u = t % 1 || (t ? 1 : 0)
      return [4 + (W - 8) * t / 2, 3 + Math.sin(Math.PI * u) * Math.min(30, 12 + W / 40)]
    }
    const N = Math.round(W / 5)
    for (let i = 0; i <= N; i++) {                       // needles, in two greens
      const [x, y] = swag(i / N * 2)
      for (let k = 0; k < 5; k++) {
        const a = h(i, k + 10) * Math.PI * 2, r = 4 + h(i, k + 20) * 4.5
        out += `<path d="M${f(x)} ${f(y)}l${f(Math.cos(a) * r)} ${f(Math.sin(a) * r)}" stroke="${k % 2 ? '#3d6b3a' : '#28502b'}" stroke-width="1.7" stroke-linecap="round"/>`
      }
    }
    for (let i = 6; i < N - 5; i += 6) {                 // berries in pairs, and a small warm light between
      const [x, y] = swag(i / N * 2)
      if (i % 12) out += `<circle cx="${f(x + 2)}" cy="${f(y + 2)}" r="2.2" fill="#a8232c"/><circle cx="${f(x - 2)}" cy="${f(y + 3.4)}" r="1.9" fill="#c23a40"/>`
      else out += `<circle class="lit" cx="${f(x)}" cy="${f(y + 5)}" r="2.4" fill="#f0b64a" style="animation-delay:-${f(h(i, 30) * 4)}s"/>`
    }
    const cx = W / 2, cy = 0
    for (let i = 0; i < 90; i++) {
      const a = h(i, 40) * Math.PI * 2, r = 18 + (h(i, 41) - 0.5) * 9, b = a + 1.1 + h(i, 42)
      out += `<path d="M${f(cx + Math.cos(a) * r)} ${f(cy + Math.sin(a) * r)}l${f(Math.cos(b) * 7)} ${f(Math.sin(b) * 7)}" stroke="${['#28502b', '#3d6b3a', '#1f4224'][i % 3]}" stroke-width="2.2" stroke-linecap="round"/>`
    }
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2 + h(i, 50), r = 17 + h(i, 51) * 4
      out += `<circle cx="${f(cx + Math.cos(a) * r)}" cy="${f(cy + Math.sin(a) * r)}" r="2.2" fill="#b22a33"/>`
    }
    out += `<g fill="#a8232c"><path d="M${cx} ${cy + 19}q-14-10-13 1q1 8 13-1zM${cx} ${cy + 19}q14-10 13 1q-1 8-13-1z"/>`
      + `<path d="M${cx - 1} ${cy + 20}l-7 15 5-1 3 3zM${cx + 1} ${cy + 20}l7 15-5-1-3 3z" fill="#8c1c25"/><circle cx="${cx}" cy="${cy + 19}" r="3"/></g>`
  }
  // the snow goes on last, over the garland's ends and the frame's top rule
  const bank = (x0, x1, seed) => {
    let d = `M${f(x0)} 2`, x = x0, i = seed
    while (x < x1) {
      const w = Math.min(x1 - x, 22 + h(i, 1) * 34), rise = 5 + h(i, 2) * 6
      d += `q${f(w / 2)} ${f(-rise)} ${f(w)} 0`; x += w; i++
    }
    d += ` q3 3 -3 4`
    while (x > x0 + 8) { const w = Math.min(x - x0, 16 + h(i, 3) * 40); d += `q${f(-w / 2)} ${f(1 + h(i, 4) * 5)} ${f(-w)} 0`; x -= w; i++ }
    return `<path d="${d}z" fill="#fff" stroke="#b9c8d3" stroke-width="1"/>`
  }
  const gap = page.classList.contains('cover') ? 30 : 0
  out += gap ? bank(-5, W / 2 - gap, 1) + bank(W / 2 + gap, W + 5, 40) : bank(-5, W + 5, 1)
  page.insertAdjacentHTML('afterbegin',
    `<svg id="pagewinter" aria-hidden="true" data-w="${W}" width="${W}" height="60" fill="none">${out}</svg>`)
}
function winterPage () {
  dressPage()
  addEventListener('resize', dressPage)
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', winterPage, { once: true })
else winterPage()
