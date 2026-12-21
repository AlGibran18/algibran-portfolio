import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Code2, Cpu, Database,
  Github, GraduationCap, Layers3, Linkedin, Mail, Menu, MousePointer2,
  Sparkles, Users, X, ExternalLink
} from 'lucide-react';
import { experiences, navigation, profile, projects, skillGroups } from './data/portfolio.js';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function ReadingProgress() {
  const barRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const range = root.scrollHeight - window.innerHeight;
      const progress = range > 0 ? clamp(window.scrollY / range, 0, 1) : 0;
      if (barRef.current) barRef.current.style.transform = 'scaleX(' + progress + ')';
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return <div className="reading-progress" aria-hidden="true"><span ref={barRef} /></div>;
}

function IntroScreen({ onComplete }) {
  const [text, setText] = useState('Glad you made it here.');
  const [leaving, setLeaving] = useState(false);
  const complete = useRef(false);
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const phrase = 'Glad you made it here.';
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&';
    let frame = 0;
    const started = performance.now();
    const duration = reduced ? 80 : 1250;
    const tick = () => {
      const progress = clamp((performance.now() - started) / duration, 0, 1);
      const revealed = Math.floor(progress * phrase.length);
      setText(phrase.split('').map((char, index) => {
        if (char === ' ' || index < revealed) return char;
        return chars[Math.floor(Math.random() * chars.length)];
      }).join(''));
      if (progress < 1) frame = requestAnimationFrame(tick);
      else {
        setText(phrase);
        window.setTimeout(() => {
          if (complete.current) return;
          complete.current = true;
          setLeaving(true);
          window.setTimeout(onComplete, reduced ? 0 : 650);
        }, reduced ? 0 : 350);
      }
    };
    frame = requestAnimationFrame(tick);
    const fallback = window.setTimeout(() => {
      if (complete.current) return;
      complete.current = true;
      setLeaving(true);
      window.setTimeout(onComplete, 500);
    }, 5000);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(fallback);
    };
  }, [onComplete]);
  const skip = () => {
    if (complete.current) return;
    complete.current = true;
    setLeaving(true);
    window.setTimeout(onComplete, 250);
  };
  return <div className={'intro-screen' + (leaving ? ' is-leaving' : '')} aria-label="Portfolio introduction">
    <div className="intro-mark">AG<span>.</span></div>
    <div className="intro-center"><span className="intro-overline">AL GIBRAN / PORTFOLIO</span><p>{text}</p><span className="intro-progress"><i /></span></div>
    <button type="button" className="intro-skip" onClick={skip}>SKIP INTRO ↗</button>
    <span className="intro-corner">INDONESIA · 2026</span>
  </div>;
}

function Header({ menuOpen, setMenuOpen }) {
  const left = navigation.slice(0, 3);
  const right = navigation.slice(3);
  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = event => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        document.querySelector('.header-menu-button')?.focus();
      }
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen, setMenuOpen]);

  return <header className="header" id="top">
    <nav className="header-nav header-nav-left" aria-label="Primary navigation">
      {left.map(item => <a key={item.href} href={item.href}>{item.label.toLowerCase()}</a>)}
    </nav>
    <a className="header-monogram" href="#top" aria-label="Al Gibran home">AG</a>
    <nav className="header-nav header-nav-right" aria-label="More navigation">
      {right.map(item => <a key={item.href} href={item.href}>{item.label.toLowerCase()}</a>)}
    </nav>
    <button type="button" className="header-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X /> : <Menu />}</button>
    <div className={'mobile-menu' + (menuOpen ? ' is-open' : '')} inert={!menuOpen} aria-hidden={!menuOpen}>
      {navigation.map((item, index) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}><small>0{index + 1}</small>{item.label}</a>)}
    </div>
  </header>;
}

