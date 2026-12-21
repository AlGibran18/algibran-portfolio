import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BrainCircuit, Braces, Code2,
  Github, GraduationCap, Linkedin, MapPin, Menu, MousePointer2,
  Users, Wrench, X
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
  const phrase = 'Glad you made it here.';
  const [text, setText] = useState(phrase);
  const [leaving, setLeaving] = useState(false);
  const complete = useRef(false);
  const frame = useRef(0);
  const timer = useRef(0);
  const fallback = useRef(0);

  const finish = useCallback(delay => {
    if (complete.current) return;
    complete.current = true;
    cancelAnimationFrame(frame.current);
    window.clearTimeout(timer.current);
    window.clearTimeout(fallback.current);
    setText(phrase);
    setLeaving(true);
    timer.current = window.setTimeout(onComplete, delay);
  }, [onComplete, phrase]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&';
    const started = performance.now();

    if (reduced) {
      timer.current = window.setTimeout(() => finish(0), 0);
    } else {
      const tick = () => {
        const progress = clamp((performance.now() - started) / 650, 0, 1);
        const revealed = Math.floor(progress * phrase.length);
        setText(phrase.split('').map((char, index) => {
          if (char === ' ' || index < revealed) return char;
          return chars[Math.floor(Math.random() * chars.length)];
        }).join(''));
        if (progress < 1) frame.current = requestAnimationFrame(tick);
        else timer.current = window.setTimeout(() => finish(240), 90);
      };
      frame.current = requestAnimationFrame(tick);
      fallback.current = window.setTimeout(() => finish(240), 2500);
    }

    return () => {
      cancelAnimationFrame(frame.current);
      window.clearTimeout(timer.current);
      window.clearTimeout(fallback.current);
    };
  }, [finish, phrase]);

  const skip = () => finish(window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 240);

  return <div className={'intro-screen' + (leaving ? ' is-leaving' : '')} aria-label="Portfolio introduction">
    <div className="intro-mark">G<span>.</span></div>
    <div className="intro-center"><span className="intro-overline">GIBRAN / PORTFOLIO</span><p>{text}</p><span className="intro-progress"><i /></span></div>
    <button type="button" className="intro-skip" onClick={skip}>SKIP INTRO ↗</button>
    <span className="intro-corner">INDONESIA · 2026</span>
  </div>;
}

function Header({ menuOpen, setMenuOpen }) {
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 701px)');
    const closeOnResize = event => { if (event.matches) setMenuOpen(false); };
    desktop.addEventListener('change', closeOnResize);
    return () => desktop.removeEventListener('change', closeOnResize);
  }, [setMenuOpen]);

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
    <a className="header-monogram" href="#top">
      <span className="brand-mark" aria-hidden="true">G<span>.</span></span>
      <span className="brand-name">Gibran<span>.</span></span>
    </a>
    <nav className="header-nav" aria-label="Primary navigation">
      {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
    </nav>
    <a className="header-contact" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} /></a>
    <button type="button" className="header-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X /> : <Menu />}</button>
    <nav id="mobile-menu" aria-label="Mobile navigation" className={'mobile-menu' + (menuOpen ? ' is-open' : '')} inert={!menuOpen} aria-hidden={!menuOpen}>
      {navigation.map(item => <a key={item.href} href={item.href} onClick={() => {
        document.querySelector('.header-menu-button')?.focus({ preventScroll: true });
        setMenuOpen(false);
      }}>{item.label}<ArrowUpRight size={16} /></a>)}
    </nav>
  </header>;
}

