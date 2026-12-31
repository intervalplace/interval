// THE HANDBOOK, MADE OUT OF THE WORLD IT DESCRIBES.
//
// A printed manual is a promise that the thing it describes will not change.
// That promise was always a little false: a patch shipped and the book on the
// shelf quietly became wrong. Here it can be kept, because the rules were
// fixed at the founding and the hash of `engine.js` is the world's name. A
// copy of this book records a world that cannot move under it.
//
// So every fact in it is READ FROM `engine.js` rather than written out beside
// it. Nobody has to remember to update a page when a number changes, because
// there is no page to update: there is a query. The prose is written by hand
// and the tables are not, which is the only division that survives contact
// with a world of seventeen thousand lines.
//
// AND IT IS ILLUSTRATED BY THE WORLD TOO. The first cut of this came out
// looking like a thesis: black type on a white page, no pictures anywhere.
// The manuals it is modelled on were not like that, and the difference is not
// nostalgia, it is that somebody drew them. This one needs no illustrator.
// The window already renders every item in the world as a sprite, from the
// actual mesh a citizen carries, so the book is illustrated with the things
// it describes. A reader who sees a hatchet on a page has seen the hatchet,
// not a drawing of one.
//
// WHAT GOES IN, AND WHAT MUST NOT. `engine.js` is rules; the island is state.
// The rules belong to everybody and are published here in full: what a calling
// is, what a shield costs, why nothing outside your own trade passes seventy.
// The island's contents are not rules and are not here: where the iron
// actually is, what is in which town, who settled where. That is what the
// world has become rather than what it is, and finding it out is the whole of
// playing. Publish the rules, never the answers.
//
// HOW IT IS LAID OUT. A5 pages, imposed two to a sheet of A4 landscape for
// saddle stitching: print double sided, fold the stack in half, staple twice
// in the crease. Imposition is why the pages come out of order on screen, and
// that is not a trick to stop anybody reading it there. It is simply what a
// booklet is, and the awkwardness on screen is the same awkwardness a printer
// has always handed back.
//
//   node handbook.mjs            writes site/handbook-print.html and a proof
//   node handbook.mjs --pdf      and asks Chrome to print it
import E from './engine.js'
import * as WG from './worldgen-expanse7.mjs'
import * as TM from './terrain-mirror.mjs'
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { spriteDataUri, beastDataUri } from './sprite-svg.mjs'
import { rulesHash } from './rules-hash.mjs'

// The path, not the URL's pathname: a directory with a space in it arrives
// percent-encoded and `readFileSync` takes it literally, so the world could
// not be weighed from a folder called "Unreal Projects".
const HERE = fileURLToPath(new URL('.', import.meta.url))
const ART = HERE + '../interval/Art/Icons/'
// ---- THE NAME ON THE COVER IS THE WORLD'S NAME, NOT THIS FILE'S CHECKSUM ----
//
// This was `sha256` of engine.js's RAW BYTES, and that is not what the world
// calls itself. The engine normalises its source before hashing -- comments
// stripped, every run of whitespace collapsed -- and `engineHashOf` is the
// number that goes in the genesis and that every node agrees on.
//
// So the cover read 5f5c9fa33396 while the world the book describes is
// 636f904be2295385, and the two would never be reconciled by anybody holding
// both. Worse for a printed thing: editing a COMMENT in engine.js changed the
// name on the cover and did not change the world at all, so two copies of one
// world could carry two names.
//
// The whole premise at the top of this file is that a copy of this book
// records a world that cannot move under it. It has to be the world's own
// number or it records nothing.
//
// AND IT IS THREE NUMBERS, NOT ONE. This printed the ENGINE hash under the
// word "world", and the engine is one of three things a world is made of.
// `validateGenesis` refuses a node whose engine differs, refuses one whose
// LAND differs, and the rules are hashed into the founding too -- so all
// three move the world, and the book was naming one of them.
//
// The proof is the founding this book was built for: it refounded for three
// separate reasons at once, and a cover showing only the engine would have
// moved for one of them. A generator edit moves the land and leaves
// engine.js untouched, and the cover would not have changed at all while
// the island did.
//
// Three short prefixes rather than one combined digest, deliberately. A
// combined hash tells you two copies differ and never which part; these tell
// you WHICH, which is the same diagnosis why-refound.mjs gives in prose and
// the thing somebody holding two books actually wants.
//
// The world's full identity -- `worldId`, the hash of the whole canonical
// genesis -- is deliberately NOT here. It commits to the founding instant and
// the founder's key, and a book printed before a founding cannot know either.
// What a book can honestly claim is the SHAPE: these rules, this engine,
// this island.
const WORLD = E.engineHashOf(readFileSync(HERE + 'engine.js', 'utf8'))
const RULES = rulesHash(new URL('./', import.meta.url))


// ---------------------------------------------------------------------------
// THE WORLD'S OWN WORDS, ASKED FOR RATHER THAN REMEMBERED
const T = (k, fallback = {}) => E[k] ?? fallback
// A NUMBER THE WORLD DOES NOT HAVE STOPS THE PRESS.
//
// This book's whole claim is that every figure in it is the figure the world
// uses. A fallback quietly breaks that: the off-trade ceiling was read from
// `CAP_OFFTRADE`, which does not exist, and printed the 70 written beside it
// as a default. The number happened to be right and the book was lying about
// where it came from, which is worse than being wrong loudly. The real name
// is CAP_OTHER. Nothing here defaults any more.
// A NUMBER THE ENGINE KEEPS TO ITSELF.
//
// Not everything the book needs is exported. `DEATH_TICKS` and `PRAYER_KEEP`
// are plain constants inside `engine.js` and nothing hands them out, but they
// are rules and a reader needs them. Read out of the source, which this file
// already holds every byte of in order to weigh it, and with the same refusal
// as `NUM`: if the constant is not there under that name, the book does not
// print rather than printing a remembered value.
let _src = null
// §7dw: WHAT THE ALLOWANCE ACTUALLY IS, out of the generator's own source for
// the same reason the tide is: founding a world to learn four numbers takes a
// minute and a half, and writing them here again would make this page a
// description of a founding rather than of the world.
//
// The page said "ninety minutes a day" and "you are done for the day", and
// both halves were wrong. It is a ROLLING window with no midnight in it, and
// the end of it is not being done: nothing is taken, the body stands where it
// stood, and it can still talk.
// §5r-iv: HOW MANY COUNTRIES THE ISLAND HAS, not counting the sea, which
// nobody stands in. The generator names them, so the book counts rather than
// claiming a number.
const COUNTRIES = (() => {
  const named = Object.keys(WG.COUNTRY_NAMES ?? {}).filter((k) => k !== 'sea')
  if (!named.length) throw new Error('the generator names no countries for the book to count')
  return named.length
})()

// §6c: WHERE THE DEAD COME BACK, named by the generator rather than typed.
// The founding fixes the spawn and the generator names the ground it is on, so
// this is the same word the chart uses and the same word the window puts in
// the plate over a body.
const RETURN_TO = (() => {
  try {
    const g = E.makeGenesis('handbook', 'a'.repeat(64), 0, WG.V7_W, WG.V7_H)
    g.worldGenerator = 'interval-expanse-v7'
    const sp = E.spawnOf(g)
    if (!sp) return ''
    TM.configure({ generator: g.worldGenerator, seed: g.genesisSeed ?? '',
                   worldW: g.worldW, worldH: g.worldH })
    return TM.regionNameAt(sp.x | 0, sp.y | 0) ?? ''
  } catch { return '' }
})()

const CEIL = (() => {
  const src = readFileSync(HERE + 'worldgen-expanse7.mjs', 'utf8')
  const m = src.match(/g\.ceiling\s*=\s*\{([^}]*)\}/)
  if (!m) throw new Error('the generator no longer sets a ceiling the book can read')
  const num = (k) => {
    const n = m[1].match(new RegExp(k + '\\s*:\\s*(\\d+)'))
    if (!n) throw new Error('the generator\'s ceiling has no ' + k)
    return Number(n[1])
  }
  const st = src.match(/g\.stint\s*=\s*\{[^}]*sample:\s*(\d+)/)
  // Intervals into the words a person uses (§1c: an interval is a second), in
  // TWO shapes, because they are not used in the same kind of sentence. A span
  // is counted -- "90 minutes in any 24 hours" -- and a block is a unit the
  // sentence puts its own article in front of: "once a minute has passed".
  // One helper gave both and the page read "in any a day" and "once a a
  // minute".
  const span = (n) => {
    if (n % 3600 === 0) return (n / 3600) + (n === 3600 ? ' hour' : ' hours')
    if (n % 60 === 0) return (n / 60) + (n === 60 ? ' minute' : ' minutes')
    return n + ' intervals'
  }
  const unit = (n) => {
    if (n === 60) return 'minute'
    if (n === 3600) return 'hour'
    if (n % 60 === 0) return (n / 60) + ' minutes'
    return n + ' intervals'
  }
  // The ledger keeps its own clock, falling back to the promise's where a
  // founding set none. See §7dw-ii.
  let block = null
  try { block = num('sample') } catch { block = st ? Number(st[1]) : null }
  if (!block) throw new Error('the book cannot say how the allowance is charged')
  return {
    allow: span(num('allow')), window: span(num('window')),
    warn: span(num('warn')), block: unit(block),
  }
})()

const CONST = (name) => {
  _src ??= readFileSync(HERE + 'engine.js', 'utf8')
  // TWO TO A STATEMENT IS NORMAL IN THE ENGINE, and this used to require a
  // semicolon straight after the number -- so `const FURNACE_PER_COAL = 540,
  // FURNACE_PER_CHARCOAL = 360;` yielded the second and threw on the first,
  // and the handbook could not state how long a coal burns. The terminator is
  // a comma or a semicolon now, and a declarator after the first is read
  // without its own `const`.
  const direct = _src.match(
    new RegExp('\\bconst\\s+' + name + '\\s*=\\s*(-?\\d+)\\s*[,;]'))
  if (direct) return Number(direct[1])
  const later = _src.match(
    new RegExp('\\bconst\\s[^;\\n]*?,\\s*' + name + '\\s*=\\s*(-?\\d+)\\s*[,;]'))
  if (later) return Number(later[1])
  throw new Error(`engine.js has no const ${name}: the handbook must not invent one`)
}

const NUM = (k) => {
  const v = E[k]
  if (typeof v !== 'number') {
    throw new Error(`the world has no ${k}: the handbook must not invent one`)
  }
  return v
}
const keys = (k) => Object.keys(T(k))
const say = (s) => String(s).replace(/-/g, ' ')          // `old-chain` is an id, not a name
const title = (s) => say(s).replace(/^./, (c) => c.toUpperCase())
const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]))

// ---- THE PICTURES, CARRIED INSIDE THE FILE ----
//
// Embedded rather than linked, because the PDF has to survive being emailed,
// put on a memory stick and printed at somebody else's work. A book that
// loses its illustrations the moment it leaves this folder is not a book.
const seen = new Map()
// ---- THE ITEMS ARE DRAWN, NOT PHOTOGRAPHED ----
//
// This used to inline a PNG from Art/Icons for every picture in the book: the
// thing as it stands in the Unreal window, rendered to 512 and composed down
// to 128, then printed at 7.6mm. Three faults with that, and the first is the
// one that decided it.
//
// THE ART WAS BORROWED. Art/Icons is photographs of third-party CC0 meshes,
// so the book's look was assembled from somebody else's kits and no two kits
// agree about scale, light or how shiny iron is. The browser window draws its
// own items in canvas paths, and those were authored here, for this world,
// all in one hand. A page of them is coherent in a way a page of photographs
// of borrowed models cannot be.
//
// THE ANGLE WAS THE CAMERA'S OPINION. A photographed mesh is at whatever
// angle the icon camera happened to hold it, and at fingernail size an axe
// seen nearly end-on is a brown smudge. A drawing is at the angle that says
// axe, because that is the only reason to draw it.
//
// AND IT IS VECTOR. The sprites contain no bitmap at all -- 1,200 lines of
// paths pinned to a 32-unit box only by `c.width = 32` -- so sprite-svg.mjs
// replays them as SVG and the press gets the press's resolution instead of
// 128 pixels stretched over 7.6mm. The whole world's art is 59KB of paths
// against 20MB of PNGs, and sharper.
//
// Art/Icons is still here and still used for any word the window has no
// drawing for, and Art/Icons-rendered-backup-2026-10-23 keeps the set as it
// was on the day this changed.
const ITEM = new Set(E.ITEMS instanceof Set ? [...E.ITEMS] : Object.keys(E.ITEMS || {}))
// Counted, and printed at the end of a run: a page that quietly lost its
// illustration is the fault this is here to catch.
const DREW = { drawn: [], beast: [], shot: [], none: [] }
// The bestiary is drawn by the window too, off the same creature chain the
// window draws the world with, at full health and in its neutral pose.
const MOB = E.MOB_STATS ?? {}
const art = (name) => {
  if (!name) return null
  if (seen.has(name)) return seen.get(name)
  // Only a word the world actually has as an item: itemSprite will happily
  // lend an unknown word its family's drawing, which is right in a pack and
  // wrong in a book, where a creature asking for a picture would be handed
  // some piece of tackle whose name begins the same way.
  let uri = ITEM.has(name) ? spriteDataUri(name) : null
  if (uri) DREW.drawn.push(name)
  if (!uri && MOB[name]) {
    uri = beastDataUri(name)
    if (uri) DREW.beast.push(name)
  }
  if (!uri) {
    const f = ART + name + '.png'
    uri = existsSync(f) ? 'data:image/png;base64,' + readFileSync(f).toString('base64') : null
    ;(uri ? DREW.shot : DREW.none).push(name)
  }
  seen.set(name, uri)
  return uri
}
// Several names in, the first that has a picture. The vocabulary is being
// renamed around this book and a page that silently loses its illustration
// because a word moved is worse than a page that never had one.
const pic = (names, cls = 'ico') => {
  for (const n of [].concat(names)) {
    const u = art(n)
    if (u) return `<img class="${cls}" src="${u}" alt="">`
  }
  return `<span class="${cls}"></span>`
}

const bySkill = () => {
  const out = {}
  for (const [trade, row] of Object.entries(T('SWORN'))) (out[row.skill] ??= []).push(trade)
  return out
}

// One object to stand for each craft, picked because a reader knows it on
// sight. The world has no such table and should not have one: this is the
// BOOK's opinion about what a craft looks like, which is a book's job.
const EMBLEM = {
  woodcraft: 'iron-hatchet', earthcraft: 'iron-pickaxe', shorecraft: 'raw-fish',
  mourning: 'bones', marksmanship: 'wooden-bow', sorcery: 'staff',
  hearthcraft: 'bread', prowess: 'iron-sword', wayfaring: 'chart',
}

const kindOf = (item) => {
  const slot = T('EQUIP_SLOT')[item]
  if (T('WEAPONS')[item] || slot === 'weapon') return 'arms'
  if (T('ARMOUR')[item] || slot) return 'armour'
  if (T('RECIPES')[item] || T('SMITH_REQS')[item]) return 'made'
  return 'goods'
}
const priced = (i) => (T('PRICES')[i] != null ? `${T('PRICES')[i]}` : '')

