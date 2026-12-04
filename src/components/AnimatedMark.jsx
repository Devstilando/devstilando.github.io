import { useEffect, useRef } from 'react';
import { MARK_PATH } from '@/lib/mark-path';
import { MARK_CENTER, MARK_STROKE } from '@/lib/mark-center';

/* Ciclo infinito del logo del hero (ms). El estado de reposo es el logo original:
   1. reposo     → el logo tal cual
   2. desenrollar→ la gota se esconde, el listón se desenrolla, baja por debajo de los chips y sale por la izquierda
   3. entrar     → vuelve por la derecha, inversión exacta de la salida de antes: se enrolla de nuevo
   4. gota       → saca su gota naranja                                                              */
const T = { rest: 3400, exit: 3800, gap: 350, enter: 2900, drop: 600 };
const CYCLE = T.rest + T.exit + T.gap + T.enter + T.drop;
const START_DELAY = 3300; // espera a que termine la intro del hero
const DROP_R = 29.3;
const EXIT_EXTRA = 2300; // cuánto avanza el listón sobre la recta derecha para salir de pantalla al entrar
const TURN_R = 70; // radio de las curvas de la ruta de salida

const N = MARK_CENTER.length;
const X = MARK_CENTER.map((p) => p[0]);
const Y = MARK_CENTER.map((p) => p[1]);
let LEN = 0;
for (let i = 1; i < N; i += 1) LEN += Math.hypot(X[i] - X[i - 1], Y[i] - Y[i - 1]);
const XE = X[N - 1];
const YE = Y[N - 1];

const clamp = (v) => Math.min(1, Math.max(0, v));
const easeInOut = (p) => (p < 0.5 ? 2 * p * p : 1 - ((-2 * p + 2) ** 2) / 2);
const easeOut = (p) => 1 - (1 - p) ** 3;
const easeOutBack = (p) => 1 + 2.2 * (p - 1) ** 3 + 1.2 * (p - 1) ** 2;
const f = (n) => n.toFixed(1);

/* Pista = espiral del logo + extensión; el listón (largo LEN) avanza por su propio camino. */
const makeTrack = (ext) => {
  const px = [...X, ...ext.map((p) => p[0])];
  const py = [...Y, ...ext.map((p) => p[1])];
  const s = [0];
  for (let i = 1; i < px.length; i += 1) s.push(s[i - 1] + Math.hypot(px[i] - px[i - 1], py[i] - py[i - 1]));
  return { px, py, s, total: s[s.length - 1] };
};

const at = (tr, d) => {
  let i = 1;
  while (i < tr.s.length - 1 && tr.s[i] < d) i += 1;
  const k = (d - tr.s[i - 1]) / (tr.s[i] - tr.s[i - 1] || 1);
  return [tr.px[i - 1] + (tr.px[i] - tr.px[i - 1]) * k, tr.py[i - 1] + (tr.py[i] - tr.py[i - 1]) * k, i];
};

const windowPath = (tr, a) => {
  const b = a + LEN;
  const [x0, y0, i0] = at(tr, a);
  let d = `M${f(x0)} ${f(y0)}`;
  const [x1, y1, i1] = at(tr, b);
  for (let j = i0; j < i1; j += 1) if (tr.s[j] > a && tr.s[j] < b) d += `L${f(tr.px[j])} ${f(tr.py[j])}`;
  return `${d}L${f(x1)} ${f(y1)}`;
};

/* Recta hacia la derecha por donde entra (y por donde antes salía). */
const RIGHT = makeTrack([[XE + LEN + EXIT_EXTRA + 50, YE]]);

