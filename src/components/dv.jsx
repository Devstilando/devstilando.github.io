import { Children, cloneElement, isValidElement, useEffect, useMemo, useRef, useState } from 'react';
import { MARK_PATH } from '@/lib/mark-path';

export const cx = (...parts) => parts.filter(Boolean).join(' ');

export const Mark = ({ style, title, noDrop }) => (
  <svg
    viewBox="10 10 566 538"
    role={title ? 'img' : undefined}
    aria-hidden={title ? undefined : 'true'}
    aria-label={title}
    style={style}
  >
    <path className="ink" fillRule="evenodd" d={MARK_PATH} />
    {!noDrop && <circle className="drop" cx="277.5" cy="251.7" r="29.3" />}
  </svg>
);

export const Logo = ({ variant = 'lockup', size = 20, className }) => {
  const style = { fontSize: `${size}px` };
  if (variant === 'mark') {
    return (
      <span className={cx('dv-logo', className)} style={style}>
        <Mark title="Devstilando" />
      </span>
    );
  }
  return (
    <span className={cx('dv-logo', className)} style={style} aria-label="Devstilando">
      <Mark />
      <span className="dv-logo__word" aria-hidden="true">Devstilando</span>
    </span>
  );
};

export const Button = ({ variant = 'primary', size = 'md', href, className, children, ...rest }) => {
  const cls = cx('dv-btn', `dv-btn--${variant}`, size !== 'md' && `dv-btn--${size}`, className);
  if (href) {
    return <a className={cls} href={href} {...rest}>{children}</a>;
  }
  return <button type="button" className={cls} {...rest}>{children}</button>;
};

export const Chip = ({ muted, children }) => (
  <span className={cx('dv-chip', muted && 'dv-chip--muted')}>{children}</span>
);

export const Label = ({ as: Tag = 'p', tone, className, children }) => (
  <Tag className={cx('dv-label', tone && `dv-label--${tone}`, className)}>{children}</Tag>
);

export const Card = ({ eyebrow, title, flat, inverse, children }) => (
  <div className={cx('dv-card', flat && 'dv-card--flat', inverse && 'dv-inverse')}>
    {eyebrow && <Label tone={inverse ? 'accent' : undefined}>{eyebrow}</Label>}
    {title && <h3 className="dv-h3">{title}</h3>}
    {children}
  </div>
);

const NOISE = '#%&$@*+=?/\\|<>~';
const noisy = (text, k) =>
  text
    .split('')
    .map((ch, i) => (/\s/.test(ch) || i / text.length < k ? ch : NOISE[Math.floor(Math.random() * NOISE.length)]))
    .join('');

/* Recorre los hijos y "destila" el texto: de ruido a letras, de izquierda a derecha (como las métricas). */
const distill = (node, k) => {
  if (typeof node === 'string') return noisy(node, k);
  if (Array.isArray(node)) return Children.map(node, (child) => distill(child, k));
  if (isValidElement(node) && node.props.children && typeof node.type === 'string' && !node.props.className?.includes('dv-dot')) {
    return cloneElement(node, undefined, distill(node.props.children, k));
  }
  return node;
};

