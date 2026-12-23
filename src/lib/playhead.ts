/**
 * «Плейхед»: линия монтажа проходит по кадру и собирает портрет из частиц.
 *
 * Слева от линии картинка уже «смонтирована», справа она ещё рассыпана.
 * Прокрутка вниз отматывает линию назад, курсор или палец «скрабит» кадр.
 * В покое анимация полностью остановлена и на экране обычная <img>.
 *
 * Чистый WebGL без библиотек. Нет WebGL, слабое устройство или ошибка: остаётся обычное фото.
 */

const MX = 0.32; // запас холста слева и справа от фото (доля ширины)
const MY = 0.1; // запас сверху

const COMMON = `precision highp float;
uniform float head,mouse,amp,t;
const vec3 ORANGE=vec3(1.,.415,0.);
float band(float x){float q=(x-mouse)/.05;return amp*exp(-q*q);}
`;

const POINT_VS = `${COMMON}
attribute vec2 uv; attribute vec3 r;
uniform float size;
varying vec2 v; varying float a; varying float b; varying float s;
void main(){
  v=uv; s=r.z;
  float n=(r.x-.5)*.12;
  a=smoothstep(0.,.62,uv.x+n-head);
  b=band(uv.x+n*.25)*step(.3,r.y);
  float w=r.z*6.283+t*(.5+r.y);
  vec2 o=vec2(.08+r.x*.55,(r.y-.5)*.62-.1)*a*(.35+a)
        +vec2(sin(w+uv.y*9.),cos(w+uv.x*7.))*.03*a
        +vec2((r.x-.5)*.09,-r.z*.1)*b;
  vec2 p=uv+o;
  gl_Position=vec4((p.x+${MX.toFixed(2)})/${(1 + 2 * MX).toFixed(2)}*2.-1.,1.-(p.y+${MY.toFixed(2)})/${(1 + MY).toFixed(2)}*2.,0.,1.);
  gl_PointSize=(a+b<.004)?0.:size*(1.15-.55*a)*(.7+.6*r.y);
}`;

const POINT_FS = `${COMMON}
uniform sampler2D tex; varying vec2 v; varying float a; varying float b; varying float s;
void main(){
  if(a+b<.004) discard;
  vec4 c=texture2D(tex,v);
  float l=dot(c.rgb,vec3(.3,.59,.11));
  float d=max(a,b*.6);
  vec3 col=mix(c.rgb*1.15,ORANGE*(.35+l*1.6),d*.7);
  float o=c.a*(.12+min(1.,l*2.4))*(1.-pow(a,1.6))*clamp((1.-v.y)/.2,0.,1.);
  o=mix(o,o*step(.45,s),a*a);
  gl_FragColor=vec4(col*o,o);
}`;

const QUAD_VS = `attribute vec2 uv; varying vec2 v;
void main(){v=uv;gl_Position=vec4((uv.x+${MX.toFixed(2)})/${(1 + 2 * MX).toFixed(2)}*2.-1.,1.-(uv.y+${MY.toFixed(2)})/${(1 + MY).toFixed(2)}*2.,0.,1.);}`;

const QUAD_FS = `${COMMON}
uniform sampler2D tex; uniform vec2 grid; varying vec2 v;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
void main(){
  vec4 c=texture2D(tex,v);
  float r=h(floor(v*grid));
  float keep=1.-smoothstep(0.,.05,v.x+(r-.5)*.12-head);
  keep*=1.-.9*band(v.x)*step(.4,r);
  float e=(v.x-head)/.09, g=(v.x-mouse)/.07;
  vec3 col=c.rgb*(1.+1.5*exp(-e*e)+.8*min(amp,1.)*exp(-g*g));
  float o=c.a*keep*clamp((1.-v.y)/.2,0.,1.);
  gl_FragColor=vec4(col*o,o);
}`;