function AdaptiveNavigation() {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState('top');
  const navRef = useRef(null);
  const toggleRef = useRef(null);

  const close = useCallback(() => {
    toggleRef.current?.focus({ preventScroll: true });
    setExpanded(false);
  }, []);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const header = document.querySelector('.header');
      const show = Boolean(header && header.getBoundingClientRect().bottom <= 0);
      if (!show) {
        if (navRef.current?.contains(document.activeElement)) {
          header?.querySelector('.header-monogram')?.focus({ preventScroll: true });
        }
        setExpanded(false);
      }
      setVisible(show);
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
    const closeOnEscape = event => { if (event.key === 'Escape') close(); };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [expanded, close]);

  const renderLinks = items => items.map(item => <a key={item.href} href={item.href}
    className={active === item.href.slice(1) ? 'is-active' : ''}
    aria-current={active === item.href.slice(1) ? 'location' : undefined}
    onClick={close}>{item.label}</a>);

  return <div ref={navRef} className={'adaptive-nav-position' + (visible ? ' is-visible' : '')} inert={!visible} aria-hidden={!visible}>
    <nav className={'adaptive-nav' + (expanded ? ' is-expanded' : '')} aria-label="Floating section navigation">
      <button ref={toggleRef} type="button" className="adaptive-nav-toggle" aria-expanded={expanded} aria-controls="floating-links-left floating-links-right" onClick={() => setExpanded(!expanded)} aria-label={expanded ? 'Close navigation' : 'Open navigation'}>G</button>
      <div id="floating-links-left" className="adaptive-nav-links adaptive-nav-left" inert={!expanded} aria-hidden={!expanded}>{renderLinks(navigation.slice(0, 3))}</div>
      <div id="floating-links-right" className="adaptive-nav-links adaptive-nav-right" inert={!expanded} aria-hidden={!expanded}>{renderLinks(navigation.slice(3))}</div>
    </nav>
  </div>;
}

function ProfilePortrait({ eager = false }) {
  const [failed, setFailed] = useState(false);

  if (failed) return <span className="portrait-fallback" role="img" aria-label="Gibran monogram">G.</span>;

  return <img
    src={eager ? "/images/gibran-profile-640.webp" : "/images/gibran-profile-320.webp"}
    srcSet={eager ? "/images/gibran-profile-320.webp 320w, /images/gibran-profile-640.webp 640w, /images/gibran-profile-1024.webp 1024w" : undefined}
    sizes={eager ? "(max-width: 480px) 80vw, (max-width: 700px) 404px, (max-width: 850px) 43vw, 494px" : undefined}
    alt="Portrait of Gibran"
    width="1024"
    height="1536"
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
    decoding="async"
    onError={() => setFailed(true)}
  />;
}

function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero-content">
      <div className="hero-status"><span className="status-dot" aria-hidden="true" />Open to frontend internships</div>
      <h1 id="hero-title" className="hero-title">
        <span className="hero-line">I’m Gibran.</span>
        <span className="hero-line">Building for</span>
        <span className="hero-line hero-accent">the web.</span>
      </h1>
      <p className="hero-description">An Informatics Engineering student at Universitas Brawijaya. I enjoy building thoughtful, responsive interfaces and exploring what’s possible with software and AI.</p>
      <div className="hero-actions">
        <a className="button button-primary" href="#work">Explore my work <ArrowDown size={18} /></a>
        <a className="button button-secondary" href="#contact">Get in touch <ArrowUpRight size={18} /></a>
      </div>
      <div className="hero-context"><span><MapPin size={16} /> Based in Indonesia</span><span><GraduationCap size={17} /> Universitas Brawijaya</span></div>
    </div>
    <figure className="hero-art">
      <div className="hero-art-photo">
        <ProfilePortrait eager />
        <span className="hero-monogram" aria-hidden="true">G<span>.</span></span>
      </div>
      <figcaption className="hero-art-caption">
        <span>Gibran</span>
        <span>Frontend · Software · AI</span>
      </figcaption>
    </figure>
    <div className="hero-scroll"><a href="#about">Scroll to explore <ArrowDown size={17} /></a></div>
  </section>;
}

