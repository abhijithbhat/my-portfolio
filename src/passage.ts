import type { RoomId } from './data/portfolio'
import { doorScrollLeft, showAnchor } from './route'

type GalleryTrip = {
  from?: RoomId
  to?: RoomId
  homeVisible: boolean
  showGallery: () => void
  arrive: () => void
  layer: HTMLDivElement
  signal: AbortSignal
}

function play(
  element: Element,
  frames: Keyframe[],
  duration: number,
  signal: AbortSignal,
  easing = 'ease-out',
) {
  signal.throwIfAborted()
  const animation = element.animate(frames, { duration, easing, fill: 'backwards' })
  const cancel = () => animation.cancel()
  signal.addEventListener('abort', cancel, { once: true })
  return animation.finished.finally(() => signal.removeEventListener('abort', cancel))
}

function fade(shade: HTMLElement, opacity: number, duration: number, signal: AbortSignal) {
  const start = getComputedStyle(shade).opacity
  shade.style.opacity = String(opacity)
  return play(shade, [{ opacity: start }, { opacity }], duration, signal)
}

function doorElement(id: RoomId | undefined) {
  return id ? document.getElementById('door-' + id) : null
}

function isDoorInView(door: HTMLElement | null) {
  if (!door) return false
  const face = door.querySelector('.door-frame')
  if (!face) return false
  const r = face.getBoundingClientRect()
  const rail = door.parentElement!.getBoundingClientRect()
  const mid = r.top + r.height / 2
  return (
    mid > (document.querySelector('header')?.offsetHeight ?? 0) &&
    mid < window.innerHeight &&
    r.left >= rail.left - 2 &&
    r.right <= rail.right + 2
  )
}

async function panToDoor(door: HTMLElement, signal: AbortSignal) {
  const rail = door.parentElement!
  const from = rail.scrollLeft
  const to = doorScrollLeft(door)
  if (Math.abs(to - from) < 2) return
  const duration = 190
  const start = performance.now()
  await new Promise<void>((resolve, reject) => {
    let frame = 0
    const cancel = () => {
      cancelAnimationFrame(frame)
      reject(signal.reason)
    }
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      rail.scrollLeft = from + (to - from) * t * t * (3 - 2 * t)
      if (t < 1) frame = requestAnimationFrame(tick)
      else {
        signal.removeEventListener('abort', cancel)
        resolve()
      }
    }
    signal.throwIfAborted()
    signal.addEventListener('abort', cancel, { once: true })
    frame = requestAnimationFrame(tick)
  })
}

async function retreat(door: HTMLElement, shade: HTMLElement, signal: AbortSignal) {
  const frame = door.querySelector<HTMLElement>('.door-frame')!
  const leaf = frame.querySelector<HTMLElement>('.door-leaf')!
  const resting = getComputedStyle(leaf).transform
  await Promise.all([
    fade(shade, 0, 170, signal),
    play(frame, [{ transform: 'scale(1.24)' }, { transform: 'scale(1)' }], 235, signal),
    play(leaf, [{ transform: 'rotateY(-84deg)' }, { transform: resting }], 235, signal),
  ])
}

async function enter(
  door: HTMLElement,
  layer: HTMLElement,
  shade: HTMLElement,
  signal: AbortSignal,
) {
  const source = door.querySelector<HTMLElement>('.door-frame')!
  shade.style.setProperty('--passage-color', source.style.getPropertyValue('--paint'))
  const rect = source.getBoundingClientRect()
  const resting = getComputedStyle(source.querySelector('.door-leaf')!).transform
  const flight = document.createElement('div')
  flight.className = 'portal-flight'
  Object.assign(flight.style, {
    left: rect.left + 'px',
    top: rect.top + 'px',
    width: rect.width + 'px',
    height: rect.height + 'px',
  })
  const copy = source.cloneNode(true) as HTMLElement
  const leaf = copy.querySelector<HTMLElement>('.door-leaf')!
  flight.append(copy)
  layer.append(flight)
  source.style.visibility = 'hidden'
  door.dataset.entering = ''
  let removed = false
  const remove = () => {
    if (removed) return
    removed = true
    flight.remove()
    source.style.removeProperty('visibility')
    delete door.dataset.entering
  }
  signal.addEventListener('abort', remove, { once: true })
  try {
    const header = document.querySelector('header')?.offsetHeight ?? 0
    const dx = window.innerWidth / 2 - rect.left - rect.width / 2
    const dy = (window.innerHeight + header) / 2 - rect.top - rect.height / 2
    const scale = Math.min(
      7,
      Math.max(2.7, window.innerWidth / rect.width, window.innerHeight / rect.height),
    )
    const transform = (progress: number, zoom: number) =>
      'translate3d(' + dx * progress + 'px,' + dy * progress + 'px,0) scale(' + zoom + ')'
    const startOpacity = getComputedStyle(shade).opacity
    shade.style.opacity = '1'
    leaf.style.transform = 'rotateY(-89deg)'
    flight.style.opacity = '0'
    const duration = 430
    await Promise.all([
      play(
        leaf,
        [{ transform: resting }, { transform: 'rotateY(-89deg)' }],
        300,
        signal,
        'cubic-bezier(.2,.68,.25,1)',
      ),
      play(
        flight,
        [
          { transform: transform(0, 1), opacity: 1 },
          { offset: 0.34, transform: transform(0.09, 1.12), opacity: 1 },
          { offset: 0.78, transform: transform(0.72, scale * 0.74), opacity: 0.95 },
          { transform: transform(1, scale), opacity: 0 },
        ],
        duration,
        signal,
        'cubic-bezier(.42,0,.55,1)',
      ),
      play(
        shade,
        [
          { opacity: startOpacity },
          { offset: 0.32, opacity: 0.08 },
          { offset: 0.85, opacity: 1 },
          { opacity: 1 },
        ],
        duration,
        signal,
      ),
    ])
  } finally {
    signal.removeEventListener('abort', remove)
    remove()
  }
}

export async function travelGallery({
  from,
  to,
  homeVisible,
  showGallery,
  arrive,
  layer,
  signal,
}: GalleryTrip) {
  const shade = layer.querySelector<HTMLElement>('.portal-veil')!
  shade.style.removeProperty('--passage-color')
  // A visible door can swing on the click frame, wherever the visitor stopped scrolling.
  if (!homeVisible || !isDoorInView(doorElement(to))) {
    await fade(shade, 1, 95, signal)
    signal.throwIfAborted()
    showGallery()
    showAnchor('rooms')
    const start = doorElement(from ?? to)
    if (start) start.parentElement!.scrollLeft = doorScrollLeft(start)
    const previous = doorElement(from)
    if (previous) await retreat(previous, shade, signal)
    else await fade(shade, 0, 100, signal)
  }
  signal.throwIfAborted()
  const door = doorElement(to)
  if (door) {
    if (!isDoorInView(door)) await panToDoor(door, signal)
    signal.throwIfAborted()
    await enter(door, layer, shade, signal)
  }
  signal.throwIfAborted()
  arrive()
  if (door) await fade(shade, 0, 110, signal)
}
