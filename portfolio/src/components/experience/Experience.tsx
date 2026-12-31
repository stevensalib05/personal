import { motion, useInView, useReducedMotion, useScroll } from 'framer-motion'
import { useRef } from 'react'
import { experience } from '../../data'
import { ChipList } from '../ChipList'
import { PyramidMark } from '../pyramid/PyramidMark'
import { Reveal } from '../Reveal'
import { Section } from '../Section'
import './Experience.css'

function Role({ title, org, period, points, stack }: (typeof experience)[number]) {
  const ref = useRef<HTMLLIElement>(null)
  // The marker lights up once the role is well inside the screen
  const reached = useInView(ref, { once: true, margin: '0px 0px -35% 0px' })

  return (
    <li ref={ref} className={`role${reached ? ' is-reached' : ''}`}>
      <Reveal className="role-meta">
        <span className="role-period">{period}</span>
        <span className="role-org">{org}</span>
      </Reveal>
      <span className="role-marker">
        <PyramidMark />
      </span>
      <Reveal className="role-card" delay={0.08}>
        <h3>{title}</h3>
        <ul className="point-list">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <ChipList items={stack} label={`${title} stack`} />
      </Reveal>
    </li>
  )
}

export function Experience() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.75'] })

  return (
    <Section id="experience" tone="sand" kicker="Experience" title="Experience in industry so far.">
      <div ref={ref} className="timeline">
        <span className="timeline-track" aria-hidden="true">
          <motion.span
            className="timeline-fill"
            style={{ scaleY: reduced ? 1 : scrollYProgress }}
          />
        </span>
        <ol>
          {experience.map((role) => (
            <Role key={role.title} {...role} />
          ))}
        </ol>
      </div>
    </Section>
  )
}
