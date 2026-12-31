import { useEffect, useState } from 'react'
import { PyramidMark } from '../pyramid/PyramidMark'
import './Navbar.css'

const links = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export function Navbar() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setSolid(window.scrollY > 24)

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const passed = links.filter(
        ({ id }) =>
          (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <
          window.innerHeight * 0.4,
      )
      setActive((atBottom ? links.at(-1) : passed.at(-1))?.id ?? '')
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <header className={`navbar${solid || open ? ' is-solid' : ''}`}>
      <div className="container navbar-inner">
        <a className="navbar-brand" href="#home" onClick={() => setOpen(false)}>
          <PyramidMark />
          Steven Salib
        </a>

        <button
          type="button"
          className="navbar-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>

        <nav id="primary-nav" className={open ? 'is-open' : undefined} aria-label="Primary">
          <ul>
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={active === link.id ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
