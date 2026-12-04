import { Card, Label, Heading } from '@/components/dv';
import { Translator } from '@/components/Translator';

export const Why = ({ t }) => (
  <section id="porque" className="dv-section dv-section--flush">
    <div className="dv-container">
      <Label className="dv-label--block">{t.label}</Label>
      <div className="dvl-why__top">
        <Heading className="dv-h1 dv-title">{t.title}</Heading>
        {t.translate && <Translator t={t.translate} />}
      </div>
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
