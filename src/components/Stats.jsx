import { Heading, Label, StatBlock } from '@/components/dv';

export const Stats = ({ t }) => (
  <section id="trayectoria" className="dv-section dvl-stats">
    <div className="dv-container">
      <Label className="dv-label--block">{t.label}</Label>
      <Heading className="dv-h1 dv-title">{t.title}<span className="dv-dot">.</span></Heading>
      <div className="dvl-grid dvl-grid--stats">
        {t.items.map((item) => <StatBlock key={item.label} {...item} />)}
      </div>
    </div>
  </section>
);
