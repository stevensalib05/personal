import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Dunes } from '../dunes/Dunes'
import './Hero.css'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  // The desert lags behind the page while the text leaves a little ahead of it
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -64])
  const textOpacity = useTransform(scrollYProgress, [0.25, 0.7], [1, 0])

  return (
    <section ref={ref} className="hero" id="home">
      <motion.div className="hero-scene" style={reduced ? undefined : { y: sceneY }}>
        <picture>
          <source
            media="(max-width: 760px), (max-aspect-ratio: 6/5)"
            srcSet="/camel-riding.JPG"
            width={1200}
            height={1600}
          />
          <img
            src="/camel-riding-blur.webp"
            width={3000}
            height={1600}
            fetchPriority="high"
            alt="Steven riding a camel with both arms raised, the pyramids of Giza behind"
          />
        </picture>
      </motion.div>

      <motion.div
        className="hero-content container"
        style={reduced ? undefined : { y: textY, opacity: textOpacity }}
      >
        <div className="hero-text">
          <h1>Steven Salib</h1>
          <p className="hero-role">
            <span>Aspiring Software Engineer</span>
            <span>Interested in Full-Stack Development</span>
          </p>
          <p className="hero-lede">
            Started to code to gather stats all in one place, stayed in it because of the passion.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              See projects
            </a>
            <a className="btn btn-ghost" href="mailto:stevensalib2005@gmail.com">
              Contact me
            </a>
          </div>
        </div>
      </motion.div>

      <Dunes from="transparent" to="var(--stone-50)" crest="#cdb489" phase={0.1} overlap />
    </section>
  )
}
