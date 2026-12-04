import { AnimatedMark } from '@/components/AnimatedMark';
import { Button, Chip, Cursor, Heading, Label, Mark, cx } from '@/components/dv';

const Rise = ({ delay, children, className }) => (
  <div className={cx('dvl-rise', className)} style={{ '--rise-delay': `${delay}s` }}>{children}</div>
);

/* Intro de las historias de redes: el serpentín aparece, la gota se condensa, cae
   y se abre para revelar el contenido. Sin animación (reduced motion) se ve el hero final. */
export const Hero = ({ t }) => (
  <section id="inicio" className="dvl-stage">
    <div className="dvl-intro" aria-hidden="true">
      <span className="dv-logo dvl-intro__mark"><Mark noDrop /></span>
      <p className="dv-label dvl-intro__tag">{t.tag}</p>
      <span className="dvl-intro__drop" />
    </div>

    <div className="dvl-hero dv-inverse">
      <div className="dv-container dvl-hero__inner">
        <Rise delay={2.1}>
          <Label className="dv-label--block">{t.eyebrow}</Label>
        </Rise>
        <div className="dvl-hero__row">
          <div className="dvl-hero__main">
            <Rise delay={2.25}>
              <Heading as="h1" instant className="dv-display">
                {t.title1}<br />{t.title2}<span className="dv-dot">.</span><Cursor />
              </Heading>
            </Rise>
            <Rise delay={2.4}>
              <p className="dv-lead dvl-hero__lead">{t.lead}</p>
            </Rise>
            <Rise delay={2.55} className="dvl-hero__actions">
              <Button variant="accent" size="lg" href="#contacto">{t.primary}</Button>
              <Button variant="secondary" size="lg" href="#soluciones">{t.secondary}</Button>
            </Rise>
          </div>
          <Rise delay={2.4} className="dvl-hero__mark">
            <AnimatedMark size={150} />
          </Rise>
        </div>
        <Rise delay={2.7} className="dvl-chips">
          {t.chips.map((chip) => <Chip key={chip}>{chip}</Chip>)}
        </Rise>
      </div>
    </div>
  </section>
);
