// WebGL renderer for the contact orb: silk-like light refracted through a flexible glass sphere.
const vertexSource = `
attribute vec2 position;
varying vec2 point;
void main() { point = position; gl_Position = vec4(position, 0., 1.); }`;

const fragmentSource = `
precision highp float;
varying vec2 point;
uniform float time;
uniform float pixel;
uniform vec2 lean;      // spring-driven pointer offset
uniform vec2 stretch;   // spring velocity, squashes the drop
uniform vec3 ripple;    // xy origin, z age in seconds

float curve(int index, float x) {
  float t = time;
  if (index == 0) return .30 * sin(x * 2.1 + t * .62) + .07 * sin(x * 4.6 - t * .81);
  if (index == 1) return .24 * sin(x * 2.5 - t * .53 + 2.1) + .08 * sin(x * 5.2 + t * .67 + 1.);
  if (index == 2) return .34 * sin(x * 1.7 + t * .44 + 4.0) + .06 * sin(x * 5.9 - t * .93);
  return .20 * sin(x * 3.0 - t * .71 + 5.2) + .09 * sin(x * 4.1 + t * .49 + 3.);
}

// A translucent sheet between two moving curves, brightest along its folds.
void sheet(vec2 p, int a, int b, vec3 tint, vec3 glow, float strength, inout vec3 color, inout float cover) {
  float envelope = pow(max(0., 1. - p.x * p.x * .92), .85);
  float first = curve(a, p.x) * envelope;
  float second = curve(b, p.x) * envelope;
  float top = max(first, second);
  float bottom = min(first, second);
  float inside = smoothstep(bottom - .02, bottom + .035, p.y) * (1. - smoothstep(top - .035, top + .02, p.y));
  float across = clamp((p.y - first) / (second - first + sign(second - first + .0001) * .03), 0., 1.);
  float body = inside * mix(.92, .20, across) * strength;
  float fold = exp(-pow((p.y - first) / .026, 2.)) * .85 + exp(-pow((p.y - first) / .11, 2.)) * .34;
  fold *= strength * (.35 + .65 * envelope);
  color = mix(color, tint, clamp(body * .86, 0., 1.));
  color = mix(color, glow, clamp(fold * .8, 0., 1.));
  cover = max(cover, clamp(body + fold, 0., 1.));
}

vec3 interior(vec2 p) {
  // Clear glass: bright above, softly tinted below.
  vec3 color = mix(vec3(.880, .925, .845), vec3(.985, .993, .972), smoothstep(-.9, .75, p.y));
  float cover = 0.;
  p -= lean * .16;
  float c = cos(lean.x * .28 - .10), s = sin(lean.x * .28 - .10);
  p = mat2(c, -s, s, c) * p;
  // Soft light behind the ribbons.
  color = mix(color, vec3(.80, .93, .60), .55 * exp(-dot(p * vec2(1.1, 2.3), p * vec2(1.1, 2.3)) * 1.7));
  sheet(p, 2, 3, vec3(.12, .38, .30), vec3(.36, .66, .50), .74, color, cover);
  sheet(p, 1, 0, vec3(.31, .53, .20), vec3(.66, .88, .36), .84, color, cover);
  sheet(p, 0, 3, vec3(.62, .86, .33), vec3(.94, 1., .74), .72, color, cover);
  sheet(p, 3, 1, vec3(.86, .93, .55), vec3(1., .99, .86), .46, color, cover);
  // A white-hot core where the sheets cross.
  float core = exp(-pow(p.x / .46, 2.)) * exp(-pow((p.y - curve(3, p.x) * .5) / .085, 2.));
  return mix(color, vec3(1., 1., .95), core * .62);
}

void main() {
  vec2 p = point * 1.12;
  // Liquid outline: a slow wobble plus squash and stretch along the motion.
  float speed = length(stretch);
  if (speed > .0001) {
    vec2 axis = stretch / speed;
    float amount = min(speed, .5) * .16;
    float along = dot(p, axis);
    p = axis * along / (1. + amount) + (p - axis * along) * (1. + amount * .7);
  }
  float angle = atan(p.y, p.x);
  float outline = .985 + .007 * sin(angle * 2. + time * .8) + .005 * sin(angle * 3. - time * 1.1);
  float radius = length(p) / outline;
  float edge = 1. - smoothstep(1. - pixel * 1.6, 1. + pixel * .4, radius);
  if (edge <= 0.) { gl_FragColor = vec4(0.); return; }
  radius = min(radius, 1.);
  vec2 flat2 = p / outline;
  float height = sqrt(max(0., 1. - radius * radius));
  vec3 normal = vec3(flat2, height);

  // Thick lens: almost clear in the middle, strongly bent close to the rim.
  float bend = pow(radius, 5.);
  vec2 through = flat2 * (.90 - .72 * bend);
  if (ripple.z < 3.) {
    vec2 away = flat2 - ripple.xy;
    float reach = length(away);
    float ring = exp(-pow((reach - ripple.z * .85) / .26, 2.)) * exp(-ripple.z * 1.4) * smoothstep(0., .22, reach);
    through += away / max(reach, .05) * ring * .15 * sin((reach - ripple.z * .85) * 11.);
  }

  // Dispersion: each channel leaves the glass at a slightly different angle.
  float spread = .012 + .075 * bend;
  vec3 color;
  color.r = interior(through * (1. - spread)).r;
  color.g = interior(through).g;
  color.b = interior(through * (1. + spread)).b;

  // Inner reflection: the opposite side folds back into the rim.
  float rimBand = smoothstep(.80, .93, radius) * (1. - smoothstep(.955, 1., radius));
  vec3 folded = interior(-flat2 * vec2(1., .62) * (1.5 - radius));
  color = mix(color, folded, rimBand * .46);

  // Body shading and Fresnel edge.
  float fresnel = pow(1. - height, 3.2);
  color *= 1. - .17 * smoothstep(.62, 1., radius) * (.65 - .35 * normal.y);
  color = mix(color, vec3(.33, .47, .30), fresnel * .23);

  // Thin iridescent film near the edge, kept within the page's greens and warm lights.
  float film = .5 + .5 * sin(angle * 2. + radius * 15. - time * .35);
  color += mix(vec3(-.03, .03, .035), vec3(.07, .035, -.05), film) * smoothstep(.80, .97, radius);

  // Curved highlights from a window-like light that follows the pointer.
  vec3 light = normalize(vec3(-.50 + lean.x * .45, .68 + lean.y * .35, .62));
  float facing = max(0., dot(normal, light));
  color += vec3(1.) * (pow(facing, 90.) * .75 + pow(facing, 9.) * .15);
  float arc = smoothstep(.885, .925, radius) * (1. - smoothstep(.945, .975, radius));
  vec2 direction = normalize(flat2 + .0001);
  float upper = pow(max(0., dot(direction, normalize(light.xy))), 5.);
  float lower = pow(max(0., dot(direction, -normalize(light.xy))), 9.);
  color = mix(color, vec3(1.), arc * (upper * .95 + lower * .72));
  // Light gathered by the lens along the bottom.
  color += vec3(.72, .92, .46) * exp(-pow((radius - .80) / .11, 2.)) * pow(max(0., -direction.y), 3.) * .20;
  // Hairline that keeps the edge crisp on a pale page.
  color = mix(color, vec3(.50, .60, .46), smoothstep(.978, .995, radius) * .42);

  gl_FragColor = vec4(clamp(color, 0., 1.) * edge, edge);
}`;

export function createLiquidGlass(canvas) {
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' });
  if (!gl || gl.isContextLost()) return null;

  const compile = (type, source) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
  };
  const vertex = compile(gl.VERTEX_SHADER, vertexSource);
  const fragment = compile(gl.FRAGMENT_SHADER, fragmentSource);
  if (!vertex || !fragment) return null;
  const program = gl.createProgram();
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.useProgram(program);
  const position = gl.getAttribLocation(program, 'position');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const uniforms = Object.fromEntries(['time', 'pixel', 'lean', 'stretch', 'ripple'].map(name => [name, gl.getUniformLocation(program, name)]));

  return {
    draw({ time, lean, stretch, ripple }) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uniforms.time, time);
      gl.uniform1f(uniforms.pixel, 2.24 / canvas.width);
      gl.uniform2f(uniforms.lean, lean.x, lean.y);
      gl.uniform2f(uniforms.stretch, stretch.x, stretch.y);
      gl.uniform3f(uniforms.ripple, ripple.x, ripple.y, ripple.age);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
    },
  };
}
