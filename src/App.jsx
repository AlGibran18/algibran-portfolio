import { useEffect, useState } from 'react';
import { ArrowDown, ArrowDownRight, ArrowUpRight, Code2, Github, GraduationCap, Linkedin, Menu, Sparkles, Users, X } from 'lucide-react';
import { experiences, navigation, profile, projects, skillGroups } from './data/portfolio.js';

function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => { document.body.classList.toggle('menu-open', open); return () => document.body.classList.remove('menu-open'); }, [open]);
  return <header className="site-header" id="top">
    <a className="brand" href="#top" onClick={() => setOpen(false)}>FG<span>.</span></a>
    <div className="header-meta"><span>PERSONAL PORTFOLIO</span><span>2026 / INDONESIA</span></div>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
    <nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">{navigation.map((item, i) => <a key={item.href} href={item.href} onClick={() => setOpen(false)}><small>0{i + 1}</small>{item.label}</a>)}</nav>
  </header>;
}

function SectionIntro({ number, eyebrow, title, description }) {
  return <div className="section-intro reveal"><div className="section-index"><span>{number}</span><i />{eyebrow}</div><div className="section-intro-main"><h2>{title}</h2><p>{description}</p></div></div>;
}

function Hero() {
  return <section className="hero">
    <div className="hero-topline"><span>INFORMATICS ENGINEERING · CLASS OF 2024</span><span className="availability"><i />{profile.availability}</span></div>
    <div className="hero-content"><div className="hero-copy reveal">
      <p className="eyebrow">HELLO, I'M <b>{profile.shortName.toUpperCase()}</b></p>
      <h1>Building<br />digital <em>experiences</em><br />with purpose<span>.</span></h1>
      <div className="hero-bottom"><p>{profile.introduction}</p><a className="text-link" href="#work">EXPLORE MY WORK <ArrowDownRight size={16} /></a></div>
    </div>
    <div className="hero-art reveal"><span className="art-coordinate">07° 57' S / 112° 37' E</span><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-cross" /><div className="art-monogram">F<span>G</span></div><div className="art-caption">DESIGN　 DEVELOP　 ITERATE</div><div className="art-stamp"><Sparkles size={15} /> BUILT WITH CURIOSITY</div></div></div>
    <div className="hero-footer"><span>FRONTEND DEVELOPMENT / UI ENGINEERING</span><a href="#about">SCROLL TO EXPLORE <ArrowDown size={14} /></a><span>01 — 04</span></div>
  </section>;
}

function About() {
  return <section className="section" id="about"><SectionIntro number="01" eyebrow="A LITTLE ABOUT ME" title={<>Curious by nature.<br /><span>Intentional by design.</span></>} description="A little context about the person behind the pixels and code." />
    <div className="about-layout"><div className="about-mark reveal"><span>FG</span><small>LEARN / BUILD / GROW</small><label>INFORMATICS<br />ENGINEERING</label></div><div className="about-copy reveal"><p className="about-lead">{profile.about}</p><p>I enjoy learning by building: understanding a problem, exploring possible solutions, and refining the result through iteration. My projects also give me opportunities to work with data, backend services, and applied AI.</p><div className="about-details"><div><small>EDUCATION</small><b>Universitas Brawijaya</b><span>Informatics Engineering</span></div><div><small>BASED IN</small><b>{profile.location}</b><span>Open to remote collaboration</span></div></div><a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">MORE ABOUT ME ON LINKEDIN <ArrowUpRight size={15} /></a></div></div>
  </section>;
}

function Experience() {
  return <section className="section" id="experience"><SectionIntro number="02" eyebrow="THE JOURNEY SO FAR" title={<>Learning beyond<br /><span>the classroom.</span></>} description="Education and collaborative experiences that continue to shape how I approach my work." />
    <div className="experience-list">{experiences.map((item, i) => <article className="experience-item reveal" key={item.number}><span className="experience-number">{item.number}</span><div className="experience-symbol">{i === 0 ? <GraduationCap /> : <Users />}</div><div><small className="period">{item.period}</small><h3>{item.title}</h3><b>{item.organization}</b><p>{item.description}</p></div><span className="experience-type">{item.type}</span></article>)}</div>
  </section>;
}

