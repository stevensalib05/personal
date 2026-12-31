import type { ReactNode } from 'react'
import { Reveal } from './Reveal'
import { PyramidMark } from './pyramid/PyramidMark'

export function Section({
  id,
  tone,
  kicker,
  title,
  lede,
  children,
}: {
  id: string
  tone: 'limestone' | 'sand'
  kicker: string
  title: string
  lede?: string
  children: ReactNode
}) {
  return (
    <section id={id} className={`band band-${tone}`}>
      <div className="container">
        <Reveal className="section-header">
          <div>
            <span className="section-kicker">
              <PyramidMark />
              {kicker}
            </span>
            <h2>{title}</h2>
          </div>
          {lede && <p className="section-lede">{lede}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}