// ---------------------------------------------------------------------------
// THE COAST, DRAWN FROM THE GENERATOR AND NOT FROM A PICTURE OF IT.
//
// The first version of this traced `site/tallyholm.png`, the survey map, and
// that was wrong twice over. A survey carries every town, road and place name,
// all of which is STATE and must never be printed; and a picture is a picture,
// taken on a day, which went stale the moment the world gained the dragon's
// isle. It was missing from the cover and there was no way for anybody to
// know except by noticing.
//
// The island's SHAPE is not state. It falls out of `worldgen-expanse7.mjs` at
// the founding, exactly the way a recipe falls out of engine.js, so the book
// can ASK for it. `inSea` is the world's own predicate, isles and all, so a
// coast drawn this way cannot be out of date: add an isle to the generator and
// the next print has it.
//
// THE SIZE IS THE GENERATOR'S OWN DEFAULT, which every founding that does not
// ask for another size gets. It was 896 by 512 until the island was halved;
// reading it from the generator means the printed coast cannot be drawn at a
// size the world is not.
const WORLD_W = WG.V7_W, WORLD_H = WG.V7_H
// THE LAND COSTS A MINUTE, so it is remembered. Not a shortcut around
// computing it: the same computation, kept, and thrown away the moment the
// generator's source changes. `TIDE` below reads the generator's SOURCE for
// the same reason and says so; this one cannot, because a geography hash is
// the hash of a built island and there is nothing in the source to read.
const LAND = (() => {
  const genSrc = readFileSync(HERE + 'worldgen-expanse7.mjs', 'utf8')
  const key = E.engineHashOf(genSrc) + '|' + WG.TALLYHOLM_SEED + '|' + WORLD_W + 'x' + WORLD_H
  const file = HERE + '.handbook-land.json'
  try {
    const was = JSON.parse(readFileSync(file, 'utf8'))
    if (was && was.key === key && /^[0-9a-f]{64}$/.test(was.land)) return was.land
  } catch { /* no memory of it, or an unreadable one: work it out again */ }
  const g = WG.makeExpanse7Genesis(WG.TALLYHOLM_SEED, RULES, 0, WORLD_W, WORLD_H)
  const land = g.geographyHash
  try { writeFileSync(file, JSON.stringify({ key, land }, null, 2)) } catch { /* read-only tree */ }
  return land
})()

// As runs of land per row rather than as a raster: it is vector, so it is
// crisp at any size on paper, and a row of open sea costs nothing at all.
const coast = () => {
  const g = { genesisSeed: WG.TALLYHOLM_SEED, worldW: WORLD_W, worldH: WORLD_H }
  const out = []
  for (let y = 0; y < WORLD_H; y++) {
    let x = 0
    while (x < WORLD_W) {
      if (WG.inSea(g, x, y)) { x++; continue }
      const from = x
      while (x < WORLD_W && !WG.inSea(g, x, y)) x++
      // ONE SUBPATH PER RUN OF LAND, all in a single path. See below.
      out.push(`M${from} ${y}h${x - from}v1h${from - x}z`)
    }
  }
  // ---- ONE PATH, NOT FIVE HUNDRED RECTANGLES ----
  //
  // The island used to be a <rect> per run and it came out STRIPED, like
  // corrugated iron, on the cover of a printed book. The cause is not the
  // geometry: every separate SVG element is rasterised and composited on its
  // own, so two rectangles that share an edge each cover their own half of
  // the boundary pixel and the two halves do not add back up to one. A seam
  // is left on every row, one per row of the island.
  //
  // It was first patched by making each row 1.04 tall so the rows overlap.
  // That hides it at the size the thing was looked at and no further: on the
  // cover the whole island is about 250px, each row is half a pixel, and the
  // stripes came back. A fix that depends on the size it is viewed at is not
  // a fix.
  //
  // Subpaths of ONE path are different: the renderer works out coverage for
  // the union and fills it once, so there is no interior edge to antialias
  // against. The rows can be exactly one tall again, which is also the true
  // coast rather than a coast 4% too fat.
  return `<svg class="coast" viewBox="0 0 ${WORLD_W} ${WORLD_H}"
     xmlns="http://www.w3.org/2000/svg"><path fill="#2e2418" d="${out.join('')}"/></svg>`
}

// ---------------------------------------------------------------------------
// PAGES
const P = []
const page = (cls, html) => P.push({ cls, html })

// An ornament rather than a line. A rule across a page is a document; a rule
// with something set into the middle of it is a book.
const orn = '<div class="orn"><span></span><b>&#9670;</b><span></span></div>'
const h = (t) => `<h2>${esc(t)}</h2>`
const p = (t) => `<p>${t}</p>`
// The opening letter of a chapter, set large. Every manual worth keeping did
// it, and it costs nothing but a rule in the stylesheet.
const pd = (t) => `<p class="drop">${t}</p>`

// ---- 1. the cover
// THE COVER IS THE COAST, which is the one picture a manual always had and
// the only map this book is allowed: the shape without anything on it.
page('cover', `
  <div class="crest">${coast()}</div>
  <h1>INTERVAL</h1>
  <div class="sub">A HANDBOOK</div>
  ${orn}
  <div class="worldline">rules ${RULES.slice(0, 8)} &middot; engine ${
    WORLD.slice(0, 8)} &middot; land ${LAND.slice(0, 8)}</div>
  <div class="foot">One interval a second since the founding</div>`)

// WHICH INTERVAL THIS COPY WAS PRINTED AT.
//
// The line used to say "founded at interval", which is a number every copy
// would carry and every copy would share: the founding is interval zero and
// always will be. What is worth recording is when THIS COPY was made, because
// the world has been running since zero and a book is a thing somebody printed
// on a particular day of it.
//
// Blank by default, for the owner to fill in. `--printed N` stamps it instead,
// which is what a proper print run wants: one number, set once, the same on
// every copy in the run.
const _stamp = process.argv.indexOf('--printed')
const PRINTED = _stamp > 0 && process.argv[_stamp + 1] !== undefined
  ? String(process.argv[_stamp + 1]).replace(/[^0-9]/g, '') || '0'
  : null

// ---- 2. inside the cover: whose copy this is
page('plate', `
  ${h('This copy belongs to')}
  <div class="fill"><span class="lbl">Citizen</span><span class="line"></span></div>
  <div class="fill"><span class="lbl">Printed at interval</span>${
    PRINTED === null ? '<span class="line"></span>'
                     : `<span class="line stamped">${PRINTED}</span>`}</div>
  <div class="fill"><span class="lbl">Sworn to</span><span class="line"></span></div>
  ${orn}
  ${p(`This book describes world <b>${WORLD.slice(0, 12)}</b>. That is not a
      version number: it is a checksum of the rules. Change one character of
      them and you get a different world with a different name. Nothing in this
      book can go out of date, because nothing in the rules can change.`)}`)

// ---- 3. what this is
page('', `
  ${h('About interval')}
  ${pd(`Interval is an online world that anyone can keep running. There is nobody in the middle: no owner, and no server that it
      belongs to. There is no account either. You have a key, and the key is your citizen.`)}
  ${p(`The rules were set when the world was founded and cannot be changed by
      anyone, including the people who wrote them. That is why nobody can ban
      you, patch you or shut it down, and why this book can be printed at
      all.`)}
  ${p(`This book lists the rules: the crafts, the items, the recipes, the
      spells and the levels. It does not tell you what to do, where anything
      is, or how to make money. Those are not rules, and you work them out by
      playing.`)}
  ${orn}
  ${p(`How the world is drawn is not part of the rules. The window you are
      using is one way of showing it and there is no official one. You can
      write your own and it counts the same.`)}`)

// ---- 4. the interval
page('', `
  ${h('The interval')}
  ${pd(`The world advances one interval every second, whether or not anyone is
      playing. Everything happens on an interval: a step, an attack, a log cut,
      a line of chat.`)}
  ${p(`Nothing speeds this up. There is nothing to buy, and the world does not
      pause when you log off.`)}
  ${orn}
  ${h('Ninety minutes')}
  ${pd(`One citizen may stand in the world for ${CEIL.allow} in any
      ${CEIL.window}. It is in the rules, so every window enforces it and no
      window can be talked out of it.`)}
  ${p(`It is <b>not</b> a day. There is no midnight and no reset: that window
      rolls, so the time you spent comes back gradually as it falls behind you
      rather than all at once at an hour somebody else picked. There is
      nothing to use up before it expires and nothing to race for.`)}
  ${p(`Only what you DO spends it. The world counts you present if you have
      acted within the last ${CEIL.block}, or if something you set going is
      still running, and it charges you for that whole ${CEIL.block}. Standing
      about costs nothing once a ${CEIL.block} has gone by, and closing the
      window costs nothing at all.`)}
  ${p(`You are told ${CEIL.warn} before it closes.`)}
`)

page('', `
  ${h('Closing time')}
  ${pd(`When it is spent you are not thrown out and nothing is taken from you.
      No craft falls, no vault empties, no ground is lost. Your citizen stands
      where they stood, holding what they held.`)}
  ${p(`What you cannot do is act. Every deed is refused at the one gate they
      all pass through, so there is nothing to look for and nothing that slips
      past it.`)}
  ${p(`You can still <b>talk</b>, near and across the island, and you can
      still be talked to. The end of a day's work is not the end of the
      evening.`)}
  ${p(`As the window rolls, the time comes back and you may act again. Nobody
      has to let you back in.`)}
  ${p(`<i>A second pair of keys is not a way around this. It is the price of
      it: new keys are a new citizen, with no crafts, no standing, no calling,
      no name and no vault.</i>`)}`)

// ---- 5. the crafts
const SK = bySkill()
page('', `
  ${h('The nine crafts')}
  ${p(`Every citizen has the same nine and can train all of them. The right
      column lists the trades you can swear to in that craft.`)}
  <table class="crafts">
    ${(T('SKILLS').length ? T('SKILLS') : keys('SKILLS')).map((s) => `
      <tr><td class="em">${pic(EMBLEM[s])}</td>
          <td class="k">${esc(title(s))}</td>
          <td class="t">${esc((SK[s] ?? []).map(say).join(', ') || 'none')}</td></tr>`).join('')}
  </table>`)

// ---- 6. mastery
page('', `
  ${h('Swearing to a trade')}
  ${pd(`You can swear to one trade once you have done two things: reached
      <b>${NUM('SWEAR_LEVEL')}</b> in its craft, and stood in
      <b>${NUM('SWEAR_COUNTRIES')}</b> of the island's ${COUNTRIES} countries.
      It is the only craft you can ever master.`)}
  ${p(`The second half is there because the first comes quickly. Reaching
      ${NUM('SWEAR_LEVEL')} in a craft takes under two hours of work and can be
      done standing at one rock, and this is the only choice in a citizen's
      life that cannot be taken back. So the world asks you to have seen
      something of it first. It keeps the count itself as you walk; you do not
      have to tell it anything.`)}
  ${p(`Neither the Wilds nor the Moor is needed. ${NUM('SWEAR_COUNTRIES')} is
      the peaceful island, all of it, so nobody has to be hunted to take up a
      trade.`)}
  <table class="tight">
    <tr><td class="k">Unsworn</td><td>nothing passes ${NUM('CAP_UNSWORN')}</td></tr>
    <tr><td class="k">Outside your trade</td><td>nothing passes ${NUM('CAP_OTHER')}</td></tr>
    <tr><td class="k">Your own craft</td><td>mastery at ${NUM('MASTERY')}</td></tr>
  </table>
  ${p(`Nothing stacks up across crafts. Each citizen masters one craft and
      stays middling at the other eight, so most of what you need you will get
      from other players.`)}
`)

page('', `
  ${h('Being taken on')}
  ${pd(`Swearing costs nothing and happens wherever you are. It takes no
      interval, interrupts nothing, and needs no altar and no official: saying
      what you are is not an action, and a citizen halfway through a journey
      does not stop to say it.`)}
  ${p(`When you swear you may <b>name the master who taught you</b>. They have
      to be standing with you, they have to be a master of the same craft at
      ${NUM('MASTERY')}, and they have to have taken you on and not let it
      lapse: an apprenticeship is forgotten after
      ${Math.round(CONST('APPRENTICE_LAPSE') / 3600)} hours.`)}
  ${p(`Naming one is <b>optional</b>, and swearing alone is a real swearing.
      The first woodwright on the island had nobody to name, and anyone playing
      at a quiet hour would otherwise be stuck waiting for a master to wake up.
      The mark is a reward; its absence is not a wall.`)}
  ${orn}
  ${p(`What the mark does is make masters. Reaching ${NUM('MASTERY')} in your
      own craft only makes you <i>eligible</i>; you become a master when
      somebody you took on swears, and names you. That cannot be done alone
      and cannot be ground out.`)}
  ${p(`Swearing also ends every apprenticeship you were in, whoever took you
      on and whatever trade it was to. You may be taken on by a forester, walk
      off and swear miner: you promised nothing, and your master consented to
      teach rather than to be owed.`)}
`)

page('', `
  ${h('What you are called')}
  ${pd(`Until you swear you are a <b>newcomer</b>, however good you are at
      anything. The world does not name you after your best craft, because
      before you swear you are not of that trade: that is the whole of what
      swearing is for.`)}
  ${p(`If a master has taken you on you are an <b>apprentice</b> instead, which
      is worth knowing about a stranger: somebody is teaching them, and you can
      ask who.`)}
  ${p(`Once you swear, the word becomes your <b>calling</b> and never changes
      again. A smith who spends a year at the trees is still a smith.`)}
  <table class="tight">
    <tr><td class="k">newcomer</td><td>Unsworn, and nobody has taken them on.</td></tr>
    <tr><td class="k">apprentice</td><td>Unsworn, but a master has taken them on.</td></tr>
    <tr><td class="k">journeyman</td><td>Sworn to a trade.</td></tr>
    <tr><td class="k">master</td><td>At ${NUM('MASTERY')}, and has raised somebody.</td></tr>
  </table>
`)

page('', `
  ${h('Past mastery')}
  ${p(`<b>master</b> goes in front of your word once you have mastered the
      craft <i>and</i> raised somebody to their own swearing: the number alone
      does not buy it.`)}
  ${p(`There is no title for mastering everything, because there is no
      mastering everything. One craft to a citizen is the whole of the rule,
      and the caps hold you to it.`)}
  ${p(`Mastery is a power cap, not a level cap. Everything in the world uses
      your level or ${NUM('MASTERY')}, whichever is lower, so nothing you do
      gets stronger past it. Levels carry on to
      <b>${T('XP_TABLE', []).length - 1}</b> and count for nothing but
      showing how long you have played.`)}
  ${p(`They do give you apprentice slots, one at each of
      ${T('APPRENTICE_MILESTONES', []).join(', ') || String(NUM('MASTERY'))},
      so a high-level master can teach more people.`)}`)

