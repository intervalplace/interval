// Shared header: nav, marking the current page.
//
// ---- THE GUIDE AND THE MANUAL CAME OFF THE BAR ----
//
// Not deleted: demoted to the foot of the page, beside the source, where the
// people who want them will find them and nobody else has to step over them.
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
    <a href="/manual">the handbook</a> &middot;
    <a href="/play/flat">the window</a> &middot;
    <a href="/shop">the shop</a><br>
    the world's constitution and every line that runs it:
    <a href="https://github.com/intervalplace/interval" id="ghlink">github.com/intervalplace/interval</a></p>
</div>`)
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', addFootLink, { once: true })
} else addFootLink()
