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
let restoreHeadline

function finishIntro() {
  cancelAnimationFrame(frame)
  selection.remove()
  agent.remove()
  restoreHeadline?.()
  fades.forEach(animation => animation.cancel())
  fades = []
}

function playIntro() {
  finishIntro()
  if (reducedMotion.matches) return
  const duration = 1650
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
  // Keep every letter in the layout so mobile line breaks stay fixed.
  const original = [...heading.childNodes]
  const letters = []
  const copy = heading.cloneNode(true)
  const walker = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT)
  const nodes = []
  while (walker.nextNode()) nodes.push(walker.currentNode)
  for (const node of nodes) {
    node.replaceWith(...Array.from(node.data, char => {
      if (!char.trim()) return char
      const letter = document.createElement('span')
      letter.className = 'typing-letter'
      letter.textContent = char
      letter.style.opacity = '0'
      letters.push(letter)
      return letter
    }))
  }
  heading.replaceChildren(...copy.childNodes)
  restoreHeadline = () => {
    heading.replaceChildren(...original)
    restoreHeadline = null
  }
  let revealed = 0
  const start = performance.now()
  document.body.append(agent)
  function type(now) {
    const progress = Math.max(0, Math.min(1, (now - start) / duration))
    const index = Math.floor(progress * (letters.length - 1))
    while (revealed <= index) letters[revealed++].style.opacity = '1'
    const rect = letters[index].getBoundingClientRect()
    agent.style.left = (rect.right + 2) + 'px'
    agent.style.top = (rect.bottom - rect.height * .17) + 'px'
    agent.style.height = rect.height * .68 + 'px'
    if (progress < 1) {
      frame = requestAnimationFrame(type)
    } else {
      restoreHeadline()
      const blink = agent.animate([{opacity:1},{opacity:.15},{opacity:1},{opacity:1},{opacity:0}],
        {duration:700, easing:'ease-in-out', fill:'forwards'})
      fades.push(blink)
      blink.onfinish = () => agent.remove()
    }
  }
  type(start)
}

for (const event of ['wheel', 'touchstart', 'keydown', 'pointerdown', 'resize']) {
  window.addEventListener(event, finishIntro, { passive: true })
}
reducedMotion.onchange = finishIntro

// Play on every page load. A link to a section (#work) skips it.
if (!location.hash && !reducedMotion.matches) {
  history.scrollRestoration = 'manual'
  window.scrollTo({ top: 0, behavior: 'instant' })
  playIntro()
}
