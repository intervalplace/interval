// THE CLOCK. §7dw (closing time) and §7dv (the tide), on a plate under the
// little map.
//
// IT WAS A DIAL, two rings in a corner of its own, and it was drawn when the
// tide decided who could be heard across the island. Nothing waits for the tide
// any more (§14g), so a ring that never left the screen was answering a question
// nobody had to ask. What is left is one reading, in words, and the tide beside
// it only while the tide is near.
//
// EVERYTHING IS ROUNDED TO FIVE MINUTES. A precise interval counter is both
// the stressful version and the optimisable one -- "twelve hundred left, I can
// fit one more run" -- and a citizen would be playing against the clock rather
// than reading it. A parent said "about ten more minutes", never "nine minutes
// forty", and that was not imprecision.
//
// ---------------------------------------------------------------------------
// THE ARITHMETIC BELOW MUST MIRROR THE ENGINE EXACTLY (§7dv, §7dw).
// It is duplicated here so a window can draw the clock without pulling the
// engine in, and `test/dial.test.mjs` asserts the two agree over a long run.
// If that test ever fails, the ENGINE is right and this file is wrong.
// ---------------------------------------------------------------------------

const CEIL_BINS = 24

export function tideUp(g, tick, i) {
  const td = g?.tide; if (!td) return false
  const per = td.periods[i], op = td.opens[i]
  if (!per) return false
  return ((tick % per) + per) % per < op
}
export function anyTideOpen(g, tick) {
  const td = g?.tide; if (!td) return false
  for (let i = 0; i < td.periods.length; i++) if (tideUp(g, tick, i)) return true
  return false
}
export function nextTideTurn(g, tick, i) {
  const td = g?.tide; if (!td) return null
  const per = td.periods[i], op = td.opens[i]
  if (!per) return null
  const at = ((tick % per) + per) % per
  return tick + (at < op ? op - at : per - at)
}
function ceilStood(p, g, tick) {
  const led = p?.ledger; if (!led || !g?.ceiling) return 0
  const b = Math.floor(tick / (g.ceiling.window / CEIL_BINS))
  const gap = b - led.at
  if (gap >= CEIL_BINS) return 0
  let sum = 0
  for (let k = 0; k < CEIL_BINS - gap; k++) sum += led.bins[(led.at - k + CEIL_BINS * 2) % CEIL_BINS]
  return sum
}
export function ceilingLeft(world, pid) {
  const g = world?.genesis, p = world?.players?.[pid]
  if (!g?.ceiling || !p) return Infinity
  return Math.max(0, g.ceiling.allow - ceilStood(p, g, world.tick))
}

// ---- the face ----

// FIVE MINUTES. Three hundred intervals, which is also the sample, so the
// clock cannot show a resolution the world does not actually keep.
const ROUND = 300
// how near the tide must be to be worth a line: time enough to walk to it
const TIDE_NEAR = 3600

const fives = (intervals) => Math.round(intervals / ROUND) * 5

/**
 * What the clock says: { time, tide, warn, spent }, each word '' when there is
 * nothing to say. Only the longest tide is spoken of, as in the world itself.
 */
export function clockWords(world, pid) {
  const g = world?.genesis, t = world?.tick ?? 0
  const out = { time: '', tide: '', warn: false, spent: false }
  if (!g) return out
  if (g.ceiling && world.players?.[pid]) {
    const left = ceilingLeft(world, pid), m = fives(left)
    out.spent = left <= 0
    out.warn = !out.spent && left <= g.ceiling.warn
    out.time = out.spent ? 'done for today' : (m ? m + ' min' : 'a few min') + ' left today'
  }
  const i = (g.tide?.periods.length ?? 0) - 1
  if (i >= 0 && !out.spent) {
    if (tideUp(g, t, i)) out.tide = 'the deep tide is up'
    else {
      const wait = nextTideTurn(g, t, i) - t
      if (wait <= TIDE_NEAR) out.tide = fives(wait) ? 'deep tide in ' + fives(wait) + ' min' : 'deep tide very soon'
    }
  }
  return out
}

/**
 * The plate. Returns { el, update(world, playerId, back), setHidden(bool) }.
 * `back` is when a spent citizen may act again, in the window's own words.
 * `update` answers with what it said, and touches the DOM only when that moves.
 */
export function makeClock() {
  const host = document.createElement('div')
  host.style.cssText = 'box-sizing:border-box;padding:3px 7px;border-radius:7px;text-align:center;white-space:nowrap;'
    + 'font:bold 9.5px/1.45 Verdana,Geneva,sans-serif;background:var(--board);pointer-events:none;'
    + 'box-shadow:0 0 0 1.5px var(--gold),0 0 0 3.5px var(--ink)'
  const time = document.createElement('div'), tide = document.createElement('div')
  tide.style.cssText = 'font-weight:normal;color:var(--parch)'
  host.append(time, tide)
  let last = null, away = false
  const show = () => { host.hidden = away || !(time.textContent || tide.textContent) }
  function update(world, pid, back = '') {
    const w = clockWords(world, pid)
    if (w.spent && back) w.time = 'back ' + back
    const line = w.time + '|' + w.tide + '|' + w.warn
    if (line !== last) {
      last = line
      time.textContent = w.time; tide.textContent = w.tide
      time.style.color = w.spent ? 'var(--parch)' : w.warn ? '#e88a4a' : 'var(--gold-hi)'
      show()
    }
    return w
  }
  // A CITIZEN MAY PUT THE CLOCK AWAY. Some people read one and relax; some read
  // it and tense. Hiding it hides only the DISPLAY -- closing time is announced
  // in world state ten minutes out and arrives either way, so nobody is ambushed
  // and nobody has to watch a clock who does not want to.
  function setHidden(h) { away = h; show() }
  show()
  return { el: host, update, setHidden }
}
