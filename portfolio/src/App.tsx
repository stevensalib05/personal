import './App.css'
import { MotionConfig } from 'framer-motion'
import { About } from './components/about/About'
import { Dunes } from './components/dunes/Dunes'
import { Experience } from './components/experience/Experience'
import { NightFinale } from './components/finale/NightFinale'
import { Hero } from './components/hero/Hero'
import { Navbar } from './components/navbar/Navbar'
import { Projects } from './components/projects/Projects'
import { PyramidProgress } from './components/pyramid/PyramidProgress'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Dunes
          from="var(--stone-50)"
          to="var(--stone-100)"
          crest="var(--stone-200)"
          phase={0.55}
          camels={3}
        />
        <Experience />
        <Dunes from="var(--stone-100)" to="var(--stone-50)" crest="var(--stone-200)" phase={0.2} />
        <Projects />
        <Dunes
          from="var(--stone-50)"
          to="var(--night)"
          crest="#b89d70"
          phase={0.8}
          camels={3}
          rider
        />
        <NightFinale />
      </main>
      <PyramidProgress />
    </MotionConfig>
  )
}

export default App
