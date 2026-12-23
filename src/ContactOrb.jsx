import { useEffect, useRef } from 'react';

const size = 360;
const waveLayers = [
  { phase: 2.1, frequency: .78, speed: .63, amplitude: 47, offset: -9, thickness: 20, colors: ['#dff3bb', '#9ccb6a', '#6f9f4f', '#d9efb0'] },
  { phase: -.4, frequency: .91, speed: -.51, amplitude: 31, offset: 7, thickness: 15, colors: ['#8fb487', '#3f6b3c', '#5f8a55', '#d3e4cb'] },
  { phase: .85, frequency: .68, speed: .73, amplitude: 26, offset: 3, thickness: 11, colors: ['#d8f7a8', '#a9dd62', '#c8f58a', '#eef8d0'] },
  { phase: 3.45, frequency: .74, speed: -.68, amplitude: 21, offset: -2, thickness: 9, colors: ['#c9dcae', '#86ad68', '#b4cf94', '#e6efd6'] },
  { phase: 1.2, frequency: 1.04, speed: .43, amplitude: 19, offset: 6, thickness: 8, colors: ['#e3efd9', '#7fa678', '#577f57', '#c5dabd'] },
];

function drawStrand(context, layer, time, lean, horizontal, lightweight) {
  const gradient = context.createLinearGradient(0, 0, size, 0);
  layer.colors.forEach((color, index) => gradient.addColorStop(index / (layer.colors.length - 1), color));

  const points = [];
  for (let x = -16; x <= size + 16; x += lightweight ? 6 : 3) {
    const position = Math.min(1, Math.max(0, x / size));
    const edge = 2 * position - 1;
    const envelope = Math.sin(Math.PI * position) ** .8;
    // Compress the flow near the rim and bend it along the curved lens.
    const refractedPosition = position + edge * (1 - envelope) * .09;
    const phase = refractedPosition * Math.PI * 2 * layer.frequency + layer.phase + time * layer.speed + horizontal * .8;
    const breathing = .87 + .13 * Math.sin(time * .57 + layer.phase);
    const curl = Math.sign(edge) * Math.abs(edge) ** 7 * Math.sin(time * .58 + layer.phase) * 24;
    const y = size / 2 + layer.offset + Math.sin(phase) * layer.amplitude * envelope * breathing
      + Math.sin(phase * 2.05 - time * .46) * envelope * 7 + curl + lean * envelope;
    const halfWidth = layer.thickness * (.25 + envelope * .75) * (.42 + .58 * Math.sin(phase + 1.1) ** 2);
    points.push({ x, y, halfWidth });
  }

  const ribbon = new Path2D();
  points.forEach(({ x, y, halfWidth }, index) => {
    if (index === 0) ribbon.moveTo(x, y - halfWidth);
    else ribbon.lineTo(x, y - halfWidth);
  });
  for (let index = points.length - 1; index >= 0; index--) {
    const { x, y, halfWidth } = points[index];
    ribbon.lineTo(x, y + halfWidth * .72);
  }
  ribbon.closePath();

  context.save();
  context.fillStyle = gradient;
  if (lightweight) {
    // A single CSS blur softens all ribbons on smaller or lower-power devices.
    context.globalAlpha = .55;
    context.fill(ribbon);
    context.globalAlpha = .13;
    context.strokeStyle = gradient;
    context.lineWidth = 7;
    context.lineJoin = 'round';
    context.stroke(ribbon);
  } else {
    context.globalAlpha = .43;
    context.filter = 'blur(8px)';
    context.fill(ribbon);
    context.globalAlpha = .79;
    context.filter = 'blur(2.7px)';
    context.fill(ribbon);
  }
  // A fine, translucent caustic follows the moving surface of each ribbon.
  context.beginPath();
  points.forEach(({ x, y, halfWidth }, index) => {
    const highlight = y - halfWidth * .62;
    if (index === 0) context.moveTo(x, highlight);
    else context.lineTo(x, highlight);
  });
  context.lineWidth = 1.6;
  context.strokeStyle = '#fffdf6';
  context.globalAlpha = .3;
  if (!lightweight) context.filter = 'blur(1.5px)';
  context.stroke();
  context.restore();
}

