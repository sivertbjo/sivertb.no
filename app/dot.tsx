'use client'

import { useEffect, useRef } from 'react'

// Pixels and seconds.
const GRAVITY = 2200
const BOUNCE = 0.55
const MIN_BOUNCE = 160
const STEP = 1 / 240
const TRAIL = 700

type Word = { range: Range; left: number; right: number; top: number; bottom: number }

/** Every visible word on the page, in page coordinates. */
function findWords(root: Element): Word[] {
  const words: Word[] = []
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const node = walker.currentNode as Text
    if (!node.parentElement?.checkVisibility({ visibilityProperty: true })) continue
    for (const match of node.data.matchAll(/\S+/g)) {
      const range = new Range()
      range.setStart(node, match.index)
      range.setEnd(node, match.index + match[0].length)
      const rect = range.getBoundingClientRect()
      // Trim the line box to roughly the height of the letters.
      words.push({
        range,
        left: rect.left + scrollX,
        right: rect.right + scrollX,
        top: rect.top + scrollY + 3,
        bottom: rect.bottom + scrollY - 3,
      })
    }
  }
  return words
}

/** Drops the ball down the page. Returns a function that puts everything back. */
function drop(ball: HTMLElement, root: Element, onDone: () => void): () => void {
  const words = findWords(root)
  const hits = new Highlight()
  CSS.highlights.set('hit', hits)

  const home = ball.getBoundingClientRect()
  const radius = home.width / 2
  const style = getComputedStyle(root)
  const column = root.getBoundingClientRect()
  const left = column.left + scrollX + parseFloat(style.paddingLeft) + radius
  const right = column.right + scrollX - parseFloat(style.paddingRight) - radius

  let x = home.left + scrollX + radius
  let y = home.top + scrollY + radius
  let vx = 160 + Math.random() * 200
  let vy = -400
  let last = performance.now()
  let spare = 0
  let frame = 0
  let timer: ReturnType<typeof setTimeout> | undefined

  function step() {
    vy += GRAVITY * STEP
    x += vx * STEP
    y += vy * STEP

    if (x < left || x > right) {
      x = Math.min(Math.max(x, left), right)
      vx = -vx
    }

    for (const word of words) {
      if (hits.has(word.range)) continue
      const dx = x - Math.min(Math.max(x, word.left), word.right)
      const dy = y - Math.min(Math.max(y, word.top), word.bottom)
      const distance = Math.hypot(dx, dy)
      if (distance >= radius || distance === 0) continue
      const nx = dx / distance
      const ny = dy / distance
      const speed = vx * nx + vy * ny
      if (speed >= 0) continue
      // A word only bounces once, so the ball always finds its way down.
      hits.add(word.range)
      const push = Math.max(-speed * BOUNCE, MIN_BOUNCE) - speed
      vx += push * nx + (Math.random() - 0.5) * 80
      vy += push * ny
    }
  }

  function render() {
    ball.style.transform = `translate(${x - scrollX - radius}px, ${y - scrollY - radius}px)`
  }

  function tick(now: number) {
    spare += Math.min((now - last) / 1000, 1 / 30)
    last = now
    for (; spare >= STEP; spare -= STEP) step()
    render()
    if (y - scrollY - radius > innerHeight) timer = setTimeout(finish, TRAIL)
    else frame = requestAnimationFrame(tick)
  }

  function finish() {
    cancelAnimationFrame(frame)
    clearTimeout(timer)
    CSS.highlights.delete('hit')
    ball.removeAttribute('style')
    ball.animate({ opacity: [0, 1] }, 150)
    onDone()
  }

  // Fixed, so a falling ball never adds a scrollbar.
  Object.assign(ball.style, { position: 'fixed', left: '0', top: '0' })
  render()
  frame = requestAnimationFrame(tick)
  return finish
}

export function Dot() {
  const ball = useRef<HTMLSpanElement>(null)
  const stop = useRef<(() => void) | null>(null)

  useEffect(() => () => stop.current?.(), [])

  function play() {
    const root = ball.current?.closest('main')
    if (!ball.current || !root || stop.current || !('highlights' in CSS)) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    stop.current = drop(ball.current, root, () => {
      stop.current = null
    })
  }

  return (
    <button type="button" className="dot" onClick={play} aria-label="Drop the dot">
      <span ref={ball} />
    </button>
  )
}