/* Ruta de salida: desde la cola baja por la derecha, pasa por debajo de los chips y sale por la izquierda. */
const exitTrack = (yB, leftUnits) => {
  const ext = [];
  for (let a = 1; a <= 8; a += 1) {
    const t = (a / 8) * (Math.PI / 2);
    ext.push([XE + TURN_R * Math.sin(t), YE + TURN_R - TURN_R * Math.cos(t)]);
  }
  const xr = XE + TURN_R;
  const yTurn = Math.max(yB - TURN_R, YE + TURN_R);
  ext.push([xr, yTurn]);
  for (let a = 1; a <= 8; a += 1) {
    const t = (a / 8) * (Math.PI / 2);
    ext.push([XE + TURN_R * Math.cos(t), yTurn + TURN_R * Math.sin(t)]);
  }
  ext.push([XE - (XE + LEN + leftUnits + 120), yTurn + TURN_R]);
  return makeTrack(ext);
};

export const AnimatedMark = ({ size = 150 }) => {
  const rootRef = useRef(null);
  const fillRef = useRef(null);
  const ribbonRef = useRef(null);
  const dropRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;

    const fill = fillRef.current;
    const ribbon = ribbonRef.current;
    const drop = dropRef.current;
    let elapsed = -START_DELAY;
    let last = 0;
    let raf = 0;
    let visible = true;
    let track = null;

    /* Mide dónde quedan los chips respecto al logo para pasar justo por debajo. */
    const measure = () => {
      const r = fill.ownerSVGElement.getBoundingClientRect();
      const scale = r.width / 566 || 1;
      const chips = document.querySelector('.dvl-chips');
      const chipsBottom = chips ? chips.getBoundingClientRect().bottom : r.bottom;
      const yB = 10 + (Math.max(chipsBottom, r.bottom) + 18 - r.top) / scale;
      track = exitTrack(yB, (r.left + 40) / scale);
    };

    const rest = () => {
      fill.style.visibility = 'visible';
      ribbon.style.visibility = 'hidden';
      drop.setAttribute('r', DROP_R);
      track = null;
    };

    const render = (t) => {
      if (t < T.rest) { rest(); return; }
      let u = t - T.rest;
      fill.style.visibility = 'hidden';
      ribbon.style.visibility = 'visible';

      if (u < T.exit) { // 2. desenrollar, pasar por debajo de los chips y salir por la izquierda
        if (!track) measure();
        const p = easeInOut(u / T.exit);
        ribbon.setAttribute('d', windowPath(track, p * (track.total - LEN)));
        drop.setAttribute('r', DROP_R * (1 - easeOut(clamp(u / 260))));
        return;
      }
      u -= T.exit;
      drop.setAttribute('r', 0);
      if (u < T.gap) { ribbon.style.visibility = 'hidden'; return; }
      u -= T.gap;

      if (u < T.enter) { // 3. entra por la derecha: inversión exacta de la salida original
        const p = easeInOut(1 - u / T.enter);
        ribbon.setAttribute('d', windowPath(RIGHT, p * (LEN + EXIT_EXTRA)));
        return;
      }
      u -= T.enter;
      ribbon.setAttribute('d', windowPath(RIGHT, 0));
      drop.setAttribute('r', DROP_R * easeOutBack(clamp(u / T.drop))); // 4. saca la gota
    };

    const tick = (now) => {
      const dt = last ? Math.min(now - last, 64) : 0;
      last = now;
      elapsed += dt;
      render(elapsed < 0 ? 0 : elapsed % CYCLE);
      raf = requestAnimationFrame(tick);
    };

    const start = () => { if (!raf) { last = 0; raf = requestAnimationFrame(tick); } };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    const sync = () => (visible && !document.hidden ? start() : stop());

    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(root);
    document.addEventListener('visibilitychange', sync);
    sync();

    return () => {
      stop();
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  return (
    <span ref={rootRef} className="dv-logo dvl-mark" style={{ fontSize: `${size}px` }}>
      <svg viewBox="10 10 566 538" role="img" aria-label="Devstilando">
        <path ref={fillRef} className="ink" fillRule="evenodd" d={MARK_PATH} />
        <path ref={ribbonRef} className="dvl-ribbon" style={{ strokeWidth: MARK_STROKE }} d="" />
        <circle ref={dropRef} className="drop" cx="277.5" cy="251.7" r={DROP_R} />
      </svg>
    </span>
  );
};
