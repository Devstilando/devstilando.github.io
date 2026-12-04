import { Card, Label, Heading } from '@/components/dv';

export const Story = ({ t }) => (
  <section id="historia" className="dv-section dv-section--ruled">
    <div className="dv-container">
      <Label className="dv-label--block">{t.label}</Label>
      <Heading className="dv-h1 dv-title">{t.title}<span className="dv-dot">.</span></Heading>
      <div className="dvl-grid dvl-grid--story">
        {t.cards.map((card) => (
          <Card key={card.eyebrow} flat={!card.inverse} inverse={card.inverse} eyebrow={card.eyebrow} title={card.title}>
            <p className="dv-small">{card.text}</p>
          </Card>
        ))}
      </div>
    </div>
  </section>
);