export const Heading = ({ as: Tag = 'h2', className, children, instant }) => {
  const ref = useRef(null);
  const [seen, setSeen] = useState(Boolean(instant));
  const [k, setK] = useState(instant ? 1 : 0);

  useEffect(() => {
    const el = ref.current;
    if (seen || !el) return undefined;
    if (!('IntersectionObserver' in window)) {
      setSeen(true);
      setK(1);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSeen(true);
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [seen]);

  useEffect(() => {
    if (!seen || k >= 1) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setK(1);
      return undefined;
    }
    let t0 = null;
    let raf;
    const tick = (t) => {
      if (t0 === null) t0 = t;
      const p = Math.min(1, (t - t0) / 1100);
      setK(p);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen]); // eslint-disable-line react-hooks/exhaustive-deps

  const busy = seen && k < 1;
  return (
    <Tag ref={ref} className={cx('dvl-hl', seen && 'is-in', busy && 'is-noisy', className)}>
      {busy ? distill(children, k) : children}
    </Tag>
  );
};

export const Cursor = () => <span className="dv-cursor" aria-hidden="true">_</span>;

const scramble = (text, k) =>
  text
    .split('')
    .map((ch) => (/[0-9]/.test(ch) && Math.random() < k ? NOISE[Math.floor(Math.random() * NOISE.length)] : ch))
    .join('');

export const DistillCounter = ({ value, suffix, duration = 1200 }) => {
  const target = String(value);
  const [text, setText] = useState(target);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setText(target);
      return undefined;
    }
    let t0 = null;
    let raf;
    const tick = (t) => {
      if (t0 === null) t0 = t;
      const k = Math.min(1, (t - t0) / duration);
      setText(k >= 1 ? target : scramble(target, 1 - k * k));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return (
    <span className={cx('dv-distill', text !== target && 'is-noisy')} aria-label={target + (suffix || '')}>
      <span aria-hidden="true">
        {text}
        {suffix ? <span className="dv-stat__unit">{suffix}</span> : null}
      </span>
    </span>
  );
};

export const StatBlock = ({ value, unit, label }) => (
  <div className="dv-stat dv-stat--md">
    <p className="dv-stat__value"><DistillCounter value={value} suffix={unit} /></p>
    <div className="dv-stat__meta"><Label>{label}</Label></div>
  </div>
);

export const DensityPattern = ({ width = 480, height = 24, pitch = 8, density = 1, r = 1.2 }) => {
  const dots = useMemo(() => {
    const cols = Math.floor(width / pitch);
    const rows = Math.max(1, Math.floor(height / pitch));
    let seed = 7;
    const rnd = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    const out = [];
    for (let y = 0; y < rows; y += 1) {
      for (let x = 0; x < cols; x += 1) {
        const t = x / (cols - 1 || 1);
        if (rnd() < density * (1 - t)) {
          out.push(<circle key={`${x}-${y}`} cx={x * pitch + pitch / 2} cy={y * pitch + pitch / 2} r={r} />);
        }
      }
    }
    return out;
  }, [width, height, pitch, density, r]);

  return (
    <svg
      className="dv-density dv-process__noise"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      height={height}
      aria-hidden="true"
    >
      {dots}
    </svg>
  );
};

export const ProcessTimeline = ({ steps }) => (
  <ol className="dv-process dvl-reset-list">
    {steps.map((step, i) => {
      const last = i === steps.length - 1;
      return (
        <li key={step.stage} className={cx('dv-process__step', last && 'is-final')}>
          <Label tone={last ? 'accent' : undefined}>{String(i + 1).padStart(2, '0')} · {step.stage}</Label>
          {last ? (
            <div className="dvl-process__drop"><span /></div>
          ) : (
            <DensityPattern density={step.density} />
          )}
          <h3 className="dv-h3">{step.title}</h3>
          <p className="dv-small">{step.text}</p>
          {step.points && (
            <ul className="dvl-process__points">
              {step.points.map((point) => <li key={point} className="dv-small">{point}</li>)}
            </ul>
          )}
        </li>
      );
    })}
  </ol>
);

export const ServiceRow = ({ index, prefix = 'Lote', title, summary, tags, href = '#contacto' }) => {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      setSeen(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSeen(true);
        observer.disconnect();
      }
    }, { threshold: 0.25 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <a ref={ref} href={href} className={cx('dv-service dvl-service', seen && 'is-in')} style={{ '--i': index - 1 }}>
      <span className="dv-batch"><span>{prefix} <b>{String(index).padStart(2, '0')}</b></span></span>
      <h3 className="dv-service__title">{title}</h3>
      <div>
        <p className="dv-small">{summary}</p>
        {tags && (
          <div className="dv-service__del">
            {tags.map((tag) => <Chip key={tag} muted>{tag}</Chip>)}
          </div>
        )}
      </div>
      <span className="dv-service__arrow" aria-hidden="true">→</span>
    </a>
  );
};

export const Field = ({ label, required, children, id }) => (
  <div className="dv-field">
    <label className="dv-field__label" htmlFor={id}>{label}{required ? ' *' : ''}</label>
    {children}
  </div>
);

export const useOnClickOutside = (ref, handler) => {
  const saved = useRef(handler);
  saved.current = handler;
  useEffect(() => {
    const listener = (e) => {
      if (ref.current && !ref.current.contains(e.target)) saved.current();
    };
    document.addEventListener('mousedown', listener);
    return () => document.removeEventListener('mousedown', listener);
  }, [ref]);
};