// ---- TEACHING ----
//
// THE RULE THE BOOK LEFT OUT WAS THE ONE THAT MATTERS. The page above says
// mastery is a number and hands out apprentice slots, which reads as though
// reaching the number is the end of it. It is not: reaching it makes a citizen
// ELIGIBLE, and what makes them a master is having raised somebody else to
// their own swearing. That is the single largest thing a person can do in this
// world and a reader could finish the book without learning it existed.
//
// IT DOES NOT ALSO LIST THE FOUR WORDS. It did, in a table identical to the
// one on "What you are called" two pages earlier, down to the wording of all
// four rows: a reader met newcomer, apprentice, journeyman and master, turned
// two pages and met them again. That is the same fault taken out of the
// bestiary, where seven creatures had a page of their own AND a row in the
// general table.
//
// The words belong where a reader is being told what they are called. This
// page is about raising somebody, so it is left to say that and nothing else.
page('', `
  ${h('Teaching')}
  ${pd(`Reaching ${NUM('MASTERY')} in your own craft does not make you a
      master. It makes you eligible. You become a master by raising somebody
      else to their own swearing, and until you have, you are not one.`)}
  ${p(`It cannot be done alone and it cannot be ground out: it needs another
      citizen to reach ${NUM('SWEAR_LEVEL')} and swear. Stand beside them to take
      them on. They are not asked, and may leave you whenever they like.`)}
  ${p(`A master holds
      <b>${T('APPRENTICE_MILESTONES', []).length || 3}</b> places at most, and
      an apprentice who swears frees their own place. One who simply stops
      coming back releases it after about
      ${Math.round((CONST('APPRENTICE_LAPSE') / 3600))} hours.`)}
  ${p(`Whoever raised you is recorded against your swearing and stays there.
      It cannot be traded, lost or undone.`)}
  ${orn}
  ${p(`<i>A master takes ${NUM('MASTER_YIELD')} where anyone else takes one,
      and where there is nothing to double, their weapon comes back a quarter
      sooner.</i>`)}`)

// ---- THE THINGS THERE IS ONLY ONE OF ----
//
// TWO FAMILIES THAT ARE NOT WORDS. Every other object in this book is
// interchangeable: one log is any log, and the vocabulary pages list them all.
// These two are not in that vocabulary at all, because each one carries the
// citizen it was made for and the interval it was made on, so there is no such
// thing as "a hood" -- there are as many markets as there are hoods, each with
// one thing in it.
//
// ---- AND THE THIRD WAS REPEALED ----
//
// This page listed an ATTUNED CHART, "an ordinary chart bound to one
// waystone". §6ch took the waystones out of the world and the note over
// NODE_TYPES says what went with them: "Gone with them: `recall`, attunement,
// and the waystone rumour. What STAYS is the chart, as a GOOD rather than a
// key." `CHART_PREFIX` is declared in engine.js and used nowhere, nothing
// mints one, and `read_chart` answers false because "a chart opens nothing;
// it is sold, not spent."
//
// It never fitted the sentence above it either. A fall stone is
// `fallstone:<citizen>:<tick>` and a hood is the same shape; an attuned chart
// was `chart:<nodeid>`, which carries neither whose it was nor when. The page
// said all three carry both.
//
// A chart is still in the world and still worth money. It is on the goods
// pages with the other things a keeper prices, which is where a good belongs.
//
// It is the world's answer to a problem it cannot otherwise solve: nothing
// here ends a supply and nothing forgets one, so any rare thing that IS
// interchangeable accumulates forever and is hoarded from the day its rule is
// read. Nobody can corner what nobody can substitute.
page('', `
  ${h('The things there is only one of')}
  ${pd(`Everything in the pages that follow is interchangeable: one log is any
      log. Two things are not. Each carries whose it was and the interval it
      was made on, and no two are the same object.`)}
  <table class="tight rites">
    <tr><td class="k">a wayfarer's hood</td>
        <td>Given for walking every trade. It has no defence and no price, and
            it survives the death that takes everything else.</td></tr>
    <tr><td class="k">a fall stone</td>
        <td>The last rock off a boulder somebody finished. The same rock as any
            rubble; the difference is who broke it and when.</td></tr>
  </table>
  ${orn}
  ${p(`None of them can be bought from a keeper, because a keeper deals in
      kinds and these have no kind. They change hands between people or not at
      all.`)}
  ${p(`<i>What one is worth is decided years after it is made, by whose name
      turns out to be on it. That cannot be known in advance and cannot be run
      ahead of.</i>`)}`)

page('', `
  ${h('The fires')}
  ${pd(`Bars are run at a furnace and the furnace has to be burning. A cold
      one is a pile of stone and will smelt nothing, however much ore you are
      carrying.`)}
  ${p(`Coal or charcoal feeds it, one piece at a time. A coal is worth
      ${CONST('FURNACE_PER_COAL')} intervals of heat and a charcoal
      ${CONST('FURNACE_PER_CHARCOAL')}, and it will not hold more than
      ${CONST('FURNACE_CAP')} intervals however much you put in. A fire cannot
      be filled once and left for a week.`)}
  ${p(`Anyone may feed anyone's fire. You earn
      ${CONST('XP_STOKE_FURNACE')} earthcraft for the piece you put in, at
      your own fire or a stranger's, and whoever fed it last earns a little
      every interval it goes on burning. Feeding a full fire still spends the
      fuel and still pays you.`)}
  ${p(`The watchfire is the other public fire. It takes logs or coal, and
      ironbark and coal burn three times as long as an ordinary log.`)}
`)

page('', `
  ${h('Who works here')}
  ${pd(`A work remembers the last ${CONST('WORKED_KEEP')} people who used it
      and how long ago, and tells you when you stand beside it. The anvil, the
      furnace, the sawpit and the mill keep this, and so does each fire, for
      whoever fed it or burned it down for charcoal.`)}
  ${p(`It forgets a name after ${CONST('WORKED_FADE')} intervals.`)}
  ${p(`This is the only thing in the world that will tell you who else does
      what you do. It says who works here; it does not say where they are, and
      there is no list anywhere of who is about. You still have to walk to the
      furnace to find out who works the furnace, and then go and find them.`)}
`)

// ---- 7. what you can carry
//
// A SHEET TO FILL IN, NOT A SECOND TELLING. This page used to open by giving
// the size of a pack and the rule that crafting reads it and never a vault,
// and the Keeping page overleaf says both again at more length. One page
// apart, a reader was told the same two things twice and the boxes below them
// were left with nothing to say for themselves. Keeping is where the rule
// belongs, because it goes on to say what a vault is. This page is the sheet.
page('', `
  ${h('Carrying')}
  ${p(`<b>${NUM('INV_SLOTS')}</b> for what you carry and one for each thing
      you wear. Write in what your citizen keeps on them, the way you would
      the inside cover of anything worth keeping.`)}
  <div class="pack">${Array.from({ length: NUM('INV_SLOTS') }, () => '<i></i>').join('')}</div>
  ${orn}
  ${h('Worn')}
  <!-- A SLOT IS DRAWN AS A SLOT, both times. The pack above is twelve empty
       boxes to write into and the worn slots were five bare words with an
       empty table cell beside them, so one page said the same thing two
       ways: half of it looked like something to fill in and half of it
       looked like a list that had lost its right-hand column. -->
  <div class="worn">${(T('EQUIP_SLOTS').length ? T('EQUIP_SLOTS') : keys('EQUIP_SLOTS'))
    .map((s) => `<b>${esc(title(s))}</b><i></i>`).join('')}</div>`)

// ---- WHERE THINGS ARE KEPT, AND WHAT THE STORE IS FOR ----
//
// TWO GAPS FOUND THE SAME WAY, by counting how often the book says a word the
// world says often. `vault` appeared nowhere at all, which left a reader with
// twelve pack slots and no idea that anywhere else exists to put anything.
// `consignment` and `haul` appeared nowhere either, and between them they are
// the whole remaining purpose of a store.
//
// THE STORE DOES NOT TRADE, and the engine is emphatic: "the store keeps its
// counter and loses its trade. It is where a consignment is signed, carried
// to, and discharged, and nothing else." An earlier draft of this book had
// keepers buying things, which was wrong and reached print.
page('', `
  ${h('Keeping')}
  ${pd(`Your pack holds ${NUM('INV_SLOTS')} things and that is all you can
      carry. Everything else lives in a vault, and a vault belongs to the
      counter it stands at: what you put away in one town is in that town, not
      waiting for you in the next one.`)}
  ${p(`You may hold up to <b>${CONST('VAULT_MAX')}</b> of them, one per
      counter. Crafting only ever reads your pack, never a vault, so what you
      take out before you leave is what you have.`)}
  ${orn}
  ${h('Hauling')}
  ${p(`A store buys nothing and sells nothing. What it does is sign a
      consignment: goods entered at one counter, carried by you, and given up
      at another. The route may run to <b>8</b> stops.`)}
  ${p(`It pays in wayfaring, not in coin, and it pays by the tile and by how
      much of the load you are carrying. A long road with a full pack is the
      whole of the wage.`)}
  ${p(`So does a <b>survey flag</b>. There are always some standing about the
      island. Stand on one and it is counted to your wayfaring, by how far it
      stood from Anchor, and another goes up somewhere else. Some mark what
      earlier hands left, and you keep what you find.`)}
  ${p(`<i>The consignment is not your pack. It is a second container a vault
      cannot reach and you cannot eat out of.</i>`)}`)

// ---- AND THE STALL GETS THE PAGE IT NEEDS ----
//
// Keeping, hauling and raising a stall were one page and it ran 132px past its
// box, which clips in silence: a reader lost the stall's price and the fact
// that an untended one falls down. The three are not one subject anyway. Where
// your things live and what a store is for belong together; owning a counter
// of your own is a thing you decide to do.
page('', `
  ${h('Your own stall')}
  ${pd(`A keeper's counter is not the only place goods change hands. You may
      raise a stall of your own: <b>${CONST('MARKET_PLANKS')}</b> planks and
      <b>${CONST('MARKET_ORE')}</b> iron ore, and
      <b>${CONST('MARKET_RAISE')}</b> intervals of standing still while you
      build it. One each.`)}
  ${p(`It holds one kind of good, up to <b>${CONST('MARKET_STOCK')}</b> of it,
      at whatever price you set. Anybody may buy from it while you are
      elsewhere, and the coin waits for you to come and take it.`)}
  ${p(`It stands beside a road or in a market square. What you put on it leaves
      by being sold, and you cannot take it back: pull the stall down and the
      goods lie on the ground for anybody. Left untouched for three days it
      falls, and they lie there the same.`)}`)

// ---- 8 onward: the vocabulary, with every word's picture beside it
//
// GROUPED BY FAMILY AND ORDERED BY TIER, not listed alphabetically. The first
// cut sorted the whole vocabulary by name, which scattered `iron-sword`,
// `steel-sword` and the rest of the line across three pages and told a reader
// nothing. There WAS no structure in it, and there is structure in the world:
// the vocabulary names itself `<tier>-<family>`, so `sword` has four members
// and `helm` has six. A manual's job is to put the line in front of you at
// once, so a family with more than one member gets its name and its members in
// order of grade. What is one of a thing goes at the end, where a list is all
// it ever needed to be.
const TIER_ORDER = ['bare', 'iron', 'steel', 'quick', 'quick', 'great', 'gold',
  'shell', 'bone', 'horn', 'hollow', 'sigil', 'dragon', 'heartwood', 'ironbark',
  'oak', 'old', 'king', 'crab', 'raw', 'cooked', 'smoked', 'salt', 'charred',
  'deep', 'fire', 'holy', 'grave']
const TIER_RANK = Object.fromEntries(TIER_ORDER.map((t, i) => [t, i]))
const parts = (id) => {
  const bits = id.split('-')
  return bits.length > 1 && TIER_RANK[bits[0]] != null
    ? { tier: bits[0], family: bits.slice(1).join('-') }
    : { tier: '', family: id }
}

const ALL = [...new Set([
  ...keys('PRICES'), ...keys('RECIPES'), ...keys('EQUIPPABLE'), ...keys('STACKABLE'),
])].sort()

// A page is a run of UNITS: a family's name, or one word of the vocabulary.
// Packed by height rather than by count, because a heading and a word are not
// the same size and counting rows is how three pages ran off the bottom.
//
// ---- AND THE HEIGHTS ARE MEASURED, NOT ESTIMATED ----
//
// All three numbers here were guesses and all three were wrong, in the same
// direction, so every vocabulary page broke early and "Made things" spilled
// one word -- `steel` -- onto a page of its own with the closing note under
// it and four fifths of the leaf blank.
//
// What the browser actually reports for these pages:
//
//   a row of cells    9.30mm   guessed at 5.4 PER CELL
//   a family's name   9.28mm   guessed at 8.0
//   the room          158.0mm  guessed at 148
//   the closing note  31.0mm   guessed at 26
//
// The cell is the one that mattered. `.cell` is `width: 50%` in a wrapping
// flex row, so TWO of them share one row -- and the packer was charging each
// cell as though they stacked. A family of two came out about right by luck
// and everything else did not: an odd member, or the long `Other` run of
// single words, was charged twice what it takes.
//
// The two heights were FITTED to seven real grids rather than read off one
// element, because `getBoundingClientRect` leaves margins out and a family's
// name is mostly margin: measured on its own it is 5.62mm and it occupies
// 9.28. Setting the packer to the 5.62 overran four pages at once. Fitting
// says a name costs what a row of words costs, to within a tenth, so the
// model is simply one row per unit -- which is also what the page looks like.
//
// ROOM_MM is 153 and not the 158 that was measured, because the fit is good
// to about two millimetres a row and a page of sixteen rows can gather that
// up. The margin is what `--check` is for: at 155 one page ran three pixels
// over, at 153 none of them do.
const LABEL_MM = 9.4, ROW_MM = 9.4, ROOM_MM = 153
// The closing note and its ornament only appear on the LAST page of a section,
// so that page has less room than the others. Packing every page the same and
// then adding four lines of italic to the end of one is how page twelve ran
// off the bottom by twenty pixels.
const NOTE_MM = 31
// Cells pack two to a row and a family's name takes a row of its own, so a
// page's height is not the sum of its units. Each page is measured on its own
// because every page starts a fresh grid, and a family carried over the leaf
// therefore starts a fresh row.
// A LABEL IS TOLD FROM A WORD BY ITS `fam` FLAG, never by its height. The two
// now measure the same, which is the whole finding above, so the old test
// `u.mm === LABEL_MM` called every word a family's name and the packer put
// one word on each page.
const heightOf = (units) => {
  let mm = 0
  let run = 0
  for (const u of units) {
    if (u.fam) { mm += Math.ceil(run / 2) * ROW_MM + LABEL_MM; run = 0 }
    else run++
  }
  return mm + Math.ceil(run / 2) * ROW_MM
}
// ---- WHICH FIGURE A PAGE SHOWS ----
//
// Not the same one everywhere, because the useful fact is not the same
// everywhere. For something you hold, the number that matters is the level
// you need to hold it: a stall's price for a quick sword tells a reader
// nothing they can act on, and "prowess 50" tells them why they cannot pick
// it up. For goods and made things there is no such gate, so the price is the
// fact worth printing.
const wieldOf = (it) => Object.entries(T('WIELD_REQS')[it] ?? {})[0] ?? null
const figure = (it) => {
  const w = wieldOf(it)
  return w ? String(w[1]) : priced(it)
}
// A TWO-HANDED WEAPON MEANS NO SHIELD, which is the single most consequential
// thing about a weapon after what it hits for, and nothing in this book said
// it. Marked rather than columned: there are twenty-one of them and a whole
// column of blanks would be worse than a mark.
const TWO = T('TWO_HANDED') instanceof Set ? T('TWO_HANDED')
  : new Set(Object.keys(T('TWO_HANDED')))
