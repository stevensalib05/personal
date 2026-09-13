import './App.css'
import { MotionConfig, motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { Navbar } from './components/navbar/Navbar'
import { FlowLine } from './components/flowline/FlowLine'
import gradPhoto from './assets/suit.jpeg'

function Reveal({
  className,
  delay = 0,
  children,
}: {
  className?: string
  delay?: number
  children: ReactNode
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

function Section({
  id,
  tone,
  kicker,
  title,
  lede,
  children,
}: {
  id: string
  tone: 'base' | 'raised'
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
            <span className="section-kicker">{kicker}</span>
            <h2>{title}</h2>
          </div>
          {lede && <p className="section-lede">{lede}</p>}
        </Reveal>
        {/* The scroll line underlines the section here */}
        <div className="flow-anchor" data-flow-anchor aria-hidden="true" />
        {children}
      </div>
    </section>
  )
}

const pad = (n: number) => String(n + 1).padStart(2, '0')

const story = [
  {
    title: 'A hobby',
    body: 'I initially started learning to code through Codecademy, purely as a hobby.',
  },
  {
    title: 'A problem',
    body: 'Then I got really into Hypixel Skyblock, and searching up player statistics got annoying at times.',
  },
  {
    title: 'A fix',
    body: "So I did something about it: a Discord bot that gathers every important player stat in one place, using web scraping and multiple APIs including Hypixel's.",
  },
  {
    title: 'A career',
    body: 'I enjoyed the process so much I decided to do this full time. A few years later, here I am, an Aspiring Software Engineer!',
  },
]

const experience = [
  {
    title: 'Web Developer',
    org: 'Pocketride Inc',
    period: 'March 2026 — Present',
    points: [
      'Accelerated website migration from WordPress to Next.js 15 (App Router) with TypeScript, enabling SSG/ISR rendering for city SEO pages & reducing estimated page load time by 40% through static generation.',
      'Architected a RAG-based conversational pipeline using LangGraph for multi-step reasoning and Chroma as a vector store, improving chatbot response accuracy by 35% as measured by QA evaluation benchmarks.',
    ],
    stack: ['Next.JS', 'TypeScript', 'LangGraph', 'Chroma', 'Supabase'],
  },
  {
    title: 'Full-Stack Developer',
    org: 'Kognitive Sales Solutions Freelancer',
    period: 'September 2025 — April 2026',
    points: [
      'Developed a real-time full-stack auction platform using Angular, Node.js/Express, MySQL, and Socket.IO, supporting 60+ concurrent users with live bidding, notifications, and admin auction summaries.',
      'Engineered transaction-safe bidding APIs & WebSocket-based live updates to maintain synchronized auction state, support reliable bid processing & ensure users received accurate real-time changes throughout each auction.',
      'Built a real-time reporting dashboard to visualize bid activity, participant engagement, and final sale outcomes across 50 items in addition to an end-of-auction raffle, improving auction transparency and user decision-making.',
    ],
    stack: ['Angular', 'Express', 'TypeScript', 'HTML5/CSS'],
  },
]

const projects = [
  {
    name: 'Deep-Sea Exploration Web App',
    points: [
      'Built a full-stack web app using React & Node.js/Express to visualize ocean terrain data in a 7h hackathon.',
      'Processed CSV datasets into structured formats and REST APIs to serve terrain & map data efficiently.',
      'Designed interactive map visualizations enabling users to toggle data layers & explore seabeds dynamically.',
      'Achieved 1st place out of 20 teams at the Western Engineering Programming Competition for delivering a polished, fully functional prototype.',
    ],
    stack: ['React', 'Node.JS', 'Express', 'JavaScript'],
    href: 'https://github.com/stevensalib05/wec-stuff-main',
  },
  {
    name: 'Discord Bot Implementing many APIs',
    points: [
      'Developed a multi-purpose Discord bot using Node.js and Discord.js that serves 100+ users daily, integrating external APIs to deliver real-time commands, automated responses, and player statistics.',
      'Implemented data pipelines using Cheerio (web scraping), file system & game APIs to process user statistics.',
      'Applied Kanban methodology: ideas logged into a backlog to be developed later.',
      'Automated player stat lookups, reducing query times from 30s to under 1s, greatly improving responsiveness.',
    ],
    note: 'This was the project that led to me wanting to pursue Software Development as a full time career. It may not be a lot, but I hold it close.',
    stack: ['Node.JS', 'Discord.JS API', 'Cheerio', 'FS'],
    href: 'https://github.com/stevensalib05/Disc-Bot',
  },
  {
    name: 'Western Seat Sonar',
    points: [
      'Built a browser-based seat detection system using WebRTC and JavaScript, leveraging camera input to detect seat occupancy in real time within the browser across different seating scenarios.',
      'Implemented pixel-level collision detection to classify seat usage, updating system state all analyzed frames.',
      'Tested performance across 100+ recorded scenarios, tuning collision thresholds to reduce false positives.',
      'Collaborated in a team of 3 to deliver a working prototype, earning 2nd place out of 20 teams in a student-hosted hackathon.',
    ],
    note: 'This project is all over the place in the sense where it was a Stupid Hackathon, so the entire point was to make something stupid. Not only did we do something with a useless purpose, but we also tried to make the code look as horrible as possible by putting it all in one file!',
    stack: ['JavaScript', 'HTML/CSS', 'WebRTC'],
    href: 'https://github.com/stevensalib05/consent-driven-development',
  },
  {
    name: 'Wallet Watcher',
    points: [
      'Built a Full Stack web application with my tech stack being React as my frontend and Spring Boot as my backend, implementing O2Auth as a login mechanism.',
      "Utilized PostgreSQL as the primary database while utilizing RESTful APIs to store sensitive data such as user's expenses, income, financial goals, etc.",
    ],
    note: 'This project served one singular purpose of trying out a new framework that I never used prior, that being Spring Boot. This was meant to push me out of my comfort zone and try out something new!',
    stack: ['TypeScript', 'HTML5/CSS', 'React', 'Spring Boot', 'PostgreSQL'],
    href: 'https://github.com/stevensalib05/WalletWatcher',
  },
]

const contacts = [
  { label: 'Email', value: 'stevensalib2005@gmail.com', href: 'mailto:stevensalib2005@gmail.com' },
  { label: 'Phone', value: '(226)-246-9117', href: 'tel:+12262469117' },
  { label: 'GitHub', value: 'github.com/stevensalib05', href: 'https://github.com/stevensalib05', external: true },
]

function ChipList({ items, label }: { items: string[]; label: string }) {
  return (
    <ul className="chip-list" aria-label={label}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <Navbar />

        <section
          className="hero-section"
          id="home"
          style={{ backgroundImage: `url(${gradPhoto})` }}
        >
          <div className="hero-inner">
            <h1>Steven Salib</h1>
            <p className="hero-role">Aspiring Software Engineer · Interested in Full-Stack Development</p>
            <p className="hero-copy">
              Started to code to gather stats all in one place, stayed in it because of the passion.
            </p>
            <div className="hero-actions">
              <a className="primary-action" href="#projects">
                See projects
              </a>
              <a className="secondary-action" href="mailto:stevensalib2005@gmail.com">
                Contact me
              </a>
            </div>
          </div>
        </section>

        <main id="content" className="flow">
          <FlowLine />

          <Section
            id="about"
            tone="base"
            kicker="About me"
            title="In it for the long run!"
            lede="A short story of who I am and how I got here, from a hobby on Codecademy to pursuing software engineering full time."
          >
            <div className="cell-grid cell-grid-4">
              {story.map((step, index) => (
                <div key={step.title} className="cell">
                  <Reveal delay={index * 0.08}>
                    <span className="cell-index">{pad(index)}</span>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </Reveal>
                </div>
              ))}
            </div>

            <Reveal className="about-now">
              <span className="section-kicker">Right now</span>
              <p>
                My main interests as of now are mainly full-stack development since that's what I'm mostly
                familiar with. However, I am more than happy and willing to expand my horizons and learn new
                things, since the modern world requires us to adapt and keep up!
              </p>
            </Reveal>
          </Section>

          <Section
            id="experience"
            tone="raised"
            kicker="Experience"
            title="Experience in industry so far."
          >
            <div className="cell-grid">
              {experience.map((role, index) => (
                <article key={role.title} className="cell role">
                  <Reveal className="role-meta" delay={0.05}>
                    <span className="cell-index">{pad(index)}</span>
                    <span className="role-period">{role.period}</span>
                    <span className="role-org">{role.org}</span>
                  </Reveal>
                  <Reveal className="role-body" delay={0.12}>
                    <h3>{role.title}</h3>
                    <ul className="point-list">
                      {role.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <ChipList items={role.stack} label={`${role.title} stack`} />
                  </Reveal>
                </article>
              ))}
            </div>
          </Section>

          <Section
            id="projects"
            tone="base"
            kicker="Projects"
            title="My trial & error experiments come to life."
            lede="Hackathon prototypes, a bot that started it all, and a few frameworks I pushed myself into."
          >
            <div className="cell-grid cell-grid-2">
              {projects.map((project, index) => (
                <a
                  key={project.name}
                  className="cell project-card"
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Reveal className="project-inner" delay={(index % 2) * 0.08}>
                    <div className="project-top">
                      <span className="cell-index">{pad(index)}</span>
                      <span className="project-arrow" aria-hidden="true">↗</span>
                    </div>
                    <h3>{project.name}</h3>
                    <ul className="point-list">
                      {project.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    {project.note && <p className="project-note">{project.note}</p>}
                    <ChipList items={project.stack} label={`${project.name} stack`} />
                  </Reveal>
                </a>
              ))}

              <div id="github" className="cell github-cta">
                <Reveal className="github-inner">
                  <div>
                    <span className="github-kicker">GitHub</span>
                    <h3>Want to see more?</h3>
                    <p>
                      Everything I build (hackathon prototypes, experiments, and works in progress) lives on
                      my GitHub. Feel free to poke around!
                    </p>
                  </div>
                  <a
                    className="dark-action"
                    href="https://github.com/stevensalib05"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Visit my GitHub →
                  </a>
                </Reveal>
              </div>
            </div>
          </Section>

          <Section
            id="contact"
            tone="raised"
            kicker="Contact"
            title="Reach out if you want to build something together."
          >
            <div className="cell-grid cell-grid-3">
              {contacts.map((contact, index) => (
                <a
                  key={contact.label}
                  className="cell contact-cell"
                  href={contact.href}
                  {...(contact.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  <Reveal delay={index * 0.08}>
                    <span className="cell-index">{contact.label}</span>
                    <span className="contact-value">{contact.value}</span>
                    <span className="contact-arrow" aria-hidden="true">→</span>
                  </Reveal>
                </a>
              ))}
            </div>
          </Section>
        </main>

        <footer className="site-footer">
          <div className="container">
            <span>© {new Date().getFullYear()} Steven Salib</span>
            <a href="#home">Back to top ↑</a>
          </div>
        </footer>
      </div>
    </MotionConfig>
  )
}

export default App
