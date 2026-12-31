import { projects } from '../../data'
import { ChipList } from '../ChipList'
import { Reveal } from '../Reveal'
import { Section } from '../Section'
import './Projects.css'

export function Projects() {
  return (
    <Section
      id="projects"
      tone="limestone"
      kicker="Projects"
      title="My trial & error experiments come to life."
      lede="Hackathon prototypes, a bot that started it all, and a few frameworks I pushed myself into."
    >
      <ul className="project-list">
        {projects.map((project) => (
          <li key={project.name}>
            <Reveal>
              <a className="project-row" href={project.href} target="_blank" rel="noreferrer">
                <div className="project-head">
                  <h3>{project.name}</h3>
                  <ChipList items={project.stack} label={`${project.name} stack`} />
                  <span className="project-link">
                    View code <span aria-hidden="true">↗</span>
                  </span>
                </div>
                <div>
                  <ul className="point-list">
                    {project.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  {project.note && <p className="project-note">{project.note}</p>}
                </div>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="github-cta">
        <div id="github">
          <h3>Want to see more?</h3>
          <p>
            Everything I build (hackathon prototypes, experiments, and works in progress) lives on my
            GitHub. Feel free to poke around!
          </p>
        </div>
        <a
          className="btn btn-light"
          href="https://github.com/stevensalib05"
          target="_blank"
          rel="noreferrer"
        >
          Visit my GitHub
        </a>
      </Reveal>
    </Section>
  )
}
