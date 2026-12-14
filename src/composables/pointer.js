const queries = [
  window.matchMedia('(hover: hover) and (pointer: fine)'),
  window.matchMedia('(prefers-reduced-motion: no-preference)'),
]

const listeners = new Set()

function dispatch(event) {
  listeners.forEach((listener) => listener(event))
}

export function isPointerEnabled() {
  return queries.every((query) => query.matches)
}

export function watchPointerEnabled(callback) {
  const run = () => callback(isPointerEnabled())
  queries.forEach((query) => query.addEventListener('change', run))
  run()
  return () => queries.forEach((query) => query.removeEventListener('change', run))
}

export function onPointerMove(listener) {
  if (!listeners.size) window.addEventListener('pointermove', dispatch, { passive: true })
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    if (!listeners.size) window.removeEventListener('pointermove', dispatch)
  }
}

export function trackHover(el, { area = el, compensate, onEnter, onMove, onLeave }) {
  let rect = null
  let dirty = true
  let frame = 0
  let stopMove = null
  let x = 0
  let y = 0

  function refresh() {
    const box = el.getBoundingClientRect()
    const offset = compensate?.() ?? { x: 0, y: 0 }
    rect = {
      left: box.left - offset.x,
      top: box.top - offset.y,
      width: box.width,
      height: box.height,
    }
    dirty = false
  }

  function markDirty() {
    dirty = true
  }

  function run() {
    frame = 0
    if (dirty) refresh()
    onMove(x, y, rect)
  }

  function move(event) {
    x = event.clientX
    y = event.clientY
    if (!frame) frame = requestAnimationFrame(run)
  }

  function enter(event) {
    if (stopMove) return
    refresh()
    stopMove = onPointerMove(move)
    window.addEventListener('scroll', markDirty, { passive: true })
    window.addEventListener('resize', markDirty)
    onEnter?.()
    move(event)
  }

  function leave() {
    if (!stopMove) return
    stopMove()
    stopMove = null
    window.removeEventListener('scroll', markDirty)
    window.removeEventListener('resize', markDirty)
    cancelAnimationFrame(frame)
    frame = 0
    onLeave?.()
  }

  area.addEventListener('pointerenter', enter)
  area.addEventListener('pointerleave', leave)

  return () => {
    leave()
    area.removeEventListener('pointerenter', enter)
    area.removeEventListener('pointerleave', leave)
  }
}
