import { useEffect, useRef } from 'react'
import './FlowLine.css'

type Piece = {
  move: string
  body: string
  // Scroll positions (in flow coordinates) where this piece starts and finishes drawing
  from: number
  to: number
  length: number
}

// Where the tip of the line sits, as a fraction of the viewport height
const TIP_POSITION = 0.6
const MAX_RADIUS = 56
// How much scrolling it takes to draw one underline
const UNDERLINE_SCROLL = 240

const clamp01 = (n: number) => Math.min(1, Math.max(0, n))

/**
 * A single line that snakes down its parent: it runs along the page gutter,
 * curves in to underline every `[data-flow-anchor]`, then curves back out on
 * the opposite side. It draws itself in as the page scrolls.
 */
export function FlowLine() {
  const svgRef = useRef<SVGSVGElement>(null)
  const glowRef = useRef<SVGPathElement>(null)
  const coreRef = useRef<SVGPathElement>(null)
  const tipRef = useRef<SVGCircleElement>(null)

  useEffect(() => {
    const svg = svgRef.current
    const glow = glowRef.current
    const core = coreRef.current
    const tip = tipRef.current
    const flow = svg?.parentElement
    if (!svg || !glow || !core || !tip || !flow) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let pieces: Piece[] = []
    let total = 0
    let frame = 0
    let active = true

    const build = () => {
      const box = flow.getBoundingClientRect()
      const anchors = Array.from(
        flow.querySelectorAll<HTMLElement>('[data-flow-anchor]'),
        (el) => {
          const rect = el.getBoundingClientRect()
          return {
            y: rect.top + rect.height / 2 - box.top,
            left: rect.left - box.left,
            right: rect.right - box.left,
          }
        },
      )

      svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`)
      pieces = []
      total = 0
      if (anchors.length === 0) return

      const { left, right } = anchors[0]
      const gutterL = left - Math.min(32, left / 2)
      const gutterR = right + Math.min(32, (box.width - right) / 2)

      let r = Math.min(MAX_RADIUS, anchors[0].y, (gutterR - gutterL) / 4)
      for (let i = 1; i < anchors.length; i++) {
        r = Math.min(r, (anchors[i].y - anchors[i - 1].y) / 2)
      }
      const arc = (sweep: 0 | 1, x: number, y: number) =>
        `A ${r} ${r} 0 0 ${sweep} ${x} ${y}`

      const first = anchors[0]
      pieces.push({
        move: `M ${gutterL} 0`,
        body: `L ${gutterL} ${first.y - r} ${arc(0, gutterL + r, first.y)}`,
        from: 0,
        to: first.y,
        length: 0,
      })

      anchors.forEach((anchor, i) => {
        const next = anchors[i + 1]
        const rightward = i % 2 === 0
        const startX = rightward ? gutterL + r : gutterR - r
        const endX = next
          ? rightward ? gutterR - r : gutterL + r
          : rightward ? right : left
        const underlineScroll = next
          ? Math.min(UNDERLINE_SCROLL, (next.y - anchor.y) * 0.35)
          : Math.max(1, Math.min(UNDERLINE_SCROLL, box.height - anchor.y))

        pieces.push({
          move: `M ${startX} ${anchor.y}`,
          body: `L ${endX} ${anchor.y}`,
          from: anchor.y,
          to: anchor.y + underlineScroll,
          length: 0,
        })

        if (!next) return

        // Curve out into the gutter, run down it, and curve back in under the next heading
        const gutter = rightward ? gutterR : gutterL
        const sweep = rightward ? 1 : 0
        pieces.push({
          move: `M ${endX} ${anchor.y}`,
          body: `${arc(sweep, gutter, anchor.y + r)} L ${gutter} ${next.y - r} ${arc(sweep, endX, next.y)}`,
          from: anchor.y + underlineScroll,
          to: next.y,
          length: 0,
        })
      })

      for (const piece of pieces) {
        core.setAttribute('d', `${piece.move} ${piece.body}`)
        piece.length = core.getTotalLength()
        total += piece.length
      }

      const d = `${pieces[0].move} ${pieces.map((piece) => piece.body).join(' ')}`
      for (const path of [glow, core]) {
        path.setAttribute('d', d)
        path.style.strokeDasharray = `${total} ${total + 1}`
      }
    }

    const update = () => {
      frame = 0
      if (total === 0) return

      const vh = window.innerHeight
      // Over the last screen of scrolling, push the tip down to the bottom of
      // the viewport so the final underline can always finish drawing.
      const remaining = document.documentElement.scrollHeight - vh - window.scrollY
      const settle = clamp01(1 - remaining / vh)
      const target =
        vh * (TIP_POSITION + (1 - TIP_POSITION) * settle) - flow.getBoundingClientRect().top

      const drawn = reducedMotion.matches
        ? total
        : pieces.reduce(
            (sum, piece) =>
              sum + piece.length * clamp01((target - piece.from) / Math.max(1, piece.to - piece.from)),
            0,
          )

      const offset = String(total - drawn)
      glow.style.strokeDashoffset = offset
      core.style.strokeDashoffset = offset

      const point = core.getPointAtLength(drawn)
      tip.setAttribute('cx', String(point.x))
      tip.setAttribute('cy', String(point.y))
      svg.classList.toggle('is-drawing', drawn > 0.5)
    }

    const rebuild = () => {
      if (!active) return
      build()
      update()
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    const observer = new ResizeObserver(rebuild)
    observer.observe(flow)
    document.fonts?.ready.then(rebuild)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    reducedMotion.addEventListener('change', schedule)

    return () => {
      active = false
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      reducedMotion.removeEventListener('change', schedule)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <svg ref={svgRef} className="flow-line" aria-hidden="true" focusable="false">
      <path ref={glowRef} className="flow-line-glow" />
      <path ref={coreRef} className="flow-line-core" />
      <circle ref={tipRef} className="flow-line-tip" r={4.5} />
    </svg>
  )
}
