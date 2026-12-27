import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import LiquidOrb from './LiquidOrb.jsx';
import EvidenceChart from './EvidenceChart.jsx';
import ModelPlayground from './ModelPlayground.jsx';
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BrainCircuit, ChevronDown, Code2, ExternalLink, FileDown, Maximize2,
  Github, GraduationCap, Instagram, Linkedin, Mail, MapPin, Menu, Moon, MousePointer2, Server, Sun, Workflow,
  Users, Wrench, X
} from 'lucide-react';
import { experiences, navigation, profile, projects, reviews, skillGroups } from './data/portfolio.js';
import { toggleTheme, useTheme } from './theme.js';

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

// About two and a half seconds in total, and never more than three.
const introTiming = { reveal: 1200, hold: 350, open: 900, limit: 2000 };
const introKey = 'portfolio-intro-seen';
// Storage can be blocked, for example in strict privacy modes. The intro then simply plays again.
const introSeen = () => {
  try { return window.sessionStorage.getItem(introKey) === 'yes'; } catch { return false; }
};
const rememberIntro = () => {
  try { window.sessionStorage.setItem(introKey, 'yes'); } catch { /* Nothing to remember it with. */ }
};
// The section named in the address, such as #work.
const linkedSection = () => {
  const { hash } = window.location;
  return hash === '#playground' || navigation.some(item => item.href === hash) ? hash.slice(1) : null;
};

// Circuit lines for the top half of the left panel. The other three quarters are mirrored copies.
const introTraces = [
  { d: 'M740 0V150L700 190V320', x: 700, y: 320 },
  { d: 'M660 0V90L610 140V260', x: 610, y: 260 },
  { d: 'M780 0V240', x: 780, y: 240 },
  { d: 'M560 0V110L500 170V330', x: 500, y: 330 },
  { d: 'M420 0V60L350 130V250L400 300V340', x: 400, y: 340 },
  { d: 'M0 130H180L260 210V300', x: 260, y: 300 },
  { d: 'M0 250H90L170 330H200', x: 200, y: 330 },
  { d: 'M0 370H120L150 400H330', x: 330, y: 400 }
];
const introCircuit = <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
  {['', 'translate(0 900) scale(1 -1)'].map(transform => <g key={transform} transform={transform || undefined}>
    {introTraces.map((trace, index) => <g key={trace.d} style={{ '--trace-delay': index * 45 + 'ms' }}>
      <path className="intro-trace" d={trace.d} pathLength="1" />
      <path className="intro-pulse" d={trace.d} pathLength="1" />
      <circle className="intro-node" cx={trace.x} cy={trace.y} r="5" />
    </g>)}
  </g>)}
</svg>;

// Two panels meet in the middle, light up, and slide apart like a window onto the page.
function IntroScreen({ onOpen, onComplete }) {
  const phrase = 'Let’s make something useful.';
  const [text, setText] = useState(phrase);
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    rememberIntro();
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&';
    const started = performance.now();
    let frame = 0;
    let timer = 0;
    let opened = false;

    const open = () => {
      if (opened) return;
      opened = true;
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.clearTimeout(fallback);
      setText(phrase);
      setOpening(true);
      onOpen();
      timer = window.setTimeout(onComplete, introTiming.open);
    };
    const tick = () => {
      const progress = clamp((performance.now() - started) / introTiming.reveal, 0, 1);
      const revealed = Math.floor(progress * phrase.length);
      setText(phrase.split('').map((char, index) => {
        if (char === ' ' || index < revealed) return char;
        return chars[Math.floor(Math.random() * chars.length)];
      }).join(''));
      if (progress < 1) frame = requestAnimationFrame(tick);
      else timer = window.setTimeout(open, introTiming.hold);
    };
    // Nothing on screen offers it, but Escape opens the window early for keyboard users.
    const openOnEscape = event => { if (event.key === 'Escape') open(); };
    const fallback = window.setTimeout(open, introTiming.limit);
    frame = requestAnimationFrame(tick);
    window.addEventListener('keydown', openOnEscape);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.clearTimeout(fallback);
      window.removeEventListener('keydown', openOnEscape);
    };
  }, [onOpen, onComplete, phrase]);

  return <div className={'intro-screen' + (opening ? ' is-opening' : '')}
    style={{ '--intro-reveal': introTiming.reveal + 'ms', '--intro-open': introTiming.open + 'ms' }}>
    <span className="sr-only">{phrase}</span>
    {['left', 'right'].map(side => <div key={side} className={'intro-panel is-' + side} aria-hidden="true">
      {introCircuit}
      <p>{text}</p>
    </div>)}
  </div>;
}

function ThemeToggle() {
  const dark = useTheme() === 'dark';
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
  return <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={label} title={label}>
    {dark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
  </button>;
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
    <div className="header-actions">
      <ThemeToggle />
      <a className="header-contact" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} /></a>
      <button type="button" className="header-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X /> : <Menu />}</button>
    </div>
    <nav id="mobile-menu" aria-label="Mobile navigation" className={'mobile-menu' + (menuOpen ? ' is-open' : '')} inert={!menuOpen} aria-hidden={!menuOpen}>
      {navigation.map(item => <a key={item.href} href={item.href} onClick={() => {
        document.querySelector('.header-menu-button')?.focus({ preventScroll: true });
        setMenuOpen(false);
      }}>{item.label}<ArrowUpRight size={16} /></a>)}
    </nav>
  </header>;
}

