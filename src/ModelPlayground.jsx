import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw, Trash2 } from 'lucide-react';
import { createDataset, createNetwork, HIDDEN_UNITS } from './tinyNetwork.js';
import './playground.css';

const datasets = [
  { id: 'moons', label: 'Moons' },
  { id: 'rings', label: 'Rings' },
  { id: 'spiral', label: 'Spiral' },
];
const classes = [
  { label: 'Orange', shape: 'diamond', color: [255, 158, 107] },
  { label: 'Green', shape: 'circle', color: [200, 245, 138] },
];
const background = [24, 34, 28];
const field = { columns: 72, rows: 45 };
const stepsPerSecond = 120;
const stepBudget = 900;
const maxPoints = 160;

const css = color => 'rgb(' + color.join(',') + ')';

function drawMarker(context, x, y, size, label) {
  context.beginPath();
  if (classes[label].shape === 'circle') context.arc(x, y, size, 0, Math.PI * 2);
  else {
    const reach = size * 1.25;
    context.moveTo(x, y - reach);
    context.lineTo(x + reach, y);
    context.lineTo(x, y + reach);
    context.lineTo(x - reach, y);
    context.closePath();
  }
  context.fillStyle = css(classes[label].color);
  context.fill();
  context.lineWidth = 2;
  context.strokeStyle = css(background);
  context.stroke();
}

// Marching squares: trace where the predicted probability crosses 50%.
function traceBoundary(context, values, width, height) {
  const { columns, rows } = field;
  const at = (column, row) => values[row * columns + column] - .5;
  const px = column => (column + .5) / columns * width;
  const py = row => (row + .5) / rows * height;
  context.beginPath();
  for (let row = 0; row < rows - 1; row++) {
    for (let column = 0; column < columns - 1; column++) {
      const corners = [[column, row], [column + 1, row], [column + 1, row + 1], [column, row + 1]];
      const crossings = [];
      corners.forEach((from, index) => {
        const to = corners[(index + 1) % 4];
        const a = at(...from);
        const b = at(...to);
        if ((a < 0) === (b < 0)) return;
        const mix = a / (a - b);
        crossings.push([px(from[0] + (to[0] - from[0]) * mix), py(from[1] + (to[1] - from[1]) * mix)]);
      });
      for (let i = 0; i + 1 < crossings.length; i += 2) {
        context.moveTo(...crossings[i]);
        context.lineTo(...crossings[i + 1]);
      }
    }
  }
  context.stroke();
}

