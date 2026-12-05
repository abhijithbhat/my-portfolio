// A short chain with a fixed anchor and a weighted handle. Simulate only while it moves.
const links = 16
const step = 1 / 120
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(n, max))

type Grip = {
  pointerId: number
  startX: number
  startY: number
  tipX: number
  tipY: number
  x: number
  y: number
  vx: number
  vy: number
  lastMove: number
  moved: boolean
  switched: boolean
}

export function attachCord(rig: HTMLDivElement, toggle: () => void) {
  const curve = rig.querySelector<SVGPathElement>('path')!
  const handle = rig.querySelector('button')!
  const fiber = rig.querySelector<SVGUseElement>('.cord-grip')!
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const points = Array.from({ length: links + 1 }, () => ({ x: 0, y: 0, oldX: 0, oldY: 0 }))
  const tip = points[links]
  let grip: Grip | null = null
  let rest = 0,
    length = 0,
    originY = 0
  let minX = 0,
    maxX = 0,
    maxY = 0
  let frame = 0,
    previous = 0,
    remainder = 0,
    lastInput = 0
  let suppressClick = false

  function measure() {
    const bounds = rig.getBoundingClientRect()
    const originX = bounds.left + bounds.width / 2
    originY = bounds.top
    rest = bounds.height
    minX = 23 - originX
    maxX = window.innerWidth - originX - 23
    maxY = window.innerHeight - originY - 33
  }
  function draw() {
    let path = 'M0 0'
    for (let i = 1; i < links; i++) {
      const p = points[i],
        q = points[i + 1]
      const midX = ((p.x + q.x) / 2).toFixed(1)
      const midY = ((p.y + q.y) / 2).toFixed(1)
      path += ` Q${p.x.toFixed(1)} ${p.y.toFixed(1)} ${midX} ${midY}`
    }
    curve.setAttribute('d', `${path} L${tip.x.toFixed(1)} ${tip.y.toFixed(1)}`)
    const last = points[links - 1]
    const angle = -Math.atan2(tip.x - last.x, tip.y - last.y)
    handle.style.transform = `translate3d(${tip.x}px,${tip.y - rest}px,0) rotate(${angle}rad)`
  }
  function reset() {
    cancelAnimationFrame(frame)
    frame = 0
    if (grip) {
      const id = grip.pointerId
      grip = null
      suppressClick = true
      if (handle.hasPointerCapture(id)) handle.releasePointerCapture(id)
    }
    rig.removeAttribute('data-held')
    measure()
    length = rest
    points.forEach((p, i) => {
      p.x = p.oldX = 0
      p.y = p.oldY = (rest * i) / links
    })
    draw()
  }
  function simulate() {
    const span = grip ? Math.hypot(grip.x, grip.y) : 0
    const target = Math.max(rest, span * 1.012)
    length = Math.max(span, length + (target - length) * 0.046)
    const spacing = length / links
    for (let i = 1; i <= links; i++) {
      const p = points[i],
        x = p.x,
        y = p.y
      if (i === links && grip) {
        p.x = grip.x
        p.y = grip.y
      } else {
        p.x += (x - p.oldX) * 0.979
        p.y += (y - p.oldY) * 0.979 + 2100 * step * step
      }
      p.oldX = x
      p.oldY = y
    }
    // Repeated distance constraints let slack travel up the cord when the hand reverses.
    for (let pass = 0; pass < 12; pass++) {
      for (let i = 1; i <= links; i++) {
        const a = points[i - 1],
          b = points[i]
        const dx = b.x - a.x,
          dy = b.y - a.y
        const distance = Math.max(0.0001, Math.hypot(dx, dy))
        const left = i === 1 ? 0 : 1
        const right = i < links ? 1 : grip ? 0 : 0.45
        const shift = (1 - spacing / distance) / (left + right)
        a.x += dx * shift * left
        a.y += dy * shift * left
        b.x -= dx * shift * right
        b.y -= dy * shift * right
      }
    }
    // Keep the moving grab handle reachable at either edge of a small screen.
    for (let i = 1; i <= links; i++) {
      const p = points[i]
      p.x = clamp(p.x, minX, maxX)
      p.y = clamp(p.y, 2, maxY)
    }
  }
  function tick(time: number) {
    remainder += Math.min(0.05, Math.max(0, (time - previous) / 1000))
    previous = time
    while (remainder >= step) {
      simulate()
      remainder -= step
    }
    draw()
    const elapsed = time - lastInput
    if (
      !grip &&
      (elapsed > 5500 ||
        (elapsed > 350 &&
          points.every(
            (p, i) =>
              Math.abs(p.x) < 0.6 &&
              Math.abs(p.y - (rest * i) / links) < 2 &&
              Math.abs(p.x - p.oldX) + Math.abs(p.y - p.oldY) < 0.09,
          )))
    ) {
      reset()
    } else {
      frame = requestAnimationFrame(tick)
    }
  }
  function wake() {
    lastInput = performance.now()
    if (frame || motion.matches) return
    previous = lastInput - step * 1000
    remainder = 0
    frame = requestAnimationFrame(tick)
  }
  function down(e: PointerEvent) {
    if (!e.isPrimary || e.button !== 0 || grip) return
    measure()
    suppressClick = false
    grip = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      tipX: tip.x,
      tipY: tip.y,
      x: tip.x,
      y: tip.y,
      vx: 0,
      vy: 0,
      lastMove: performance.now(),
      moved: false,
      switched: false,
    }
    handle.setPointerCapture(e.pointerId)
    rig.setAttribute('data-held', '')
    wake()
  }
  function move(e: PointerEvent) {
    if (!grip || e.pointerId !== grip.pointerId) return
    const dx = e.clientX - grip.startX,
      dy = e.clientY - grip.startY
    const x = clamp(grip.tipX + dx, minX, maxX)
    const y = clamp(grip.tipY + dy, 12, maxY)
    if (grip.x === x && grip.y === y) return
    const now = performance.now()
    const dt = Math.max(0.008, (now - grip.lastMove) / 1000)
    grip.vx = clamp((x - grip.x) / dt, -1700, 1700)
    grip.vy = clamp((y - grip.y) / dt, -1500, 1500)
    grip.x = x
    grip.y = y
    grip.lastMove = now
    grip.moved ||= Math.hypot(dx, dy) > 7
    if (dy >= 34 && !grip.switched) {
      grip.switched = true
      toggle()
    }
    if (motion.matches) {
      points.forEach((p, i) => {
        p.x = (x * i) / links
        p.y = (y * i) / links
      })
      draw()
    }
  }
  function release(e: PointerEvent) {
    if (!grip || e.pointerId !== grip.pointerId) return
    const completed = e.type === 'pointerup'
    if (completed) move(e)
    suppressClick = !completed || grip.moved || grip.switched
    const momentum = completed && performance.now() - grip.lastMove < 100
    tip.x = grip.x
    tip.y = grip.y
    tip.oldX = tip.x - (momentum ? grip.vx * step : 0)
    tip.oldY = tip.y - (momentum ? grip.vy * step : 0)
    grip = null
    rig.removeAttribute('data-held')
    if (handle.hasPointerCapture(e.pointerId)) handle.releasePointerCapture(e.pointerId)
    if (motion.matches) reset()
    else wake()
  }
  function click(e: MouseEvent) {
    if (!suppressClick || e.detail === 0) {
      toggle()
      if (!motion.matches && !grip) {
        length = rest + 12
        tip.y += 10
        tip.oldY = tip.y - 1
        wake()
      }
    }
    suppressClick = false
  }
  function brush(e: PointerEvent) {
    if (grip || motion.matches || e.pointerType !== 'mouse' || !e.movementX) return
    const i = clamp(Math.round(((e.clientY - originY) / rest) * links), 1, links)
    points[i].oldX -= clamp(e.movementX * 0.28, -5, 5)
    wake()
  }
  function onHidden() {
    if (document.hidden) reset()
  }
  reset()
  const listeners = new AbortController()
  const options = { signal: listeners.signal }
  rig.addEventListener('pointerdown', down, options)
  rig.addEventListener('pointermove', move, options)
  rig.addEventListener('pointerup', release, options)
  rig.addEventListener('pointercancel', release, options)
  handle.addEventListener('lostpointercapture', release, options)
  rig.addEventListener('click', click, options)
  fiber.addEventListener('pointermove', brush, options)
  window.addEventListener('blur', reset, options)
  window.addEventListener('resize', reset, options)
  document.addEventListener('visibilitychange', onHidden, options)
  motion.addEventListener('change', reset, options)
  return () => {
    listeners.abort()
    reset()
  }
}