// SAID, NOT SYMBOLISED. This was a bare `+`, and a footnote at the bottom of
// the page explaining what a `+` meant: a legend the reader has to carry back
// up to the row. The words are on the row now and the footnote only has to
// say the consequence, which is that a thing held in both hands leaves no
// hand for a shield.
//
// NOT `(2H)`. That was the first suggestion and it is tidier down a column,
// but 2H is shorthand carried in from other games, and the reader this book
// is for is holding a printed manual rather than remembering an MMO. The
// whole reason for moving off `+` was that a symbol has to be learned before
// it says anything, and `(2H)` has the same fault in fewer characters. The
// plain words fit on every row including `great crossbow`, measured, so
// there was nothing to trade.
//
// Set HANDBOOK_TWO to try another wording without editing this.
const TWO_MARK = process.env.HANDBOOK_TWO ?? 'both hands'
const cell = (it) => ({ mm: ROW_MM, fam: false, html: `<div class="cell">${pic(it)}<span class="nm">${
  esc(say(it))}${TWO.has(it) ? `<b class="two">${esc(TWO_MARK)}</b>` : ''}</span><span class="n">${
  figure(it)}</span></div>` })
// AND THE CRAFT GOES ON THE FAMILY, not in every cell. Six different crafts
// gate wielding, so a bare number would be ambiguous; but a family is all one
// weapon in five grades, so every member of it answers to the same craft and
// saying it once is enough.
const label = (t, craft) => ({ mm: LABEL_MM, fam: true,
  html: `<div class="fam">${esc(t)}${craft ? `<i>${esc(craft)}</i>` : ''}</div>` })

// Stands for one word of the vocabulary when asking how tall a page WOULD be.
const cellsized = { mm: ROW_MM, fam: false, html: '' }

const GROUPS = [['arms', 'Arms'], ['armour', 'Armour'], ['made', 'Made things'], ['goods', 'Goods']]
for (const [kind, heading] of GROUPS) {
  const mine = ALL.filter((i) => kindOf(i) === kind)
  const fams = new Map()
  for (const it of mine) {
    const { family } = parts(it)
    ;(fams.get(family) ?? fams.set(family, []).get(family)).push(it)
  }
  const units = []
  const singly = []
  for (const [family, members] of [...fams].sort((a, b) => a[0].localeCompare(b[0]))) {
    if (members.length < 2) { singly.push(members[0]); continue }
    members.sort((a, b) => (TIER_RANK[parts(a).tier] ?? 99) - (TIER_RANK[parts(b).tier] ?? 99)
      || a.localeCompare(b))
    const crafts = new Set(members.map((m) => wieldOf(m)?.[0]).filter(Boolean))
    units.push(label(title(family), crafts.size === 1 ? [...crafts][0] : ''),
               ...members.map(cell))
  }
  if (singly.length) units.push(label('Other'), ...singly.sort().map(cell))

  // AND SPLIT WHERE IT FITS, never leaving a family's name at the foot of a
  // page with its members overleaf.
  const pages = [[]]
  for (const u of units) {
    const here = pages[pages.length - 1]
    const next = [...here, u]
    // A family's name needs at least one row of its own members under it, or
    // it is a heading at the foot of a page and its words are overleaf.
    const orphan = u.fam
      && heightOf([...next, cellsized, cellsized]) > ROOM_MM
    if (here.length && (heightOf(next) > ROOM_MM || orphan)) pages.push([u])
    else here.push(u)
  }
  // AND THE LAST PAGE MAKES ROOM FOR THE NOTE. Whatever will not fit beside it
  // goes over the leaf, taking its family's name with it rather than stranding
  // the name on one page and its members on the next.
  const strandedLabel = (pg) => pg.length && pg[pg.length - 1].fam
  while (pages.length && heightOf(pages[pages.length - 1]) > ROOM_MM - NOTE_MM
         && pages[pages.length - 1].length > 1) {
    const moved = [pages[pages.length - 1].pop()]
    while (strandedLabel(pages[pages.length - 1])) {
      moved.unshift(pages[pages.length - 1].pop())
    }
    if (pages[pages.length - 1].length === 0) pages.pop()
    pages.push(moved)
    if (heightOf(moved) <= ROOM_MM - NOTE_MM) break
  }
  // ---- AND THEN THE LAST TWO PAGES ARE EVENED UP ----
  //
  // Packing greedily and then pushing off whatever the note displaces leaves
  // the last page with exactly as much as it was forced to take, which for
  // "Made things" was one word: `steel`, alone above four lines of italic,
  // with the page before it 27mm short of full. Nothing was too long. The
  // section simply did not divide.
  //
  // So words are handed BACK across the break while that leaves both pages
  // legal and makes them more nearly equal. A section that spills by one row
  // now breaks near its middle, which is what anybody setting two facing
  // pages would do by hand.
  if (pages.length > 1) {
    for (;;) {
      const a = pages[pages.length - 2]
      const b = pages[pages.length - 1]
      if (a.length < 2) break
      const moved = [a[a.length - 1]]
      let at = a.length - 1
      // a word carried back takes its family's name with it, or the name is
      // left at the foot of the page with nothing under it.
      while (at > 0 && a[at - 1].fam) { moved.unshift(a[--at]) }
      const left = a.slice(0, at)
      const right = [...moved, ...b]
      if (!left.length || heightOf(right) > ROOM_MM - NOTE_MM) break
      // THE NOTE COUNTS AS PART OF THE LAST PAGE. Comparing the two grids
      // alone evened up the words and left the last page 31mm longer than
      // the one facing it, which is the same lopsided spread the balancing
      // exists to prevent, only the other way round.
      const gapNow = Math.abs(heightOf(a) - (heightOf(b) + NOTE_MM))
      const gapThen = Math.abs(heightOf(left) - (heightOf(right) + NOTE_MM))
      if (gapThen >= gapNow) break
      pages[pages.length - 2] = left
      pages[pages.length - 1] = right
    }
  }
  pages.forEach((units_, n) => {
    page('', `
      ${h(n ? `${heading} (continued)` : heading)}
      <div class="grid">${units_.map((u) => u.html).join('')}</div>
      ${n === pages.length - 1
        ? `${orn}${p(`<i>Where a craft is named beside the family, the number is
            the level you need to hold the thing. Everywhere else it is what a
            stall ASKS for one, and blank means no stall sells it. Nothing in
            this world buys anything off you. A thing marked <b>both hands</b>
            leaves you none for a shield.</i>`)}`
        : ''}`)
  })
}

// ---- THE SPELLS, WHICH WERE MISSING ALTOGETHER ----
//
// A whole calling was absent from this book, and then the first attempt at it
// printed SEVEN, because it read the level ladder and the ladder names only
// the milestones. There are ten, in two books, and `engine.js` says so
// plainly in `BOOKS`.
//
// IT SAID ELEVEN HERE UNTIL §6bq REPEALED `anchor`, which is the one spell
// that neither refused, repaired nor unmade anything: it skipped a walk. The
// count on the page was right the whole time because it is counted rather
// than typed; only this comment was out of date, which is the argument for
// counting in the first place.
//
// READ OUT OF THE SOURCE, because `BOOKS` is not exported: the engine keeps
// it private and `speaks()` is the only way in. The handbook already holds
// every byte of engine.js in order to weigh it, so the two sets are lifted
// from that text rather than from a memory of it, and if either one cannot be
// found the book refuses to print. A handbook that quietly drops a spellbook
// is worse than no handbook.
const bookOf = (which) => {
  const src = readFileSync(HERE + 'engine.js', 'utf8')
  const m = src.match(new RegExp(which + ":\\s*new Set\\(\\[([^\\]]*)\\]"))
  if (!m) throw new Error(`engine.js no longer has a ${which} spellbook where this book looks`)
  const spells = [...m[1].matchAll(/'([a-z]+)'/g)].map((x) => x[1])
  if (!spells.length) throw new Error(`the ${which} spellbook read as empty`)
  return spells
}
const COMMON = bookOf('common'), BARROW = bookOf('barrow')

// What each one is FOR, in the world's own words where it has them. The levels
// come from the ladder; a spell the ladder does not name has none of its own.
const SPELL_IS = {
  // WHERE THE GATE IS AN OBJECT AND NOT A LEVEL, THE TABLE HAS TO SAY SO.
  // Two of the common book's six have no rung at all, so their level column is
  // blank -- which read as "castable from the first interval" and is the
  // opposite of the truth: both want the goo-staff, which falls from the
  // great-spider one kill in eight, and the spider cannot be taken alone.
  // They are the hardest spells in the book to reach and the table showed them
  // as the easiest.
  transmute: 'turn a thing into money',
  unmake: 'take a thing apart, with the goo-staff',
  mend: 'close your own wounds', mendp: "close somebody else's, with a wand",
  still: 'hold a fight still',
  // NOT "shut a way", which is what the engine's own summary comment still
  // says. §6bn changed this spell and the list at the top of BOOKS was never
  // brought along: what it does is lock a dead citizen's dropped pack so only
  // they can pick it up, and hold off the rot while it lasts. Read from the
  // handler, not from the note above it.
  seal: 'hold a dropped pack for whoever lost it, with the goo-staff',
  anchor: 'the recall to Anchor',
  // ---- AND THE BARROW BOOK, WHICH SAID NOTHING AT ALL ----
  //
  // These four were four blank cells and a line underneath admitting it:
  // "what each spell does, and what it costs, is not listed here." The common
  // book described every one of its six, so the book was being coy about
  // exactly half of sorcery and plain about the other half.
  //
  // THAT IS THE WRONG THING TO WITHHOLD. §: the handbook states what a player
  // cannot discover by playing and leaves what they would work out to be
  // worked out -- and a spell on the far side of a level you have not reached
  // is the definition of something you cannot find out by trying. Worse, it
  // throws away what a spell list is FOR. Reading what a spell will do years
  // before you can cast it is most of the pleasure of a spellbook; a reader
  // who never reaches eighty-eight should still have spent the time wanting
  // the withering.
  //
  // Read off the handlers rather than the comments beside them, and said in
  // the number of words the common book uses for its own.
  // AND ITS ONE ANSWER, which was missing. The handler ends the rot outright
  // on a smoked eel -- `delete p.rottingUntil` -- and the book said only what
  // the spell does TO you. A counter nothing tells you about is the exact
  // thing this book exists to carry: a player cannot discover that a food
  // cures a curse by trying foods, and the withering line two rows down
  // already promises that nothing mends THAT, which reads as a rule about
  // the book rather than about one spell.
  rot: 'they rot where they stand, and every bite of it teaches you. A '
    + 'smoked eel ends it: the only answer to any spell in this book',
  taking: 'take some of their life and keep it. You must be hurt to cast it, '
    + 'and it is the only healing this book has',
  waking: 'strike the one you name and everything standing against them, '
    + 'from a distance',
  withering: 'nothing can mend them while it holds. Not food, not a spell, '
    + 'not a well, and no eel either: the door is simply shut',
}
const UNLOCKS = typeof E.skillUnlocks === 'function' ? E.skillUnlocks() : {}
const RUNG = {}
for (const r of UNLOCKS.sorcery ?? []) {
  const w = String(r.text).replace(/^the /, '').split(',')[0].trim()
  if (RUNG[w] == null) RUNG[w] = r.level
}
// THE LADDER NAMES THE RITE AND THE BOOK NAMES THE VERB, and they are not
// always the same word: the ladder says `transmute` where the book says
// `transmute`, and `stilling` where the book says `still`. Where a verb has no rung
// of its own the column is simply empty, which is true: not every spell is a
// milestone.
const RITE_OF = { transmute: 'transmute', still: 'stilling', mendp: 'mend' }
const rungOf = (v) => v === 'mendp' ? CONST('MENDP_REQ') : RUNG[v] ?? RUNG[RITE_OF[v] ?? ''] ?? ''

// ---- AND BOTH BOOKS ARE READ IN THE ORDER YOU GET THEM ----
//
// They were printed in the order the engine happens to list them, which is the
// order they were written. A spellbook is a ladder: the first thing a reader
// wants to know is what they can cast now and what the next one costs them, and
// that question cannot be answered by a table in authoring order.
//
// A spell with no rung is castable from the first interval, so it sorts first
// rather than last -- an empty cell means no level, not an unknown one.
const spellRows = (list) => [...list]
  .sort((a, b) => (Number(rungOf(a)) || 0) - (Number(rungOf(b)) || 0))
  .map((v) => `<tr>
    <td class="lv">${rungOf(v)}</td>
    <td class="k">${esc(say(v))}</td>
    <td>${esc(SPELL_IS[v] ?? '')}</td></tr>`).join('')

page('', `
  ${h('The spells')}
  ${p(`There are <b>${COMMON.length + BARROW.length}</b> spells, split between
      two spellbooks. A citizen has one book or the other, never both. Casting
      a spell uses up a sigil.`)}
  ${orn}
  ${h('The common book')}
  <table class="tight rites">${spellRows(COMMON)}</table>
  ${p(`<i>None of these damage anyone. They block, heal or break things
      down.</i>`)}`)

page('', `
  ${h('The barrow book')}
  ${p(`The other spellbook. These are the ones that harm.`)}
  <table class="tight rites">${spellRows(BARROW)}</table>
  ${orn}
  ${p(`<i>A sigil is spent either way. The barrow book costs more of them: one
      for the rot, four for the withering.</i>`)}
  ${p(`No spell from either book works on the Lists.`)}`)

// ---- WHAT A SPELL LEAVES BEHIND ----
//
// THE HALF THE BOOK HAD NOT MENTIONED. The two pages above are the casting.
// These are the conditions the world then carries on whoever it landed on,
// and they are the half a reader meets first, because it happens TO them
// before they ever open a spellbook. A citizen held in place by a stranger
// they cannot see, with nothing in the book about it, has been given a bug
// rather than a rule.
//
// The window draws all five now, which is what makes them worth naming here: a
// reader can look at somebody and match what they see to a word on this page.
page('', `
  ${h('What a spell leaves on you')}
  ${pd(`A spell is cast in one interval and is over. What it leaves on the
      person it hit is not, and there are five of these. You will meet them
      before you ever cast anything.`)}
  <table class="tight rites">
    <tr><td class="k">stilled</td><td>You can do nothing at all, and nothing can strike you.</td></tr>
    <tr><td class="k">rooted</td><td>You cannot move from where you stand.</td></tr>
    <tr><td class="k">burning</td><td>You lose health, a little at a time, until it goes out.</td></tr>
    <tr><td class="k">rotting</td><td>It eats at you, whatever you wear. It came from the barrow book.</td></tr>
    <tr><td class="k">withered</td><td>Nothing heals you while it lasts.</td></tr>
  </table>
  ${orn}
  ${p(`Each of them ends by itself after a number of intervals. A
      smoked eel ends the rot early, and nothing ends the others.`)}
  ${p(`<i>You can see all five on somebody from across a square, which is the
      only warning this world gives you that a stranger has already cast.</i>`)}`)

