// A different intro for each page, played on every load.
// Any scroll, key or click skips straight to the finished page.
const page = document.body.dataset.intro
const still = matchMedia('(prefers-reduced-motion: reduce)').matches
const $ = (sel, root = document) => [...root.querySelectorAll(sel)]
const ease = 'cubic-bezier(.2,.7,.2,1)'
const running = []
const cleanups = []

function play(el, frames, delay = 0, duration = 460, easing = ease) {
  if (!el) return
  const a = el.animate(frames, { delay, duration, easing, fill: 'both' })
  running.push(a)
  a.onfinish = () => a.cancel()
  return a
}
const rise = [{ opacity: 0, translate: '0 14px' }, { opacity: 1, translate: '0 0' }]

// Everything below the page title, in reading order.
function rest() {
  return $('.wrap > :not(header, .page-title, .stats)')
}

function skip() {
  running.splice(0).forEach(a => a.cancel())
  cleanups.splice(0).forEach(fn => fn())
}

const intros = {
  // Now: a live dot pings beside the title, then each item ticks in from the left.
  now() {
    const h1 = document.querySelector('.page-title h1')
    const dot = document.createElement('span')
    dot.className = 'intro-dot'
    dot.ariaHidden = 'true'
    h1.append(dot)
    cleanups.push(() => dot.remove())
    play(dot, [{ scale: 0 }, { scale: 1 }], 0, 260)
    play(dot, [{ boxShadow: '0 0 0 0 rgb(242 212 191 / 70%)' }, { boxShadow: '0 0 0 14px rgb(242 212 191 / 0%)' }], 200, 700, 'ease-out')
    play(dot, [{ boxShadow: '0 0 0 0 rgb(242 212 191 / 70%)' }, { boxShadow: '0 0 0 14px rgb(242 212 191 / 0%)' }], 900, 700, 'ease-out')
    play(dot, [{ opacity: 1 }, { opacity: 0 }], 1700, 400).onfinish = () => dot.remove()
    play(h1, [{ opacity: 0, translate: '-12px 0' }, { opacity: 1, translate: '0 0' }], 0, 420)
    $('.page-title p').forEach((p, i) => play(p, rise, 120 + i * 80))
    $('.item').forEach((item, i) => {
      play(item, [{ opacity: 0, translate: '-28px 0' }, { opacity: 1, translate: '0 0' }], 320 + i * 110, 480)
      play(item.querySelector('.num'), [{ color: 'var(--accent)' }, { color: 'var(--accent)', offset: .6 }, {}], 320 + i * 110, 900)
    })
    $('footer').forEach(f => play(f, rise, 320 + $('.item').length * 110 + 120))
  },

  // Writing: the title is set one letter at a time, then an underline is drawn under it.
  writing() {
    const h1 = document.querySelector('.page-title h1')
    const text = h1.textContent
    h1.ariaLabel = text
    h1.textContent = ''
    const letters = [...text].map(ch => {
      const s = document.createElement('span')
      s.textContent = ch
      s.ariaHidden = 'true'
      s.style.display = 'inline-block'
      h1.append(s)
      return s
    })
    cleanups.push(() => { h1.textContent = text; h1.removeAttribute('aria-label') })
    letters.forEach((s, i) => play(s, [
      { opacity: 0, translate: '0 -.5em', rotate: '-8deg' },
      { opacity: 1, translate: '0 0', rotate: '0deg' }
    ], i * 55, 380, 'cubic-bezier(.3,1.5,.5,1)'))
    const typed = letters.length * 55 + 300
    const line = document.createElement('span')
    line.className = 'intro-rule'
    line.ariaHidden = 'true'
    document.querySelector('.page-title').insertBefore(line, h1.nextSibling)
    cleanups.push(() => line.remove())
    play(line, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], typed, 520)
    play(line, [{ opacity: 1 }, { opacity: 0 }], typed + 1200, 500).onfinish = () => {
      line.remove()
      h1.textContent = text
      h1.removeAttribute('aria-label')
    }
    $('.page-title p').forEach((p, i) => play(p, rise, typed + i * 90))
    rest().forEach((el, i) => play(el, [{ opacity: 0, translate: '24px 0' }, { opacity: 1, translate: '0 0' }], typed + 180 + i * 120, 500))
  },

  // Resume: a print head runs down the page and each block is printed as it passes.
  resume() {
    const blocks = [document.querySelector('.page-title'), ...$('.wrap > section > .sec, .wrap > section > dl, .wrap > section > .item, .wrap > footer')]
    const head = document.createElement('div')
    head.className = 'intro-printhead'
    head.ariaHidden = 'true'
    document.body.append(head)
    cleanups.push(() => head.remove())
    const step = 150
    const visible = blocks.filter(b => b.getBoundingClientRect().top < innerHeight)
    const total = visible.length * step + 200
    play(head, [{ top: '0px', opacity: 1 }, { top: innerHeight + 'px', opacity: 1 }], 0, total, 'linear')
    play(head, [{ opacity: 1 }, { opacity: 0 }], total, 200).onfinish = () => head.remove()
    blocks.forEach((b, i) => {
      const t = b.getBoundingClientRect().top
      const delay = t < innerHeight ? Math.max(0, (t / innerHeight) * total - 60) : total + (i - visible.length) * 60
      play(b, [
        { clipPath: 'inset(0 0 100% 0)', opacity: .3 },
        { clipPath: 'inset(0 0 0% 0)', opacity: 1 }
      ], delay, 380, 'linear')
    })
  },

  // NutriHall: the numbers count up and the screenshots slide up like phones.
  nutrihall() {
    $('.page-title p, .page-title + .links').forEach((el, i) => play(el, rise, i * 90))
    $('.stats div').forEach((box, i) => {
      play(box, rise, 150 + i * 90)
      countUp(box.querySelector('strong'), 150 + i * 90, 1000)
    })
    let i = 0
    for (const el of rest().filter(el => !el.matches('.links'))) {
      play(el, rise, 520 + i++ * 110)
    }
    $('.shots img').forEach((img, j) => play(img, [
      { opacity: 0, translate: '0 60px', rotate: (j - 1) * 4 + 'deg' },
      { opacity: 1, translate: '0 0', rotate: '0deg' }
    ], 700 + j * 140, 640, 'cubic-bezier(.2,1.2,.4,1)'))
  },

  // Bullets: the stat tiles are dealt onto the table like cards.
  bullets() {
    $('.page-title p, .page-title + .links').forEach((el, i) => play(el, rise, i * 90))
    $('.stats div').forEach((card, i) => {
      const from = card.closest('.stats').getBoundingClientRect()
      const box = card.getBoundingClientRect()
      const dx = from.right - box.left - box.width / 2
      play(card, [
        { opacity: 0, translate: `${dx}px -120px`, rotate: '18deg' },
        { opacity: 1, offset: .25 },
        { opacity: 1, translate: '0 0', rotate: '0deg' }
      ], 200 + i * 150, 560, 'cubic-bezier(.2,.9,.3,1.1)')
    })
    let i = 0
    for (const el of rest().filter(el => !el.matches('.links'))) {
      play(el, rise, 200 + $('.stats div').length * 150 + 150 + i++ * 110)
    }
  }
}

function countUp(el, delay, duration) {
  if (!el) return
  const final = el.textContent
  const match = final.match(/^([\d,]+)(.*)$/)
  if (!match) return
  const target = Number(match[1].replace(/,/g, ''))
  const suffix = match[2]
  let frame
  const start = performance.now() + delay
  const tick = now => {
    const t = Math.min(1, Math.max(0, (now - start) / duration))
    const eased = 1 - Math.pow(1 - t, 3)
    el.textContent = Math.round(target * eased).toLocaleString('en-US') + (t === 1 ? suffix : '')
    if (t < 1) frame = requestAnimationFrame(tick)
  }
  el.textContent = '0'
  frame = requestAnimationFrame(tick)
  cleanups.push(() => { cancelAnimationFrame(frame); el.textContent = final })
}

if (intros[page] && !still && !location.hash) {
  history.scrollRestoration = 'manual'
  window.scrollTo({ top: 0, behavior: 'instant' })
  intros[page]()
  for (const event of ['wheel', 'touchstart', 'keydown', 'pointerdown']) {
    window.addEventListener(event, skip, { passive: true, once: true })
  }
}