function drawOrb(context, time, lean, horizontal, lightweight) {
  context.clearRect(0, 0, size, size);
  for (const layer of waveLayers) drawStrand(context, layer, time, lean, horizontal, lightweight);

  // Soft reflected light gives the liquid a second, refracted depth.
  context.save();
  const reflection = context.createRadialGradient(181 + Math.sin(time * .51) * 25 + horizontal * 38, 185 + lean, 3, 180, 185, 116);
  reflection.addColorStop(0, '#fffcebc2');
  reflection.addColorStop(.43, '#fff9e746');
  reflection.addColorStop(1, '#fff9e700');
  context.translate(0, 185);
  context.scale(1, .27);
  context.translate(0, -185);
  context.fillStyle = reflection;
  context.fillRect(0, 0, size, size);
  context.restore();
}
export default function ContactOrb() {
  const orbRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const orb = orbRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!orb || !context) return undefined;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const lowPower = window.matchMedia('(pointer: coarse)').matches || (navigator.hardwareConcurrency || 8) <= 4;
    const frameInterval = 1000 / (lowPower ? 24 : 30);
    const maxPixelRatio = lowPower ? 1 : 1.5;
    orb.classList.toggle('is-lightweight', lowPower);
    let inView = !('IntersectionObserver' in window);
    let frame = 0;
    let previousTime = 0;
    let previousPaint = 0;
    let time = 0;
    let lean = 0;
    let targetLean = 0;
    let horizontal = 0;
    let targetHorizontal = 0;

    let lastLightX = '';
    let lastLightY = '';
    const paint = () => {
      drawOrb(context, time, lean, horizontal, lowPower);
      const lightX = (26 + horizontal * 23).toFixed(2) + '%';
      const lightY = (15 + lean * .55).toFixed(2) + '%';
      if (lightX !== lastLightX) {
        orb.style.setProperty('--orb-light-x', lightX);
        lastLightX = lightX;
      }
      if (lightY !== lastLightY) {
        orb.style.setProperty('--orb-light-y', lightY);
        lastLightY = lightY;
      }
    };
    const resize = () => {
      const width = Math.max(1, Math.round(orb.clientWidth * Math.min(window.devicePixelRatio || 1, maxPixelRatio)));
      canvas.width = width;
      canvas.height = width;
      context.setTransform(width / size, 0, 0, width / size, 0, 0);
      paint();
    };

    const animate = timestamp => {
      frame = 0;
      if (!inView || document.hidden || motion.matches) return;
      if (previousTime) time += Math.min(timestamp - previousTime, 70) / 1000;
      previousTime = timestamp;
      if (timestamp - previousPaint >= frameInterval - 2) {
        lean += (targetLean - lean) * .12;
        horizontal += (targetHorizontal - horizontal) * .12;
        paint();
        previousPaint = timestamp;
      }
      frame = requestAnimationFrame(animate);
    };

    const sync = () => {
      if (inView && !document.hidden && !motion.matches) {
        if (!frame) {
          previousTime = 0;
          frame = requestAnimationFrame(animate);
        }
      } else {
        cancelAnimationFrame(frame);
        frame = 0;
        previousTime = 0;
        if (motion.matches) {
          lean = 0;
          targetLean = 0;
          horizontal = 0;
          targetHorizontal = 0;
        }
        paint();
      }
    };

    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver(entries => {
        inView = entries[entries.length - 1].isIntersecting;
        sync();
      }, { threshold: .12 })
      : null;
    const resizeObserver = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;

    const pointerMove = event => {
      if (motion.matches) return;
      const bounds = orb.getBoundingClientRect();
      const x = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
      const y = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));
      targetHorizontal = (x - .5) * 2;
      targetLean = (y - .5) * 42;
    };
    const pointerLeave = () => {
      targetLean = 0;
      targetHorizontal = 0;
    };
    const pointerUp = event => {
      if (event.pointerType === 'touch') pointerLeave();
    };
    resize();
    observer?.observe(orb);
    resizeObserver?.observe(orb);
    if (!resizeObserver) window.addEventListener('resize', resize);
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    orb.addEventListener('pointermove', pointerMove);
    orb.addEventListener('pointerdown', pointerMove);
    orb.addEventListener('pointerup', pointerUp);
    orb.addEventListener('pointercancel', pointerLeave);
    orb.addEventListener('pointerleave', pointerLeave);
    sync();

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener('resize', resize);
      motion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      orb.removeEventListener('pointermove', pointerMove);
      orb.removeEventListener('pointerdown', pointerMove);
      orb.removeEventListener('pointerup', pointerUp);
      orb.removeEventListener('pointercancel', pointerLeave);
      orb.removeEventListener('pointerleave', pointerLeave);
    };
  }, []);

  return <div ref={orbRef} className="contact-orb" aria-hidden="true">
    <canvas ref={canvasRef} className="contact-orb-waves" />
  </div>;
}
