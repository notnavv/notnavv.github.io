const replay = document.querySelector('header button')
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
const introParts = document.querySelectorAll('.wrap > :not(.hero), .hero > :not(h1)')
const heading = document.querySelector('.hero h1')
const agent = document.createElement('div')
agent.className = 'writer'
agent.ariaHidden = 'true'
agent.innerHTML = '<svg viewBox="0 0 20 23"><path d="M1 1L19 14L11 15L7 22Z" fill="currentColor" stroke="#29211f" stroke-width="1.5"/></svg>'
const selection = document.createElement('div')
selection.className = 'desktop-selection'
selection.ariaHidden = 'true'
selection.innerHTML = '<div class="marquee"></div><div class="selector">' + agent.innerHTML + '<i></i></div>'
const [box, cursor] = selection.children
let fades = []
let frame

function finishIntro() {
  cancelAnimationFrame(frame)
  selection.remove()
  agent.remove()
  CSS.highlights?.delete('pending-text')
  fades.forEach(animation => animation.cancel())
  fades = []
}

function playIntro() {
  finishIntro()
  if (reducedMotion.matches) return
  const duration = window.Highlight ? 1650 : 0
  document.body.append(selection)
  const drag = duration + 1000
  const click = drag + 840
  const ease = 'cubic-bezier(.4,0,.2,1)'
  const animate = (node, frames, delay, length, easing = ease) => {
    const animation = node.animate(frames, { delay, duration: length, easing, fill: 'both' })
    fades.push(animation)
    return animation
  }

  // The pointer and the selection share one moving corner.
  animate(box, [
    { width: '0%', height: '0%', opacity: 0 },
    { width: '100%', height: '100%', opacity: 1 }
  ], drag, 720)
  animate(cursor, [
    { transform: 'translate(-50px, 64px)', opacity: 0 },
    { transform: 'translate(0,0)', opacity: 1 }
  ], drag - 300, 300)
  animate(cursor, [
    { left: '0%', top: '0%' }, { left: '100%', top: '100%' }
  ], drag, 720)
  animate(cursor.firstElementChild, [
    { scale: 1 }, { scale: .73, offset: .45 }, { scale: 1 }
  ], click - 85, 190)
  animate(cursor.lastElementChild, [
    { opacity: 0, scale: .3 }, { opacity: 1, scale: .35, offset: .04 }, { opacity: 0, scale: 1.7 }
  ], click, 340, 'ease-out')
  animate(selection, [{ opacity: 1 }, { opacity: 0 }], click + 80, 310)
    .onfinish = finishIntro
  for (const part of introParts) {
    animate(part, [
      { opacity: 0, translate: '0 7px', scale: .99 },
      { opacity: 1, translate: '0 -1px', scale: 1, offset: .72 },
      { opacity: 1, translate: '0 0', scale: 1 }
    ], click, 320, 'ease-out')
  }
  if (!duration) return

  // Mask the suffix so the headline keeps its final line breaks while typing.
  const tail = document.createRange()
  tail.selectNodeContents(heading)
  CSS.highlights.set('pending-text', new Highlight(tail))
  const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT)
  const letters = []
  while (walker.nextNode()) {
    const node = walker.currentNode
    for (let i = 0; i < node.length; i++) {
      if (node.data[i].trim()) letters.push([node, i])
    }
  }
  const glyph = document.createRange()
  const start = performance.now()
  document.body.append(agent)
  function type(now) {
    const progress = Math.max(0, Math.min(1, (now - start) / duration))
    const [node, offset] = letters[Math.floor(progress * (letters.length - 1))]
    tail.setStart(node, offset + 1)
    glyph.setStart(node, offset)
    glyph.setEnd(node, offset + 1)
    const rect = glyph.getBoundingClientRect()
    agent.style.left = (rect.right + 2) + 'px'
    agent.style.top = (rect.bottom - rect.height * .17) + 'px'
    agent.style.height = rect.height * .68 + 'px'
    if (progress < 1) {
      frame = requestAnimationFrame(type)
    } else {
      CSS.highlights.delete('pending-text')
      const blink = agent.animate([{opacity:1},{opacity:.15},{opacity:1},{opacity:1},{opacity:0}],
        {duration:700, easing:'ease-in-out', fill:'forwards'})
      fades.push(blink)
      blink.onfinish = () => agent.remove()
    }
  }
  type(start)
}

replay.onclick = () => {
  history.replaceState(null, '', location.pathname + location.search)
  window.scrollTo({ top: 0, behavior: 'instant' })
  playIntro()
}

for (const event of ['wheel', 'touchstart', 'keydown', 'pointerdown', 'resize']) {
  window.addEventListener(event, finishIntro, { passive: true })
}
replay.hidden = reducedMotion.matches
reducedMotion.onchange = () => {
  finishIntro()
  replay.hidden = reducedMotion.matches
}

if (!location.hash && !scrollY && !reducedMotion.matches) {
  try {
    if (!sessionStorage.getItem('selectionIntro')) {
      sessionStorage.setItem('selectionIntro', 'seen')
      playIntro()
    }
  } catch {
    playIntro()
  }
}