function AdaptiveNavigation() {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState('top');
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const header = document.querySelector('.header');
      setVisible(Boolean(header && header.getBoundingClientRect().bottom <= 0));
      let current = 'top';
      navigation.slice(1).forEach(item => {
        const section = document.querySelector(item.href);
        if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.42) current = item.href.slice(1);
      });
      setActive(current);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);
  useEffect(() => {
    if (!expanded) return;
    const close = event => { if (event.key === 'Escape') setExpanded(false); };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [expanded]);
  return <div className={'adaptive-nav-position' + (visible ? ' is-visible' : '')}>
    <nav className={'adaptive-nav' + (expanded ? ' is-expanded' : '')} aria-label="Floating section navigation">
      <div className="adaptive-nav-links">{navigation.slice(0, 3).map(item => <a key={item.href} href={item.href} className={active === item.href.slice(1) ? 'is-active' : ''} aria-current={active === item.href.slice(1) ? 'location' : undefined} onClick={() => setExpanded(false)}>{item.label}</a>)}</div>
      <button type="button" className="adaptive-nav-toggle" aria-expanded={expanded} onClick={() => setExpanded(!expanded)} aria-label={expanded ? 'Close navigation' : 'Open navigation'}>AG</button>
      <div className="adaptive-nav-links">{navigation.slice(3).map(item => <a key={item.href} href={item.href} className={active === item.href.slice(1) ? 'is-active' : ''} aria-current={active === item.href.slice(1) ? 'location' : undefined} onClick={() => setExpanded(false)}>{item.label}</a>)}</div>
    </nav>
  </div>;
}

function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero-intro"><span>INFORMATICS ENGINEERING<br />STUDENT & BUILDER</span><span>BASED IN INDONESIA<br />{profile.availability.toUpperCase()}</span></div>
    <h1 id="hero-title" className="hero-title"><span className="hero-line"><span>i’m</span><span>Al Gibran</span></span><span className="hero-line"><span>and i</span><span>build</span></span><span className="hero-line"><span>ideas</span><span>that work.</span></span></h1>
    <div className="hero-bottom"><p>I build responsive web experiences with thoughtful interactions, while exploring software engineering and applied AI through hands-on projects.</p><a href="#contact">( LET’S CONNECT <ArrowUpRight size={14} /> )</a></div>
    <div className="hero-art" aria-label="Portrait photograph of Al Gibran">
      <div className="hero-art-glow" /><div className="hero-art-orbit orbit-a" /><div className="hero-art-orbit orbit-b" /><div className="hero-art-orbit orbit-c" />
      <div className="hero-art-cross cross-a" /><div className="hero-art-cross cross-b" />
      <div className="hero-art-photo"><img src="/images/al-gibran-profile.jpg" alt="Portrait of Al Gibran" loading="eager" fetchPriority="high" decoding="async" /></div>
      <div className="hero-art-caption"><span>DESIGN</span><span>DEVELOP</span><span>ITERATE</span></div>
      <div className="hero-art-sticker"><Sparkles size={15} /> BUILT WITH CURIOSITY</div>
      <div className="hero-art-coordinate">07° 57' S / 112° 37' E</div>
    </div>
    <div className="hero-scroll"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /><span>01 — 06</span></div>
  </section>;
}

function ProfileCard() {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const move = event => {
    if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    setTilt({ x: (0.5 - y) * 13, y: (x - 0.5) * 16 });
  };
  const reset = () => setTilt({ x: 0, y: 0 });
  return <div className="profile-card-wrap reveal">
    <div ref={cardRef} className="profile-card" onPointerMove={move} onPointerLeave={reset} style={{ transform: 'rotateX(' + tilt.x + 'deg) rotateY(' + tilt.y + 'deg)' }}>
      <div className="profile-card-noise" /><div className="profile-card-top"><span>PERSONAL PROFILE</span><span>AG / 01</span></div>
      <div className="profile-card-center"><div className="profile-card-orbit" /><div className="profile-card-photo"><img src="/images/al-gibran-profile.jpg" alt="Al Gibran" loading="lazy" decoding="async" /></div><span className="profile-card-coordinate">INFORMATICS / UB</span></div>
      <div className="profile-card-bottom"><div><small>NAME</small><strong>{profile.name}</strong></div><div><small>FOCUS</small><strong>FRONTEND · AI / ML</strong></div><div className="profile-card-stamp">OPEN<br />TO GROW</div></div>
    </div>
    <div className="profile-card-caption"><span>FIG. 01 — A LITTLE INTRODUCTION</span><span>HOVER TO INTERACT ↗</span></div>
  </div>;
}

