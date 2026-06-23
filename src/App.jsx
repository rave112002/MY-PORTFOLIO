import { useEffect, useState } from 'react'
import { profile, summary, stats, skills, experience, education } from './data'
import portrait from './assets/STUD2673.JPG'

const nav = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Work' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <a href="#top" className="nav__brand">
        <span className="nav__mark">JR</span>
        <span className="nav__name">Bayatan</span>
      </a>
      <nav className={`nav__links ${open ? 'is-open' : ''}`}>
        {nav.map((n) => (
          <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)}>
            {n.label}
          </a>
        ))}
        <a className="nav__cta" href={`mailto:${profile.email}`}>
          Get in touch
        </a>
      </nav>
      <button
        className="nav__toggle"
        aria-label="Toggle menu"
        onClick={() => setOpen((o) => !o)}
      >
        <span /><span /><span />
      </button>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__grid">
        <div className="hero__inner">
          <p className="hero__eyebrow">
            <span className="dot" /> Available for new opportunities
          </p>
          <h1 className="hero__title">
            {profile.name}
          </h1>
          <p className="hero__role">{profile.role}</p>
          <p className="hero__tagline">{profile.tagline}</p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#work">
              View my work
            </a>
            <a className="btn btn--ghost" href={`mailto:${profile.email}`}>
              Contact me
            </a>
          </div>
          <div className="hero__socials">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <span className="hero__loc">{profile.location}</span>
          </div>
        </div>
        <div className="hero__portrait">
          <div className="hero__portrait-frame">
            <img src={portrait} alt={profile.name} loading="eager" />
          </div>
          <span className="hero__portrait-tag">{profile.role}</span>
        </div>
      </div>
      <div className="hero__stats">
        {stats.map((s) => (
          <div key={s.label} className="stat">
            <span className="stat__value">{s.value}</span>
            <span className="stat__label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function SectionTitle({ index, title, kicker }) {
  return (
    <div className="section__head" data-reveal>
      <span className="section__index">{index}</span>
      <div>
        <h2 className="section__title">{title}</h2>
        {kicker && <p className="section__kicker">{kicker}</p>}
      </div>
    </div>
  )
}

function About() {
  return (
    <section id="about" className="section">
      <SectionTitle index="01" title="About" kicker="Who I am" />
      <div className="about" data-reveal>
        <p className="about__lead">{summary}</p>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="section">
      <SectionTitle index="02" title="Skills & Tools" kicker="What I work with" />
      <div className="skills">
        {skills.map((s) => (
          <div key={s.group} className="skills__card" data-reveal>
            <h3 className="skills__group">{s.group}</h3>
            <ul className="skills__list">
              {s.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

function Work() {
  return (
    <section id="work" className="section">
      <SectionTitle index="03" title="Experience" kicker="Where I've worked" />
      <div className="timeline">
        {experience.map((job) => (
          <article key={job.company} className="job" data-reveal>
            <div className="job__meta">
              <span className="job__period">{job.period}</span>
              <span className="job__location">{job.location}</span>
            </div>
            <div className="job__body">
              <h3 className="job__company">{job.company}</h3>
              <p className="job__role">{job.role}</p>
              <ul className="job__points">
                {job.points.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Education() {
  return (
    <section id="education" className="section">
      <SectionTitle index="04" title="Education" />
      <div className="edu">
        {education.map((e) => (
          <div key={e.school} className="edu__item" data-reveal>
            <div className="edu__period">{e.period}</div>
            <div>
              <h3 className="edu__school">{e.school}</h3>
              <p className="edu__program">{e.program}</p>
              <p className="edu__location">{e.location}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="section section--contact">
      <SectionTitle index="05" title="Let's build something" kicker="Get in touch" />
      <div className="contact" data-reveal>
        <p className="contact__lead">
          Open to full-stack and frontend roles, freelance projects, and
          collaboration. The fastest way to reach me is email.
        </p>
        <a className="contact__email" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <div className="contact__links">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <span className="footer__built">Built with React + Vite</span>
    </footer>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Work />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
