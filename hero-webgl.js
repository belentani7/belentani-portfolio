/* Hero Shader WebGL — Belentani Portfolio */
(function () {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const canvas = document.createElement('canvas');
  canvas.id = 'hero-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.position = 'fixed';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.zIndex = '-1';
  canvas.style.pointerEvents = 'none';
  document.body.insertBefore(canvas, document.body.firstChild);

  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl) {
    // Degradación elegante a CSS si WebGL no está disponible
    canvas.remove();
    return;
  }

  const vsSource = 'attribute vec2 position; void main() { gl_Position = vec4(position, 0.0, 1.0); }';
  const fsSource = [
    'precision mediump float;',
    'uniform vec2 u_resolution;',
    'uniform float u_time;',
    'uniform vec2 u_mouse;',
    'float hash(vec2 p) {',
    '  p = fract(p * vec2(123.34, 456.21));',
    '  p += dot(p, p + 45.32);',
    '  return fract(p.x * p.y);',
    '}',
    'float noise(vec2 p) {',
    '  vec2 i = floor(p);',
    '  vec2 f = fract(p);',
    '  f = f * f * (3.0 - 2.0 * f);',
    '  float a = hash(i);',
    '  float b = hash(i + vec2(1.0, 0.0));',
    '  float c = hash(i + vec2(0.0, 1.0));',
    '  float d = hash(i + vec2(1.0, 1.0));',
    '  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);',
    '}',
    'float fbm(vec2 p) {',
    '  float v = 0.0;',
    '  float a = 0.5;',
    '  vec2 shift = vec2(100.0);',
    '  for (int i = 0; i < 5; ++i) {',
    '    v += a * noise(p);',
    '    p = p * 2.0 + shift;',
    '    a *= 0.5;',
    '  }',
    '  return v;',
    '}',
    'void main() {',
    '  vec2 uv = gl_FragCoord.xy / u_resolution.xy;',
    '  uv.x *= u_resolution.x / max(u_resolution.y, 1.0);',
    '  vec2 m = uv - u_mouse;',
    '  float n = fbm(uv * 3.0 + u_time * 0.5);',
    '  n += fbm(uv * 6.0 - u_time * 0.3) * 0.5;',
    '  n += length(m) * 0.1;',
    '  n = mod(n, 1.0);',
    '  vec3 color = mix(vec3(0.0, 0.5, 1.0), vec3(1.0, 0.0, 0.5), n);',
    '  float vignette = 1.0 - length(uv * 2.0 - 1.0) * 0.4;',
    '  color *= vignette;',
    '  gl_FragColor = vec4(color, 1.0);',
    '}',
  ].join('\n');

  function compileShader(type, source) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  const vs = compileShader(gl.VERTEX_SHADER, vsSource);
  const fs = compileShader(gl.FRAGMENT_SHADER, fsSource);
  if (!vs || !fs) return;

  const program = gl.createProgram();
  if (!program) return;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);

  const pb = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, pb);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
  const pl = gl.getAttribLocation(program, 'position');
  gl.enableVertexAttribArray(pl);
  gl.vertexAttribPointer(pl, 2, gl.FLOAT, false, 0, 0);

  const rl = gl.getUniformLocation(program, 'u_resolution');
  const tl = gl.getUniformLocation(program, 'u_time');
  const ml = gl.getUniformLocation(program, 'u_mouse');

  const mouse = { x: 0.5, y: 0.5 };
  window.addEventListener('mousemove', function (e) {
    mouse.x = e.clientX / Math.max(window.innerWidth, 1);
    mouse.y = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
  }, { passive: true });

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
    canvas.height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(rl, canvas.width, canvas.height);
  }

  window.addEventListener('resize', resize, { passive: true });
  resize();

  let rafId = null;

  function drawFrame(timeMs) {
    gl.uniform1f(tl, timeMs * 0.001);
    gl.uniform2f(ml, mouse.x, mouse.y);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }

  function render(time) {
    if (document.hidden) {
      rafId = null;
      return;
    }
    drawFrame(time);
    rafId = requestAnimationFrame(render);
  }

  if (prefersReducedMotion) {
    drawFrame(0);
  } else {
    rafId = requestAnimationFrame(render);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden && rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && rafId === null) {
        rafId = requestAnimationFrame(render);
      }
    });
  }
})();