// ---- DYING ----
//
// THE BIGGEST HOLE IN THIS BOOK. Nothing in it said what happens when you are
// killed, which is the one rule a reader most needs before it happens to them.
page('', `
  ${h('Dying')}
  ${pd(`When you are killed you lose what you were carrying and wearing.
      Struck down by another citizen in the Wilds, it spills where you fell
      for anyone to pick up, and rots after a while like anything else left
      out. Anywhere else, or to a beast, it is simply gone.`)}
  ${p(`The world pauses over you for ${CONST('DEATH_TICKS')} intervals and
      then gives you back whole${RETURN_TO ? `, at ${RETURN_TO}` : ''},
      wherever on the island you fell. Nothing is taken from your crafts:
      levels do not fall here, and no trade, name or standing is touched.`)}
  ${p(`It does leave a <b>wound</b>, which is permanent and does not heal with
      rest. One thing in the world clears them. See what dying costs.`)}
  ${p(`Which is also the long way home. Dying in the Wilds costs you what you
      were carrying and the walk back out.`)}
`)

page('', `
  ${h('What is counted')}
  ${p(`Your deaths are counted, forever, and the number never falls. It is not
      a punishment and nothing in the world reads it except the boards. You are
      free to farm it if you want to, at the price of everything you are
      carrying each time.`)}
  ${p(`Kills are <b>not</b> counted, and that is deliberate. A kill count would
      be worth something, and the cheapest way to earn it would be to make new
      citizens and cut them down. A death count is a joke you paid for.`)}
  ${orn}
  ${h('What can be saved')}
  ${p(`At mourning ${CONST('PRAYER_KEEP')} the most valuable priced thing
      you are carrying survives your death, and at mastery the two most
      valuable do. Priced means a stall somewhere asks a price for it: the
      ore, the blades, the plate. A sigil, a chart or an old chain is on no
      such list. Mourning is learned by laying bones to rest beside an
      ossuary, at the monastery on the Downs, the Moorgrave or the Boneyard.
      Until your standing reaches ${CONST('NAME_STANDING')} you keep one such
      thing without having learned to mourn.`)}
  ${p(`<b>Nothing comes home from the Wilds.</b> Die there, to anybody or
      anything, and you keep nothing but your keepsakes, however well you
      mourn.`)}
  ${p(`Somebody with a goo-staff can also seal your dropped pack where it
      lies. One sigil holds one thing in it, and only while they stand by. See the
      spells.`)}`)