const smallScreenQuery = '(max-width: 700px), (max-height: 500px) and (pointer: coarse)';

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
    let lastY = window.scrollY;
    let retracted = false;
    const smallScreen = window.matchMedia(smallScreenQuery);
    const update = () => {
      raf = 0;
      // On small screens the bar would sit on top of the text, so it leaves while reading down and returns on the way up.
      const y = Math.max(0, window.scrollY);
      if (Math.abs(y - lastY) > 6) {
        retracted = smallScreen.matches && y > lastY;
        lastY = y;
      }
      const header = document.querySelector('.header');
      const show = Boolean(header && header.getBoundingClientRect().bottom <= 0) && !retracted;
      if (!show) {
        if (navRef.current?.contains(document.activeElement)) {
          if (retracted) document.activeElement.blur();
          else header?.querySelector('.header-monogram')?.focus({ preventScroll: true });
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
    const closeOnOutside = event => {
      if (!navRef.current?.contains(event.target)) setExpanded(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    document.addEventListener('pointerdown', closeOnOutside);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('pointerdown', closeOnOutside);
    };
  }, [expanded, close]);

  const activeLabel = navigation.find(item => item.href.slice(1) === active)?.label || 'Home';

  const renderLinks = items => items.map(item => <a key={item.href} href={item.href}
    className={active === item.href.slice(1) ? 'is-active' : ''}
    aria-current={active === item.href.slice(1) ? 'location' : undefined}
    onClick={close}>{item.label}</a>);

  return <div ref={navRef} className={'adaptive-nav-position' + (visible ? ' is-visible' : '')} inert={!visible} aria-hidden={!visible}>
    <nav className={'adaptive-nav' + (expanded ? ' is-expanded' : '')} aria-label="Floating section navigation">
      <button ref={toggleRef} type="button" className="adaptive-nav-toggle" aria-expanded={expanded} aria-controls="floating-links-left floating-links-right" onClick={() => setExpanded(!expanded)}>
        <span className="adaptive-nav-mark">G</span>{' '}
        <span className="adaptive-nav-current">{activeLabel}<ChevronDown size={13} aria-hidden="true" /></span>
        <span className="sr-only">{expanded ? 'Close navigation' : 'Open navigation'}</span>
      </button>
      {!expanded && <ThemeToggle />}
      <div id="floating-links-left" className="adaptive-nav-links adaptive-nav-left" inert={!expanded} aria-hidden={!expanded}>{renderLinks(navigation.slice(0, 3))}</div>
      <div id="floating-links-right" className="adaptive-nav-links adaptive-nav-right" inert={!expanded} aria-hidden={!expanded}>{renderLinks(navigation.slice(3))}</div>
    </nav>
  </div>;
}

const heroImageSrcSet = '/images/gibran-hero-480.webp 480w, /images/gibran-hero-768.webp 768w, /images/gibran-hero-1024.webp 1024w';
const heroImageSizes = '(max-width: 700px) 90vw, (max-width: 1080px) 46vw, 520px';

function ProfilePortrait() {
  const [failed, setFailed] = useState(false);

  if (failed) return <span className="portrait-fallback" role="img" aria-label="Gibran monogram">G.</span>;

  return <img
    src="/images/gibran-profile-640.webp"
    srcSet="/images/gibran-profile-320.webp 320w, /images/gibran-profile-640.webp 640w, /images/gibran-profile-1024.webp 1024w"
    sizes="(max-width: 700px) 90vw, 420px"
    alt="Portrait of Gibran"
    width="1024"
    height="1536"
    loading="lazy"
    decoding="async"
    onError={() => setFailed(true)}
  />;
}

function HeroPortrait() {
  const [failed, setFailed] = useState(false);
  if (failed) return <ProfilePortrait />;

  return <>
    <img className="hero-portrait-base" src="/images/gibran-hero-768.webp" srcSet={heroImageSrcSet}
      sizes={heroImageSizes} alt="Monochrome editorial portrait of Gibran" width="1024" height="1536"
      loading="eager" fetchPriority="high" decoding="async" onError={() => setFailed(true)} />
    <img className="hero-portrait-echo" src="/images/gibran-hero-768.webp" srcSet={heroImageSrcSet}
      sizes={heroImageSizes} alt="" aria-hidden="true" width="1024" height="1536" />
  </>;
}

function Hero() {
  const heroRef = useRef(null);
  const heroArtRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return undefined;
    }
    const observer = new IntersectionObserver(entries => setInView(entries[entries.length - 1].isIntersecting), { threshold: .12 });
    observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const art = heroArtRef.current;
    const motion = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let frame = 0;
    let pointer = null;

    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      pointer = null;
      art.style.removeProperty('--hero-parallax-x');
      art.style.removeProperty('--hero-parallax-y');
    };
    const move = event => {
      if (!motion.matches || event.pointerType !== 'mouse') return;
      pointer = { x: event.clientX, y: event.clientY };
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const bounds = art.getBoundingClientRect();
        const x = clamp((pointer.x - bounds.left) / bounds.width - .5, -.5, .5) * 12;
        const y = clamp((pointer.y - bounds.top) / bounds.height - .5, -.5, .5) * 8;
        art.style.setProperty('--hero-parallax-x', x + 'px');
        art.style.setProperty('--hero-parallax-y', y + 'px');
      });
    };
    art.addEventListener('pointermove', move);
    art.addEventListener('pointerleave', reset);
    motion.addEventListener('change', reset);
    return () => {
      reset();
      art.removeEventListener('pointermove', move);
      art.removeEventListener('pointerleave', reset);
      motion.removeEventListener('change', reset);
    };
  }, []);
  return <section ref={heroRef} className={'hero' + (inView ? ' is-ambient-running' : '')} aria-labelledby="hero-title">
    <div className="hero-content">
      <div className="hero-status"><span className="status-dot" aria-hidden="true" />{profile.availability}</div>
      <h1 id="hero-title" className="hero-title">
        <span className="hero-line">I’m <span className="hero-name">Gibran.</span></span>
        <span className="hero-line">Building</span>
        <span className="hero-line hero-accent">useful systems.</span>
      </h1>
      <p className="hero-description">Informatics Engineering student at Universitas Brawijaya, focused on AI and machine learning. I also work on backend development and system analysis to turn models into usable software.</p>
      <div className="hero-actions">
        <a className="button button-primary" href="#work">Explore my work <ArrowDown size={18} /></a>
        <a className="button button-secondary" href="#contact">Get in touch <ArrowUpRight size={18} /></a>
        <a className="button button-secondary hero-cv" href={profile.cv} download>Download CV <FileDown size={18} /></a>
      </div>
      <div className="hero-context"><span><MapPin size={16} /> Based in Indonesia</span><span><GraduationCap size={17} /> Universitas Brawijaya</span></div>
    </div>
    <figure ref={heroArtRef} className="hero-art">
      <div className="hero-art-photo">
        <div className="hero-orbit" aria-hidden="true">
          <span className="hero-orbit-satellite" />
          <span className="hero-orbit-satellite hero-orbit-satellite-secondary" />
        </div>
        <HeroPortrait />
        <span className="hero-monogram" aria-hidden="true">G<span>.</span></span>
      </div>
      <figcaption className="hero-art-caption">
        <span>{profile.fullName}</span>
        <span>AI/ML · Backend · Systems</span>
      </figcaption>
    </figure>
    <div className="hero-scroll"><a href="#work">Scroll to explore <ArrowDown size={17} /></a></div>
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
        <div className="profile-card-identity"><h3>{profile.fullName}</h3><p>Informatics Engineering</p><span>{profile.university}</span></div>
      </div>
      <dl className="profile-card-facts">
        <div><dt>Focus</dt><dd>AI / ML Engineering</dd></div>
        <div><dt>Also</dt><dd>Backend &amp; System Analysis</dd></div>
      </dl>
      <div className="profile-card-bottom"><span className="status-dot" aria-hidden="true" /> Open to internship opportunities <a href="#contact">Contact <ArrowUpRight size={14} /></a></div>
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
      <p className="about-lead">I focus on AI and machine learning, backed by backend development and system analysis.</p>
      <p>{profile.about}</p><p>{profile.approach}</p>
      <div className="about-focus"><span className="about-focus-label">Areas of focus</span>
        {profile.focus.map((item, index) => <div className="focus-row reveal" key={item.title}>
          <span className="focus-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <div><h3>{item.title}</h3><p>{item.description}</p></div>
        </div>)}
      </div>
      <a className="inline-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">More about me on LinkedIn <ArrowUpRight size={17} /></a>
    </div></div>
  </section>;
}