function Stack() {
  return <section className="section stack-section" id="stack"><SectionIntro number="03" eyebrow="TOOLS OF THE TRADE" title={<>The stack behind<br /><span>the ideas.</span></>} description="Technologies and practices I have worked with across coursework and personal projects." />
    <div className="stack-grid">{skillGroups.map((group, i) => <article className="stack-card reveal" key={group.label}><div className="stack-card-top"><span>0{i + 1}</span><Code2 /></div><h3>{group.label}</h3><p>{group.description}</p><div className="skill-list">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div></article>)}</div>
  </section>;
}

function ProjectCard({ project }) {
  return <article className="project-card reveal"><div className={'project-visual ' + project.visual}><div className="project-visual-top"><span>{project.category}</span><span>{project.number} / 04</span></div><div className="project-artwork"><div className="art-shape" /><strong>{project.visual === 'machineguard' ? 'MG' : project.visual === 'airquality' ? 'PM2.5' : project.visual === 'countvision' ? 'CV' : 'SG'}</strong><span>{project.visual === 'machineguard' ? 'PREDICTIVE MAINTENANCE' : project.visual === 'airquality' ? 'FORECAST / +03H' : project.visual === 'countvision' ? 'OBJECT DETECTION' : 'PEATLAND FIRE RESPONSE'}</span></div><small className="project-status">{project.status}</small></div><div className="project-info"><div className="project-heading"><small>{project.number}</small><div><h3>{project.title}</h3><p>{project.description}</p></div></div><div className="project-details"><p>{project.focus}</p><div className="project-tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div><a className="project-link" href={project.href} target="_blank" rel="noreferrer">VIEW PROJECT <ArrowUpRight size={16} /></a></div></div></article>;
}

function Work() {
  return <section className="section" id="work"><SectionIntro number="04" eyebrow="SELECTED PROJECTS" title={<>Ideas turned<br /><span>into working things.</span></>} description="A selection of academic and personal projects across frontend, software, data, and AI." /><div className="projects-list">{projects.map(project => <ProjectCard key={project.number} project={project} />)}</div></section>;
}

function Contact() {
  return <section className="contact-section" id="contact"><div className="contact-topline"><span>HAVE A PROJECT IN MIND?</span><span>LET'S MAKE IT HAPPEN</span></div><div className="contact-main"><p className="eyebrow">THE NEXT CHAPTER STARTS WITH A CONVERSATION</p><h2>Let's build<br /><em>something good.</em></h2><p className="contact-description">I am open to internship opportunities, collaborations, and conversations about building useful digital products.</p><div className="contact-actions"><a className="contact-button" href={profile.linkedin} target="_blank" rel="noreferrer">CONNECT ON LINKEDIN <ArrowUpRight size={16} /></a><a className="social-link" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a><a className="social-link" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a></div></div><div className="contact-decoration">FG.</div></section>;
}

function Footer() {
  return <footer className="site-footer"><a className="footer-name" href="#top">{profile.shortName}<sup>®</sup></a><div className="footer-bottom"><span>FRONTEND / SOFTWARE / CURIOSITY</span><span>DESIGNED & BUILT BY {profile.name.toUpperCase()}</span><span>© {new Date().getFullYear()}</span></div></footer>;
}

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return <div className="site-shell"><Header /><main><Hero /><div className="ticker"><div className="ticker-track">{Array.from({ length: 2 }).map((_, i) => <div className="ticker-group" key={i}>FRONTEND DEVELOPMENT　✳　UI ENGINEERING　✳　SOFTWARE DEVELOPMENT　✳　CONTINUOUS LEARNING　✳</div>)}</div></div><About /><Experience /><Stack /><Work /><Contact /></main><Footer /></div>;
}
