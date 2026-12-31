import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { useState } from 'react'
import './PyramidProgress.css'

const BLOCK_W = 11
const BLOCK_H = 5
const COURSES = [7, 6, 5, 4, 3, 2, 1]

// Every block, in the order it gets laid: bottom course first, left to right
const BLOCKS = COURSES.flatMap((count, course) =>
  Array.from({ length: count }, (_, i) => ({
    x: 48 - (count * (BLOCK_W + 1) - 1) / 2 + i * (BLOCK_W + 1),
    y: 66 - (course + 1) * (BLOCK_H + 1),
  })),
)

/**
 * Scroll progress as a building site: one stone is laid for each stretch of
 * the page, the sun crosses the sky, and the capstone lands at the bottom.
 */
export function PyramidProgress() {
  const { scrollYProgress } = useScroll()
  const [laid, setLaid] = useState(0)
  const [started, setStarted] = useState(false)
  const [capped, setCapped] = useState(false)

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setLaid(Math.round(Math.min(1, p / 0.96) * BLOCKS.length))
    setStarted(p > 0.02)
    setCapped(p > 0.985)
  })

  const sunX = useTransform(scrollYProgress, (p) => 48 - 40 * Math.cos(Math.PI * p))
  const sunY = useTransform(scrollYProgress, (p) => 48 - 38 * Math.sin(Math.PI * p))

  return (
    <a
      className={`pyramid-progress${started ? ' is-visible' : ''}`}
      href="#home"
      aria-label="Back to top"
      title="Back to top"
      tabIndex={started ? undefined : -1}
    >
      <svg viewBox="0 0 96 68" aria-hidden="true" focusable="false">
        <motion.circle className="progress-sun" r="5" style={{ x: sunX, y: sunY }} />
        {BLOCKS.map((block, i) => (
          <rect
            key={i}
            className={`progress-block${i < laid ? ' is-laid' : ''}`}
            x={block.x}
            y={block.y}
            width={BLOCK_W}
            height={BLOCK_H}
          />
        ))}
        <path className={`progress-capstone${capped ? ' is-laid' : ''}`} d="M48 14l7 10H41z" />
        <path className="progress-ground" d="M2 67h92" />
      </svg>
    </a>
  )
}
