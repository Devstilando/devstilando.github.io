import { Label, StatBlock } from '@/components/dv';

export const Stats = ({ t }) => (
  <section id="trayectoria" className="dv-section dv-section--flush">
    <div className="dv-container">
      <Label className="dv-label--block">{t.label}</Label>
      <div className="dvl-grid dvl-grid--stats">
        {t.items.map((item) => <StatBlock key={item.label} {...item} />)}
      </div>
    </div>
  </section>
);
