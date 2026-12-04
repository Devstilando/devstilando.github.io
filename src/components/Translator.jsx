import { useEffect, useRef, useState } from 'react';
import { cx } from '@/components/dv';

/* La gota naranja recorre el serpentín como un peso que cae y, al tocar cada punto, lo activa
   y muestra cómo se traduce lo complejo. Mezcla → Destilación → Esencia, en bucle. */
const PATH = 'M60 0 L60 60 C4 90 4 150 60 180 C116 210 116 270 60 300 L60 360';
const NODES = [[60, 60], [60, 180], [60, 300]];
const T = { start: 700, fall: [800, 1000, 1000], pause: 1500, hold: 2600, fade: 700 };
const ease = (p) => p * p; // cae acelerando, como un peso
const DROP_R = 9;
const DECRYPT = 800; // cuánto tarda la gota en "desencriptar" cada paso
const GLYPHS = '01#%&$@*+=?/|<>~';
const noisy = (text, k) =>
  text
    .split('')
    .map((ch, i) => (/\s/.test(ch) || i / text.length < k ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
    .join('');

export const Translator = ({ t }) => {
  const { steps } = t;
  const textRefs = useRef([]);
  // Texto inicial fijo: así React no vuelve a escribir el DOM cuando cambia `active` y pisa el descifrado.
  const [initial] = useState(() => steps.map((step, k) => [noisy(`${String(k + 1).padStart(2, '0')} · ${step.stage}`, 0), noisy(step.phrase, 0)]));
  const rootRef = useRef(null);
  const pathRef = useRef(null);
  const trailRef = useRef(null);
  const dropRef = useRef(null);
  const [active, setActive] = useState(0);
  const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const root = rootRef.current;
    const path = pathRef.current;
    const trail = trailRef.current;
    const drop = dropRef.current;
    if (!root || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setActive(steps.length);
      if (path) { const L = path.getTotalLength(); const pt = path.getPointAtLength(L); dropRef.current?.setAttribute('cx', pt.x); dropRef.current?.setAttribute('cy', pt.y); trailRef.current?.setAttribute('stroke-dasharray', `${L} ${L}`); }
      return undefined;
    }

    const total = path.getTotalLength();
    const nodeLen = NODES.map(([nx, ny]) => {
      let best = 0;
      let bestD = Infinity;
      for (let l = 0; l <= total; l += 2) {
        const pt = path.getPointAtLength(l);
        const d = (pt.x - nx) ** 2 + (pt.y - ny) ** 2;
        if (d < bestD) { bestD = d; best = l; }
      }
      return best;
    });
    const marks = [0, ...nodeLen]; // desde arriba hasta cada punto
    const fallEnds = [];
    let acc = T.start;
    T.fall.forEach((d, k) => { fallEnds.push([acc, acc + d]); acc += d + (k < T.fall.length - 1 ? T.pause : 0); });
    const hold = acc + T.hold;
    const cycle = hold + T.fade + 400;

    let elapsed = 0;
    let last = 0;
    let raf = 0;
    let visible = true;
    let shown = -1;
    let lastNoise = -100;

    const render = (e) => {
      let len = 0;
      let count = 0;
      let opacity = 1;
      if (e < T.start) len = 0;
      else if (e < acc) {
        count = 0;
        len = nodeLen[nodeLen.length - 1];
        for (let k = 0; k < fallEnds.length; k += 1) {
          const [a, b] = fallEnds[k];
          if (e < a) { len = marks[k]; break; }
          if (e < b) { len = marks[k] + (marks[k + 1] - marks[k]) * ease((e - a) / (b - a)); break; }
          count = k + 1;
          len = marks[k + 1];
        }
      } else if (e < hold) { count = steps.length; len = nodeLen[nodeLen.length - 1]; }
      else if (e < hold + T.fade) { count = steps.length; len = nodeLen[nodeLen.length - 1]; opacity = 1 - (e - hold) / T.fade; }
      else { count = 0; len = 0; opacity = 0; }

      const pt = path.getPointAtLength(len);
      drop.setAttribute('cx', pt.x);
      drop.setAttribute('cy', pt.y);
      drop.setAttribute('opacity', e < T.start ? Math.min(1, e / 300) : opacity);
      trail.setAttribute('stroke-dasharray', `${len} ${total}`);
      trail.setAttribute('opacity', opacity);
      if (count !== shown) { shown = count; setActive(count); }

      // texto ofuscado → desencriptado por la gota (y vuelve a ofuscarse al reiniciar el ciclo)
      if (e - lastNoise > 70) {
        lastNoise = e;
        steps.forEach((step, k) => {
          let p = 0;
          if (e >= hold) p = e < hold + T.fade ? 1 - (e - hold) / T.fade : 0;
          else if (e >= fallEnds[k][1]) p = Math.min(1, (e - fallEnds[k][1]) / DECRYPT);
          const [labelEl, phraseEl] = textRefs.current[k] || [];
          if (labelEl) labelEl.textContent = noisy(`${String(k + 1).padStart(2, '0')} · ${step.stage}`, p);
          if (phraseEl) phraseEl.textContent = noisy(step.phrase, p);
        });
      }
    };

    const tick = (now) => {
      const dt = last ? Math.min(now - last, 64) : 0;
      last = now;
      elapsed += dt;
      if (elapsed >= cycle) { elapsed %= cycle; lastNoise = -100; }
      render(elapsed);
      raf = requestAnimationFrame(tick);
    };
    const start = () => { if (!raf) { last = 0; raf = requestAnimationFrame(tick); } };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    const sync = () => (visible && !document.hidden ? start() : stop());
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    io.observe(root);
    document.addEventListener('visibilitychange', sync);
    setActive(0);
    sync();
    return () => { stop(); io.disconnect(); document.removeEventListener('visibilitychange', sync); };
  }, [steps]);

  return (
    <div ref={rootRef} className="dvl-drip">
      <div className="dvl-drip__body">
        <svg className="dvl-drip__svg" viewBox="0 0 120 360" aria-hidden="true">
          <path ref={pathRef} className="dvl-drip__base" d={PATH} />
          <path ref={trailRef} className="dvl-drip__trail" d={PATH} strokeDasharray="0 1000" />
          {NODES.map(([x, y], k) => (
            <g key={y}>
              <circle className={cx('dvl-drip__ring', active > k && 'is-on')} cx={x} cy={y} r="9" />
              <circle className={cx('dvl-drip__node', active > k && 'is-on')} cx={x} cy={y} r="9" />
            </g>
          ))}
          <circle ref={dropRef} className="dvl-drip__drop" cx="60" cy="0" r={DROP_R} />
        </svg>
        {steps.map((step, k) => (
          <div
            key={step.stage}
            className={cx('dvl-drip__step', active > k && 'is-on')}
            style={{ gridRow: k + 1 }}
            aria-label={`${step.stage}: ${step.phrase}`}
          >
            <p className="dv-label dvl-drip__slot" aria-hidden="true">
              <span className="dvl-drip__sizer">{`${String(k + 1).padStart(2, '0')} · ${step.stage}`}</span>
              <span className="dvl-drip__live" ref={(el) => { textRefs.current[k] = [el, textRefs.current[k]?.[1]]; }}>
                {reduced ? `${String(k + 1).padStart(2, '0')} · ${step.stage}` : initial[k][0]}
              </span>
            </p>
            <p className="dvl-drip__phrase dvl-drip__slot" aria-hidden="true">
              <span className="dvl-drip__sizer">{step.phrase}</span>
              <span className="dvl-drip__live" ref={(el) => { textRefs.current[k] = [textRefs.current[k]?.[0], el]; }}>
                {reduced ? step.phrase : initial[k][1]}
              </span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