const experienceIcons = { education: GraduationCap, community: Users, analysis: Workflow, backend: Server, ai: BrainCircuit };

function Experience() {
  const trackRef = useRef(null);
  const dragRef = useRef(null);

  const startDrag = event => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || event.currentTarget.scrollWidth <= event.currentTarget.clientWidth) return;
    const track = event.currentTarget;
    dragRef.current = { x: event.clientX, scroll: track.scrollLeft };
    track.setPointerCapture(event.pointerId);
    track.classList.add('is-dragging');
  };

  const moveDrag = event => {
    if (!dragRef.current) return;
    event.currentTarget.scrollLeft = dragRef.current.scroll + dragRef.current.x - event.clientX;
  };

  const endDrag = event => {
    if (!dragRef.current) return;
    dragRef.current = null;
    event.currentTarget.classList.remove('is-dragging');
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };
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
    <SectionHeading eyebrow="Experience & education" title={<>Learning through <span>experience.</span></>} description="Education, collaboration, and technical work across academic and independent projects." />
    <div className="experience-toolbar reveal"><span>{experiences.length} experiences</span><div><button type="button" disabled={!bounds.previous} onClick={() => scroll(-1)} aria-label="Previous experience"><ArrowLeft /></button><button type="button" disabled={!bounds.next} onClick={() => scroll(1)} aria-label="Next experience"><ArrowRight /></button></div></div>
    <div className="experience-track" ref={trackRef} role="region" aria-label="Education and project experience" tabIndex={bounds.previous || bounds.next ? 0 : undefined} onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag} onLostPointerCapture={endDrag}>
      {experiences.map(item => {
        const Icon = experienceIcons[item.icon];
        return <article className="experience-card reveal" key={item.number}>
          <div className="experience-card-top"><span>{item.eyebrow}</span><span className="experience-card-period">{item.period}</span></div>
          <div className="experience-card-icon"><Icon /></div>
          <div className="experience-card-copy"><h3>{item.title}</h3><strong>{item.organization}</strong><p>{item.description}</p></div>
          <div className="experience-card-tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        </article>;
      })}
    </div>
    {(bounds.previous || bounds.next) && <p className="experience-hint"><MousePointer2 size={14} /> Drag, swipe, or use the arrows</p>}
  </section>;
}

const skillIcons = [BrainCircuit, Server, Code2, Wrench];

const technologyOrbits = [
  {
    diameter: '40%', duration: '24s', direction: 'normal', offset: -28,
    technologies: [
      { name: 'Python', icon: 'python', color: '#3776AB' },
      { name: 'PHP', text: 'PHP', color: '#6266A3' },
      { name: 'SQL', text: 'SQL', color: '#4169A0' },
      { name: 'PostgreSQL', icon: 'postgresql', color: '#4169E1' },
      { name: 'Kotlin', icon: 'kotlin', color: '#7F52FF' },
    ],
  },
  {
    diameter: '63%', duration: '35s', direction: 'reverse', offset: 12,
    technologies: [
      { name: 'HTML', icon: 'html5', color: '#E34F26' },
      { name: 'CSS', icon: 'css', color: '#663399' },
      { name: 'JavaScript', text: 'JS', color: '#272B2A', background: '#F7DF1E' },
      { name: 'React', icon: 'react', color: '#1686A0' },
      { name: 'Figma', icon: 'figma', color: '#F24E1E' },
      { name: 'Spring Boot', icon: 'springboot', color: '#538D31' },
    ],
  },
  {
    diameter: '86%', duration: '48s', direction: 'normal', offset: -14,
    technologies: [
      { name: 'GitHub', icon: 'github', color: '#181717' },
      { name: 'Docker', icon: 'docker', color: '#6172FF' },
      { name: 'MLflow', icon: 'mlflow', color: '#0194E2' },
      { name: 'DVC', icon: 'dvc', color: '#13ADC7' },
      { name: 'FastAPI', icon: 'fastapi', color: '#009688' },
      { name: 'Scikit-learn', icon: 'scikitlearn', color: '#F7931E' },
      { name: 'Git', icon: 'git', color: '#F05032' },
    ],
  },
];

function TechnologyOrbit() {
  const orbitRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return undefined;
    }
    const observer = new IntersectionObserver(entries => setInView(entries[entries.length - 1].isIntersecting), { threshold: .12 });
    observer.observe(orbitRef.current);
    return () => observer.disconnect();
  }, []);

  return <div className="tech-visual reveal">
    <div ref={orbitRef} className={'tech-orbit' + (inView ? ' is-running' : '')} aria-hidden="true">
      <div className="tech-orbit-center"><Code2 size={34} /></div>
      {technologyOrbits.map(orbit => <div className="tech-orbit-track" key={orbit.diameter}
        style={{ '--orbit-diameter': orbit.diameter, '--orbit-duration': orbit.duration, '--orbit-direction': orbit.direction }}>
        {orbit.technologies.map((technology, index) => <div className="tech-orbit-node" key={technology.name}
          style={{ '--orbit-angle': (orbit.offset + index * 360 / orbit.technologies.length) + 'deg' }}>
          <div className="tech-orbit-badge" title={technology.name}>
            <div className="tech-orbit-glyph" style={{ '--logo-color': technology.color }}>
              {technology.icon
                ? <span className="tech-orbit-logo" style={{ '--logo-src': 'url("/images/technologies/' + technology.icon + '.svg")' }} />
                : <span className="tech-orbit-letter" style={{ backgroundColor: technology.background }}>{technology.text}</span>}
            </div>
          </div>
        </div>)}
      </div>)}
    </div>

  </div>;
}