function SectionHeading({ number, eyebrow, title, description }) {
  return <div className="section-heading reveal"><div className="section-heading-index"><span>{number}</span><i />{eyebrow}</div><div className="section-heading-content"><h2>{title}</h2><p>{description}</p></div></div>;
}

function About() {
  return <section className="about section-grid" id="about">
    <SectionHeading number="01" eyebrow="A LITTLE ABOUT ME" title={<>Curious by nature.<br /><span>Intentional by design.</span></>} description="A little context about the person behind the pixels and code." />
    <div className="about-content"><ProfileCard /><div className="about-copy reveal">
      <p className="about-lead">{profile.about}</p><p>{profile.approach}</p>
      <div className="about-facts"><div><small>EDUCATION</small><strong>{profile.university}</strong><span>{profile.faculty}</span></div><div><small>BASED IN</small><strong>{profile.location}</strong><span>Open to collaboration</span></div></div>
      <div className="about-focus"><span className="about-focus-label">AREAS I’M EXPLORING</span>
        {profile.focus.map((item, index) => <div className="focus-row" key={item}><span>0{index + 1}</span><strong>{item}</strong><ArrowUpRight size={16} /></div>)}
      </div>
      <a className="inline-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">MORE ABOUT ME ON LINKEDIN <ArrowUpRight size={15} /></a>
    </div></div>
  </section>;
}

