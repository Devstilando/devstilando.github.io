import { Button, Chip, Label, Logo } from '@/components/dv';

export const Hero = ({ t }) => (
  <section id="inicio" className="dv-section dv-section--hero">
    <div className="dv-container">
      <Label className="dv-label--block">{t.eyebrow}</Label>
      <div className="dvl-hero">
        <div className="dvl-hero__main">
          <h1 className="dv-display">{t.title1}<br />{t.title2}<span className="dv-dot">.</span></h1>
          <p className="dv-lead dvl-hero__lead">{t.lead}</p>
          <div className="dvl-hero__actions">
            <Button variant="primary" size="lg" href="#contacto">{t.primary}</Button>
            <Button variant="secondary" size="lg" href="#soluciones">{t.secondary}</Button>
          </div>
        </div>
        <div className="dvl-hero__mark">
          <Logo variant="mark" size={150} />
        </div>
      </div>
      <div className="dvl-chips">
        {t.chips.map((chip) => <Chip key={chip}>{chip}</Chip>)}
      </div>
    </div>
  </section>
);
