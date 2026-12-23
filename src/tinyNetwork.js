// A small multilayer perceptron (2 → hidden → hidden → 1) with backpropagation and Adam.
export const HIDDEN_UNITS = 12;

export function createRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6D2B79F5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

export function createNetwork({ hidden = HIDDEN_UNITS, seed = 7, learningRate = .02 } = {}) {
  const sizes = [2, hidden, hidden, 1];
  const random = createRandom(seed);
  const layers = sizes.slice(1).map((outputs, index) => {
    const inputs = sizes[index];
    const scale = Math.sqrt(6 / (inputs + outputs)) * (index === 0 ? 1.8 : 1);
    const count = outputs * (inputs + 1);
    const weights = new Float64Array(count);
    for (let i = 0; i < count; i++) weights[i] = (random() * 2 - 1) * scale;
    return {
      inputs, outputs, weights,
      gradient: new Float64Array(count), first: new Float64Array(count), second: new Float64Array(count),
      output: new Float64Array(outputs), delta: new Float64Array(outputs),
    };
  });
  const input = new Float64Array(2);
  let steps = 0;

  // The bias is stored after the input weights of each unit.
  const predict = (x, y) => {
    input[0] = x;
    input[1] = y;
    let previous = input;
    for (let l = 0; l < layers.length; l++) {
      const { inputs, outputs, weights, output } = layers[l];
      for (let unit = 0, w = 0; unit < outputs; unit++) {
        let sum = 0;
        for (let i = 0; i < inputs; i++) sum += weights[w++] * previous[i];
        sum += weights[w++];
        output[unit] = l === layers.length - 1 ? 1 / (1 + Math.exp(-sum)) : Math.tanh(sum);
      }
      previous = output;
    }
    return previous[0];
  };

  const train = points => {
    if (!points.length) return;
    layers.forEach(layer => layer.gradient.fill(0));
    for (const point of points) {
      const probability = predict(point.x, point.y);
      layers[layers.length - 1].delta[0] = probability - point.label;
      for (let l = layers.length - 2; l >= 0; l--) {
        const layer = layers[l];
        const next = layers[l + 1];
        for (let unit = 0; unit < layer.outputs; unit++) {
          let error = 0;
          for (let k = 0; k < next.outputs; k++) error += next.delta[k] * next.weights[k * (next.inputs + 1) + unit];
          layer.delta[unit] = error * (1 - layer.output[unit] ** 2);
        }
      }
      layers.forEach((layer, l) => {
        const previous = l === 0 ? input : layers[l - 1].output;
        for (let unit = 0, w = 0; unit < layer.outputs; unit++) {
          for (let i = 0; i < layer.inputs; i++) layer.gradient[w++] += layer.delta[unit] * previous[i];
          layer.gradient[w++] += layer.delta[unit];
        }
      });
    }

    steps++;
    const firstCorrection = 1 - .9 ** steps;
    const secondCorrection = 1 - .999 ** steps;
    layers.forEach(({ weights, gradient, first, second }) => {
      for (let i = 0; i < weights.length; i++) {
        // A little weight decay keeps the boundary smooth.
        const slope = gradient[i] / points.length + weights[i] * .0004;
        first[i] = .9 * first[i] + .1 * slope;
        second[i] = .999 * second[i] + .001 * slope * slope;
        weights[i] -= learningRate * (first[i] / firstCorrection) / (Math.sqrt(second[i] / secondCorrection) + 1e-8);
      }
    });
  };

  const evaluate = points => {
    if (!points.length) return { accuracy: null, loss: null };
    let correct = 0;
    let loss = 0;
    points.forEach(({ x, y, label }) => {
      const probability = Math.min(1 - 1e-9, Math.max(1e-9, predict(x, y)));
      if ((probability >= .5 ? 1 : 0) === label) correct++;
      loss -= label ? Math.log(probability) : Math.log(1 - probability);
    });
    return { accuracy: correct / points.length, loss: loss / points.length };
  };

  return { predict, train, evaluate, get steps() { return steps; } };
}

// Example datasets on a [-1, 1] square.
export function createDataset(name) {
  const random = createRandom(21);
  const noise = amount => (random() + random() + random() - 1.5) * amount;
  const points = [];
  if (name === 'moons') {
    for (let i = 0; i < 26; i++) {
      const angle = Math.PI * i / 25;
      points.push({ x: -.24 + Math.cos(angle) * .52 + noise(.09), y: .2 - Math.sin(angle) * .62 + noise(.09), label: 0 });
      points.push({ x: .24 - Math.cos(angle) * .52 + noise(.09), y: -.2 + Math.sin(angle) * .62 + noise(.09), label: 1 });
    }
  } else if (name === 'rings') {
    for (let i = 0; i < 18; i++) {
      const angle = Math.PI * 2 * i / 18;
      points.push({ x: Math.cos(angle) * .22 * random() + noise(.1), y: Math.sin(angle) * .3 * random() + noise(.1), label: 1 });
    }
    for (let i = 0; i < 32; i++) {
      const angle = Math.PI * 2 * i / 32;
      points.push({ x: Math.cos(angle) * .62 + noise(.08), y: Math.sin(angle) * .7 + noise(.08), label: 0 });
    }
  } else if (name === 'spiral') {
    for (let i = 0; i < 34; i++) {
      const progress = i / 33;
      const radius = .1 + progress * .68;
      const angle = progress * Math.PI * 2.4;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      points.push({ x: x + noise(.03), y: y + noise(.03), label: 0 });
      points.push({ x: -x + noise(.03), y: -y + noise(.03), label: 1 });
    }
  }
  return points;
}