function ProfileCard() {
  const cardRef = useRef(null);
  const frameRef = useRef(0);
  const pointerRef = useRef(null);

  const reset = useCallback(() => {
    cancelAnimationFrame(frameRef.current);
    frameRef.current = 0;
    pointerRef.current = null;
    cardRef.current?.style.removeProperty('--profile-tilt-x');
    cardRef.current?.style.removeProperty('--profile-tilt-y');
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const resetOnPreference = () => { if (reduced.matches) reset(); };
    reduced.addEventListener('change', resetOnPreference);
    return () => {
      reduced.removeEventListener('change', resetOnPreference);
      reset();
    };
  }, [reset]);

  const move = event => {
    if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    pointerRef.current = { x: event.clientX, y: event.clientY };
    if (frameRef.current) return;

    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = 0;
      const card = cardRef.current;
      const pointer = pointerRef.current;
      if (!card || !pointer) return;
      const rect = card.parentElement.getBoundingClientRect();
      const x = clamp((pointer.x - rect.left) / rect.width, 0, 1);
      const y = clamp((pointer.y - rect.top) / rect.height, 0, 1);
      card.style.setProperty('--profile-tilt-x', (0.5 - y) * 7 + 'deg');
      card.style.setProperty('--profile-tilt-y', (x - 0.5) * 9 + 'deg');
    });
  };

  return <div className="profile-card-wrap reveal">
    <div ref={cardRef} className="profile-card" onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset}>
      <div className="profile-card-top"><span>Personal profile</span><span className="profile-card-mark" aria-hidden="true">G.</span></div>
      <div className="profile-card-center">
        <div className="profile-card-photo"><ProfilePortrait /></div>
        <div className="profile-card-identity"><h3>{profile.name}</h3><p>Informatics Engineering</p><span>{profile.university}</span></div>
      </div>
      <dl className="profile-card-facts">
        <div><dt>Focus</dt><dd>Frontend Development</dd></div>
        <div><dt>Exploring</dt><dd>Software Engineering & Applied AI</dd></div>
      </dl>
      <div className="profile-card-bottom"><span className="status-dot" aria-hidden="true" /> Open to internship opportunities</div>
    </div>
    <p className="profile-card-caption">Move your pointer to interact <ArrowUpRight size={15} /></p>
  </div>;
}

function SectionHeading({ eyebrow, title, description }) {
  return <div className="section-heading reveal">
    <div className="section-heading-main"><p className="section-eyebrow">{eyebrow}</p><h2>{title}</h2></div>
    {description && <p className="section-description">{description}</p>}
  </div>;
}

function About() {
  return <section className="about section-grid" id="about">
    <SectionHeading eyebrow="About me" title={<>Curiosity meets <span>craft.</span></>} description="A little about what I study, what I enjoy building, and how I approach a problem." />
    <div className="about-content"><ProfileCard /><div className="about-copy reveal">
      <p className="about-lead">I like turning ideas into interfaces that feel clear, thoughtful, and easy to use.</p>
      <p>{profile.about}</p><p>{profile.approach}</p>
      <div className="about-focus"><span className="about-focus-label">Areas of focus</span>
        {profile.focus.map(item => <div className="focus-row" key={item}>{item}</div>)}
      </div>
      <a className="inline-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">More about me on LinkedIn <ArrowUpRight size={17} /></a>
    </div></div>
  </section>;
}

