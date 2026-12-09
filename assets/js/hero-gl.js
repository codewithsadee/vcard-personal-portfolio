// Fond animé de l'accueil en WebGL : un voile de lumière nuit et or,
// qui ondule lentement et s'éclaire autour de la souris.
// Économe : résolution réduite, pause quand l'accueil n'est plus visible
// ou que l'onglet est caché, image fixe si les animations sont réduites.
// Sans WebGL, le dégradé CSS (.hero-fallback) reste affiché.

(() => {
  const canvas = document.querySelector("[data-hero-gl]");
  if (!canvas) return;
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power", premultipliedAlpha: false });
  if (!gl) return;

  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = matchMedia("(pointer: coarse)").matches;

  const VERT = `
    attribute vec2 p;
    void main() { gl_Position = vec4(p, 0.0, 1.0); }
  `;

  const FRAG = `
    precision mediump float;
    uniform vec2 uRes;
    uniform float uTime;
    uniform vec2 uMouse;      // 0..1, origine en bas à gauche
    uniform float uLight;     // 0 = thème sombre, 1 = thème clair
    uniform float uIntro;     // 0 → 1 pendant l'arrivée

    // bruit de valeur lissé
    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
    float noise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
                 mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
    }
    float fbm(vec2 p) {
      float v = 0.0, a = 0.5;
      mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
      for (int i = 0; i < 5; i++) { v += a * noise(p); p = r * p * 2.02; a *= 0.5; }
      return v;
    }

    void main() {
      vec2 uv = gl_FragCoord.xy / uRes;
      float aspect = uRes.x / uRes.y;
      vec2 p = vec2(uv.x * aspect, uv.y);
      vec2 m = vec2(uMouse.x * aspect, uMouse.y);
      float t = uTime * 0.045;

      // champ déformé deux fois : donne l'aspect de soie
      vec2 q = vec2(fbm(p * 1.4 + vec2(0.0, t)), fbm(p * 1.4 + vec2(5.2, -t)));
      float md = distance(p, m);
      vec2 pull = (m - p) * 0.35 * exp(-md * 2.2);
      vec2 r = vec2(fbm(p * 1.8 + 3.0 * q + vec2(1.7, 9.2) + t * 1.3 + pull),
                    fbm(p * 1.8 + 3.0 * q + vec2(8.3, 2.8) - t * 0.9 - pull));
      float f = fbm(p * 1.6 + 2.6 * r);

      // filaments lumineux
      float silk = smoothstep(0.42, 0.95, f) * (0.55 + 0.45 * r.x);
      float ridge = pow(1.0 - abs(f - 0.62) * 3.2, 6.0);
      ridge = clamp(ridge, 0.0, 1.0);

      // la lumière se concentre en haut à droite, et autour de la souris
      float key = smoothstep(1.35, 0.0, distance(uv, vec2(0.82, 0.88)));
      float glow = exp(-md * 3.4);

      vec3 night = mix(vec3(0.027, 0.043, 0.082), vec3(0.933, 0.945, 0.969), uLight);
      vec3 deep  = mix(vec3(0.075, 0.115, 0.215), vec3(0.86, 0.89, 0.95), uLight);
      vec3 gold  = mix(vec3(0.957, 0.725, 0.259), vec3(0.93, 0.62, 0.10), uLight);
      vec3 blue  = mix(vec3(0.24, 0.33, 0.78), vec3(0.45, 0.55, 0.95), uLight);

      vec3 col = night;
      col = mix(col, deep, smoothstep(0.2, 0.9, f) * 0.9);
      col = mix(col, blue, q.y * q.y * 0.35 * (1.0 - key));
      col += gold * silk * (0.20 + 0.55 * key) * mix(1.0, 0.75, uLight);
      col += gold * ridge * (0.10 + 0.35 * key + 0.45 * glow) * mix(1.0, 0.6, uLight);
      col += gold * glow * 0.10;

      // assombrit le bas et la gauche : le texte reste lisible
      float shade = smoothstep(0.0, 0.75, uv.y) * smoothstep(-0.1, 0.65, uv.x);
      col = mix(night, col, mix(0.35, 1.0, shade));

      // léger grain pour éviter les bandes
      col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) * 0.018;

      col = mix(night, col, uIntro);
      gl_FragColor = vec4(col, 1.0);
    }
  `;

  const compile = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
    return s;
  };
  const vs = compile(gl.VERTEX_SHADER, VERT), fs = compile(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return;
  const prog = gl.createProgram();
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  // Sans carte graphique (rendu logiciel : SwiftShader, llvmpipe…), le processeur dessinerait
  // chaque image du shader : on affiche alors une image fixe, comme pour « animations réduites »
  const dbg = gl.getExtension("WEBGL_debug_renderer_info");
  const renderer = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : "";
  const software = /swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer);
  const still = reduceMotion || software;

  const u = {};
  ["uRes", "uTime", "uMouse", "uLight", "uIntro"].forEach((n) => { u[n] = gl.getUniformLocation(prog, n); });

  // résolution réduite : le flou est voulu, et c'est bien plus léger
  const scale = coarse ? 0.35 : 0.5;
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(r.width * dpr * scale));
    canvas.height = Math.max(1, Math.round(r.height * dpr * scale));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u.uRes, canvas.width, canvas.height);
    if (!running) draw(performance.now());
  };

  // souris lissée
  const target = { x: 0.72, y: 0.62 }, mouse = { x: 0.72, y: 0.62 };
  canvas.parentElement.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    target.x = (e.clientX - r.left) / r.width;
    target.y = 1 - (e.clientY - r.top) / r.height;
  }, { passive: true });

  let light = document.documentElement.dataset.theme === "light" ? 1 : 0, lightTarget = light;
  new MutationObserver(() => {
    lightTarget = document.documentElement.dataset.theme === "light" ? 1 : 0;
    if (!running) { light = lightTarget; draw(performance.now()); }
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  let t0 = performance.now();
  let running = false, visible = true, raf = 0;

  function draw(now) {
    const time = (now - t0) / 1000;
    mouse.x += (target.x - mouse.x) * 0.04;
    mouse.y += (target.y - mouse.y) * 0.04;
    light += (lightTarget - light) * 0.08;
    gl.uniform1f(u.uTime, still ? 12.0 : time + 12.0);
    gl.uniform2f(u.uMouse, mouse.x, mouse.y);
    gl.uniform1f(u.uLight, light);
    gl.uniform1f(u.uIntro, still ? 1 : Math.min(1, time / 1.8));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  // 30 images par seconde suffisent pour un voile qui ondule lentement : moitié moins de travail
  let last = 0, ready = false;
  const loop = (now) => {
    raf = requestAnimationFrame(loop);
    if (now - last < 32) return;
    last = now;
    draw(now);
  };
  const play = () => { if (!ready || running || still || !visible || document.hidden) return; running = true; raf = requestAnimationFrame(loop); };
  const pause = () => { running = false; cancelAnimationFrame(raf); };

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? play() : pause(); }).observe(canvas);
  }
  document.addEventListener("visibilitychange", () => (document.hidden ? pause() : play()));
  addEventListener("resize", resize);

  resize();
  draw(performance.now());
  canvas.classList.add("is-ready");

  // L'animation démarre une fois la page chargée et le navigateur disponible,
  // pour ne pas ralentir l'affichage du contenu
  const start = () => {
    const go = () => { t0 = performance.now(); ready = true; play(); };
    if ("requestIdleCallback" in window) requestIdleCallback(go, { timeout: 2500 }); else setTimeout(go, 600);
  };
  if (document.readyState === "complete") start(); else addEventListener("load", start, { once: true });
})();