export default function ModelPlayground() {
  const canvasRef = useRef(null);
  const simulation = useRef(null);
  const [dataset, setDataset] = useState('moons');
  const [label, setLabel] = useState(1);
  const [message, setMessage] = useState('');

  if (!simulation.current) {
    simulation.current = {
      network: createNetwork(), points: createDataset('moons'), remaining: stepBudget,
      cursor: null, wake: () => {},
    };
  }
  const [stats, setStats] = useState(() => ({
    accuracy: null, loss: null, steps: 0, points: simulation.current.points.length, training: true,
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    const sim = simulation.current;
    const buffer = document.createElement('canvas');
    buffer.width = field.columns;
    buffer.height = field.rows;
    const bufferContext = buffer.getContext('2d');
    const pixels = bufferContext.createImageData(field.columns, field.rows);
    const values = new Float32Array(field.columns * field.rows);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let height = 0;
    let frame = 0;
    let previousTime = 0;
    let owed = 0;
    let lastReport = 0;
    let onScreen = false;

    const draw = () => {
      if (!width || !height) return;
      const { network, points, cursor } = sim;
      for (let row = 0, index = 0; row < field.rows; row++) {
        for (let column = 0; column < field.columns; column++, index++) {
          const value = points.length
            ? network.predict((column + .5) / field.columns * 2 - 1, (row + .5) / field.rows * 2 - 1) : .5;
          values[index] = value;
          const color = classes[value >= .5 ? 1 : 0].color;
          const strength = .05 + Math.abs(value - .5) * .56;
          for (let channel = 0; channel < 3; channel++) {
            pixels.data[index * 4 + channel] = background[channel] + (color[channel] - background[channel]) * strength;
          }
          pixels.data[index * 4 + 3] = 255;
        }
      }
      bufferContext.putImageData(pixels, 0, 0);
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = 'high';
      context.drawImage(buffer, 0, 0, width, height);

      if (points.length) {
        context.lineCap = 'round';
        context.strokeStyle = 'rgba(248,248,244,.16)';
        context.lineWidth = 8;
        traceBoundary(context, values, width, height);
        context.strokeStyle = 'rgba(248,248,244,.92)';
        context.lineWidth = 2;
        traceBoundary(context, values, width, height);
      }
      const size = width < 480 ? 5 : 6.5;
      points.forEach(point => drawMarker(context, (point.x + 1) / 2 * width, (point.y + 1) / 2 * height, size, point.label));

      if (cursor) {
        const x = (cursor.x + 1) / 2 * width;
        const y = (cursor.y + 1) / 2 * height;
        context.strokeStyle = '#f8f8f4';
        context.lineWidth = 2;
        context.beginPath();
        context.arc(x, y, 13, 0, Math.PI * 2);
        context.moveTo(x - 20, y); context.lineTo(x - 7, y);
        context.moveTo(x + 7, y); context.lineTo(x + 20, y);
        context.moveTo(x, y - 20); context.lineTo(x, y - 7);
        context.moveTo(x, y + 7); context.lineTo(x, y + 20);
        context.stroke();
      }
    };

    const report = () => setStats({
      ...sim.network.evaluate(sim.points), steps: sim.network.steps,
      points: sim.points.length, training: sim.remaining > 0 && sim.points.length > 0,
    });

    const animate = time => {
      frame = 0;
      const active = sim.points.length > 0 && sim.remaining > 0;
      if (active) {
        const elapsed = previousTime ? Math.min(50, time - previousTime) : 16;
        previousTime = time;
        owed += elapsed / 1000 * stepsPerSecond;
        let count = Math.min(sim.remaining, Math.floor(owed));
        owed -= count;
        // Reduced motion: finish training first, then show only the result.
        if (reduced.matches) count = sim.remaining;
        for (let i = 0; i < count; i++) sim.network.train(sim.points);
        sim.remaining -= count;
      }
      draw();
      const training = sim.points.length > 0 && sim.remaining > 0;
      if (!training || time - lastReport > 120) {
        lastReport = time;
        report();
      }
      if (training) wake();
      else previousTime = 0;
    };
    // Training runs only while the demo is visible.
    const wake = () => { if (!frame && onScreen) frame = requestAnimationFrame(animate); };
    sim.wake = wake;

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    };
    resize();
    const resizeObserver = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(canvas);

    let visibility = null;
    if ('IntersectionObserver' in window) {
      visibility = new IntersectionObserver(entries => {
        onScreen = entries[entries.length - 1].isIntersecting;
        if (onScreen) wake();
        else { cancelAnimationFrame(frame); frame = 0; previousTime = 0; }
      }, { threshold: .25 });
      visibility.observe(canvas);
    } else {
      onScreen = true;
      wake();
    }

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      visibility?.disconnect();
      sim.wake = () => {};
    };
  }, []);

  const restart = useCallback(points => {
    const sim = simulation.current;
    sim.network = createNetwork();
    sim.points = points;
    sim.remaining = stepBudget;
    sim.wake();
  }, []);

  const chooseDataset = id => {
    setDataset(id);
    setMessage(datasets.find(item => item.id === id).label + ' example loaded.');
    restart(createDataset(id));
  };

  const addPoint = (x, y) => {
    const sim = simulation.current;
    // Keep training cheap: the oldest point makes room for the newest one.
    sim.points = [...sim.points.slice(-(maxPoints - 1)), { x, y, label }];
    sim.remaining = stepBudget;
    setDataset(null);
    setMessage(classes[label].label + ' point added. ' + sim.points.length + ' points.');
    sim.wake();
  };

  const place = event => {
    const bounds = event.currentTarget.getBoundingClientRect();
    simulation.current.cursor = null;
    addPoint((event.clientX - bounds.left) / bounds.width * 2 - 1, (event.clientY - bounds.top) / bounds.height * 2 - 1);
  };

  const handleKey = event => {
    const sim = simulation.current;
    const moves = { ArrowLeft: [-.08, 0], ArrowRight: [.08, 0], ArrowUp: [0, -.1], ArrowDown: [0, .1] };
    if (event.key in moves) {
      const { x, y } = sim.cursor || { x: 0, y: 0 };
      const [dx, dy] = moves[event.key];
      sim.cursor = { x: Math.max(-.96, Math.min(.96, x + dx)), y: Math.max(-.96, Math.min(.96, y + dy)) };
      sim.wake();
    } else if (event.key === 'Enter' || event.key === ' ') {
      sim.cursor = sim.cursor || { x: 0, y: 0 };
      addPoint(sim.cursor.x, sim.cursor.y);
    } else return;
    event.preventDefault();
  };

  const status = !stats.points ? 'Waiting for points' : stats.training ? 'Learning' : 'Trained';

  return <section className="playground reveal" id="playground" aria-labelledby="playground-title">
    <div className="playground-copy">
      <p className="playground-eyebrow">Live model</p>
      <h2 id="playground-title">Teach a small <em>neural network.</em></h2>
      <p className="playground-intro">Click or tap the map to add a point. The network learns to separate the two colors while you watch, right in your browser.</p>

      <div className="playground-field" role="group" aria-label="Color of the next point">
        <span className="playground-label" aria-hidden="true">Next point</span>
        <div className="playground-options">
          {classes.map((item, index) => <button type="button" key={item.label} aria-pressed={label === index} onClick={() => setLabel(index)}>
            <span className={'playground-swatch is-' + item.shape} style={{ background: css(item.color) }} aria-hidden="true" />{item.label}
          </button>)}
        </div>
      </div>

      <div className="playground-field" role="group" aria-label="Example data">
        <span className="playground-label" aria-hidden="true">Example data</span>
        <div className="playground-options">
          {datasets.map(item => <button type="button" key={item.id} aria-pressed={dataset === item.id} onClick={() => chooseDataset(item.id)}>{item.label}</button>)}
        </div>
      </div>
    </div>

    <div className="playground-stage">
      <div className="playground-canvas">
        <canvas ref={canvasRef} tabIndex={0} role="application" onClick={place} onKeyDown={handleKey}
          onBlur={() => { simulation.current.cursor = null; simulation.current.wake(); }}
          aria-label="Training map" aria-describedby="playground-help" />
        {!stats.points && <p className="playground-empty" aria-hidden="true">Add points of both colors to begin</p>}
      </div>
      <p id="playground-help" className="sr-only">Use the arrow keys to move the marker and Enter to add a point.</p>
      <div className="playground-bar">
        <dl className="playground-stats">
          <div><dt>Status</dt><dd className={stats.training ? 'is-learning' : ''}>{status}</dd></div>
          <div><dt>Training accuracy</dt><dd>{stats.accuracy === null ? '–' : Math.round(stats.accuracy * 100) + '%'}</dd></div>
          <div><dt>Loss</dt><dd>{stats.loss === null ? '–' : stats.loss.toFixed(3)}</dd></div>
          <div><dt>Steps</dt><dd>{stats.steps}</dd></div>
        </dl>
        <div className="playground-tools">
          <button type="button" onClick={() => { setMessage('Training restarted.'); restart(simulation.current.points); }}><RotateCcw size={16} aria-hidden="true" /> Retrain</button>
          <button type="button" onClick={() => { setDataset(null); setMessage('All points cleared.'); restart([]); }}><Trash2 size={16} aria-hidden="true" /> Clear</button>
        </div>
      </div>
      <p className="playground-note">Two hidden layers of {HIDDEN_UNITS} units, trained with backpropagation and Adam in plain JavaScript. Accuracy is measured on the points shown, not on unseen data.</p>
    </div>
    <span className="sr-only" aria-live="polite">{message}</span>
  </section>;
}
