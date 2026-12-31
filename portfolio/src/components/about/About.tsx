import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { story } from '../../data'
import { Reveal } from '../Reveal'
import { Section } from '../Section'
import './About.css'

/** A little stack of courses showing how far up the story we are. */
function Courses({ filled }: { filled: number }) {
  return (
    <svg className="courses" viewBox="0 0 32 24" aria-hidden="true" focusable="false">
      {[32, 24, 16, 8].map((width, i) => (
        <rect
          key={width}
          className={i < filled ? 'is-filled' : undefined}
          x={(32 - width) / 2}
          y={19 - i * 6}
          width={width}
          height={5}
        />
      ))}
    </svg>
  )
}

function Step({ index, title, body }: { index: number; title: string; body: string }) {
  const ref = useRef<HTMLLIElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.95', 'start 0.45'] })

  // Each stone starts rising a beat after the one before it
  const from = index * 0.14
  const y = useTransform(scrollYProgress, [from, from + 0.55], [96, 0])
  const opacity = useTransform(scrollYProgress, [from, from + 0.45], [0, 1])

  return (
    <li ref={ref} className="step">
      <motion.div className="step-block" style={reduced ? undefined : { y, opacity }}>
        <Courses filled={index + 1} />
        <h3>{title}</h3>
        <p>{body}</p>
      </motion.div>
    </li>
  )
}

export function About() {
  return (
    <Section
      id="about"
      tone="limestone"
      kicker="About me"
      title="In it for the long run!"
      lede="A short story of who I am and how I got here, from a hobby on Codecademy to pursuing software engineering full time."
    >
      <ol className="staircase">
        {story.map((step, index) => (
          <Step key={step.title} index={index} {...step} />
        ))}
      </ol>

      <Reveal className="about-now">
        <h3>Right now</h3>
        <p>
          My main interests as of now are mainly full-stack development since that's what I'm mostly
          familiar with. However, I am more than happy and willing to expand my horizons and learn
          new things, since the modern world requires us to adapt and keep up!
        </p>
      </Reveal>
    </Section>
  )
}