function Experience() {
  const trackRef = useRef(null);
  const [bounds, setBounds] = useState({ previous: false, next: false });

  useEffect(() => {
    const track = trackRef.current;
    const update = () => {
      const previous = track.scrollLeft > 1;
      const next = track.scrollLeft < track.scrollWidth - track.clientWidth - 1;
      setBounds(current => current.previous === previous && current.next === next ? current : { previous, next });
    };
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(update) : null;
    observer?.observe(track);
    update();
    return () => {
      track.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      observer?.disconnect();
    };
  }, []);

  const scroll = direction => {
    const track = trackRef.current;
    const card = track.querySelector('.experience-card');
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    });
  };
  return <section className="experience-section" id="experience">
    <SectionHeading eyebrow="Experience & education" title={<>Learning through <span>experience.</span></>} description="The coursework, teamwork, and moments of growth behind my development journey." />
    <div className="experience-toolbar"><span>{experiences.length} experiences</span><div><button type="button" disabled={!bounds.previous} onClick={() => scroll(-1)} aria-label="Previous experience"><ArrowLeft /></button><button type="button" disabled={!bounds.next} onClick={() => scroll(1)} aria-label="Next experience"><ArrowRight /></button></div></div>
    <div className="experience-track" ref={trackRef} role="region" aria-label="Education and organizational experience" tabIndex={bounds.previous || bounds.next ? 0 : undefined}>
      {experiences.map(item => <article className="experience-card reveal" key={item.number}>
        <div className="experience-card-top"><span>{item.eyebrow}</span><span className="experience-card-period">{item.period}</span></div>
        <div className="experience-card-icon">{item.icon === 'education' ? <GraduationCap /> : <Users />}</div>
        <div className="experience-card-copy"><h3>{item.title}</h3><strong>{item.organization}</strong><p>{item.description}</p></div>
        <div className="experience-card-tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      </article>)}
    </div>
    {(bounds.previous || bounds.next) && <p className="experience-hint"><MousePointer2 size={14} /> Swipe or use the arrows to explore</p>}
  </section>;
}

const skillIcons = [Code2, Braces, BrainCircuit, Wrench];

function TechStack() {
  const [active, setActive] = useState(0);
  const group = skillGroups[active];
  const ActiveIcon = skillIcons[active];

  return <section className="tech-section" id="tech-stack">
    <SectionHeading eyebrow="Technology & tools" title={<>A toolkit for <span>building.</span></>} description="Languages, frameworks, and practices I have explored through coursework and personal projects." />
    <div className="tech-layout reveal">
      <div className="tech-tabs" role="group" aria-label="Technology categories">
        {skillGroups.map((item, index) => {
          const Icon = skillIcons[index];
          return <button key={item.label} type="button" aria-pressed={active === index} aria-controls="tech-panel" className={active === index ? 'is-active' : ''} onClick={() => setActive(index)}>
            <span className="tech-tab-icon"><Icon size={21} /></span><span>{item.label}</span><ArrowUpRight size={17} />
          </button>;
        })}
      </div>
      <div id="tech-panel" className="tech-panel" role="region" aria-live="polite">
        <div className="tech-panel-content" key={group.label}>
          <div className="tech-panel-top"><span>{group.skills.length} technologies</span><ActiveIcon size={29} /></div>
          <h3>{group.label}</h3><p>{group.description}</p>
          <ul className="tech-pills" aria-label="Technologies">{group.skills.map((skill, index) => <li key={skill} style={{ '--pill-index': index }}>{skill}</li>)}</ul>
        </div>
      </div>
    </div>
  </section>;
}

function EvidenceImage({ asset }) {
  const [failed, setFailed] = useState(false);

  if (failed) return <span className="project-visual-fallback" role="img" aria-label="Project visual unavailable">Preview unavailable</span>;

  return <img src={asset.displayImage || asset.image} alt={asset.alt} width={asset.width} height={asset.height}
    loading="lazy" decoding="async" onError={() => setFailed(true)} />;
}

function ProjectVisual({ project }) {
  const preview = project.preview;

  return <span className={'project-visual project-visual-' + project.theme}>
    <span className="project-visual-image"><EvidenceImage key={preview.image} asset={preview} /></span>
    <span className="project-visual-caption">{preview.label}</span>
  </span>;
}

function CaseStudyEvidence({ asset }) {
  return <figure className="case-evidence">
    <div className={'case-evidence-image' + (asset.width < 300 ? ' is-logo' : '')}>
      <EvidenceImage asset={asset} />
    </div>
    <figcaption>
      <strong>{asset.label}</strong>
      <p>{asset.caption}</p>
      <div className="case-evidence-links">
        <a href={asset.image} target="_blank" rel="noopener noreferrer" aria-label={'Open full-size image: ' + asset.label}>Open full-size image <ArrowUpRight size={14} /></a>
        {asset.source && <a href={asset.source} target="_blank" rel="noopener noreferrer" aria-label={'View source: ' + asset.label}>View source <ArrowUpRight size={14} /></a>}
      </div>
    </figcaption>
  </figure>;
}

function CaseStudySection({ id, title, children }) {
  return <section className="case-study-section" aria-labelledby={'case-' + id}>
    <h3 id={'case-' + id} tabIndex={-1}>{title}</h3>
    {children}
  </section>;
}

function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const sectionNavRef = useRef(null);
  const closeTimer = useRef(0);
  const closingRef = useRef(false);
  const [closing, setClosing] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const study = project.caseStudy;
  const sections = [
    { id: 'problem', label: 'Problem' },
    { id: 'approach', label: 'Approach' },
    { id: 'contribution', label: study.contributionHeading },
    { id: 'results', label: 'Results' },
    { id: 'evidence', label: 'Visual evidence' },
    { id: 'limitations', label: 'Limitations' },
    { id: 'sources', label: 'Sources' },
  ];

  const requestClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onCloseRef.current();
      return;
    }
    setClosing(true);
    closeTimer.current = window.setTimeout(() => onCloseRef.current(), 160);
  }, []);

  const jumpToSection = id => {
    const dialog = dialogRef.current;
    const heading = dialog?.querySelector('#case-' + id);
    if (!heading) return;
    heading.focus({ preventScroll: true });
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const padding = parseFloat(getComputedStyle(dialog).scrollPaddingTop);
    const top = dialog.scrollTop + heading.getBoundingClientRect().top - dialog.getBoundingClientRect().top - dialog.clientTop - padding - 8;
    dialog.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
  };

  useEffect(() => {
    const previousFocus = document.activeElement;
    const dialog = dialogRef.current;
    const closeButton = dialog?.querySelector('button');
    const background = document.querySelector('.site-frame');
    const wasInert = background?.inert;
    if (background) background.inert = true;
    closeButton?.focus();

    const handleKeyDown = event => {
      if (event.key === 'Escape') {
        requestClose();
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
      window.clearTimeout(closeTimer.current);
      document.body.classList.remove('modal-open');
      if (background) background.inert = wasInert;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, [requestClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    const nav = sectionNavRef.current;
    const header = dialog.querySelector('.project-modal-top');
    const headings = [...dialog.querySelectorAll('.case-study-section h3')];
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollPadding = parseFloat(getComputedStyle(dialog).scrollPaddingTop) || header.offsetHeight + nav.offsetHeight;
      const readingLine = dialog.getBoundingClientRect().top + dialog.clientTop + scrollPadding + 45;
      let current = null;
      for (const heading of headings) {
        if (heading.closest('.case-study-section').getBoundingClientRect().top <= readingLine) current = heading.id.slice(5);
      }
      if (dialog.scrollTop > 0 && dialog.scrollTop >= dialog.scrollHeight - dialog.clientHeight - 2) {
        current = headings.at(-1).id.slice(5);
      }
      setActiveSection(previous => previous === current ? previous : current);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    dialog.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
    return () => {
      dialog.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!activeSection) return;
    const nav = sectionNavRef.current;
    const button = nav.querySelector('[aria-current="location"]');
    if (!button) return;
    const bounds = nav.getBoundingClientRect();
    const target = button.getBoundingClientRect();
    if (target.left < bounds.left) nav.scrollLeft += target.left - bounds.left - 8;
    else if (target.right > bounds.right) nav.scrollLeft += target.right - bounds.right + 8;
  }, [activeSection]);

  return createPortal(<div className={'project-modal-backdrop' + (closing ? ' is-closing' : '')} onMouseDown={event => { if (event.target === event.currentTarget) requestClose(); }}>
    <div ref={dialogRef} className="project-modal case-study-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" aria-describedby="project-modal-description">
      <header className="project-modal-top">
        <span>CASE STUDY / {project.number}</span>
        <button type="button" onClick={requestClose} aria-label="Close case study"><X /></button>
      </header>
      <div className="case-study-content">
        <div className="case-study-intro">
          <div>
            <span className="project-modal-category">{project.category}</span>
            <h2 id="project-modal-title">{project.title}</h2>
            <p className="project-modal-subtitle">{project.subtitle}</p>
            <p id="project-modal-description" className="project-modal-description">{project.description}</p>
          </div>
          <dl className="case-study-meta">
            <div><dt>Project type</dt><dd>{project.type}</dd></div>
            <div><dt>Role / scope</dt><dd>{project.role}</dd></div>
            <div><dt>Status</dt><dd><span className="project-modal-status">{project.status}</span></dd></div>
            <div><dt>Repository</dt><dd><a className="case-repository-link" href={project.href} target="_blank" rel="noopener noreferrer"><Github size={17} /> View code <ArrowUpRight size={15} /></a></dd></div>
          </dl>
        </div>

        <dl className="case-study-metrics" aria-label="Project highlights">
          {study.metrics.map(metric => <div key={metric.label} className="case-metric">
            <dt>{metric.label}</dt><dd><strong>{metric.value}</strong><span>{metric.detail}</span></dd>
          </div>)}
        </dl>

        <nav ref={sectionNavRef} className="case-study-nav" aria-label="Case study sections">
          {sections.map(section => <button type="button" key={section.id} aria-current={activeSection === section.id ? 'location' : undefined} onClick={() => jumpToSection(section.id)}>{section.label}</button>)}
        </nav>

        <CaseStudySection id="problem" title="The problem"><p>{study.problem}</p></CaseStudySection>

        <CaseStudySection id="approach" title="The approach">
          <div className="case-study-steps">
            {study.approach.map((step, index) => <article className="case-study-step" key={step.title}>
              <span className="case-step-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <div><h4>{step.title}</h4><p>{step.description}</p></div>
            </article>)}
          </div>
        </CaseStudySection>

        <CaseStudySection id="contribution" title={study.contributionHeading}>
          <div className="case-contribution">
            <p>{study.contributionIntro}</p>
            <ul>{study.contributions.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        </CaseStudySection>

        <CaseStudySection id="results" title="Results & outcomes"><p>{study.results}</p><div className="project-tags" aria-label="Technology stack">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div></CaseStudySection>

        <CaseStudySection id="evidence" title="Visual evidence">
          <div className="case-study-gallery">
            {[project.preview, ...study.gallery].map(asset => <CaseStudyEvidence key={asset.image} asset={asset} />)}
          </div>
        </CaseStudySection>

        <CaseStudySection id="limitations" title="Scope & limitations">
          <ul className="case-limitations">{study.limitations.map(item => <li key={item}>{item}</li>)}</ul>
        </CaseStudySection>

        <CaseStudySection id="sources" title="Sources & technical evidence">
          <ul className="case-study-sources">
            {study.sources.map(item => <li key={item.href}><a href={item.href} target="_blank" rel="noopener noreferrer">{item.label}<ArrowUpRight size={16} /></a></li>)}
          </ul>
          <a className="project-modal-link" href={project.href} target="_blank" rel="noopener noreferrer" aria-label={'View GitHub project: ' + project.title + ' (opens in a new tab)'}><Github size={18} /> View GitHub project <ArrowUpRight size={17} /></a>
        </CaseStudySection>
      </div>
    </div>
  </div>, document.body);
}

const compactWorkQuery = '(max-width: 850px), (max-height: 680px), (prefers-reduced-motion: reduce)';

function WorkWheel() {
  const sectionRef = useRef(null);
  const wheelRef = useRef(null);
  const progressRef = useRef(null);
  const indexRef = useRef(null);
  const activeIndexRef = useRef(0);
  const [compact, setCompact] = useState(() => window.matchMedia(compactWorkQuery).matches);
  const [activeIndex, setActiveIndex] = useState(0);
  const [modal, setModal] = useState(null);
  const activeProject = projects[activeIndex];

  const applyProgress = useCallback(value => {
    const progress = clamp(value, 0, 1);
    const nextIndex = Math.round(progress * (projects.length - 1));
    const rotation = -(progress * (projects.length - 1) * 360 / projects.length);
    wheelRef.current?.style.setProperty('--wheel-rotation', rotation + 'deg');
    if (progressRef.current) progressRef.current.style.transform = 'scaleX(' + Math.max(0.025, progress) + ')';

    if (activeIndexRef.current !== nextIndex) {
      activeIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);
    }
  }, []);

  useEffect(() => {
    const query = window.matchMedia(compactWorkQuery);
    const update = event => setCompact(event.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (compact) {
      applyProgress(activeIndexRef.current / Math.max(1, projects.length - 1));
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const distance = rect.height - sectionRef.current.querySelector('.work-sticky').offsetHeight;
      applyProgress(distance > 0 ? -rect.top / distance : 0);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [compact, applyProgress]);

  const jumpTo = index => {
    const nextProgress = index / Math.max(1, projects.length - 1);
    if (compact) {
      applyProgress(nextProgress);
      return;
    }
    const section = sectionRef.current;
    if (!section) return;
    const maxScroll = Math.max(0, section.offsetHeight - section.querySelector('.work-sticky').offsetHeight);
    const target = section.getBoundingClientRect().top + window.scrollY + maxScroll * nextProgress;
    window.scrollTo({ top: target, behavior: 'smooth' });
  };

  const handleIndexKey = (event, index) => {
    const offsets = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 };
    let next;
    if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = projects.length - 1;
    else if (event.key in offsets) next = clamp(index + offsets[event.key], 0, projects.length - 1);
    else return;

    event.preventDefault();
    indexRef.current?.querySelectorAll('button')[next]?.focus({ preventScroll: true });
    if (next !== activeIndexRef.current) jumpTo(next);
  };

  const visibleProjects = compact ? [activeProject] : projects;

  return <>
    <section className={'work-section' + (compact ? ' is-compact' : '')} id="work" ref={sectionRef}>
      <div className="work-sticky">
        <div className="work-heading reveal">
          <p className="section-eyebrow">Selected work</p><h2>Ideas, <em>in practice.</em></h2>
          <p>Explore the problem, contribution, and evidence behind {projects.length} projects and technical reviews.</p>
          {!compact && <span className="work-scroll-hint"><ArrowDown size={16} /> Scroll or select a project</span>}
        </div>
        <div className="work-index reveal">
          <div ref={indexRef} className="work-index-list" role="group" aria-label="Select project">
            {projects.map((project, index) => <button type="button" key={project.number} className={index === activeIndex ? 'is-active' : ''} aria-pressed={index === activeIndex} onClick={() => jumpTo(index)} onKeyDown={event => handleIndexKey(event, index)}>
              <span className="project-select-number">{project.number}</span><span className="project-select-name">{project.title}</span><ArrowRight size={17} />
            </button>)}
          </div>
          <div className="work-progress" aria-hidden="true"><span ref={progressRef} /></div>
          <span className="sr-only" aria-live={compact ? 'polite' : 'off'}>{activeProject.title} selected</span>
        </div>
        <div className="work-stage">
          <div ref={wheelRef} className="work-wheel">
            {visibleProjects.map(project => {
              const index = projects.indexOf(project);
              const isActive = index === activeIndex;
              const angle = index * 360 / projects.length;
              return <button type="button" className={'work-wheel-card ' + project.theme + (isActive ? ' is-active' : '')} key={project.number}
                style={compact ? undefined : { transform: 'translate(-50%, -50%) rotateY(' + angle + 'deg) translateZ(var(--wheel-radius))', zIndex: isActive ? 5 : 1 }}
                onClick={() => isActive ? setModal(project) : jumpTo(index)}
                tabIndex={isActive ? 0 : -1}>
                <span className="wheel-card-top"><span>{project.category}</span><span className="wheel-card-status">{project.status}</span></span>
                <ProjectVisual project={project} />
                <span className="wheel-card-bottom"><strong>{project.title}</strong><span className="wheel-card-role">{project.role}</span><span className="wheel-card-subtitle">{project.subtitle}</span><span className="wheel-card-tags">{project.stack.slice(0, 3).map(tag => <span key={tag}>{tag}</span>)}</span><span className="wheel-card-action">{isActive ? 'Read case study' : 'Select project'} <ArrowUpRight size={17} /></span></span>
              </button>;
            })}
          </div>

        </div>
      </div>
    </section>
    {modal && <ProjectModal project={modal} onClose={() => setModal(null)} />}
  </>;
}

function Contact() {
  return <section className="contact-section" id="contact">
    <div className="contact-main reveal">
      <div className="contact-status"><span className="status-dot" aria-hidden="true" /> Open to frontend internships</div>
      <h2>Let’s build<br /><em>something useful.</em></h2>
      <p className="contact-description">I’m open to internship opportunities, collaborations, and conversations about thoughtful digital products.</p>
      <div className="contact-actions">
        <a className="button contact-primary" href={profile.linkedin} target="_blank" rel="noopener noreferrer">Connect on LinkedIn <ArrowUpRight size={20} /></a>
        <a className="button contact-secondary" href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={19} /> Explore my GitHub <ArrowUpRight size={17} /></a>
      </div>
    </div>
    <div className="contact-monogram" aria-hidden="true">G<span>.</span></div>
  </section>;
}

function Footer() {
  return <footer className="footer">
    <a className="footer-brand" href="#top"><span className="brand-mark" aria-hidden="true">G<span>.</span></span><span>Gibran<span>.</span></span></a>
    <p>Designed & built by Gibran · © {new Date().getFullYear()}</p>
    <a className="back-to-top" href="#top">Back to top <ArrowUpRight size={17} /></a>
  </footer>;
}

export default function App() {
  const [introDone, setIntroDone] = useState(() => {
    if (window.location.hash || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
    try { return sessionStorage.getItem('gibran-intro-seen') === '1'; }
    catch { return false; }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const finishIntro = useCallback(() => {
    setIntroDone(true);
    try { sessionStorage.setItem('gibran-intro-seen', '1'); }
    catch { /* Storage may be disabled. */ }
  }, []);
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