function TechStack() {
  const [active, setActive] = useState(0);
  const group = skillGroups[active];
  const ActiveIcon = skillIcons[active];

  return <section className="tech-section" id="tech-stack">
    <div className="tech-layout">
      <TechnologyOrbit />
      <div className="tech-details">
        <SectionHeading eyebrow="Technology & tools" title={<>Tools for <span>building.</span></>} description="Languages, frameworks, and practices I use to build, explore, and collaborate." />
        <div className="tech-tabs reveal" role="group" aria-label="Technology categories">
          {skillGroups.map((item, index) => {
            const Icon = skillIcons[index];
            return <button key={item.label} type="button" aria-pressed={active === index} aria-controls="tech-panel" className={active === index ? 'is-active' : ''} onClick={() => setActive(index)}>
              <Icon size={17} /><span>{item.label}</span>
            </button>;
          })}
        </div>
        <div id="tech-panel" className="tech-panel reveal" role="region" aria-live="polite">
          <div className="tech-panel-content" key={group.label}>
            <div className="tech-panel-top"><span>{group.skills.length} technologies</span><ActiveIcon size={22} /></div>
            <h3>{group.label}</h3><p>{group.description}</p>
            <ul className="tech-pills" aria-label="Technologies">{group.skills.map((skill, index) => <li key={skill} style={{ '--pill-index': index }}>{skill}</li>)}</ul>
          </div>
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

function ProjectLink({ project }) {
  if (project.download) return <a className="work-center-open work-demo-link" href={project.download.href} target="_blank" rel="noopener noreferrer">{project.download.label}<span className="sr-only">: {project.title}</span> <FileDown size={14} aria-hidden="true" /></a>;
  if (!project.demo) return null;
  return <a className="work-center-open work-demo-link" href={project.demo} target="_blank" rel="noopener noreferrer">Live demo<span className="sr-only"> of {project.title}</span> <ExternalLink size={14} aria-hidden="true" /></a>;
}

function ProjectFolder({ project, active, angle, onOpen }) {
  return <button type="button" className={'work-wheel-card project-folder ' + project.theme + (active ? ' is-active' : '')}
    style={{ '--folder-angle': angle + 'deg' }}
    onClick={onOpen} tabIndex={active ? 0 : -1}>
    <span className="folder-back" aria-hidden="true">
      <span className="folder-cover"><img src={project.folder.cover} alt="" decoding="async" /></span>
    </span>
    <span className="folder-document folder-document-evidence" aria-hidden="true"><img src={project.folder.back} alt="" decoding="async" /></span>
    <span className="folder-document folder-document-study" aria-hidden="true"><img src={project.folder.paper} alt="" decoding="async" /></span>
    <span className="folder-front">
      <span className="folder-category">{project.category}</span>
      <strong className="folder-title">{project.title}</strong>
      <span className="folder-highlight">{project.highlight}</span>
      <span className="folder-action" aria-hidden="true"><ArrowUpRight size={15} /></span>
      <span className="sr-only">{reviews.includes(project) ? 'Open technical review' : 'Open case study'}</span>
    </span>
  </button>;
}
// Full-length app screens: cropped from the top in the gallery, scrollable in the preview.
const isTallScreen = asset => Boolean(asset.image) && !asset.chart && asset.height / asset.width > 2;

function CaseStudyEvidence({ asset, onPreview }) {
  return <figure className={'case-evidence' + (isTallScreen(asset) ? ' is-screen' : '')}>
    {asset.chart ? <div className="case-evidence-chart"><EvidenceChart name={asset.chart} /></div> : <button type="button" className={'case-evidence-image' + (asset.width < 300 ? ' is-logo' : isTallScreen(asset) ? ' is-tall' : '')}
      aria-label={'Preview image: ' + asset.label} onClick={onPreview}>
      <EvidenceImage asset={asset} />
      <span className="case-evidence-expand" aria-hidden="true"><Maximize2 size={17} /></span>
    </button>}
    <figcaption>
      <strong>{asset.label}</strong>
      <p>{asset.caption}</p>
      <div className="case-evidence-links">
        {asset.image && <a href={asset.image} target="_blank" rel="noopener noreferrer" aria-label={(asset.chart ? 'Open original chart: ' : 'Open full-size image: ') + asset.label}>{asset.chart ? 'Open original chart' : 'Open full-size image'} <ArrowUpRight size={14} /></a>}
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

function folderToDialogTransform(dialog, origin) {
  const source = origin?.element?.isConnected ? origin.element.getBoundingClientRect() : origin?.rect;
  const destination = dialog.getBoundingClientRect();
  if (!source || source.width <= 0 || source.height <= 0 || destination.width <= 0 || destination.height <= 0) return null;
  const x = source.left + source.width / 2 - (destination.left + destination.width / 2);
  const y = source.top + source.height / 2 - (destination.top + destination.height / 2);
  const scale = clamp(Math.min(source.width / destination.width, source.height / destination.height), .13, .82);
  return 'translate(' + x + 'px, ' + y + 'px) scale(' + scale + ')';
}

function ProjectModal({ project, origin, onClose }) {
  const dialogRef = useRef(null);
  const previewRef = useRef(null);
  const previewTriggerRef = useRef(null);
  const motionRef = useRef(null);
  const hasOrigin = Boolean(origin && typeof Element.prototype.animate === 'function' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const sectionNavRef = useRef(null);
  const closeTimer = useRef(0);
  const closingRef = useRef(false);
  const [closing, setClosing] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const [previewIndex, setPreviewIndex] = useState(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const study = project.caseStudy;
  const evidence = [project.preview, ...study.gallery];
  const activeEvidence = previewIndex === null ? null : evidence[previewIndex];
  const sections = [
    { id: 'problem', label: 'Problem' },
    { id: 'approach', label: 'Approach' },
    { id: 'technology', label: 'Technology' },
    { id: 'contribution', label: study.contributionHeading },
    { id: 'results', label: 'Results' },
    { id: 'evidence', label: 'Visual evidence' },
    { id: 'limitations', label: 'Limitations' },
    { id: 'sources', label: 'Sources' },
  ];

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!hasOrigin || !dialog) return undefined;
    const transform = folderToDialogTransform(dialog, origin);
    if (!transform) return undefined;

    // Open the reader from the actual position of the project folder.
    const animation = dialog.animate([
      { transform, opacity: .65 },
      { transform: 'translate(0, 0) scale(1)', opacity: 1 },
    ], { duration: 420, easing: 'cubic-bezier(.18,.8,.24,1)', fill: 'none' });
    motionRef.current = animation;
    animation.onfinish = () => dialog.dispatchEvent(new Event('scroll'));

    return () => {
      motionRef.current?.cancel();
      motionRef.current = null;
    };
  }, [hasOrigin, origin]);

  const requestClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onCloseRef.current();
      return;
    }
    setClosing(true);
    const dialog = dialogRef.current;
    if (hasOrigin && dialog) {
      const style = getComputedStyle(dialog);
      const from = { transform: style.transform, opacity: Number(style.opacity) };
      motionRef.current?.cancel();
      const transform = folderToDialogTransform(dialog, origin);
      if (transform) {
        motionRef.current = dialog.animate([
          from,
          { transform, opacity: 0 },
        ], { duration: 300, easing: 'cubic-bezier(.4,0,.72,.25)', fill: 'forwards' });
      }
      closeTimer.current = window.setTimeout(() => onCloseRef.current(), 310);
      return;
    }
    closeTimer.current = window.setTimeout(() => onCloseRef.current(), 160);
  }, [hasOrigin, origin]);

  const openEvidence = (index, trigger) => {
    previewTriggerRef.current = trigger;
    setPreviewIndex(index);
  };

  const closeEvidence = () => {
    previewRef.current?.close();
    setPreviewIndex(null);
    previewTriggerRef.current?.focus({ preventScroll: true });
  };

  const moveEvidence = direction => {
    setPreviewIndex(index => clamp(index + direction, 0, evidence.length - 1));
  };

  useLayoutEffect(() => {
    if (previewIndex !== null && !previewRef.current.open) {
      previewRef.current.showModal();
      previewRef.current.querySelector('.evidence-preview-close')?.focus();
    }
  }, [previewIndex]);
  const jumpToSection = id => {
    const dialog = dialogRef.current;
    const heading = dialog?.querySelector('#case-' + id);
    if (!heading) return;
    if (motionRef.current?.playState === 'running') motionRef.current.finish();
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
      if (previewRef.current?.open) return;
      if (event.key === 'Escape') {
        requestClose();
        return;
      }
      if (event.key !== 'Tab' || !dialog) return;

      const focusable = [...dialog.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')]
        .filter(element => !element.hasAttribute('hidden') && element.getClientRects().length > 0);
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

  return createPortal(<div className={'project-modal-backdrop' + (hasOrigin ? ' has-origin' : '') + (closing ? ' is-closing' : '')} onMouseDown={event => { if (event.target === event.currentTarget) requestClose(); }}>
    <div ref={dialogRef} className="project-modal case-study-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" aria-describedby="project-modal-description">
      <header className="project-modal-top">
        <span>{reviews.includes(project) ? 'TECHNICAL REVIEW / ' + project.number : 'CASE STUDY / ' + project.number}</span>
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
            {project.demo && <div><dt>Live demo</dt><dd><a className="case-repository-link" href={project.demo} target="_blank" rel="noopener noreferrer"><ExternalLink size={17} /> {project.demoLabel || 'Open dashboard'} <ArrowUpRight size={15} /></a></dd></div>}
            {project.download && <div><dt>Download</dt><dd><a className="case-repository-link" href={project.download.href} target="_blank" rel="noopener noreferrer"><FileDown size={17} /> {project.download.label} <ArrowUpRight size={15} /></a></dd></div>}
            <div><dt>Repository</dt><dd><a className="case-repository-link" href={project.href} target="_blank" rel="noopener noreferrer"><Github size={17} /> View code <ArrowUpRight size={15} /></a></dd></div>
          </dl>
        </div>

        <dl className="case-study-metrics" aria-label="Project highlights">
          {study.metrics.map(metric => <div key={metric.label} className="case-metric">
            <dt>{metric.label}</dt><dd><strong>{metric.value}</strong><span>{metric.detail}</span></dd>
          </div>)}
        </dl>

        {project.video && <figure className="case-video">
          <video controls playsInline preload="none" poster={project.video.poster} width={project.video.width} height={project.video.height} aria-label={project.video.label}>
            <source src={project.video.src} type="video/mp4" />
            <a href={project.video.src}>Download the demo video</a>
          </video>
          <figcaption>{project.video.caption} <small>{project.video.note}</small></figcaption>
        </figure>}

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

        <CaseStudySection id="technology" title="Technology">
          <dl className="case-toolkit">
            {study.toolkit.map(row => <div key={row.area}>
              <dt>{row.area}</dt>
              <dd><span className="case-toolkit-tools">{row.tools.map(tool => <span key={tool}>{tool}</span>)}</span><p>{row.use}</p></dd>
            </div>)}
          </dl>
        </CaseStudySection>

        <CaseStudySection id="contribution" title={study.contributionHeading}>
          <div className="case-contribution">
            <p>{study.contributionIntro}</p>
            <ul>{study.contributions.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        </CaseStudySection>

        <CaseStudySection id="results" title="Results & outcomes"><p>{study.results}</p></CaseStudySection>

        <CaseStudySection id="evidence" title="Visual evidence">
          <div className={'case-study-gallery' + (evidence.some(isTallScreen) ? ' has-screens' : '')}>
            {evidence.map((asset, index) => <CaseStudyEvidence key={asset.label} asset={asset} onPreview={event => openEvidence(index, event.currentTarget)} />)}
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
    <dialog ref={previewRef} className="evidence-preview" aria-label="Project visual evidence preview"
      onCancel={event => { event.preventDefault(); closeEvidence(); }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          moveEvidence(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}
      onClick={event => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeEvidence();
      }}>
      {activeEvidence && <>
        <header className="evidence-preview-header">
          <strong>{activeEvidence.label}</strong>
          <button type="button" className="evidence-preview-close" onClick={closeEvidence} aria-label="Close image preview"><X size={22} /></button>
        </header>
        <figure className="evidence-preview-figure">
          {activeEvidence.chart ? <EvidenceChart key={activeEvidence.chart} name={activeEvidence.chart} />
            : isTallScreen(activeEvidence) ? <div key={activeEvidence.image} className="evidence-preview-scroll" tabIndex={0} role="group" aria-label={activeEvidence.label + ', scroll to see the full screen'}><EvidenceImage asset={activeEvidence} /></div>
            : <EvidenceImage key={activeEvidence.image} asset={{ ...activeEvidence, displayImage: activeEvidence.displayIsFullSize ? activeEvidence.displayImage : activeEvidence.image }} />}
          <figcaption>{activeEvidence.caption}</figcaption>
        </figure>
        <div className="evidence-preview-controls">
          <button type="button" onClick={() => moveEvidence(-1)} disabled={previewIndex === 0} aria-label="Previous image"><ArrowLeft size={20} /></button>
          <span aria-live="polite">{previewIndex + 1} / {evidence.length}</span>
          <button type="button" onClick={() => moveEvidence(1)} disabled={previewIndex === evidence.length - 1} aria-label="Next image"><ArrowRight size={20} /></button>
          {activeEvidence.image && <a href={activeEvidence.image} target="_blank" rel="noopener noreferrer">Open original <ArrowUpRight size={15} /></a>}
        </div>
      </>}
    </dialog>
  </div>, document.body);
}

const compactWorkQuery = '(max-height: 290px), (prefers-reduced-motion: reduce)';

// Reviews of other teams' work share the wheel but keep their own label.
const collection = [...projects, ...reviews];
// How far the outermost folders of the ring reach sideways, as a share of its radius.
const ringReach = Math.max(...collection.map((_, index) => Math.abs(Math.sin(index * 2 * Math.PI / collection.length))));
const entryLabel = entry => (reviews.includes(entry) ? 'REVIEW / ' : 'PROJECT / ') + entry.number;

function WorkWheel({ onOpen: openProject }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const wheelRef = useRef(null);
  const progressRef = useRef(null);
  const indexRef = useRef(null);
  const activeIndexRef = useRef(0);
  const swipeRef = useRef(null);
  const suppressClickRef = useRef(0);
  const [compact, setCompact] = useState(() => window.matchMedia(compactWorkQuery).matches);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = collection[activeIndex];

  const selectIndex = useCallback(index => {
    if (activeIndexRef.current === index) return;
    activeIndexRef.current = index;
    setActiveIndex(index);
  }, []);

  const drawWheel = useCallback(value => {
    const progress = clamp(value, 0, 1);
    const turns = progress * collection.length;
    const phase = clamp(turns, 0, 1);
    const blend = phase * phase * (3 - 2 * phase);
    const position = clamp(turns - 1, 0, collection.length - 1);
    const stage = stageRef.current;
    const wheel = wheelRef.current;
    if (!stage || !wheel) return;
    const narrow = stage.clientWidth < 620 || stage.clientHeight < 350;
    stage.classList.toggle('is-narrow', narrow);
    const cards = [...wheel.querySelectorAll('.project-folder')];
    const ringRadius = (stage.querySelector('.work-orbit-guide')?.offsetWidth || 0) / 2;
    stage.classList.toggle('is-dense-orbit', narrow && ringRadius < (stage.clientHeight < 400 ? 125 : 106) && blend < .55);
    // Inside a phone-sized ring, a two-line title needs the space of the role line.
    stage.classList.toggle('is-narrow-ring', narrow && blend < .55);
    const cardHeight = cards[0]?.offsetHeight || 130;
    const cardWidth = cards[0]?.offsetWidth || 180;
    // The oval is wide enough for two buttons side by side between the side folders.
    const roomyStretch = (cardWidth + 296) / (2 * Math.max(1, ringRadius) * ringReach);
    const ringStretch = narrow ? (stage.clientWidth < 420 ? .97 : 1.18) / ringReach : clamp(roomyStretch, 1.24, 1.9);
    stage.style.setProperty('--ring-stretch', ringStretch);
    const spacing = narrow
      ? Math.min(stage.clientWidth * .3, 150)
      : Math.min(stage.clientHeight * .26, 195);
    const carouselScale = narrow
      ? Math.min(2.5, Math.max(1.15, Math.min(stage.clientWidth / (cardWidth * 1.62), stage.clientHeight / (cardHeight * 2.3))))
      : Math.min(1.85, Math.max(1.4, stage.clientHeight / (cardHeight * 2.25)));
    const carouselOffset = stage.clientWidth * .14;
    // On narrow stages the label and the open folder form one centered group.
    const labelHeight = stage.querySelector('.work-center')?.offsetHeight || 0;
    const folderHeight = cardHeight * carouselScale;
    const groupHeight = Math.min(stage.clientHeight - 12, labelHeight + folderHeight + 40);
    const folderShift = (groupHeight - folderHeight) / 2;
    const labelShift = (groupHeight - labelHeight) / 2;
    // The overview ring unfolds into a vertical, perspective carousel.
    cards.forEach((card, index) => {
      const initialAngle = index * 360 / collection.length;
      const radians = initialAngle * Math.PI / 180;
      const distance = index - position;
      const depth = Math.min(1, Math.abs(distance));
      const ringX = Math.sin(radians) * ringRadius * ringStretch;
      const ringY = -Math.cos(radians) * ringRadius;
      const carouselX = narrow ? distance * spacing : carouselOffset;
      const carouselY = narrow ? folderShift : distance * spacing;
      const targetX = ringX + (carouselX - ringX) * blend;
      const targetY = ringY + (carouselY - ringY) * blend;
      const tilt = clamp(distance * 37, -76, 76) * blend;
      const scale = 1 + (carouselScale * (1 - depth * .31) - 1) * blend;
      const horizontalRoom = Math.max(0, (stage.clientWidth - cardWidth * scale) / 2 - 6);
      const verticalRoom = Math.max(0, (stage.clientHeight - cardHeight * scale) / 2 - 8);
      const x = clamp(targetX, -horizontalRoom, horizontalRoom);
      const y = clamp(targetY, -verticalRoom, verticalRoom);
      const carouselVisibility = clamp((1.65 - Math.abs(distance)) / .6, 0, 1);
      const opacity = 1 - (1 - carouselVisibility) * blend;
      const shown = opacity > .035;

      const perspective = narrow ? 'rotateY(' + -tilt + 'deg)' : 'rotateX(' + tilt + 'deg)';
      card.style.setProperty('--folder-motion', 'translate(-50%, -50%) translate(' + x + 'px, ' + y + 'px) perspective(900px) ' + perspective + ' scale(' + scale + ')');
      // Neighbours peek out behind the open folder, so their half-hidden titles fade out.
      // The title also fades while it changes size between the ring and the open folder.
      const resize = clamp(Math.abs(blend - .55) * 6, 0, 1);
      card.style.setProperty('--folder-copy', narrow ? (1 - blend * clamp(depth * 1.8, 0, 1)) * resize : 1);
      card.style.setProperty('--folder-highlight', clamp((blend - .7) * 4, 0, 1) * clamp(1 - depth * 1.8, 0, 1));
      card.style.setProperty('--folder-opacity', opacity);
      card.style.setProperty('--folder-visibility', shown ? 'visible' : 'hidden');
      card.style.setProperty('--folder-pointer', opacity > .55 ? 'auto' : 'none');
      card.style.setProperty('--folder-layer', 20 - Math.round(Math.abs(distance) * 3));
    });

    stage.style.setProperty('--work-center-shift', (narrow ? 0 : -stage.clientWidth * .23 * blend) + 'px');
    stage.style.setProperty('--work-center-shift-y', (narrow ? -labelShift * blend : 0) + 'px');
    // The label steps aside while the folder passes in front of it.
    stage.style.setProperty('--work-center-opacity', narrow ? Math.max(clamp(1 - blend * 6, 0, 1), clamp((blend - .8) * 5, 0, 1)) : 1);
    if (narrow) {
      const ringWidth = Math.min(stage.clientWidth * .39, ringRadius * 1.2, 162);
      const carouselWidth = Math.min(stage.clientWidth * .9, 340);
      stage.style.setProperty('--work-center-width', (ringWidth + (carouselWidth - ringWidth) * blend) + 'px');
    } else {
      // Fit between the side folders of the ring, then between the stage edge and the open folder.
      const ringWidth = 2 * ringRadius * ringStretch * ringReach - cardWidth - 18;
      const carouselWidth = Math.min(stage.clientWidth * .54, stage.clientWidth * .74 - cardWidth * carouselScale * 1.12 - 24);
      const fit = value => clamp(value, 145, 290);
      stage.style.setProperty('--work-center-width', (fit(ringWidth) + (fit(carouselWidth) - fit(ringWidth)) * blend) + 'px');
    }
    stage.style.setProperty('--work-ring-opacity', 1 - blend);
    if (progressRef.current) progressRef.current.style.transform = 'scaleX(' + Math.max(.025, progress) + ')';
    selectIndex(Math.round(position));
  }, [selectIndex]);

  const selectCompact = index => {
    selectIndex(index);
    if (progressRef.current) progressRef.current.style.transform = 'scaleX(' + Math.max(.025, index / Math.max(1, collection.length - 1)) + ')';
  };

  useEffect(() => {
    const query = window.matchMedia(compactWorkQuery);
    const update = event => setCompact(event.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (compact) {
      if (progressRef.current) progressRef.current.style.transform = 'scaleX(' + Math.max(.025, activeIndexRef.current / Math.max(1, collection.length - 1)) + ')';
      return;
    }

    const section = sectionRef.current;
    const sticky = section?.querySelector('.work-sticky');
    if (!section || !sticky) return;
    const readProgress = () => {
      const distance = section.offsetHeight - sticky.offsetHeight;
      return clamp(distance > 0 ? -section.getBoundingClientRect().top / distance : 0, 0, 1);
    };

    let frame = 0;
    let previousTime = 0;
    let current = readProgress();
    let target = current;
    drawWheel(current);

    const animate = time => {
      frame = 0;
      const elapsed = previousTime ? Math.min(50, time - previousTime) : 16;
      previousTime = time;
      // Time-based easing keeps wheel momentum consistent across refresh rates.
      current += (target - current) * (1 - Math.exp(-elapsed / 76));
      if (Math.abs(target - current) < .0005) current = target;
      drawWheel(current);
      if (current !== target) frame = requestAnimationFrame(animate);
      else previousTime = 0;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(animate);
    };
    const update = () => {
      const next = readProgress();
      if (next === target) return;
      target = next;
      schedule();
    };
    const resize = () => {
      target = readProgress();
      schedule();
    };
    const resizeObserver = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(stageRef.current);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', resize);
    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', resize);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [compact, drawWheel]);

  useEffect(() => {
    const track = indexRef.current;
    const selected = track?.querySelector('button.is-active');
    if (!track || !selected || track.scrollWidth <= track.clientWidth) return;
    const trackBounds = track.getBoundingClientRect();
    const bounds = selected.getBoundingClientRect();
    const left = track.scrollLeft + bounds.left - trackBounds.left - (track.clientWidth - bounds.width) / 2;
    track.scrollTo({ left, behavior: compact ? 'instant' : 'smooth' });
  }, [activeIndex, compact]);
  const jumpTo = index => {
    if (compact) {
      selectCompact(index);
      return;
    }
    const section = sectionRef.current;
    if (!section) return;
    const maxScroll = Math.max(0, section.offsetHeight - section.querySelector('.work-sticky').offsetHeight);
    const target = section.getBoundingClientRect().top + window.scrollY + maxScroll * (index + 1) / collection.length;
    window.scrollTo({ top: target, behavior: 'smooth' });
  };

  const startSwipe = event => {
    if (event.pointerType !== 'touch' || !event.isPrimary) return;
    suppressClickRef.current = 0;
    swipeRef.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
  };
  const endSwipe = event => {
    const start = swipeRef.current;
    swipeRef.current = null;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.35) return;
    suppressClickRef.current = performance.now() + 350;
    jumpTo(clamp(activeIndexRef.current + (dx < 0 ? 1 : -1), 0, collection.length - 1));
  };
  const cancelSwipe = () => { swipeRef.current = null; };
  const guardSwipeClick = event => {
    if (event.detail > 0 && performance.now() < suppressClickRef.current) {
      event.preventDefault();
      event.stopPropagation();
    }
  };
  const handleIndexKey = (event, index) => {
    const offsets = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 };
    let next;
    if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = collection.length - 1;
    else if (event.key in offsets) next = clamp(index + offsets[event.key], 0, collection.length - 1);
    else return;

    event.preventDefault();
    indexRef.current?.querySelectorAll('button')[next]?.focus({ preventScroll: true });
    if (next !== activeIndexRef.current) jumpTo(next);
  };

  const visibleProjects = compact ? [activeProject] : collection;

  return <section className={'work-section' + (compact ? ' is-compact' : '')} aria-labelledby="all-projects-title" ref={sectionRef}>
      <div className="work-sticky">
        <div className="work-heading reveal">
          <div><p className="section-eyebrow">Selected work</p><h2 id="all-projects-title">Ideas, <em>in practice.</em></h2></div>
          <p>Browse {projects.length} projects and a technical review of another team's published work.</p>
        </div>
        <div className="work-index reveal">
          <div ref={indexRef} className="work-index-list" role="group" aria-label="Select project">
            {collection.map((project, index) => <button type="button" key={project.number} className={index === activeIndex ? 'is-active' : ''} aria-pressed={index === activeIndex} onClick={() => jumpTo(index)} onKeyDown={event => handleIndexKey(event, index)}>
              <span className="project-select-number">{project.number}</span><span className="project-select-name">{project.title}</span>
            </button>)}
          </div>
          <div className="work-progress" aria-hidden="true"><span ref={progressRef} /></div>
          {!compact && <span className="work-scroll-hint"><ArrowDown size={15} /><span className="work-scroll-hint-desktop">Scroll to unfold · Choose a project</span><span className="work-scroll-hint-touch">Scroll or swipe · Tap a project</span></span>}
          <span className="sr-only" aria-live={compact ? 'polite' : 'off'}>{activeProject.title} selected</span>
        </div>
        <div ref={stageRef} className="work-stage reveal" onPointerDown={startSwipe} onPointerUp={endSwipe}
          onPointerCancel={cancelSwipe} onClickCapture={guardSwipeClick}>
          <div className="work-orbit-guide" aria-hidden="true" />
          <div ref={wheelRef} className="work-wheel">
            {visibleProjects.map(project => {
              const index = collection.indexOf(project);
              return <ProjectFolder key={project.number} project={project}
                active={index === activeIndex} angle={index * 360 / collection.length}
                onOpen={event => openProject(project, event.currentTarget)} />;
            })}
          </div>
          {compact && <ProjectLink project={activeProject} />}
          {!compact && <div className="work-center">
            <div className="work-center-content" key={activeProject.number}>
              <span className="work-center-label">{entryLabel(activeProject)}</span>
              <h3>{activeProject.title}</h3>
              <p>{activeProject.highlight}</p>
              <div className="work-center-actions">
                <button type="button" className="work-center-open" onClick={event => openProject(activeProject, wheelRef.current?.querySelector('.work-wheel-card.is-active') || event.currentTarget)}>{reviews.includes(activeProject) ? 'Read review' : 'Read case study'} <ArrowUpRight size={15} /></button>
                <ProjectLink project={activeProject} />
              </div>
            </div>
          </div>}
        </div>
      </div>
    </section>;
}

function Work() {
  const [modal, setModal] = useState(null);

  const openProject = (project, source) => {
    setModal({ project, origin: source instanceof HTMLElement ? { element: source, rect: source.getBoundingClientRect() } : null });
  };

  return <div id="work">
    <WorkWheel onOpen={openProject} />
    {modal && <ProjectModal project={modal.project} origin={modal.origin} onClose={() => setModal(null)} />}
  </div>;
}
function Contact() {
  return <section className="contact-section" id="contact" aria-labelledby="contact-title">
    <div className="contact-main reveal">
      <LiquidOrb />
      <h2 id="contact-title">Let’s build <em>something useful.</em></h2>
      <div className="contact-actions" role="group" aria-label="Contact and social links">
        <a href={'mailto:' + profile.email} aria-label={'Email ' + profile.email} title={profile.email}>
          <Mail size={20} aria-hidden="true" />
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
          <Linkedin size={20} aria-hidden="true" />
        </a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
          <Github size={20} aria-hidden="true" />
        </a>
        <a href={profile.instagram} target="_blank" rel="noopener noreferrer" aria-label={'Instagram ' + profile.instagramHandle} title={profile.instagramHandle}>
          <Instagram size={20} aria-hidden="true" />
        </a>
        <a href={profile.cv} download aria-label="Download CV (PDF)" title="Download CV (PDF)">
          <FileDown size={20} aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>;
}
function Footer() {
  return <footer className="footer">
    <a className="footer-brand" href="#top"><span className="brand-mark" aria-hidden="true">G<span>.</span></span><span>Gibran<span>.</span></span></a>
    <p>Designed & built by {profile.fullName} · © {new Date().getFullYear()}</p>
    <a className="back-to-top" href="#top">Back to top <ArrowUpRight size={17} /></a>
  </footer>;
}

export default function App() {
  // The intro plays once per browser session. A link to a section opens that section instead.
  const [startSection] = useState(linkedSection);
  const [heroEntrance] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [intro, setIntro] = useState(() => (!heroEntrance || startSection || introSeen() ? 'done' : 'playing'));
  // The page starts its own entrance as soon as the intro window begins to open.
  const introDone = intro !== 'playing';
  const [menuOpen, setMenuOpen] = useState(false);
  const openIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setIntro('opening');
  }, []);
  const finishIntro = useCallback(() => setIntro('done'), []);
  useLayoutEffect(() => {
    document.documentElement.classList.remove('is-booting');
    document.documentElement.classList.toggle('intro-active', !introDone);
    return () => document.documentElement.classList.remove('intro-active');
  }, [introDone]);
  useLayoutEffect(() => {
    const { pathname, search, hash } = window.location;
    if (hash && !startSection) window.history.replaceState(window.history.state, '', pathname + search);
    // Ignore the previous scroll position while loading, then let Back and Forward restore it as usual.
    window.history.scrollRestoration = 'manual';
    // index.html turns smooth scrolling off while loading, so the browser cannot move the page away from the linked section.
    const root = document.documentElement;
    let smoothTimer = 0;
    const goToStart = () => {
      if (startSection) document.getElementById(startSection)?.scrollIntoView({ behavior: 'instant' });
      else window.scrollTo({ top: 0, behavior: 'instant' });
    };
    goToStart();
    // Fonts can change the height of the sections above, so align once more unless the visitor has moved.
    let moved = false;
    const stay = () => { moved = true; };
    const inputs = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
    if (startSection) {
      inputs.forEach(type => window.addEventListener(type, stay, { once: true, passive: true }));
      document.fonts?.ready.then(() => { if (!moved) goToStart(); });
    }
    const restore = () => {
      if (startSection && !moved) goToStart();
      window.history.scrollRestoration = 'auto';
      smoothTimer = window.setTimeout(() => root.style.removeProperty('scroll-behavior'), 500);
    };
    if (document.readyState === 'complete') restore();
    else window.addEventListener('load', restore, { once: true });
    return () => {
      stay();
      window.clearTimeout(smoothTimer);
      window.removeEventListener('load', restore);
      inputs.forEach(type => window.removeEventListener(type, stay));
    };
  }, [startSection]);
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
    }, { threshold: 0.07, rootMargin: '0px 0px -24px 0px' });

    items.forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const frame = document.querySelector('.site-frame');
    if (!frame) return undefined;

    const motion = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const selector = '.button, .header-contact, .work-center-open, .contact-actions a, .back-to-top';
    let activeButton = null;

    const reset = () => {
      activeButton?.style.removeProperty('--magnetic-x');
      activeButton?.style.removeProperty('--magnetic-y');
      activeButton = null;
    };

    const move = event => {
      if (!motion.matches || event.pointerType !== 'mouse') return;
      const button = event.target.closest(selector);
      if (button !== activeButton) reset();
      if (!button) return;

      activeButton = button;
      const bounds = button.getBoundingClientRect();
      const x = clamp((event.clientX - bounds.left - bounds.width / 2) * .13, -7, 7);
      const y = clamp((event.clientY - bounds.top - bounds.height / 2) * .16, -5, 5);
      button.style.setProperty('--magnetic-x', x + 'px');
      button.style.setProperty('--magnetic-y', y + 'px');
    };

    const leave = event => {
      if (activeButton && !activeButton.contains(event.relatedTarget)) reset();
    };

    frame.addEventListener('pointermove', move);
    frame.addEventListener('pointerout', leave);
    frame.addEventListener('pointerleave', reset);
    window.addEventListener('blur', reset);
    motion.addEventListener('change', reset);

    return () => {
      reset();
      frame.removeEventListener('pointermove', move);
      frame.removeEventListener('pointerout', leave);
      frame.removeEventListener('pointerleave', reset);
      window.removeEventListener('blur', reset);
      motion.removeEventListener('change', reset);
    };
  }, []);


  return <div className="portfolio-app">
    <ReadingProgress />
    {intro !== 'done' && <IntroScreen onOpen={openIntro} onComplete={finishIntro} />}
    <div className={'site-frame' + (introDone ? ' is-ready' : '') + (introDone && heroEntrance ? ' has-hero-entrance' : '')} inert={!introDone}>
      <a className="skip-to-content" href="#main-content">SKIP TO CONTENT</a>
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <AdaptiveNavigation />
      <main id="main-content" tabIndex={-1}><Hero /><Work /><ModelPlayground /><About /><Experience /><TechStack /><Contact /></main>
      <Footer />
    </div>
  </div>;
}
