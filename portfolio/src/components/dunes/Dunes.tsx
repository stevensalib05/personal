import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { MotionStyle, MotionValue } from 'framer-motion'
import { useRef } from 'react'
import type { RefObject } from 'react'
import './Dunes.css'

const CAMEL_W = 48
const CAMEL_H = 36
const SPACING = 56

/** Height of a ridge (0 = top, 1 = bottom) at horizontal position `u` (0 to 1). */
const ridge = (u: number, base: number, amp: number, phase: number) =>
  base + amp * Math.sin(2 * Math.PI * (u * 1.15 + phase))

const ridgePath = (base: number, amp: number, phase: number) => {
  const points = Array.from({ length: 61 }, (_, i) => {
    const u = i / 60
    return `L${(u * 1000).toFixed(1)} ${(ridge(u, base, amp, phase) * 100).toFixed(2)}`
  })
  return `M0 101 ${points.join(' ')} L1000 101 Z`
}

function Camel({
  index,
  rider,
  phase,
  progress,
  stage,
}: {
  index: number
  rider: boolean
  phase: number
  progress: MotionValue<number>
  stage: RefObject<HTMLDivElement | null>
}) {
  // Camels walk right to left, following the front ridge
  const position = (p: number) => {
    const width = stage.current?.offsetWidth || window.innerWidth
    const u = 0.86 - 0.72 * p + (index * SPACING) / width
    return { u, width }
  }
  const x = useTransform(progress, (p) => {
    const { u, width } = position(p)
    return u * width
  })
  const y = useTransform(progress, (p) => {
    const height = stage.current?.offsetHeight || 80
    return ridge(position(p).u, 0.68, 0.14, phase) * height - CAMEL_H + 2
  })
  const step = useTransform(progress, (p) => Math.sin(p * 48 + index * 2))

  return (
    <motion.div
      className="camel"
      style={{ x, y, width: CAMEL_W, height: CAMEL_H, '--step': step } as MotionStyle}
    >
      <svg viewBox="0 0 64 48" focusable="false">
        <g className="camel-legs">
          <path className="leg leg-a" d="M23 28l-1 9 1 9" />
          <path className="leg leg-b" d="M27 28l1 9-1 9" />
          <path className="leg leg-a" d="M48 28l1.5 9-.5 9" />
          <path className="leg leg-b" d="M44 29l1 8-1.5 9" />
        </g>
        <path d="M3 11c0-3 3-5 7-4.500l3-2.500.5 3.500c2 1 2.800 3 3.300 6 1 5 2.700 8 5.700 8 4 0 5-10.500 12.500-11.500 7-.5 9 8 13.500 10 4.500 1.500 6.500 5 6 11h-1.500c0-3-1-4.500-2.200-3.500-2 4-8 5-14 4.500-6-.5-12.500 1-16.300-2-4.500-2.500-6.500-8-7.500-13-.5-2.500-1.500-3-4.500-3s-5.500-1-5.500-3z" />
        {rider && (
          <g className="camel-rider">
            <circle cx="35" cy="0" r="2.800" />
            <path className="rider-body" d="M32.500 4h5l1 9h-7z" />
            <path className="rider-arms" d="M32.500 6l-6-4M37.500 6l6-4" />
          </g>
        )}
      </svg>
    </motion.div>
  )
}

/**
 * The edge between two parts of the page, drawn as sand dunes. An optional
 * caravan walks across it as you scroll past.
 */
export function Dunes({
  from,
  to,
  crest,
  phase = 0,
  camels = 0,
  rider = false,
  overlap = false,
}: {
  from: string
  to: string
  crest: string
  phase?: number
  camels?: number
  rider?: boolean
  /** Sit on top of the content above instead of taking up its own space */
  overlap?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const still = useMotionValue(0.5)
  const progress = reduced ? still : scrollYProgress

  return (
    <div
      ref={ref}
      className={`dunes${overlap ? ' dunes-overlap' : ''}`}
      style={{ background: from }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1000 100" preserveAspectRatio="none" focusable="false">
        <path d={ridgePath(0.48, 0.2, phase + 0.35)} fill={crest} />
        <path d={ridgePath(0.68, 0.14, phase)} fill={to} />
      </svg>
      {Array.from({ length: camels }, (_, i) => (
        <Camel
          key={i}
          index={i}
          rider={rider && i === 0}
          phase={phase}
          progress={progress}
          stage={ref}
        />
      ))}
    </div>
  )
}