function program(gl: WebGLRenderingContext, vs: string, fs: string) {
  const p = gl.createProgram()!;
  for (const [type, src] of [
    [gl.VERTEX_SHADER, vs],
    [gl.FRAGMENT_SHADER, fs],
  ] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    gl.attachShader(p, s);
  }
  gl.linkProgram(p);
  const cache = new Map<string, WebGLUniformLocation | null>();
  return {
    p,
    u: (name: string) => {
      if (!cache.has(name)) cache.set(name, gl.getUniformLocation(p, name));
      return cache.get(name)!;
    },
  };
}

/** Уступить главный поток: подготовка идёт короткими шагами и не мешает прокрутке и нажатиям. */
const pause = (ms = 0) => new Promise<void>((r) => setTimeout(r, ms));

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (x: number) => (1 - Math.cos(Math.PI * x)) / 2;

export function startPlayhead(box: HTMLElement): () => void {
  const img = box.querySelector("img")!;
  const canvas = box.querySelector("canvas")!;
  const line = box.querySelector<HTMLElement>(".playhead")!;
  const show = () => box.classList.add("live");

  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  const weak = (nav.deviceMemory ?? 8) <= 2 || (nav.hardwareConcurrency ?? 8) <= 2 || nav.connection?.saveData;
  const gl = weak ? null : canvas.getContext("webgl", { alpha: true, antialias: false, powerPreference: "low-power" });
  if (!gl) {
    show();
    return () => {};
  }

  const touch = matchMedia("(hover: none)").matches;
  let raf = 0;
  let alive = true;
  let visible = true;
  let cleanup = () => {};

  const begin = async () => {
    // Декодируем картинку в фоне. Старые браузеры без этой функции возьмут обычный <img>
    const pixels: TexImageSource = await createImageBitmap(img, { premultiplyAlpha: "none" }).catch(() => img);
    if (!alive) return;
    let quad: ReturnType<typeof program>, pts: ReturnType<typeof program>;
    try {
      quad = program(gl, QUAD_VS, QUAD_FS);
      pts = program(gl, POINT_VS, POINT_FS);
      // Шейдеры собираются в фоне. Спрашиваем готовность, а не блокируем страницу ожиданием
      const ext = gl.getExtension("KHR_parallel_shader_compile");
      for (const { p } of [quad, pts]) {
        for (let i = 0; ext && i < 60 && !gl.getProgramParameter(p, ext.COMPLETION_STATUS_KHR); i++) await pause(16);
        await pause();
        if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error("shader");
      }
      if (!alive) return;
    } catch {
      show();
      return;
    }

    const gx = touch ? 118 : 184;
    const gy = Math.round((gx * 915) / 956);
    const data = new Float32Array(gx * gy * 5);
    for (let i = 0, y = 0; y < gy; y++)
      for (let x = 0; x < gx; x++) {
        data[i++] = (x + 0.5) / gx;
        data[i++] = (y + 0.5) / gy;
        data[i++] = Math.random();
        data[i++] = Math.random();
        data[i++] = Math.random();
      }
    const pBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, pBuf);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const qBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, qBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);

    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const p of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, p, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
    await pause();
    if (!alive) return;
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    let cell = 1;
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const w = box.clientWidth;
      const h = box.clientHeight;
      canvas.width = Math.round(w * (1 + 2 * MX) * dpr);
      canvas.height = Math.round(h * (1 + MY) * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      cell = (w * dpr) / gx;
      wake();
    };

    const t0 = performance.now();
    // Если сеть медленная и фото уже показано запасным правилом CSS, вступление пропускаем
    let intro = t0 > 3200 || scrollY > innerHeight * 0.3 ? 1 : 0;
    let mouse = -1;
    let target = -1;
    let amp = 0;
    let sweep = 0;
    let last = t0;

    const frame = (now: number) => {
      raf = 0;
      if (!alive || !visible) return;
      const dt = Math.min(50, now - last);
      last = now;

      if (intro < 1) intro = clamp(intro + dt / 1900);
      const back = touch ? clamp((scrollY - 12) / (innerHeight * 0.42)) : clamp((scrollY - innerHeight * 0.08) / (innerHeight * 0.7));
      const head = Math.min(-0.4 + ease(intro) * 1.63, 1.23 - back * 1.75);

      if (sweep) {
        const s = (now - sweep) / 1700;
        target = mouse = -0.1 + s * 1.25;
        amp = 0.75;
        if (s >= 1) sweep = 0;
      } else {
        mouse += (target - mouse) * Math.min(1, dt / 90);
        amp *= Math.pow(0.996, dt);
      }
      if (amp < 0.01) amp = 0;

      const busy = intro < 1 || back > 0 || amp > 0;
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (busy) {
        const set = (pr: typeof quad) => {
          gl.useProgram(pr.p);
          gl.uniform1f(pr.u("head"), head);
          gl.uniform1f(pr.u("mouse"), mouse);
          gl.uniform1f(pr.u("amp"), Math.min(amp, 1));
          gl.uniform1f(pr.u("t"), now / 1000);
        };
        set(quad);
        gl.uniform2f(quad.u("grid"), gx, gy);
        gl.bindBuffer(gl.ARRAY_BUFFER, qBuf);
        const q = gl.getAttribLocation(quad.p, "uv");
        gl.enableVertexAttribArray(q);
        gl.vertexAttribPointer(q, 2, gl.FLOAT, false, 0, 0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

        set(pts);
        gl.uniform1f(pts.u("size"), cell);
        gl.bindBuffer(gl.ARRAY_BUFFER, pBuf);
        const a = gl.getAttribLocation(pts.p, "uv");
        const r = gl.getAttribLocation(pts.p, "r");
        gl.enableVertexAttribArray(a);
        gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 20, 0);
        gl.enableVertexAttribArray(r);
        gl.vertexAttribPointer(r, 3, gl.FLOAT, false, 20, 8);
        gl.drawArrays(gl.POINTS, 0, gx * gy);
        gl.disableVertexAttribArray(r);
      }
      box.classList.toggle("run", busy);
      if (intro >= 1) show();

      const moving = intro < 1 || back > 0;
      const x = moving && amp < 0.05 ? head : mouse;
      line.style.transform = `translateX(${(x * box.clientWidth).toFixed(1)}px)`;
      line.style.opacity = String(moving ? (x > -0.3 && x < 1.2 ? 1 - back * 0.4 : 0) : Math.min(1, amp * 2.2));

      if (busy) wake();
    };
    const wake = () => {
      if (!raf && alive && visible) {
        last = performance.now();
        raf = requestAnimationFrame((n) => {
          raf = 0;
          frame(n);
        });
      }
    };

    const onMove = (e: PointerEvent) => {
      const b = box.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width;
      if (x < -0.05 || x > 1.05 || e.clientY < b.top || e.clientY > b.bottom) return;
      if (target < -0.05) mouse = x;
      amp = Math.min(1, amp + Math.abs(x - target) * 5);
      target = x;
      wake();
    };
    const onScroll = () => scrollY < innerHeight * 1.1 && wake();

    const hero = box.closest("section")!;
    hero.addEventListener("pointermove", onMove, { passive: true });
    addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(resize);
    ro.observe(box);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) wake();
    });
    io.observe(box);
    // На телефоне курсора нет: раз в 9 секунд линия сама мягко проходит по кадру
    const idle = touch
      ? window.setInterval(() => {
          if (visible && !document.hidden && intro >= 1 && scrollY < 40) {
            sweep = performance.now();
            wake();
          }
        }, 9000)
      : 0;
    const onLost = () => {
      alive = false;
      box.classList.remove("run");
      show();
    };
    canvas.addEventListener("webglcontextlost", onLost);

    cleanup = () => {
      hero.removeEventListener("pointermove", onMove);
      removeEventListener("scroll", onScroll);
      canvas.removeEventListener("webglcontextlost", onLost);
      ro.disconnect();
      io.disconnect();
      clearInterval(idle);
    };
  };

  img.decode().then(begin).catch(show);

  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    cleanup();
  };
}
