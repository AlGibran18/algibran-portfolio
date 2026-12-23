import { useEffect, useRef, useState } from 'react';
import ContactOrb from './ContactOrb.jsx';
import { createLiquidGlass } from './liquidGlass.js';

const clamp = value => Math.max(-1, Math.min(1, value));

export default function LiquidOrb() {
  const orbRef = useRef(null);
  const canvasRef = useRef(null);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    const orb = orbRef.current;
    const canvas = canvasRef.current;
    if (!orb) return undefined;
    const glass = createLiquidGlass(canvas);
    if (!glass) {
      setSupported(false);
      return undefined;
    }

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let maxPixelRatio = window.matchMedia('(pointer: coarse)').matches ? 1.5 : 2;
    const lean = { x: 0, y: 0 };
    const velocity = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const ripple = { x: 0, y: 0, age: 9 };
    let time = 6;
    let frame = 0;
    let previousTime = 0;
    let slowFrames = 0;
    let inView = !('IntersectionObserver' in window);

    const paint = () => glass.draw({ time, lean, stretch: velocity, ripple });
    const spring = (axis, seconds) => {
      velocity[axis] += ((target[axis] - lean[axis]) * 46 - velocity[axis] * 6.4) * seconds;
      lean[axis] += velocity[axis] * seconds;
    };
    const animate = timestamp => {
      frame = 0;
      // Lower the resolution when the device cannot keep up.
      if (previousTime) slowFrames = Math.max(0, slowFrames + (timestamp - previousTime > 26 ? 1 : -1));
      if (slowFrames > 24 && maxPixelRatio > .75) {
        maxPixelRatio = Math.max(.75, Math.min(maxPixelRatio, window.devicePixelRatio || 1) * .75);
        slowFrames = 0;
        resize();
      }
      const elapsed = previousTime ? Math.min(.05, (timestamp - previousTime) / 1000) : .016;
      previousTime = timestamp;
      time += elapsed;
      ripple.age += elapsed;
      // Small fixed steps keep the spring stable on slow frames.
      const steps = Math.ceil(elapsed / .009);
      for (let i = 0; i < steps; i++) { spring('x', elapsed / steps); spring('y', elapsed / steps); }
      paint();
      frame = requestAnimationFrame(animate);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;
      if (inView && !document.hidden && !motion.matches) frame = requestAnimationFrame(animate);
      else paint();
    };
    const resize = () => {
      const width = Math.max(1, Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio || 1, maxPixelRatio)));
      if (canvas.width !== width) {
        canvas.width = width;
        canvas.height = width;
      }
      paint();
    };

    const locate = event => {
      const bounds = orb.getBoundingClientRect();
      return {
        x: clamp((event.clientX - bounds.left) / bounds.width * 2 - 1),
        y: clamp(1 - (event.clientY - bounds.top) / bounds.height * 2),
      };
    };
    const follow = event => { if (!motion.matches) Object.assign(target, locate(event)); };
    const press = event => {
      if (motion.matches) return;
      follow(event);
      Object.assign(ripple, locate(event), { age: 0 });
      velocity.y -= 1.6;
    };
    const release = () => { target.x = 0; target.y = 0; };
    const releaseTouch = event => { if (event.pointerType !== 'mouse') release(); };
    const lost = event => { event.preventDefault(); setSupported(false); };

    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver(entries => { inView = entries[entries.length - 1].isIntersecting; sync(); }, { threshold: .08 }) : null;
    const resizeObserver = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
    const listeners = [['pointermove', follow], ['pointerdown', press], ['pointerup', releaseTouch], ['pointercancel', release], ['pointerleave', release]];
    resize();
    observer?.observe(orb);
    resizeObserver?.observe(orb);
    listeners.forEach(([name, handler]) => orb.addEventListener(name, handler));
    canvas.addEventListener('webglcontextlost', lost);
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    sync();

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      resizeObserver?.disconnect();
      listeners.forEach(([name, handler]) => orb.removeEventListener(name, handler));
      canvas.removeEventListener('webglcontextlost', lost);
      motion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      glass.dispose();
    };
  }, []);

  // Browsers without WebGL keep the lighter 2D orb.
  if (!supported) return <ContactOrb />;
  return <div ref={orbRef} className="contact-orb liquid-orb" aria-hidden="true"><canvas ref={canvasRef} /></div>;
}
