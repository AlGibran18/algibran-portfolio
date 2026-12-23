import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, MessageCircleQuestion, RotateCcw, Trash2 } from 'lucide-react';
import { createDataset, createNetwork, HIDDEN_UNITS } from './tinyNetwork.js';
import './playground.css';

const datasets = [
  { id: 'moons', label: 'Two curves' },
  { id: 'rings', label: 'Circle' },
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

// Tool -1 asks for a guess; 0 and 1 add an example of that class.
const ASK = -1;
const clampSpot = value => Math.max(-.96, Math.min(.96, value));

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

function describeGuess(value) {
  const index = value >= .5 ? 1 : 0;
  const sure = Math.round((index ? value : 1 - value) * 100);
  return { index, color: classes[index].label.toLowerCase(), sure: Math.min(99, sure) };
}

export default function ModelPlayground() {
  const canvasRef = useRef(null);
  const simulation = useRef(null);
  const [dataset, setDataset] = useState('moons');
  const [tool, setTool] = useState(ASK);
  const [guess, setGuess] = useState(null);
  const [message, setMessage] = useState('');

  if (!simulation.current) {
    simulation.current = {
      network: createNetwork(), points: createDataset('moons'), remaining: stepBudget,
      cursor: null, spot: { x: -.56, y: .74 }, wake: () => {},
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
      const { network, points, spot } = sim;
      const cursor = sim.cursor || (points.length ? spot : null);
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

    const report = () => {
      const { spot } = sim;
      setGuess(spot && sim.points.length ? { ...spot, value: sim.network.predict(spot.x, spot.y) } : null);
      setStats({
        ...sim.network.evaluate(sim.points), steps: sim.network.steps,
        points: sim.points.length, training: sim.remaining > 0 && sim.points.length > 0,
      });
    };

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

  // On phones the map sits below the buttons, so bring it into view after a choice.
  const showMap = () => {
    const canvas = canvasRef.current;
    const { top, bottom } = canvas.getBoundingClientRect();
    if (top >= 0 && bottom <= window.innerHeight) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    canvas.scrollIntoView({ block: 'center', behavior: calm ? 'instant' : 'smooth' });
  };

  const chooseTool = next => {
    const sim = simulation.current;
    setTool(next);
    if (next !== ASK) sim.spot = null;
    sim.wake();
  };

  const ask = (x, y, announce) => {
    const sim = simulation.current;
    sim.spot = { x: clampSpot(x), y: clampSpot(y) };
    if (announce) {
      const answer = sim.points.length ? describeGuess(sim.network.predict(sim.spot.x, sim.spot.y)) : null;
      setMessage(answer ? 'The AI guesses ' + answer.color + ', ' + answer.sure + '% sure.' : 'Add some dots first.');
    }
    sim.wake();
  };

  const addPoint = (x, y) => {
    const sim = simulation.current;
    // Keep training cheap: the oldest point makes room for the newest one.
    sim.points = [...sim.points.slice(-(maxPoints - 1)), { x, y, label: tool }];
    sim.remaining = stepBudget;
    setDataset(null);
    setMessage(classes[tool].label + ' dot added. ' + sim.points.length + ' dots.');
    sim.wake();
  };

  const locate = event => {
    const bounds = event.currentTarget.getBoundingClientRect();
    return [(event.clientX - bounds.left) / bounds.width * 2 - 1, (event.clientY - bounds.top) / bounds.height * 2 - 1];
  };
  const place = event => {
    simulation.current.cursor = null;
    if (tool === ASK) ask(...locate(event), true);
    else addPoint(...locate(event));
  };
  const hover = event => { if (tool === ASK && event.pointerType === 'mouse') ask(...locate(event)); };

  const handleKey = event => {
    const sim = simulation.current;
    const moves = { ArrowLeft: [-.08, 0], ArrowRight: [.08, 0], ArrowUp: [0, -.1], ArrowDown: [0, .1] };
    const { x, y } = sim.cursor || sim.spot || { x: 0, y: 0 };
    if (event.key in moves) {
      const [dx, dy] = moves[event.key];
      sim.cursor = { x: clampSpot(x + dx), y: clampSpot(y + dy) };
      if (tool === ASK) sim.spot = sim.cursor;
      sim.wake();
    } else if (event.key === 'Enter' || event.key === ' ') {
      if (tool === ASK) ask(x, y, true);
      else { sim.cursor = { x, y }; addPoint(x, y); }
    } else return;
    event.preventDefault();
  };

  const correct = stats.accuracy === null ? 0 : Math.round(stats.accuracy * stats.points);
  const allCorrect = correct === stats.points;
  const status = !stats.points ? 'Waiting for examples' : stats.training ? 'The AI is learning…' : 'The AI has finished learning';
  const answer = guess && tool === ASK ? describeGuess(guess.value) : null;

  return <section className="playground reveal" id="playground" aria-labelledby="playground-title">
    <div className="playground-copy">
      <p className="playground-eyebrow">Try it yourself</p>
      <h2 id="playground-title">Watch an AI <em>learn.</em></h2>
      <p className="playground-intro">AI learns from examples, a bit like we do. Each dot is an example. The background shows which color the AI expects in every other spot.</p>

      <ol className="playground-steps">
        <li>
          <h3>Choose a pattern</h3>
          <div className="playground-options" role="group" aria-label="Pattern">
            {datasets.map(item => <button type="button" key={item.id} aria-pressed={dataset === item.id} onClick={() => { chooseDataset(item.id); showMap(); }}>{item.label}</button>)}
          </div>
        </li>
        <li>
          <h3>Ask the AI</h3>
          <p>Pick any empty spot. The AI guesses its color.</p>
          <div className="playground-options">
            <button type="button" aria-pressed={tool === ASK} onClick={() => { chooseTool(ASK); showMap(); }}><MessageCircleQuestion size={17} aria-hidden="true" /> Ask for a guess</button>
          </div>
        </li>
        <li>
          <h3>Teach it something new</h3>
          <p>Add your own dots and see it change its mind.</p>
          <div className="playground-options" role="group" aria-label="Add dots">
            {classes.map((item, index) => <button type="button" key={item.label} aria-pressed={tool === index} onClick={() => { chooseTool(index); showMap(); }}>
              <span className={'playground-swatch is-' + item.shape} style={{ background: css(item.color) }} aria-hidden="true" />Add {item.label.toLowerCase()}
            </button>)}
          </div>
        </li>
      </ol>
    </div>

    <div className="playground-stage">
      <div className="playground-canvas">
        <canvas ref={canvasRef} tabIndex={0} role="application" onClick={place} onPointerMove={hover} onKeyDown={handleKey}
          onBlur={() => { simulation.current.cursor = null; simulation.current.wake(); }}
          aria-label="Map of examples" aria-describedby="playground-help" />
        {answer && <p className={'playground-guess' + (guess.y < -.45 ? ' is-below' : '')} aria-hidden="true"
          style={{ left: Math.max(27, Math.min(73, (guess.x + 1) * 50)) + '%', top: (guess.y + 1) * 50 + '%' }}>
          <span className={'playground-swatch is-' + classes[answer.index].shape} style={{ background: css(classes[answer.index].color) }} />
          <span>I guess <strong>{answer.color}</strong><small>{answer.sure < 65 ? 'Not sure yet' : answer.sure + '% sure'}</small></span>
        </p>}
        {!stats.points && <p className="playground-empty" aria-hidden="true">Add a few dots of both colors to begin</p>}
      </div>
      <p id="playground-help" className="sr-only">Use the arrow keys to move the marker. Press Enter to ask for a guess or add a dot, depending on the selected tool.</p>
      <div className="playground-bar">
        <div className="playground-progress">
          <p className={stats.training ? 'is-learning' : ''}>{status}</p>
          <div aria-hidden="true"><span style={{ transform: 'scaleX(' + (stats.accuracy || 0) + ')' }} /></div>
          <p>{!stats.points ? 'It needs dots to learn from.' : (allCorrect ? 'It gets all ' + stats.points : 'It gets ' + correct + ' of ' + stats.points) + ' examples right.'}</p>
        </div>
        <div className="playground-tools">
          <button type="button" onClick={() => { setMessage('Learning restarted.'); restart(simulation.current.points); }}><RotateCcw size={16} aria-hidden="true" /> Learn again</button>
          <button type="button" onClick={() => { setDataset(null); chooseTool(1); setMessage('All dots cleared. Add new ones.'); restart([]); }}><Trash2 size={16} aria-hidden="true" /> Clear dots</button>
        </div>
      </div>
      <p className="playground-why"><strong>Why it matters.</strong> Learning from examples is also how my projects forecast air pollution and flag failing machines. <a href="#work">See the projects <ArrowDown size={15} aria-hidden="true" /></a></p>
      <details className="playground-details">
        <summary>Technical details</summary>
        <p>A neural network with two hidden layers of {HIDDEN_UNITS} units, trained in your browser with backpropagation and Adam, in plain JavaScript. Accuracy is measured on the dots shown, not on unseen data.</p>
        <p>Training steps: {stats.steps}. Loss: {stats.loss === null ? '–' : stats.loss.toFixed(3)}.</p>
      </details>
    </div>
    <span className="sr-only" aria-live="polite">{message}</span>
  </section>;
}
