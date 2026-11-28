import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, BookOpen, Check, ChevronLeft, ChevronRight, ExternalLink, Github, GraduationCap, Instagram, Mail, Menu, MoveUpRight, Sparkles, X } from 'lucide-react'
import { contributions, links, projects, skillGroups } from './data.js'

const ease = [0.22, 1, 0.36, 1]

function Reveal({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion()
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.14 }} transition={{ duration: reduce ? 0 : 0.75, delay, ease }}>{children}</motion.div>
}

function Cursor() {
  const cursor = useRef(null)
  const [label, setLabel] = useState('')
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced || !cursor.current) return
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, raf
    const move = e => { tx = e.clientX; ty = e.clientY }
    const tick = () => {
      x += (tx - x) * .16; y += (ty - y) * .16
      if (cursor.current) cursor.current.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`
      raf = requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', move, { passive: true }); tick()
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(raf) }
  }, [])
  useEffect(() => {
    const onOver = e => setLabel(e.target.closest('[data-cursor]')?.dataset.cursor || '')
    document.addEventListener('pointerover', onOver)
    return () => document.removeEventListener('pointerover', onOver)
  }, [])
  return <div ref={cursor} className={`custom-cursor ${label ? 'is-active' : ''}`} aria-hidden="true"><span>{label || '✳'}</span></div>
}

function Nav() {
  const [open, setOpen] = useState(false)
  const items = [['About', '#about'], ['Projects', '#projects'], ['Open source', '#open-source'], ['Contact', '#contact']]
  return <header className="site-nav">
    <a className="wordmark" href="#top" aria-label="Dhruv Kashiv, home"><span className="mark">dk.</span><span className="wordmark-text">Dhruv Kashiv <i>— Portfolio</i></span></a>
    <nav className={open ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
      {items.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      <a className="nav-contact" href={links.email}>Let’s talk <ArrowUpRight size={14} /></a>
    </nav>
    <button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
  </header>
}

function SectionHeading({ eyebrow, title, children, index }) {
  return <div className="section-heading"><div className="section-kicker"><span>{index}</span><span className="eyebrow">{eyebrow}</span></div><div><h2>{title}</h2>{children && <p className="section-deck">{children}</p>}</div></div>
}

function Hero() {
  const roles = ['BTech CSE Student', 'Content Creator', 'Video Editor', 'Frontend Developer']
  return <section className="hero" id="top" aria-labelledby="hero-title">
    <div className="hero-topline"><span><span className="status-dot" /> OPEN TO LEARNING & COLLABORATION</span><span>PUNE, INDIA · 2026—27</span></div>
    <div className="hero-main">
      <div className="hero-copy">
        <p className="eyebrow hero-intro">BTECH CSE STUDENT <span>·</span> CONTENT CREATOR</p>
        <h1 id="hero-title">Building things.<br />Learning <em>constantly.</em><br />Creating with purpose.</h1>
        <p className="hero-description">I’m Dhruv Kashiv, pursuing BTech CSE at Newton School of Technology. I create content and edit videos alongside exploring frontend development, AI-powered products, open source and creative technology.</p>
        <div className="role-strip" aria-label="Roles"><span className="role-live" aria-hidden="true" />{roles.map((role, i) => <span className="role-item" key={role}>{role}{i !== roles.length - 1 && <b>·</b>}</span>)}</div>
        <div className="hero-actions"><a className="button button-dark" href="#projects">Explore my work <ArrowDownRight size={16} /></a><a className="text-link" href={links.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a><a className="text-link" href={links.email}>Contact me <ArrowUpRight size={15} /></a></div>
      </div>
      <div className="hero-art" aria-label="Decorative botanical portrait placeholder">
        <div className="portrait-frame">
          <div className="portrait-grid" />
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="portrait-monogram">D<span>K</span></div>
          <svg className="leaf-drawing" viewBox="0 0 390 440" aria-hidden="true"><path d="M192 455C184 336 181 207 223 35M197 343c-55-55-105-63-133-53 20 44 62 72 133 81m-21-132c42-70 96-96 134-92-12 49-57 89-132 117m-5-47c-34-47-70-65-101-66 3 37 39 73 101 94m22-78c18-44 48-69 75-79 6 33-23 68-77 98" /></svg>
          <div className="portrait-note">A PLACE FOR<br />THE PORTRAIT</div>
          <div className="hero-image-caption"><span>PERSONAL PROFILE</span><span>01 / 04</span></div>
        </div>
        <span className="hero-side-note">A little code, a little curiosity, a lot to learn.</span>
      </div>
    </div>
    <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
    <div className="hero-watermark absolute pointer-events-none" aria-hidden="true">DK</div>
  </section>
}

function About() {
  return <section id="about" className="section about-section">
    <SectionHeading index="01" eyebrow="A little about me" title={<>Curiosity, with<br /><em>a place to go.</em></>} />
    <Reveal className="about-body"><div className="about-mark"><Sparkles size={19} /><span>01—04<br />ABOUT</span></div><div className="about-text">
      <p className="lead-paragraph">I’m pursuing a BTech in Computer Science and Engineering at Newton School of Technology, ADYPU Pune, during the 2026–27 academic year. Alongside my studies, I’m a content creator and video editor who enjoys shaping ideas into clear, engaging stories. I’m exploring frontend development, AI applications, research and open source through projects, teamwork and hackathons. I’m looking to build experience through software engineering internships while growing as a thoughtful technologist and creator.</p>
      <div className="about-foot"><span>WHAT I’M EXPLORING</span><div><span>Frontend</span><span>AI applications</span><span>Open source</span><span>Content creation</span><span>Video editing</span></div></div>
    </div></Reveal>
    <Reveal className="creator-note"><div className="creator-index"><span>CREATIVE PRACTICE</span><span>02 / 04</span></div><div className="creator-copy"><span className="eyebrow">BEYOND THE CODE</span><h3>Stories, in <em>motion.</em></h3><p>Content creation gives me a creative lane alongside CSE. Through video editing, I explore pacing, visuals and story—and how a clear idea can connect with people.</p><div className="creator-tags"><span>CONTENT CREATION</span><span>VIDEO EDITING</span><span>VISUAL STORYTELLING</span></div></div><div className="creator-social">{links.instagram ? <a href={links.instagram} target="_blank" rel="noreferrer"><Instagram size={16} /> FIND ME ON INSTAGRAM <ArrowUpRight size={14} /></a> : <span><Instagram size={16} /> INSTAGRAM PROFILE</span>}</div></Reveal>
  </section>
}

function Skills() {
  return <section className="section skills-section" id="skills">
    <SectionHeading index="02" eyebrow="Tools in progress" title={<>Learning by<br /><em>making.</em></>}><span>Skills I’m developing through real project and open-source work. Follow each one to its supporting work.</span></SectionHeading>
    <div className="skills-layout"><div className="skills-aside"><span className="eyebrow">A PRACTICE, NOT A SCORE</span><p>Each link opens a project or contribution where I’ve put that skill to use.</p><div className="skill-aside-seal"><span>IN<br />PRACTICE</span><ArrowDownRight size={18} /></div></div>
      <div className="skill-groups">{skillGroups.map((group, i) => <Reveal className="skill-group" key={group.title} delay={i * .06}><div className="skill-group-title"><span>0{i + 1}</span><h3>{group.title}</h3></div><div className="skill-list">{group.items.map(([name, url]) => <a href={url} target="_blank" rel="noreferrer" key={name} data-cursor="OPEN"><span>{name}</span><ArrowUpRight size={14} /></a>)}</div></Reveal>)}</div>
    </div>
  </section>
}

function ProjectArtwork({ type, number }) {
  return <div className={`project-art art-${type}`} aria-hidden="true">
    {type === 'lens' && <><div className="lens-glow" /><div className="lens-ring ring-a" /><div className="lens-ring ring-b" /><div className="lens-glass"><span>TRU<br />LENS</span></div><span className="art-corner">IMAGE / ANALYSIS</span><span className="art-coordinate">01</span></>}
    {type === 'hostelur' && <><div className="hostel-window"><div className="window-top"><span /><span /><span /></div><div className="window-label">HOSTLUR / RESIDENT DASHBOARD</div><div className="window-title">A better way<br />to feel at home.</div><div className="window-row"><span>OPEN REQUESTS</span><strong>04</strong></div><div className="window-pill">● Complaint submitted</div></div><div className="art-stem stem-a" /><div className="art-stem stem-b" /></>}
    {type === 'urban' && <><div className="map-grid" /><svg className="map-route" viewBox="0 0 600 320"><path d="M44 220C143 215 108 86 225 118s116 148 217 102 88-113 137-151" /><path className="route-secondary" d="M26 86c95 20 120 76 194 54s152-112 236-52 65 91 140 93" /></svg><div className="map-pin pin-one">01</div><div className="map-pin pin-two">02</div><div className="map-panel"><span>URBAN INTELLIGENCE / PUNE</span><strong>City Sense<br />Stream</strong><i>RESEARCH · FRONTEND</i></div><div className="map-orb" /></>}
    <span className="project-art-index">{number} / SELECTED</span>
  </div>
}

function Projects() {
  const rail = useRef(null)
  const drag = useRef(null)
  const scroll = dir => rail.current?.scrollBy({ left: dir * Math.min(rail.current.clientWidth * .84, 780), behavior: 'smooth' })
  const startDrag = e => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('a,button,summary,select')) return
    drag.current = { x: e.clientX, left: rail.current.scrollLeft, moved: false }
  }
  const moveDrag = e => {
    if (!drag.current) return
    const delta = e.clientX - drag.current.x
    if (Math.abs(delta) > 4) drag.current.moved = true
    if (drag.current.moved) { rail.current.scrollLeft = drag.current.left - delta; e.preventDefault() }
  }
  const endDrag = () => { if (drag.current) window.setTimeout(() => { drag.current = null }, 0) }
  const suppressClick = e => { if (drag.current?.moved) { e.preventDefault(); e.stopPropagation(); drag.current = null } }
  return <section className="section projects-section" id="projects">
    <SectionHeading index="03" eyebrow="Selected work" title={<>Made with<br /><em>intention.</em></>}><span>Team projects and experiments that taught me something along the way.</span></SectionHeading>
    <div className="rail-controls"><span className="eyebrow">THREE PROJECTS <span className="sage-dot">●</span> DRAG OR USE ARROWS</span><div><button onClick={() => scroll(-1)} aria-label="Scroll projects left"><ChevronLeft /></button><button onClick={() => scroll(1)} aria-label="Scroll projects right"><ChevronRight /></button></div></div>
    <div className="project-rail" ref={rail} tabIndex="0" aria-label="Featured projects carousel" data-cursor="DRAG" onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerLeave={endDrag} onClickCapture={suppressClick}>
      {projects.map(project => <article className="project-card" key={project.number}>
        <ProjectArtwork type={project.art} number={project.number} />
        <div className="project-card-content"><div className="project-category"><span>{project.number}</span>{project.kind}</div><h3>{project.name}</h3><p className="project-summary">{project.summary}</p>
          <details className="project-details"><summary>Read project details <ArrowDownRight size={14} /></summary><div><h4>The problem</h4><p>{project.problem}</p><h4>Approach</h4><p>{project.approach}</p><h4>My part</h4><p>{project.role}</p></div></details>
          <div className="stack-list">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div>
          <div className="project-actions"><a href={project.repo} target="_blank" rel="noreferrer">View repository <ArrowUpRight size={14} /></a>{project.live && <a href={project.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={14} /></a>}</div>
        </div>
      </article>)}
    </div>
    <div className="rail-bottom"><span>01—03</span><span className="rail-track"><i /></span><span>USE TRACKPAD OR SHIFT + SCROLL</span></div>
  </section>
}

function OpenSource() {
  const [filter, setFilter] = useState('All')
  const visible = filter === 'All' ? contributions : contributions.filter(c => c.category === filter)
  return <section className="section open-source-section" id="open-source">
    <SectionHeading index="04" eyebrow="S&AI open source" title={<>Small checks.<br /><em>Shared standards.</em></>}><span>Contributions to the S&AI-Projects public-apis repository. Ten submitted pull requests, each tied to a task and a specific maintenance problem.</span></SectionHeading>
    <div className="oss-feature"><div className="oss-stat"><strong>10</strong><span>OPEN-SOURCE<br />PULL REQUESTS<br />SUBMITTED</span><div className="oss-stat-icon"><ArrowDownRight /></div></div><div className="oss-context"><div className="repo-label"><Github size={16} /><span>S&AI-PROJECTS / PUBLIC-APIS</span><a href="https://github.com/S-AI-Projects/public-apis" target="_blank" rel="noreferrer">Visit repository <ArrowUpRight size={13} /></a></div><p>Practical maintenance work across categories: parsing, validation, offline fixtures, failure handling and repeatable checks.</p><div className="status-note"><span className="status-dot" /> GitHub checked 28 Nov 2026 · all ten are currently open, not merged.</div></div></div>
    <div className="contribution-toolbar"><span className="eyebrow">TASK REGISTER <b>R02-T041 — R02-T050</b></span><label className="filter-label">Filter by category <select value={filter} onChange={e => setFilter(e.target.value)}><option>All</option>{contributions.map(c => <option key={c.task}>{c.category}</option>)}</select></label></div>
    <div className="contribution-list">{visible.map((item, i) => <Reveal className="contribution-card" key={item.task} delay={i % 3 * .035}><div className="contribution-id"><span>{item.task}</span><span>/{String(item.pr).padStart(2, '0')}</span></div><div className="contribution-main"><div className="contribution-title"><span>{item.category}</span><span className="pr-state"><i /> Open</span></div><p>{item.detail}</p><div className="rationale"><span>WHY IT MATTERS</span><p>{item.rationale}</p></div></div><a className="pr-link" href={item.url} target="_blank" rel="noreferrer" aria-label={`View pull request ${item.pr}, ${item.category}`}><span>PR #{item.pr}</span><ArrowUpRight size={16} /></a></Reveal>)}</div>
    <p className="oss-footnote">Statuses reflect GitHub at the time this portfolio was prepared. The linked pull request is the source of truth for any later change.</p>
  </section>
}

function CertificateModal({ onClose }) {
  const closeButton = useRef(null)
  useEffect(() => {
    const previous = document.activeElement
    closeButton.current?.focus()
    const close = e => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab') {
        const nodes = [...document.querySelectorAll('.certificate-modal a[href], .certificate-modal button:not([disabled])')]
        if (!nodes.length) return
        if (e.shiftKey && document.activeElement === nodes[0]) { e.preventDefault(); nodes.at(-1).focus() }
        else if (!e.shiftKey && document.activeElement === nodes.at(-1)) { e.preventDefault(); nodes[0].focus() }
      }
    }
    window.addEventListener('keydown', close)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', close); document.body.style.overflow = ''; previous?.focus?.() }
  }, [onClose])
  return <div className="modal-backdrop" role="presentation" onClick={onClose}><div className="certificate-modal" role="dialog" aria-modal="true" aria-labelledby="cert-title" onClick={e => e.stopPropagation()}><button ref={closeButton} className="modal-close" onClick={onClose} aria-label="Close certificate"><X /></button><div className="certificate-view"><span className="eyebrow" id="cert-title">HACKTOBERFEST 2026 · CERTIFICATE OF ACHIEVEMENT</span><a href="/assets/hacktoberfest-2026-certificate.png" target="_blank" rel="noreferrer" aria-label="Open full size Hacktoberfest certificate"><img src="/assets/hacktoberfest-2026-certificate.png" alt="Hacktoberfest 2026 Certificate of Achievement recognizing Dhruv Kashiv as a participant, dated October 24–25, 2026." /></a><p>Original certificate · click the image to open it at full size</p></div></div></div>
}

function Achievements() {
  const [showCertificate, setShowCertificate] = useState(false)
  return <section className="section education-section" id="education">
    <SectionHeading index="05" eyebrow="Education & milestones" title={<>Learning in<br /><em>good company.</em></>} />
    <div className="edu-layout"><div className="education-card"><div className="edu-icon"><GraduationCap /></div><span className="eyebrow">2026—27 · FIRST YEAR</span><h3>Newton School<br />of Technology</h3><p>BTech Computer Science &amp; Engineering<br />ADYPU Pune</p><div className="edu-footer"><span>EXPECTED GRADUATION</span><strong>2030</strong></div></div>
      <div className="timeline"><div className="timeline-heading"><span className="eyebrow">MILESTONES</span><span>PARTICIPATION & CONTRIBUTION</span></div>
        <article className="timeline-item"><div className="timeline-marker"><Sparkles size={16} /></div><div className="timeline-date">24—25 OCT<br />2026</div><div className="timeline-copy"><span className="eyebrow">HACKTOBERFEST · MLH + DEV</span><h3>Open-source participant</h3><p>Contributed across ten S&AI public-apis pull requests during Hacktoberfest.</p><button className="timeline-link" onClick={() => setShowCertificate(true)}>View certificate <ArrowUpRight size={14} /></button></div></article>
        <article className="timeline-item"><div className="timeline-marker"><BookOpen size={16} /></div><div className="timeline-date">SEP<br />2026</div><div className="timeline-copy"><span className="eyebrow">SMART INDIA HACKATHON</span><h3>UrbanPulse AI</h3><p>Participated in the team project through research and frontend development.</p><a className="timeline-link" href="https://github.com/nitishsingllla-ai/urbanpulse-ai" target="_blank" rel="noreferrer">See project proof <ArrowUpRight size={14} /></a></div></article>
        <article className="timeline-item"><div className="timeline-marker"><Github size={16} /></div><div className="timeline-date">10 PULL<br />REQUESTS</div><div className="timeline-copy"><span className="eyebrow">S&AI OPEN SOURCE</span><h3>Maintenance contributions</h3><p>Task-linked Python tooling and validation work, with each submission available for review.</p><a className="timeline-link" href="#open-source">Explore contributions <ArrowUpRight size={14} /></a></div></article>
      </div></div>
    {showCertificate && <CertificateModal onClose={() => setShowCertificate(false)} />}
  </section>
}

function Contact() {
  return <section className="contact-section" id="contact"><div className="contact-grain absolute pointer-events-none" aria-hidden="true" /><div className="contact-top"><span className="eyebrow">06 / KEEP IN TOUCH</span><span>ALWAYS LEARNING. ALWAYS BUILDING.</span></div><div className="contact-main"><p className="eyebrow">HAVE A GOOD THING IN MIND?</p><h2>Let’s make<br /><em>something matter.</em></h2><a className="contact-email" href={links.email}>dhruvkashiv2401@gmail.com <ArrowUpRight /></a></div><div className="contact-bottom"><div className="social-links"><a href={links.github} target="_blank" rel="noreferrer"><Github size={15} /> GitHub <ArrowUpRight size={13} /></a><a href={links.linkedin} target="_blank" rel="noreferrer"><MoveUpRight size={15} /> LinkedIn <ArrowUpRight size={13} /></a>{links.instagram && <a href={links.instagram} target="_blank" rel="noreferrer"><Instagram size={15} /> Instagram <ArrowUpRight size={13} /></a>}<a href={links.email}><Mail size={15} /> Email <ArrowUpRight size={13} /></a></div><span>© 2026 · Dhruv Kashiv</span></div><div className="contact-watermark" aria-hidden="true">DK</div></section>
}

export default function App() {
  const reduce = useReducedMotion()
  return <div className={`site-shell ${reduce ? 'reduced' : ''}`}><Cursor /><Nav /><main><Hero /><About /><Skills /><Projects /><OpenSource /><Achievements /><Contact /></main><a className="back-top" href="#top" aria-label="Back to top"><ArrowDown className="back-top-icon" size={16} /></a></div>
}
