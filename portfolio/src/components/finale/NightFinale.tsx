import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { MotionValue } from 'framer-motion'
import { useRef } from 'react'
import { contacts } from '../../data'
import { PyramidMark } from '../pyramid/PyramidMark'
import { Reveal } from '../Reveal'
import './NightFinale.css'

const GROUND = 300

// Back to front, loosely the Giza three as they sit in the hero photo
const PYRAMIDS = [
  { x: 520, half: 230, height: 236, courses: 18, lit: '#a98c5f', shade: '#6d5940' },
  { x: 335, half: 180, height: 170, courses: 13, lit: '#bd9d69', shade: '#7b6446' },
  { x: 740, half: 118, height: 104, courses: 8, lit: '#c6a672', shade: '#836b4a' },
]

// Spread well past the drawing so wide screens get sky all the way across
const STARS = Array.from({ length: 120 }, (_, i) => ({
  x: ((i * 773 + 41) % 2400) - 700,
  y: (i * 151 + 17) % 240,
  r: i % 7 === 0 ? 1.8 : 1,
}))

function Course({
  progress,
  at,
  x,
  y,
  half,
  height,
  lit,
  shade,
}: {
  progress: MotionValue<number>
  at: number
  x: number
  y: number
  half: number
  height: number
  lit: string
  shade: string
}) {
  const opacity = useTransform(progress, [at, at + 0.08], [0, 1])
  const drop = useTransform(progress, [at, at + 0.08], [-16, 0])
  // The sun side is wider than the shadow side, which gives the corner its depth
  const corner = x + half * 0.28

  return (
    <motion.g style={{ opacity, y: drop }}>
      <rect x={x - half} y={y} width={corner - (x - half)} height={height} fill={lit} />
      <rect x={corner} y={y} width={x + half - corner} height={height} fill={shade} />
      {/* the joint between this course and the one below */}
      <rect className="joint" x={x - half} y={y + height - 1} width={half * 2} height={1} />
    </motion.g>
  )
}

function Pyramid({
  progress,
  x,
  half,
  height,
  courses,
  lit,
  shade,
}: (typeof PYRAMIDS)[number] & { progress: MotionValue<number> }) {
  const courseHeight = height / (courses + 1)
  const capHalf = half / (courses + 1)
  const top = GROUND - height

  const capOpacity = useTransform(progress, [0.86, 0.96], [0, 1])
  const capDrop = useTransform(progress, [0.86, 0.98], [-40, 0])

  return (
    <g>
      {Array.from({ length: courses }, (_, i) => (
        <Course
          key={i}
          progress={progress}
          at={0.05 + (i / courses) * 0.74}
          x={x}
          y={GROUND - (i + 1) * courseHeight}
          half={half * (1 - (i + 0.5) / (courses + 1))}
          height={courseHeight}
          lit={lit}
          shade={shade}
        />
      ))}
      <motion.path
        className="capstone"
        style={{ opacity: capOpacity, y: capDrop }}
        d={`M${x} ${top - 4}L${x + capHalf} ${top + courseHeight - 1}H${x - capHalf}Z`}
      />
    </g>
  )
}

/** Contact details under a night sky, above pyramids that build as you arrive. */
export function NightFinale() {
  const sceneRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  // Runs from the moment the scene appears to the very bottom of the page
  const { scrollYProgress } = useScroll({ target: sceneRef, offset: ['start end', 'end end'] })
  const built = useMotionValue(1)
  const progress = reduced ? built : scrollYProgress

  const moonY = useTransform(progress, [0, 1], [120, 0])
  const starOpacity = useTransform(progress, [0, 0.8], [0.15, 0.9])

  return (
    <section id="contact" className="night">
      <div className="container night-content">
        <Reveal className="section-header">
          <div>
            <span className="section-kicker">
              <PyramidMark />
              Contact
            </span>
            <h2>Reach out if you want to build something together.</h2>
          </div>
        </Reveal>

        <ul className="contact-list">
          {contacts.map((contact, index) => (
            <li key={contact.label}>
              <Reveal delay={index * 0.08}>
                <a
                  href={contact.href}
                  {...(contact.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  <span className="contact-label">{contact.label}</span>
                  <span className="contact-value">{contact.value}</span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <div ref={sceneRef} className="night-scene" aria-hidden="true">
        <svg viewBox="130 0 750 320" preserveAspectRatio="xMidYMax meet" focusable="false">
          <motion.g style={{ opacity: starOpacity }} className="stars">
            {STARS.map((star, i) => (
              <circle key={i} cx={star.x} cy={star.y} r={star.r} />
            ))}
          </motion.g>
          <motion.path
            className="moon"
            style={{ y: moonY }}
            d="M790 62a30 30 0 1 0 30 46 25 25 0 0 1-30-46z"
          />
          {PYRAMIDS.map((pyramid) => (
            <Pyramid key={pyramid.x} progress={progress} {...pyramid} />
          ))}
          <path
            className="night-sand"
            d="M-900 298C-600 286-200 306 130 296S260 306 390 299s260-15 390-1 320-14 580-4 360-6 540-2v28H-900z"
          />
        </svg>
      </div>

      <footer className="site-footer">
        <div className="container">
          <span>© {new Date().getFullYear()} Steven Salib</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </section>
  )
}