function Experience() {
  const trackRef = useRef(null);
  const scroll = direction => trackRef.current?.scrollBy({ left: direction * 360, behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  return <section className="experience-section" id="experience">
    <SectionHeading number="02" eyebrow="THE JOURNEY SO FAR" title={<>Beyond<br /><span>the code.</span></>} description="Education, communities, and experiences that continue to shape how I work." />
    <div className="experience-toolbar"><span>SELECTED EXPERIENCES / 02</span><div><button type="button" onClick={() => scroll(-1)} aria-label="Previous experience"><ArrowLeft /></button><button type="button" onClick={() => scroll(1)} aria-label="Next experience"><ArrowRight /></button></div></div>
    <div className="experience-track" ref={trackRef} role="region" aria-label="Education and organizational experience" tabIndex={0}>
      {experiences.map((item, index) => <article className="experience-card" key={item.number}>
        <div className="experience-card-top"><span>{item.eyebrow}</span><span>{item.number} / 0{experiences.length}</span></div>
        <div className="experience-card-icon">{item.icon === 'education' ? <GraduationCap /> : <Users />}</div>
        <div className="experience-card-copy"><small>{item.period}</small><h3>{item.title}</h3><strong>{item.organization}</strong><p>{item.description}</p></div>
        <div className="experience-card-tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        <div className="experience-card-watermark">0{index + 1}</div>
      </article>)}
    </div>
    <p className="experience-hint"><MousePointer2 size={14} /> DRAG OR USE THE ARROWS TO EXPLORE <span>↔</span></p>
  </section>;
}

function TechStack() {
  const [active, setActive] = useState(0);
  const group = skillGroups[active];
  return <section className="tech-section" id="tech-stack">
    <SectionHeading number="03" eyebrow="TOOLS OF THE TRADE" title={<>The stack behind<br /><span>the ideas.</span></>} description="Technologies and practices I have explored across coursework and projects." />
    <div className="tech-layout">
      <div className="tech-tabs" role="group" aria-label="Technology categories">{skillGroups.map((item, index) => <button key={item.label} type="button" aria-pressed={active === index} className={active === index ? 'is-active' : ''} onClick={() => setActive(index)}><span>0{index + 1}</span>{item.label}<ArrowUpRight size={15} /></button>)}</div>
      <div className="tech-panel" key={group.label}><div className="tech-panel-top"><span>SKILL SET / 0{active + 1}</span><Code2 size={18} /></div><h3>{group.label}</h3><p>{group.description}</p><div className="tech-pills">{group.skills.map((skill, index) => <span key={skill} style={{ '--pill-index': index }}>{skill}</span>)}</div><div className="tech-panel-foot"><span>{String(group.skills.length).padStart(2, '0')} TECHNOLOGIES</span><span>LEARNING BY BUILDING ✳</span></div></div>
    </div>
  </section>;
}

function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const previousFocus = document.activeElement;
    const dialog = dialogRef.current;
    const closeButton = dialog?.querySelector('button');
    closeButton?.focus();

    const handleKeyDown = event => {
      if (event.key === 'Escape') {
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab' || !dialog) return;

      const focusable = [...dialog.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')]
        .filter(element => !element.hasAttribute('hidden'));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.classList.add('modal-open');
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove('modal-open');
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus();
    };
  }, []);

  return <div className="project-modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <article ref={dialogRef} className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" aria-describedby="project-modal-description">
      <div className="project-modal-top"><span>PROJECT / {project.number}</span><button onClick={onClose} aria-label="Close project details"><X /></button></div>
      <span className="project-modal-category">{project.category}</span><h3 id="project-modal-title">{project.title}</h3><span className="project-modal-status">{project.status}</span><p className="project-modal-subtitle">{project.subtitle}</p><p id="project-modal-description" className="project-modal-description">{project.description}</p>
      <div className="project-modal-focus"><small>PROJECT FOCUS</small><p>{project.focus}</p></div>
      <div className="project-modal-focus"><small>KEY DETAILS</small><ul>{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul></div>
      <div className="project-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
      <a className="project-modal-link" href={project.href} target="_blank" rel="noopener noreferrer" aria-label={'Open ' + project.title + ' GitHub repository in a new tab'}>OPEN GITHUB REPOSITORY <ArrowUpRight size={16} /></a>
    </article>
  </div>;
}

function WorkWheel() {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [modal, setModal] = useState(null);
  const activeIndex = Math.min(projects.length - 1, Math.round(progress * (projects.length - 1)));
  const activeProject = projects[activeIndex];
  const radius = typeof window !== 'undefined' && window.innerWidth < 700 ? 205 : 365;
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const distance = rect.height - window.innerHeight;
      setProgress(clamp(distance > 0 ? -rect.top / distance : 0, 0, 1));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);
  const rotation = -(progress * (projects.length - 1) * 360 / projects.length);
  const jumpTo = index => {
    const section = sectionRef.current;
    if (!section) return;
    const maxScroll = section.offsetHeight - window.innerHeight;
    const target = section.getBoundingClientRect().top + window.scrollY + maxScroll * (index / (projects.length - 1));
    window.scrollTo({ top: target, behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  return <>
    <section className="work-section" id="work" ref={sectionRef}>
      <div className="work-sticky">
        <div className="work-heading"><div><span className="work-eyebrow">04 / SELECTED WORK</span><h2>Projects with<br /><em>purpose.</em></h2><p>A collection of ideas, experiments, and digital products built through curiosity.</p></div><span className="work-scroll-hint">SCROLL TO EXPLORE <ArrowDown size={14} /></span></div>
        <div className="work-stage">
          <div className="work-wheel" style={{ transform: 'rotateY(' + rotation + 'deg)' }}>
            {projects.map((project, index) => {
              const angle = index * 360 / projects.length;
              const distance = Math.abs(index - activeIndex);
              return <button type="button" className={'work-wheel-card ' + project.theme + (index === activeIndex ? ' is-active' : '')} key={project.number} style={{ transform: 'translate(-50%, -50%) rotateY(' + angle + 'deg) translateZ(' + radius + 'px)', opacity: distance === 0 ? 1 : 0.72, zIndex: index === activeIndex ? 5 : 1 }} onClick={() => index === activeIndex ? setModal(project) : jumpTo(index)} aria-label={index === activeIndex ? 'Open details for ' + project.title : 'Select ' + project.title + ' project'} aria-pressed={index === activeIndex}>
                <span className="wheel-card-index">{project.number} / {String(projects.length).padStart(2, '0')}</span><span className="wheel-card-art"><i /><b>{project.theme === 'machineguard' ? 'MG' : project.theme === 'airquality' ? 'PM2.5' : project.theme === 'satria' ? 'SG' : project.theme === 'panenku' ? 'PK' : 'CV'}</b><small>{project.category}</small></span><span className="wheel-card-bottom"><strong>{project.title}</strong><small>{index === activeIndex ? 'CLICK TO EXPLORE ↗' : 'SCROLL TO SELECT'}</small></span>
              </button>;
            })}
          </div>
          <div className="work-wheel-center"><span>AG</span></div>
          <div className="work-wheel-caption"><small>NOW EXPLORING / 0{activeIndex + 1}</small><strong>{activeProject.title}</strong><span>{activeProject.subtitle}</span></div>
        </div>
        <div className="work-index"><div className="work-index-list">{projects.map((project, index) => <button key={project.number} className={index === activeIndex ? 'is-active' : ''} onClick={() => jumpTo(index)}><span>{project.number}</span>{project.title}</button>)}</div><div className="work-progress"><span style={{ transform: 'scaleX(' + Math.max(0.025, progress) + ')' }} /></div></div>
      </div>
    </section>
    {modal && <ProjectModal project={modal} onClose={() => setModal(null)} />}
  </>;
}

function Contact() {
  return <section className="contact-section" id="contact">
    <div className="contact-topline"><span>HAVE AN IDEA IN MIND?</span><span>LET’S BUILD SOMETHING MEANINGFUL</span></div>
    <div className="contact-orb" aria-hidden="true"><div /><div /><div /><span>AG</span></div>
    <div className="contact-main"><p className="contact-eyebrow">THE NEXT CHAPTER STARTS WITH A CONVERSATION</p><h2><span>Ready</span> <span>to</span><br /><span>make something</span><br /><em>good?</em></h2><p className="contact-description">I am open to internship opportunities, collaborations, and conversations about building useful digital products.</p>
      <div className="contact-actions"><a className="contact-primary" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LET’S CONNECT <ArrowUpRight size={17} /></a><a className="contact-social" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github /></a><a className="contact-social" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin /></a></div>
    </div>
  </section>;
}

function Footer() {
  return <footer className="footer"><a className="footer-name" href="#top">Al Gibran<span>.</span></a><div className="footer-bottom"><span>FRONTEND / SOFTWARE / AI & ML</span><span>DESIGNED & BUILT BY {profile.name.toUpperCase()}</span><span>© {new Date().getFullYear()}</span><a className="back-to-top" href="#top">BACK TO TOP <ArrowUpRight size={13} /></a></div></footer>;
}

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const finishIntro = () => setIntroDone(true);
  useEffect(() => {
    document.documentElement.classList.toggle('intro-active', !introDone);
    return () => document.documentElement.classList.remove('intro-active');
  }, [introDone]);
  useEffect(() => {
    const items = document.querySelectorAll('.reveal');
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion || !('IntersectionObserver' in window)) {
      items.forEach(item => item.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });

    items.forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);


  return <div className="portfolio-app">
    <ReadingProgress />
    {!introDone && <IntroScreen onComplete={finishIntro} />}
    <div className={'site-frame' + (introDone ? ' is-ready' : '')} inert={!introDone}>
      <a className="skip-to-content" href="#main-content">SKIP TO CONTENT</a>
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <AdaptiveNavigation />
      <main id="main-content" tabIndex={-1}><Hero /><About /><Experience /><TechStack /><WorkWheel /><Contact /></main>
      <Footer />
    </div>
  </div>;
}