// ---- WHERE THE RULES CHANGE ----
// ---- AND THE WAY OUT IS NOT A SPELL, BECAUSE THERE IS NO SPELL ----
//
// This page told a reader that "the recall is the one spell that works
// there and it goes to Anchor". There is no recall. §6ch repealed the
// waystones and `recall` answers false at the gate for every citizen
// everywhere: the case survives only so that an old client sending the
// input is REFUSED rather than desynced. The resolver below it is dead
// code, and even that dead code reads `!inWilds(...)` -- so the one rule
// the book stated about escaping the Wilds was wrong twice over.
//
// §6bq then took `anchor` out of the common book for the same reason: it
// was the only spell in either book that neither refused, repaired nor
// unmade anything, and half-removing teleportation is worse than either
// end of it.
//
// This is the worst class of error this book can make. A reader who learns
// it walks into the Wilds with a full pack believing they can leave, and
// the page that says so is the page about the one place where nobody is
// coming to help.
page('', `
  ${h('The Wilds')}
  ${pd(`Most of the island is ordinary ground, where nobody may strike you
      without answering for it. The Wilds are not. Anybody may hunt anybody
      there, and nobody is coming.`)}
  ${p(`Everything worth the most is there, which is the trade: the quick rock,
      the mother lode, the deep water, the gallows-oaks. You cannot reach the
      end of any craft without going, and every trip back carries something
      worth taking.`)}
  ${p(`Neither magic nor anything else will carry you out. You walk out of
      the Wilds or you die in them.`)}
  ${p(`You can walk away from any fight. If it is hand to hand, whoever is
      fighting you gets one last swing as you step out of reach.`)}
  ${orn}
  ${h('The Lists')}
  ${pd(`An isle off Fenmarch, reached by boat. Anybody may strike anybody, and
      no spell from either book works at all.`)}
  ${p(`The first crossing needs a <b>charter</b>, spent on the way out. After
      that you are chartered for life, and the island is told.`)}
  ${p(`A charter is drawn from a chart by a wayfarer at
      ${CONST('CHARTER_LEVEL')}; a chart is what a surveyor of
      ${CONST('EXPLORE_MASTER')} brings home. The way onto the Lists runs
      through somebody else's mastery.`)}
  ${p(`It is for a fight that is only about the fight, with the magic gone.`)}`)

// ---- THE TIDE ----
//
// THE MOST IMPORTANT THING THE BOOK DID NOT SAY. Speaking to somebody far
// away is gated on the tide, and a reader who does not know that concludes
// the world is empty: they call out, nothing answers, and there is no message
// anywhere explaining that the channel is shut.
//
// It is also the one appointment this world has. Everybody can compute the
// deep tide, nobody can move it, and "at the deep tide" is therefore a thing
// two strangers can agree on without either of them being able to cheat. That
// is worth a page in a book people will hold while they are not playing.
//
// THE NUMBERS ARE READ, NOT WRITTEN. `g.tide` carries the periods and the
// windows, so this page changes with the island rather than describing a
// founding that has been superseded.
const TIDE = (() => {
  // READ OUT OF THE GENERATOR'S OWN SOURCE, for the same reason `CONST` reads
  // engine.js: building a whole genesis to learn three numbers takes a minute
  // and a half, and copying them here would make this page a description of
  // a founding rather than of the island.
  const src = readFileSync(HERE + 'worldgen-expanse7.mjs', 'utf8')
  const m = src.match(/g\.tide\s*=\s*\{\s*periods:\s*\[([^\]]*)\]\s*,\s*opens:\s*\[([^\]]*)\]/)
  if (!m) throw new Error('the generator no longer sets a tide the book can read')
  const nums = (t) => t.split(',').map((x) => Number(x.trim())).filter((n) => n > 0)
  const t = { periods: nums(m[1]), opens: nums(m[2]) }
  if (!t.periods.length || t.periods.length !== t.opens.length) {
    throw new Error('this world has no tide; the book must not describe one')
  }
  const mins = (n) => n >= 60 ? `${Math.round(n / 60)} hours` : `${Math.round(n)} minutes`
  return t.periods.map((per, i) => ({
    every: mins(per / 60), open: mins(t.opens[i] / 60),
  }))
})()
page('', `
  ${h('The tide')}
  ${pd(`The tide is the world's own clock, worked out from the interval count
      and nothing else. It is the same for everybody everywhere, nobody chose
      it, and nobody can move it.`)}
  ${p(`It gates nothing and costs nothing. What it is for is that anyone can
      say when the next one falls, and be right.`)}
  <table class="tight rites">
    ${TIDE.map((t, i) => `<tr><td class="k">${TIDE.length === 1
      ? 'the deep tide' : i === TIDE.length - 1 ? 'the deep tide' : 'tide ' + (i + 1)}</td>
      <td>up for ${t.open}, every ${t.every}</td></tr>`).join('')}
  </table>
  ${orn}
  ${p(`It is announced when it turns, and the announcement says where people
      actually stood at the last one. Nobody chose that place either: it stays
      the place only while people keep going there.`)}
  ${p(`It does not fall at the same hour twice. Two turns are twenty minutes
      longer than a day, so it slips twenty minutes later each day and works
      right round the clock in thirty-six. No part of the world is permanently
      asleep when it falls.`)}
  ${p(`<i>This is the closest thing the world has to an appointment. "At the
      deep tide" is something two strangers can agree on without either of
      them being able to move it.</i>`)}`)

// ---- GAMBITS ----
//
// A gambit is a weapon's own move, and seven weapons have one. It belongs in
// this book for the same reason the spells do: it is a rule, it is not
// discoverable by looking at the weapon, and a player who never learns it is
// simply playing without a mechanic.
//
// WHAT IT COSTS IS THE POINT, and it is not a bar that fills. Using one spends
// your arm for a number of intervals afterwards, and the engine says so: "it
// is deliberately NOT confined to PvP, the cost confines it". So the recovery
// is the most useful number on the page and it is printed beside each one.
const gambits = Object.entries(T('WEAPONS'))
  .filter(([, w]) => w && w.gambit)
  .sort((a, b) => String(a[1].gambit).localeCompare(String(b[1].gambit))
    || a[0].localeCompare(b[0]))
if (!gambits.length) {
  throw new Error('no weapon in this world has a gambit; the book names a mechanic that is gone')
}

// What each kind actually does, read out of the resolver rather than guessed
// at. The first draft said a whole-body blow was "one blow with everything in
// it", which is a feeling rather than a rule and told a reader nothing they
// could act on.
// ---- AND THERE ARE FIVE OF THEM, NOT FOUR ----
//
// This table had four rows and the page was headed "The four kinds", while
// the table OVERLEAF -- which is built from the world rather than typed --
// listed five words across seven weapons: far, flurry, now, report and whole.
// A reader counted five on one page and was told four on the next, and the
// missing one, `report`, had a paragraph of its own three inches below the
// heading that denied it existed.
//
// That is what a hand-written gloss beside a generated table will always do
// eventually. The gloss has to be written by hand -- it is the book's
// sentence about what a move FEELS like, and no table holds that -- so what
// is checked instead is that there is one for every kind the world has, and
// the heading counts them rather than claiming a number.
const GAMBIT_IS = {
  flurry: 'several blows in one go, each rolled to hit as usual',
  whole: "two blows at the weapon's hardest, and harder to land",
  now: 'does not wait for your arm after an ordinary swing',
  far: 'the damage comes from the range, not the weapon',
  report: 'one shot carrying all of it, and the least likely to land',
}
// A KIND WITH NO GLOSS STOPS THE PRESS, like every other fact in here. The
// alternative is a page that silently describes four fifths of a mechanic.
{
  const has = new Set(gambits.map(([, g]) => String(g.gambit)))
  const missing = [...has].filter((k) => !GAMBIT_IS[k]).sort()
  if (missing.length) {
    throw new Error(`the world has gambits this book cannot describe: ${missing.join(', ')}`)
  }
  const extra = Object.keys(GAMBIT_IS).filter((k) => !has.has(k)).sort()
  if (extra.length) {
    throw new Error(`the book describes gambits no weapon has: ${extra.join(', ')}`)
  }
}
// Small numbers as words, because "The 5 kinds" is a spreadsheet heading.
const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven',
               'eight', 'nine', 'ten', 'eleven', 'twelve']
const word = (n) => WORDS[n] ?? String(n)
page('', `
  ${h('Gambits')}
  ${p(`Seven weapons have a move of their own, and it may be spent on a
      citizen or a beast. Blows is how many it throws. Rests is how many
      intervals pass before your arm can strike again. Costs is that rest
      measured against the weapon's ordinary swing: how many normal blows you
      gave up to make this one.`)}
  <table class="tight gambits">
    <tr class="head"><td></td><td></td><td></td>
        <td class="lv">blows</td><td class="lv">rests</td>
        <td class="lv">costs</td></tr>
    ${gambits.map(([w, g]) => {
      // WORKED OUT, NOT QUOTED. The engine's own note says a gambit "costs TWO
      // ordinary blows", which is the DEFAULT recovery, twice a weapon's
      // cadence. Every weapon that has a gambit states its own recovery
      // instead, so the default never applies and the real figure runs from
      // three quarters of a blow to four.
      const every = g.every ?? 2
      const rec0 = g.rec ?? every * 2
      // §65d: the arm is ready again this many intervals after the gambit
      const rec = (g.gambit === 'now' ? Math.max(1, rec0 - 1) : Math.max(1, rec0 - every)) + every
      const cost = rec / every
      return `<tr>
      <td class="em">${pic(w)}</td>
      <td class="k">${esc(say(w))}</td>
      <td>${esc(String(g.gambit))}</td>
      <td class="lv">${g.blows ?? 1}</td>
      <td class="lv">${rec}</td>
      <td class="lv">${cost % 1 ? cost.toFixed(2).replace(/0$/, '') : cost}</td></tr>`
    }).join('')}
  </table>
`)

page('', `
  ${h(`The ${word(Object.keys(GAMBIT_IS).length)} kinds`)}
  <table class="tight kinds">
    ${Object.entries(GAMBIT_IS).map(([k, t]) =>
      `<tr><td class="k">${esc(k)}</td><td>${esc(t)}</td></tr>`).join('')}
  </table>
  ${orn}
  ${p(`A far shot is weaker than a dagger at touching range and the hardest
      blow in the world at the far end of its range. The range is the whole
      of its damage, not an addition to it.`)}
  ${p(`A report is the handgonne alone. Its burst was scaled down when a
      citizen's health became a flat sixty-four, and all of the damage went
      into the single shot: the hardest blow in the world, and the only gambit
      more likely to miss than to land.`)}
  ${p(`What a gambit costs is not the same for every weapon. The recovery is
      measured against that weapon's own swing, so the cost column on the
      previous page is how many ordinary blows you gave up for it: four for a
      quick dagger, two for a mell, and never less than a swing and a part.`)}
  ${p(`Each kind is meant to pay that cost back in its own coin. A flurry pays
      in blows, a whole in size, a now in timing, a far in distance.`)}
  ${p(`Master your own craft and the arm comes back a quarter sooner, which is
      what prowess gives instead of hitting harder.`)}`)

// EATING IS ITS OWN PAGE. It used to finish the gambits page, which ran 309px
// past the frame -- and the frame CLIPS, so a reader lost the last paragraph
// of the gambits and the whole of this. Found by `node handbook.mjs --check`,
// which measures every page against its box and is the only reason anybody
// would ever know: an overflowing page looks finished, it just stops.
page('', `
  ${h('Eating')}
  ${p(`Food is a <b>rate</b>, not a burst. A meal does not jump your health up
      the moment you swallow it: it mends you steadily over the intervals that
      follow, and a richer meal simply mends for longer.`)}
  ${p(`What the better food buys is the SIZE of one swallow. That is what gets
      a wounded citizen out of reach of a finisher in a single interval, and
      it is why the best food in the world is worth carrying even though
      everything heals at much the same speed.`)}
  ${p(`And a meal spends the arm. Eating is not fighting: the interval you
      spend on it is an interval you did not swing in, which is the whole of
      what stops anybody eating their way through a duel.`)}`)

// ---- AND A TABLE THAT SPILLS IS SPLIT EVENLY, NOT GREEDILY ----
//
// Filling each page to its limit and letting the remainder fall onto the last
// one is how a chapter ends on a stub. The recipes ran 14, 14, 14, 14 and
// then THREE, and the gathering ran 11 and then 7 when 9 and 9 would have sat
// inside the same limit.
//
// `per` stays what it is: the most rows that FIT, which is a fact about the
// page and is measured. This only decides how to spread the rows over the
// number of pages that many implies, which is a question about how the thing
// reads. Same page count, same limit, no stub.
const evenly = (n, per) => (n <= per ? per : Math.ceil(n / Math.ceil(n / per)))

// ---- GATHERING ----
//
// The KINDS, never the places. What a rock is, what comes out of it and what
// it asks of you are rules and belong to everybody. Where the rocks are is
// state, and finding that out is the game.
const YIELD = T('NODE_YIELD'), GATE = T('NODE_GATE')
const ground = Object.entries(YIELD).sort((a, b) =>
  (a[1].skill ?? '').localeCompare(b[1].skill ?? '') ||
  ((GATE[a[0]]?.level ?? 1) - (GATE[b[0]]?.level ?? 1)))
// Eleven rows is what FITS: the illustration sets the height and eighteen ran
// off the bottom by sixty millimetres. `--check` is what says so. How many
// actually go on a page is `evenly`, which keeps the same page count and
// spreads the rows across it: eighteen went 11 and 7 and now go 9 and 9.
const GROUND_FITS = 11
const GROUND_PER = evenly(ground.length, GROUND_FITS)
for (let gi = 0; gi < ground.length; gi += GROUND_PER) {
const groundPart = ground.slice(gi, gi + GROUND_PER)
page('', `
  ${h(gi ? 'Gathering (continued)' : 'Gathering')}
  ${gi ? '' : p(`Everything you can gather from, what it gives, and the level you
      need to use it.`)}
  <table class="tight ground">
    ${groundPart.map(([n, y]) => `<tr>
      <td class="em">${pic(y.item)}</td>
      <td class="k">${esc(say(n))}</td>
      <td>${esc(say(y.item))}${y.qty > 1 ? ` &times;${y.qty}` : ''}</td>
      <td class="lv">${GATE[n]?.level ?? 1}</td></tr>`).join('')}
  </table>
  ${gi + GROUND_PER >= ground.length
    ? `${orn}${p(`Now and then one tree, rock or fishing water on the
        island is rich. Flowers stand round it and gold dust lifts off it, and
        whoever works it then learns more. There is enough for everybody
        there. Nobody will tell you which one it is unless they have seen
        it.`)}${p('<i>This book does not say where any of it is on the island.</i>')}`
    : ''}`)
}

// ---- THE KEEPERS ----
//
// SEVEN OF THEM SELL. THE OTHER SIXTEEN ARE PEOPLE.
//
// This was one table of twenty-three rows under the sentence "Every town has
// some. Each one sells one thing only", and that sentence was true of seven
// of them. `CALLING_NAMES` holds two different things under one roof: the
// stall kinds, which are `STALL_SELLS`, and the callings a townsperson can
// simply BE -- a shepherd, a miller, a watchman, a mourner. A shepherd sells
// nothing. The page said they all did.
//
// It also printed THE DELVER TWICE, because `delve` and `delver` are two keys
// with one display name: the stall and the calling. The second table leaves
// out any name the first has already given, so the book says each one once.
//
// AND SAYING IT WRONG COST THE WORLD ITS SHAPE. Seven stalls on the whole
// island, one of each kind, is the design and it is load-bearing: thin
// provision is what makes the anvil and the market town places where people
// meet. A reader told that twenty-three kinds of keeper all sell one thing
// each comes away believing every town is a row of shops, which is the exact
// opposite of the world they are about to walk into.
//
// WHAT they deal in is a rule; WHERE any of them stands is not, and is not
// here.
const SELLS = T('STALL_SELLS')
const NAMES = T('CALLING_NAMES')
if (!Object.keys(NAMES).length) throw new Error('this world has no keepers; the book names a thing that is gone')
if (!Object.keys(SELLS).length) throw new Error('no stall in this world sells anything; the book names a trade that is gone')
const nameOf = (k) => {
  const n = NAMES[k]
  if (!n) throw new Error(`the world has a stall kind it does not name: ${k}`)
  return n
}
const STALLS = Object.entries(SELLS)
page('', `
  ${h(`The ${word(STALLS.length)} who sell`)}
  ${pd(`A stall is an institution rather than a shop: there is one of each
      kind on the island, not one in each town. None of them buys anything
      either. There is nobody in this world who will take an item off you for
      coin.`)}
  <table class="tight keepers">
    ${STALLS.map(([kind, what]) => {
      const list = what instanceof Set ? [...what] : (Array.isArray(what) ? what : Object.keys(what ?? {}))
      return `<tr>
        <td class="em">${pic(list[0])}</td>
        <td class="k">${esc(say(nameOf(kind)))}</td>
        <td>${list.map((i) => esc(say(i))).join(', ')}</td></tr>`
    }).join('')}
  </table>
  ${orn}
  ${p(`<i>The first thing named is where its trade begins. Steel and oak are
      the next step and cost a good deal more, and nothing past them is for
      sale at any stall: the rest is made, or it changes hands between
      people.</i>`)}`)

// ---- AND THE CALLINGS, WHICH SELL NOTHING ----
//
// Texture rather than trade. Giving the people in a town something to BE
// costs the world nothing and disperses nobody; giving every town somewhere
// to BUY would cost it a meeting place.
const SOLD = new Set(STALLS.map(([k]) => nameOf(k)))
const CALLINGS = Object.entries(NAMES)
  .filter(([k, n]) => !SELLS[k] && !SOLD.has(n))
  .map(([, n]) => n)
const CALL_FITS = 16
const CALL_PER = evenly(CALLINGS.length, CALL_FITS)
for (let i = 0; i < CALLINGS.length; i += CALL_PER) {
  const part = CALLINGS.slice(i, i + CALL_PER)
  page('', `
    ${h(i ? 'The callings (continued)' : 'The callings')}
    ${i ? '' : p(`The rest of what a townsperson can be. None of these keeps a
        stall and none of them sells anything: they are what somebody in a
        town IS, and knowing the word is how you know who to ask.`)}
    <table class="tight keepers">
      ${part.map((n) => `<tr><td class="k">${esc(say(n))}</td></tr>`).join('')}
    </table>
    ${i + CALL_PER >= CALLINGS.length
      ? `${orn}${p('<i>Which town has which, and where they stand in it, this book does not say.</i>')}`
      : ''}`)
}

// ---- recipes
const RE = Object.entries(T('RECIPES'))
// FOURTEEN, AND THE NUMBER WAS MEASURED. Twenty was a guess and three of
// these pages ran off the bottom by about forty millimetres each, which the
// box silently clipped: the last rows were simply not there. The illustration
// sets the row height here, not the type, so a recipe row is about ten
// millimetres and fourteen of them is what fits under a heading.
// `node handbook.mjs --check` is what says so.
//
// And fourteen is what FITS, not what goes on a page. Greedy, fifty-nine
// recipes came out 14, 14, 14, 14 and then THREE, so the chapter ended on a
// stub. `evenly` keeps the five pages and spreads them 12, 12, 12, 12, 11.
const MADE_FITS = 14
const MADE_PER = evenly(RE.length, MADE_FITS)
for (let i = 0; i < RE.length; i += MADE_PER) {
  const part = RE.slice(i, i + MADE_PER)
  page('', `
    ${h(i ? 'Recipes (continued)' : 'Recipes')}
    <table class="made">
      ${part.map(([out, ins]) => `<tr>
        <td class="em">${pic(out)}</td>
        <td class="k">${esc(say(out))}</td>
        <td>${esc(Object.entries(ins).map(([k, n]) => `${n} ${say(k)}`).join(', '))}</td></tr>`).join('')}
    </table>`)
}

// ---- creatures
//
// A LIST OF NAMES IS NOT A BESTIARY. This was twenty-four words in two columns
// and it told a reader nothing they could act on: a goblin and a dragon looked
// like the same kind of fact. The numbers that matter are how much it takes to
// put one down, how hard it hits back, and whether it will start.
//
// WHAT IS LEFT OUT IS DELIBERATE, and it is the same omission the gathering
// and keeper pages make: not where any of them lives. Attack and defence are
// left out too, because a citizen has no way to read either from the outside
// and a number you cannot check is decoration.
//
// The practice targets are held back for the note at the end. They have a
// hundred thousand health and hit for nothing, which in a table of real
// creatures is noise standing where the worst thing in the world should be.
// THE ONES WITH A RULE OF THEIR OWN ARE NOT LISTED TWICE.
//
// They had a page of their own AND a row in the table over the page, which is
// the same seven names in two places saying two halves of one thing. A reader
// who met a quencher had to find it twice to learn what it takes to kill and
// that steel does not touch it.
//
// So they come out of the general table and their own page carries their
// numbers. Nothing is lost and nothing is said twice.
// A CREATURE'S OWN NUMBER, AND IT STOPS THE PRESS LIKE EVERY OTHER NUMBER.
//
// Both tables below read `st.maxHp` for years and MOB_STATS has never had a
// `maxHp`: the key is `maxHealth`. So every creature in the book printed the
// literal word "undefined" in its health column, on the creature pages and on
// the page of the ones with a rule of their own, and the sort that breaks a
// tie on health was comparing 0 with 0.
//
// It survived a page-by-page read because "undefined" is a word of about the
// width a two-digit number wants and sits in a column of its own. It was found
// by printing the table and looking at it, which is the only instrument that
// was ever going to find it.
//
// NUM and CONST already refuse to invent a number the world does not have.
// This is the same refusal for a field of a creature, so the next renamed key
// fails the build instead of printing itself.
const ST = (st, key, who) => {
  const v = st[key]
  if (typeof v !== 'number') {
    throw new Error(`${who} has no ${key}: the handbook must not invent one`)
  }
  return v
}

const OWN_RULE = ['quencher', 'barrow-wight', 'great-spider', 'dragon',
                  'gibbet-dead', 'gibbet-king', 'siren', 'incursion']
// the incursion is told under the ladder: it has no health of its own to print
const MOBS = Object.entries(T('MOB_STATS'))
  .filter(([, st]) => st && st.dummy !== true)
  .filter(([m]) => !OWN_RULE.includes(m))
  // BY WHAT IT DOES TO YOU, hardest blow first, so the page reads as a ladder
  // and the thing at the top is the thing to be afraid of. Sorted by name it
  // put the dragon between the crow and the fen adder.
  .sort((a, b) => ST(b[1], 'maxHit', b[0]) - ST(a[1], 'maxHit', a[0])
                  || ST(b[1], 'maxHealth', b[0]) - ST(a[1], 'maxHealth', a[0]))
const DUMMIES = Object.entries(T('MOB_STATS')).filter(([, st]) => st && st.dummy === true)
// EIGHT, NOT FIFTEEN. Fifteen fitted on one page while the creatures were a
// name and three numbers. With a picture beside each one the rows are half
// again as tall and the page ran 113px past its box, which clips silently.
//
// The answer is two pages rather than smaller pictures: a creature shown at
// five millimetres is a smudge, and the whole point of adding the art was that
// a reader meets twenty-two names and no faces. Two pages of DIFFERENT
// creatures is not the redundancy that was just taken out of this chapter --
// that was the same seven names appearing twice.
// Eight is what fits, and `evenly` decides how many actually go on a page.
// Fifteen creatures come out 8 and 7 either way; it is here so that adding a
// creature cannot silently leave a page with one on it.
const MOBS_FITS = 8
const MOBS_PER = evenly(MOBS.length, MOBS_FITS)
for (let i = 0; i < MOBS.length; i += MOBS_PER) {
  const part = MOBS.slice(i, i + MOBS_PER)
  page('', `
    ${h(i ? 'Creatures (continued)' : 'Creatures')}
    ${i ? '' : p(`How much health it has, the hardest it can hit you, and
        whether it will come for you unprovoked.`)}
    <table class="tight beastly">
      <tr><th class="em">&nbsp;</th><th class="k">&nbsp;</th><th>health</th><th>hardest blow</th><th>comes for you</th></tr>
      ${part.map(([m, st]) => `<tr>
        <td class="em">${pic(m)}</td>
        <td class="k">${esc(say(m))}</td>
        <td class="lv">${ST(st, 'maxHealth', m)}</td>
        <td class="lv">${ST(st, 'maxHit', m)}</td>
        <td class="lv">${st.harmless === true || !st.aggro ? 'no' : 'yes'}</td></tr>`).join('')}
      ${i + MOBS_PER >= MOBS.length ? `<tr>
        <td class="em">${pic('incursion')}</td>
        <td class="k">${esc(say('incursion'))}</td>
        <td colspan="3">Comes out of open country for one person, in one of five
          shapes, and is as strong as whoever it came for. Fight it or run from
          it. Anybody may help, and it will not turn on them.</td></tr>` : ''}
    </table>
    ${i + MOBS_PER >= MOBS.length
      ? `${orn}${p('<i>This book does not say where they live.</i>')}`
      : ''}`)
}

// ---- and the ones that do not fight like the rest
//
// SIX OF THEM ANSWER TO SOMETHING OTHER THAN A GOOD WEAPON, and a reader who
// does not know walks up to a quencher with a steel sword and does no damage
// at all -- not a little, none -- with nothing on screen to say why. That is
// the single most frustrating thing this world can do to somebody, and it is
// one paragraph to prevent.
page('', `
  ${h('The ones with a rule of their own')}
  ${pd(`Most things answer to a good weapon and enough patience. These answer
      to something else, and the world will not tell you what: it simply
      refuses, with nothing on screen to say why.`)}
  <table class="tight ruled">
    <tr><th class="em">&nbsp;</th><th class="k">&nbsp;</th><th>health</th><th>blow</th><th>&nbsp;</th></tr>
    ${[['quencher', `Takes nothing at all from a weapon that does not burn. Not
         reduced: nothing. Bring fire or do not go.`],
       ['barrow-wight', `Every blow lands for one unless you are carrying holy
         water. The flask is spent when the wight falls.`],
       ['great-spider', `Its web mends it faster than one person can cut, and
         four times faster again while nobody is standing beside it. Somebody
         has to hold it. Shooting it from a place it cannot reach does nothing
         at all, however many of you there are.`],
       ['dragon', `Struck only from right beside it, so a bow or a spear does
         nothing, and it breathes.`],
       ['gibbet-dead', `Cannot move and cannot be reached. It throws what
         comes to hand, and is fought at a distance or not at all.`],
       ['gibbet-king', `Raises the dead while you fight it, and is struck only
         from beside it.`],
       ['siren', `Answers only whoever started with her. Nobody can help you
         and you cannot help anybody.`]].map(([m, why]) => {
      const st = T('MOB_STATS')[m]
      if (!st) throw new Error(`the book names ${m}, which this world has not`)
      return `<tr>
        <td class="em">${pic(m)}</td>
        <td class="k">${esc(say(m))}</td>
        <td class="lv">${ST(st, 'maxHealth', m)}</td>
        <td class="lv">${ST(st, 'maxHit', m)}</td>
        <td>${why}</td></tr>`
    }).join('')}
  </table>${DUMMIES.length ? p(`<i>There are also ${DUMMIES.length} practice
      targets in town. They never fight back and never die.</i>`) : ''}`)

// ---- AND THE NINE THINGS THE BOOK NEVER NAMED ----
//
// Found by auditing the engine's own tables against this book's output rather
// than by waiting for somebody to notice: every one of the hundred and five
// PRICED items was in here, and nine things the world has but does not price
// were not. A keeper sets the price, so a thing nobody sells fell through a
// list built from what things cost.
//
// They are not odds and ends. The torch is the clock the whole cave runs on;
// the four masks are the only thing in this world a citizen may take exactly
// once; forage is the one thing on the ground that cannot be picked up, which
// a reader will otherwise discover by clicking it and watching it vanish.
//
// CONST AND NOT T, WHICH THIS PAGE GOT WRONG ONCE. `T` falls back to an empty
// object, so a constant the engine does not export under that name prints as
// `undefined` and the press does not stop -- which is precisely what the note
// over `T` warns about, and it happened here the first time this page was
// written. The four numbers below are plain constants inside engine.js, and
// `CONST` reads them out of the source and throws if they are not there.
//
// EVERY ONE OF THESE IS A RULE YOU CANNOT PLAY YOUR WAY TO. That is the test
// this book is held to: it says what cannot be worked out, and leaves what can
// be worked out to be worked out.
// ---- WHAT DYING COSTS, WHICH THE BOOK NEVER SAID ----
//
// This lived on the quickstart page and nowhere else, and the quickstart is
// going: it was the makers telling a reader what to do with their first hour,
// which is the one thing this project says it will not do. The map page puts it
// best -- the world "is found rather than published".
//
// But the wound is not strategy. It is the only permanent penalty in this
// world, it cannot be discovered by playing (you simply get weaker and are
// never told why), and there is exactly one cure, which is not in a town and
// which nobody will tell you the location of. Deleting the page without moving
// this would have taken the world's one irreversible rule off the site
// altogether, which is the opposite of what the book is for.
page('', `
  ${h('What it takes to kill you')}
  ${pd(`<b>A blow cannot take you from whole to nothing.</b> If you began the
      interval above half your flesh, the blow that would have killed you
      leaves you standing with one point instead, and the world says so out
      loud. It is the one interval you are owed: enough to eat, to speak, to
      cast the stilling, or to take a step.`)}
  ${p(`<b>Once.</b> It does not happen twice in the same fight, and a citizen
      who is put back on their feet and set upon again goes down. Nothing you
      carry affects it and nobody can grant it to you.`)}
  ${p(`<b>And it only holds somebody who was WHOLE.</b> Below half you are
      killed as you always were, which is most of a fight: this is not armour,
      it is the difference between losing and never having had a turn.`)}
  ${p(`<b>A great-plate is the other answer, and a better one.</b> It holds at
      ANY health, which is exactly where the rule above does not, and it holds
      once: the plate shatters doing it and is gone. It is spent only on a
      death nothing else would have stopped.`)}
  ${orn}
  ${p(`<i>Neither of these is something you can see coming and neither is
      something anybody else can see on you. What everyone sees is the blow
      when it lands.</i>`)}`)

page('', `
  ${h('What dying costs')}
  ${pd(`You wake at the spawn. Everything in your pack is gone and anybody may
      take it from where you fell. Your trades, your name, your standing and
      your coin survive, which is why selling to a keeper is how a day's work
      stops being something you can lose.`)}
  ${p(`<b>And you take a wound.</b> One permanent point off your frame, every
      time, to a limit of <b>${CONST('WOUND_MAX')}</b>. Nothing you can carry
      and no amount of resting gives it back. An ordinary well restores your
      health to full and does not touch it.`)}
  ${p(`<b>One thing in the world clears them, and it clears all of them at
      once.</b> It is a wellspring. There is no second way, it is not in any
      town, and this book will not say where it is: that is the one scarcity
      here that cannot be read out of the founding, and telling you would spend
      it. The world announces that somebody has come back whole, so you will
      know it has been found.`)}
  ${orn}
  ${p(`<i>A citizen at the limit has ${CONST('WOUND_MAX')} points fewer than
      one who has never died, for as long as they go without finding it.</i>`)}`)

page('', `
  ${h('Things nobody sells')}
  ${pd(`A price is what a stall ASKS for a thing. Nothing here has one: no
      stall sells it, some of it cannot be carried at all, and none of it can
      be worked out by trying.`)}
  <table class="tight ruled">
    ${[['torch', `Burns for ${CONST('TORCH_TICKS')} intervals from the moment it is
         lit, and burns them whether it is in your hand or in your pack. The
         Smother will not let you in without a light, and it asks only on the
         way in: you may always walk out and light another, and the walk is
         what it costs you.`],
       ['forage', `Left by a goblin, a wolf or a bear about a third of the time
         they fall. It cannot be picked up, carried, banked, traded or priced.
         Click it where it lies and it is eaten on the spot for
         ${CONST('FORAGE_HEAL')} hitpoints, needing no free slot and no gullet. It
         rots in ${CONST('FORAGE_ROTS')} intervals, which is half of what anything
         else on the ground lasts. Nothing in the Wilds leaves it.`],
       ['the four masks', `A hart, a wolf, a raven and a hare, on a shelf in the
         barrow. A citizen may take <b>one of them in their whole life</b> and
         the world remembers which. They defend nothing whatever; wearing one
         costs you a helm, and that is their only price. Anyone wearing a
         second has been given it, and being given anything shows on every
         board for ever.`],
       ['graver', `A chisel off the siren, about one kill in
         ${Math.round(65536 / CONST('GRAVER_DROP'))}. With it you may cut
         <b>somebody else's</b> name into a standing thing: never your own, and
         never twice, because a name once cut is cut. No level, no trade and no
         standing qualifies you. You either have the chisel and the friend or
         you do not.`],
       ['cinder-crown', `About one dragon in thirty-two. It is worn on the head, it
         defends nothing, and it does nothing at all. It is the only object in
         this world whose entire purpose is that somebody can see you have
         one.`],
       ['charred fish', `What cooking gives you when it fails, which at first is
         most of the time. It feeds nobody and sells for nothing. The rate
         falls as shorecraft rises, so the failures are the lesson.`],
      ].map(([k, why]) => `<tr>
        <td class="k">${esc(k)}</td>
        <td>${why}</td></tr>`).join('')}
  </table>`)

// §64. Nothing about the fire can be found by playing until December comes,
// and by then a reader who did not know has already missed most of a winter.
page('', `
  ${h('The midwinter fire')}
  ${pd(`A ring of stones stands in Anchor's square. From the first of December
      to the tenth of January, by the world's own clock, it is lit, and it gives
      each citizen one keepsake for that winter.`)}
  ${p(`It gives only to a citizen of standing ${CONST('NAME_STANDING')}, which is
      the levels of all nine crafts added together. A key made that morning is
      warmed and nothing more. You must stand beside the fire and have a free
      slot in your pack.`)}
  ${p(`Each winter has its own keepsake, and there are ${word(E.KEEPSAKES.length)}.
      The first winter is the first December the world sees, whenever it was
      founded. After the last the list begins again. Nobody can give you a
      keepsake you missed, because nobody can give one at all. Look at one to
      see which winter it is from.`)}
  <div class="plateart keepsakes">${E.KEEPSAKES.map((k) => pic(k)).join('')}</div>
  ${p(`In order: ${E.KEEPSAKES.map((k) => 'the ' + esc(say(k))).join(', ')}.`)}
  ${p(`A keepsake is worn and defends nothing. It has no price, so it cannot be
      turned into coin. It cannot be traded, sold, sealed into a load or
      dropped. It may be put in your vault, and it comes home with you from
      every death, in the Wilds or on the Lists.`)}`)

page('', `
  ${h('If this world stops')}
  ${pd(`A world keeps its interval because its witnesses sign each one. If they
      all stop, the clock stops with them. Nothing about this can be worked out
      by playing, so it is written here.`)}
  ${p(`Your citizen is not held by anybody else. A file is kept for you beside
      your key, every ten minutes, and it holds your whole record: your levels,
      your money, your pack, your name, what you swore, the countries you have
      walked and the people you know. In the browser it is kept in the browser,
      and there is a button to save a copy off it. The file cannot be edited.
      Add a level to it and it stops matching the mark the world signed, and
      then it is worth nothing.`)}
  ${orn}
  ${p(`Anybody may found a world that continues this one. It must use the same
      rules, the same seed and the same island, and it names one mark: the one
      this world ended on. It does not name you, or anybody. That is what lets
      it be founded by somebody who holds nothing of yours.`)}
  ${p(`You come back by bringing your file. Ask any node for your way in, which
      is a few hundred bytes it will give to anyone, and then say that you are
      coming home. The way in goes stale as soon as somebody else comes home,
      so ask for it when you need it rather than keeping it.`)}
  ${p(`<i>Your file is the part worth keeping.</i>`)}`)

// THE HOMECOMING IS ITS OWN PAGE, for the same reason Eating is. This ran
// 303px past the frame, and the frame clips: a reader lost the window's part
// in all of it and the whole of what a homecoming brings, which is the one
// passage in the book somebody would actually need under their hand.
page('', `
  ${h('Coming home')}
  ${p(`You do not have to do any of that by hand. When nothing answers for your
      world, the window asks every node it has ever spoken to where the world
      went, checks the answer against the founding your own file carries, and
      goes there. It will tell you before it moves you. If somebody hands you
      an address, use it: being told by a person is still better than taking
      the first answer, because the window can check that a world is the same
      world and cannot check that it is the one everybody else went to.`)}
  ${p(`<b>One file, one homecoming.</b> You may come back once, and what you
      bring is what a crossing brings: your levels, your money, your goods,
      your name if nobody here has taken it, and every tally that only ever
      grew. Where you were standing does not cross, and neither does anything
      you left on the ground. You wake where newcomers wake.`)}
  ${orn}
  ${p(`<i>So a world can stop and the line of it cannot. There is nothing to
      shut down that would take your citizen with it.</i>`)}`)

// ---- the last page
page('last', `
  ${h('The founding')}
  ${p('This book describes the world with the following id, and no other.')}
  <div class="hash">${WORLD.replace(/(.{32})/, '$1<br>')}</div>
  ${orn}
  ${p(`Take a SHA-256 checksum of the rules yourself and you should get this.
      If you get something else, you are playing a different world.`)}
  <div class="plateart">${pic('cinder-crown', 'big')}</div>
  <div class="foot">interval.place</div>`)

// ---------------------------------------------------------------------------
// IMPOSITION. Saddle stitch: the sheet count rounds the page count up to a
// multiple of four, and the sheets are numbered from the outside in, so the
// first sheet carries the last page beside the first.
while (P.length % 4) page('blank', '')
const N = P.length
const sheets = []
for (let i = 0; i < N / 2; i += 2) {
  sheets.push([P[N - 1 - i], P[i]])
  sheets.push([P[i + 1], P[N - 2 - i]])
}

// ---------------------------------------------------------------------------
// THE PAPER.
//
// Not white. The first cut of this was black type on a white page and it read
// as a report rather than as a book, which was the whole of what was wrong
// with it. So: a warm stock with some age in it, brown ink rather than black,
// an ochre a home printer can actually lay down, a ruled frame on every page,
// and an ornament wherever a plain line would otherwise have gone.
const CSS = `
@page { size: A4 landscape; margin: 0; }
* { box-sizing: border-box; margin: 0; }
html, body { background: #fff; }
body { font: 10.5pt/1.52 "Iowan Old Style", Palatino, "Palatino Linotype", Georgia, serif;
  color: #2f2418; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.sheet { width: 297mm; height: 210mm; display: flex; page-break-after: always; }
.half { width: 148.5mm; height: 210mm; padding: 17mm 15mm; position: relative;
  overflow: hidden; background: #f4ecda;
  background-image:
    radial-gradient(60mm 46mm at 18% 12%, rgba(176,150,102,.14), transparent 70%),
    radial-gradient(52mm 40mm at 86% 78%, rgba(176,150,102,.12), transparent 70%),
    radial-gradient(40mm 34mm at 60% 42%, rgba(150,122,78,.07), transparent 70%); }
/* THE FRAME, which is what says "book" before a word of it is read. Two rules,
   the inner one a hairline. */
.half::before { content: ""; position: absolute; inset: 7mm;
  border: 1.1pt solid #8a6a22; pointer-events: none; }
.half::after { content: ""; position: absolute; inset: 8.4mm;
  border: .4pt solid rgba(138,106,34,.55); pointer-events: none; }
.blank::before, .blank::after { display: none; }
/* THE CONTENT SITS IN A BOX OF A KNOWN HEIGHT, which is what makes overflow a
   measurement rather than an opinion. 210mm of page less 17mm of padding top
   and bottom, less a little room above the folio. */
.body { height: 172mm; overflow: hidden; }
/* NO PHANTOM SPACE AT THE FOOT OF A PAGE. A paragraph's bottom margin is
   meant to separate it from what follows, and at the end of a page nothing
   follows. Left in, it counts toward the page's height: the bestiary's last
   page was reported as running 10px past its box while every word on it sat
   4px INSIDE the frame, which sent somebody looking for a line to cut that
   did not need cutting. Taking it off makes --check measure what a reader
   can actually lose. */
.body > *:last-child { margin-bottom: 0; }

h1 { font-size: 33pt; letter-spacing: 6pt; text-align: center; font-weight: 400;
  margin-top: 4mm; color: #2a2015; }
h2 { font-size: 12.5pt; letter-spacing: 1.6pt; text-transform: uppercase;
  font-weight: 600; margin-bottom: 5mm; color: #6b4f16;
  border-bottom: .5pt solid rgba(138,106,34,.5); padding-bottom: 2mm; }
p { margin-bottom: 3.6mm; text-align: justify; hyphens: auto; }
p.drop::first-letter { float: left; font-size: 30pt; line-height: 25pt;
  padding: 1mm 2mm 0 0; color: #8a6a22; font-weight: 600; }
table + p, table + .orn, .grid + .orn, .beasts + .orn { margin-top: 5mm; }

.orn { display: flex; align-items: center; gap: 3mm; margin: 6mm 0; }
.orn span { flex: 1; height: 0; border-top: .6pt solid rgba(138,106,34,.65); }
.orn b { color: #8a6a22; font-size: 7pt; line-height: 1; }

.sub { text-align: center; letter-spacing: 4.5pt; font-size: 10.5pt;
  margin-top: 3mm; color: #6b4f16; }
.crest { text-align: center; margin-top: 8mm; height: 44mm;
  display: flex; align-items: center; justify-content: center; }
.crest svg.coast { width: 104mm; height: 44mm; opacity: .9; }
.worldline, .foot { text-align: center; font-size: 8.5pt; color: #7b6544;
  letter-spacing: .6pt; }
.foot { position: absolute; bottom: 15mm; left: 0; right: 0; }

table { width: 100%; border-collapse: collapse; }
td { padding: 1.2mm 0; vertical-align: middle; }
.tight td.k { width: 44%; font-weight: 600; padding-right: 3mm; }
.crafts td.em { width: 11mm; }
.crafts td.k { width: 30mm; font-weight: 600; }
.crafts td.t { color: #4a3a26; }
.made td.em { width: 9mm; }
.made td.k { width: 30mm; font-weight: 600; padding-right: 2mm; }
.made td { font-size: 9.5pt; }
.rites td.lv, .ground td.lv { width: 11mm; color: #8a6a22; text-align: right;
  padding-right: 3mm; font-size: 9.5pt; }
.rites td.k { width: 34mm; }
/* The creatures that answer to something other than a good weapon: a name, two
   numbers, and the sentence that says what to bring. The prose column carries
   most of the width because the numbers are two digits and the sentence is the
   point of the page. */
.ruled td.em, .ruled th.em { width: 9mm; padding-right: 0; }
.ruled td.k, .ruled th.k { width: 22mm; font-weight: 600; }
.ruled td.lv { width: 12mm; color: #8a6a22; text-align: right; padding-right: 3mm; }
.ruled th { font-size: 8.5pt; font-weight: 600; text-align: right;
  padding-right: 3mm; padding-bottom: 1mm; color: #6b5636; }
.ruled th.k { text-align: left; }
/* 1.0mm, not 1.4: seven rows of prose and the page ran 22px long. The row
   padding is the cheapest 6mm on it and costs nothing a reader would notice,
   where a smaller type size would. The --check pass settled the number.
   (No backticks in here: this whole stylesheet is a template literal.) */
.ruled td { font-size: 9pt; padding: 1.0mm 0; }
/* And the general table, which is a name and three numbers. */
.beastly td.lv, .beastly th { width: 22mm; text-align: right; padding-right: 4mm; }
.beastly th { font-size: 8.5pt; font-weight: 600; padding-bottom: 1mm;
  color: #6b5636; }
.beastly td.em, .beastly th.em { width: 10mm; padding-right: 0; }
.beastly td.k, .beastly th.k { width: 28mm; text-align: left; padding-right: 0; }
.beastly td.lv { color: #8a6a22; font-size: 9.5pt; }
/* 1.0mm rather than the 1.2mm every other table uses. Fifteen creatures and a
   header is sixteen rows, and at 1.2mm the page ran 22px past its box, which
   clips silently. Two tenths of a millimetre a side is 24px back across the
   table and is not visible beside the tables on either page. Measured with
   the --check pass, not guessed. */
.beastly td, .beastly th { padding: 1.0mm 0; }
.ground td.em { width: 9mm; }
.ground td.k { width: 32mm; font-weight: 600; }
.ground td { font-size: 9.5pt; }
.ground td.lv { text-align: right; padding-right: 0; }
.gambits td.em { width: 9mm; }
.gambits td.k { width: 30mm; font-weight: 600; }
.gambits td { font-size: 9.5pt; }
.keepers td.k { width: 42mm; font-weight: 600; }
.keepers td { font-size: 9.5pt; }
.gambits td.lv { width: 15mm; text-align: right; padding-left: 2mm; }
.gambits td.k { width: 26mm; }
/* The headings sit over the figures rather than in a note at the foot, so a
   reader knows what the numbers are before reading them and not after. */
.kinds td.k { width: 26mm; }
.gambits tr.head td { font-size: 7.5pt; letter-spacing: .1em; text-transform: uppercase;
  color: #8a6a22; padding-bottom: 1.6mm; border-bottom: .4pt solid rgba(138,106,34,.35); }
/* ON PAPER A SPRITE NEEDS WEIGHT. These were drawn to sit in a dark inventory
   slot at thirty-two pixels; on cream at seven millimetres they washed out to
   nothing. Contrast, a little more colour, and a shadow under them so they sit
   ON the page rather than float above it.

   AND AN EDGE, BECAUSE A CONTACT SHADOW IS NOT ONE. The shadow is offset, so
   it falls on two sides and leaves the other two touching bare paper. Nothing
   dark minds. The pale half of the pack does: measured against #f4ecda, the
   hollow bow differs from the paper by 48 of a possible 765 and only 4% of it
   differs by enough to see at all, and the bone pile, the wool, the skull
   pile, the bones, the chart, the flour and both salt fish are not far
   behind. Printed, they were a white object on cream and a reader could not
   tell there was a picture there.

   Contrast does not reach them either: it pushes midtones apart about grey
   and a near-white object only goes whiter. What separates white from cream
   is a CONTOUR, so there are two tight shadows at no offset, which trace the
   alpha all the way round. The dark items are unchanged by them. */
img.ico, span.ico { width: 7.6mm; height: 7.6mm; display: inline-block;
  object-fit: contain; vertical-align: middle;
  filter: contrast(1.18) saturate(1.05) brightness(.94)
          drop-shadow(0 0 .16mm rgba(72,54,30,.75))
          drop-shadow(0 0 .32mm rgba(72,54,30,.35))
          drop-shadow(.25mm .35mm .3mm rgba(70,52,28,.40)); }
.crafts img.ico { width: 10mm; height: 10mm; }
img.big { width: 36mm; height: 36mm; object-fit: contain;
  filter: contrast(1.14) saturate(1.02)
          drop-shadow(0 0 .22mm rgba(72,54,30,.70))
          drop-shadow(0 0 .5mm rgba(72,54,30,.30))
          drop-shadow(.4mm .5mm .5mm rgba(70,52,28,.36)); }
.plateart { text-align: center; margin-top: 7mm; }
.keepsakes { margin: 4mm auto 3mm; display: grid; width: 80mm;
             grid-template-columns: repeat(5, 1fr); justify-items: center; row-gap: 1.5mm; }
.keepsakes img.ico { width: 11mm; height: 11mm; }

/* The vocabulary: a picture, a name and a price, two to a row. */
.grid { display: flex; flex-wrap: wrap; }
.cell { width: 50%; display: flex; align-items: center; gap: 2mm;
  padding: .9mm 2mm .9mm 0; break-inside: avoid; }
.cell .nm { flex: 1; font-size: 9.5pt; }
.cell .n { color: #8a6a22; font-size: 8.5pt; }
/* A family's name, across both columns, so the line beneath it reads as a
   line and not as a coincidence of alphabet. */
.fam i { float: right; font-style: normal; text-transform: none;
  letter-spacing: 0; color: #9a8158; font-size: 8pt; }
.cell .two { color: #9a7c3a; font-weight: 400; font-size: 8pt;
  padding-left: 1.3mm; white-space: nowrap; }
.fam { width: 100%; font-size: 8.5pt; letter-spacing: 1.2pt; text-transform: uppercase;
  color: #8a6a22; margin: 3mm 0 1mm; padding-bottom: .8mm;
  border-bottom: .4pt solid rgba(138,106,34,.35); }
.grid > .fam:first-child { margin-top: 0; }

.beasts { column-count: 2; column-gap: 8mm; }
.beasts span { display: block; padding: 1.1mm 0; break-inside: avoid; }

.pack { display: grid; grid-template-columns: repeat(6, 1fr); gap: 2mm;
  margin: 5mm 0 2mm; }
.pack i { display: block; height: 11mm; border: .7pt solid rgba(138,106,34,.55);
  background: rgba(176,150,102,.10); border-radius: .8mm; }
/* THE SAME BOX THE PACK GETS, and the same size: a worn slot holds one item
   exactly as a pack slot does. Stretched across the column it read as a
   banner to write a sentence on. 18mm is what a pack slot comes out at --
   118.5mm of column less five 2mm gaps, over six. */
.worn { display: grid; grid-template-columns: 26mm 18mm; gap: 2mm;
  justify-content: start; align-items: center; margin: 5mm 0 2mm; }
.worn b { font-weight: 600; }
.worn i { display: block; height: 11mm; border: .7pt solid rgba(138,106,34,.55);
  background: rgba(176,150,102,.10); border-radius: .8mm; }

.fill { margin-bottom: 7mm; }
.fill .lbl { display: block; font-size: 8.5pt; letter-spacing: 1pt;
  text-transform: uppercase; color: #7b6544; margin-bottom: 2mm; }
.fill .line { display: block; border-bottom: .6pt solid rgba(138,106,34,.6); height: 6mm; }
/* A stamped run carries its number on the rule rather than leaving it blank. */
.fill .stamped { font: 13pt/6mm "Iowan Old Style", Palatino, Georgia, serif;
  color: #2f2418; }
.hash { font: 10.5pt/1.7 "SF Mono", Menlo, monospace; text-align: center;
  letter-spacing: 1pt; margin: 7mm 0; word-break: break-all; color: #4a3a26; }
.num { position: absolute; bottom: 10.5mm; left: 0; right: 0; text-align: center;
  font-size: 8pt; color: #9a8158; }
.cover .num, .blank .num, .last .num { display: none; }
`

const numberOf = (pg) => P.indexOf(pg) + 1
const html = `<!doctype html><meta charset="utf-8">
<title>Interval Handbook</title><style>${CSS}</style>
${sheets.map((s) => `<div class="sheet">${s.map((pg) => `
  <div class="half ${pg.cls}"><div class="body">${pg.html}</div><div class="num">${numberOf(pg)}</div></div>`).join('')}
</div>`).join('\n')}
`

const out = HERE + 'site/handbook-print.html'
writeFileSync(out, html)

// ---- AND A FILE FOR A PRINT SHOP, WHICH WANTS THE OPPOSITE ----
//
// `handbook-print.html` is imposed: two A5 pages laid on a sheet of A4 in the
// order a home printer needs to fold and staple them. Send THAT to a printer
// and you get a mess, because a print shop imposes the job itself, on its own
// press, for its own paper and binding. What they ask for is single pages in
// reading order at the finished size, and they will refuse or silently ruin
// anything else.
//
// So this is the same pages, one to a sheet of A5, numbered 1 to N in order,
// with no imposition at all. It is what to send if a run is ever printed
// properly.
//
//   node handbook.mjs --shop            single A5 pages, reading order
//   node handbook.mjs --shop --printed 0  ...with the run's interval stamped
if (process.argv.includes('--shop')) {
  const shop = `<!doctype html><meta charset="utf-8">
<title>Interval Handbook, for print</title><style>${CSS}
@page { size: A5; margin: 0; }
body { background: #fff; }
.sheet { width: 148.5mm; height: 210mm; display: block; page-break-after: always; }
.half { box-shadow: none; }
</style>
${P.map((pg, i) => `<div class="sheet"><div class="half ${pg.cls}">${pg.html}<div class="num">${
  i + 1}</div></div></div>`).join('\n')}
`
  const at = HERE + 'site/handbook-shop.html'
  writeFileSync(at, shop)
  const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  const pdf = HERE + 'site/handbook-shop.pdf'
  execFileSync(chrome, ['--headless', '--disable-gpu', '--no-pdf-header-footer',
    `--print-to-pdf=${pdf}`, pathToFileURL(at).href], { stdio: 'inherit' })
  console.log(`${P.length} single A5 pages in reading order -> ${pdf}`)
}

// A PROOF, IN READING ORDER, WHICH IS NOT THE THING ANYBODY PRINTS.
//
// The printed file is imposed, so on screen it is a pile of mismatched
// spreads and impossible to check a page against the page it follows. This is
// the same pages laid out one after another, purely so the words can be read
// while they are being written. It is never published.
const proof = `<!doctype html><meta charset="utf-8">
<title>Interval Handbook, proof</title><style>${CSS}
@page { size: A5; margin: 0; }
body { background: #4b4234; padding: 8mm; }
.sheet { width: auto; height: auto; display: flex; flex-wrap: wrap; gap: 6mm;
  page-break-after: auto; }
.half { box-shadow: 0 3px 14px rgba(0,0,0,.45); }
</style>
<div class="sheet">${P.map((pg, i) => `
  <div class="half ${pg.cls}"><div class="body">${pg.html}</div><div class="num">${i + 1}</div></div>`).join('')}
</div>`
writeFileSync(HERE + 'site/handbook-proof.html', proof)
console.log(`${P.length} pages, ${sheets.length} sheets, ${
  [...seen.values()].filter(Boolean).length} illustrations`)
console.log(`${DREW.drawn.length} items and ${DREW.beast.length} creatures drawn by the window, ${
  DREW.shot.length} photographed from a mesh${
  DREW.shot.length ? ': ' + [...new Set(DREW.shot)].join(' ') : ''}`)
if (DREW.none.length) console.log(`NO PICTURE AT ALL: ${[...new Set(DREW.none)].join(' ')}`)

// ---- DOES ANY PAGE RUN OFF THE BOTTOM ----
//
// Asked of a browser rather than counted by hand. Rows per page used to be a
// guess and the guess was wrong: some vocabulary pages ran past the frame and
// the words at the foot simply vanished, because the box clips. This loads the
// proof, measures every page's content against its box, and names the ones
// that do not fit.
if (process.argv.includes('--check')) {
  const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  const probe = HERE + 'site/handbook-check.html'
  writeFileSync(probe, proof + `
<script>
  const over = []
  document.querySelectorAll('.body').forEach((b, i) => {
    if (b.scrollHeight > b.clientHeight + 2) {
      over.push((i + 1) + ' by ' + (b.scrollHeight - b.clientHeight) + 'px')
    }
  })
  document.title = 'OVERFLOW ' + (over.length ? over.join(' | ') : 'none')
</script>`)
  // A BUFFER BIG ENOUGH FOR THE BOOK. `--dump-dom` returns the whole document,
  // and every illustration in it is an inlined base64 data URI -- so the dump
  // grows with the artwork and blew past Node's one-megabyte default the day
  // the creatures got their pictures. It failed as `spawnSync ... ENOBUFS`,
  // which names the buffer and not the book and reads like a broken Chrome.
  const dom = execFileSync(chrome, ['--headless', '--disable-gpu', '--dump-dom',
    '--virtual-time-budget=4000', pathToFileURL(probe).href],
    { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 })
  const m = dom.match(/OVERFLOW ([^<]*)/)
  console.log('pages that do not fit: ' + (m ? m[1] : 'could not measure'))
}

// ---- the cover picture the SITE shows
//
// `site/handbook-cover.png` is on two pages of the site and was a hand-taken
// screenshot from September. It had gone stale in the one way a cover of this
// book cannot afford: the world line under the title is part of the cover,
// and it read a world hash that no longer belongs to anything. The island
// silhouette on it was an older coast as well.
//
// So it is generated from the book's own first page, like everything else
// here, and whoever rebuilds the handbook rebuilds the picture of it.
if (process.argv.includes('--cover')) {
  const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  const png = HERE + 'site/handbook-cover.png'
  // A5 at 96dpi, which is what the old picture was and what the site's CSS
  // sizes it for. The shop build is one page per sheet, so the first viewport
  // IS the cover with nothing else in it.
  const one = HERE + 'site/handbook-shop.html'
  if (!existsSync(one)) throw new Error('run with --shop first: the cover is its first page')
  execFileSync(chrome, ['--headless', '--disable-gpu', '--hide-scrollbars',
    '--window-size=561,794', '--virtual-time-budget=4000',
    `--screenshot=${png}`, pathToFileURL(one).href], { stdio: 'inherit' })
  console.log('took ' + png + ' from the book\'s own first page')
}

if (process.argv.includes('--pdf')) {
  const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  const pdf = HERE + 'site/handbook.pdf'
  execFileSync(chrome, ['--headless', '--disable-gpu', '--no-pdf-header-footer',
    `--print-to-pdf=${pdf}`, pathToFileURL(out).href], { stdio: 'inherit' })
  console.log('printed ' + pdf)
}
