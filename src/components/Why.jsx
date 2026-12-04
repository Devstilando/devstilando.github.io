import { Card, Label } from '@/components/dv';

export const Why = ({ t }) => (
  <section id="porque" className="dv-section dv-section--flush">
    <div className="dv-container">
      <Label className="dv-label--block">{t.label}</Label>
      <h2 className="dv-h1 dv-title">{t.title}</h2>
      <div className="dvl-grid dvl-grid--why">
        {t.items.map((item, i) => (
          <Card key={item.title} flat eyebrow={`G.0${i + 1}`} title={item.title}>
            <p className="dv-small">{item.text}</p>
          </Card>
        ))}
      </div>
    </div>
  </section>
);
