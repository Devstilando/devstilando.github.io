import { Chip, Label, Heading } from '@/components/dv';

export const Experience = ({ t }) => (
  <section id="experiencia" className="dv-section dv-section--ruled">
    <div className="dv-container">
      <Label className="dv-label--block">{t.label}</Label>
      <div className="dvl-exp">
        <div className="dvl-exp__intro">
          <Heading className="dv-h1">{t.title}</Heading>
          <p className="dv-lead dvl-exp__lead">{t.lead}</p>
          <div className="dvl-exp__chips">
            {t.chips.map((chip) => <Chip key={chip}>{chip}</Chip>)}
          </div>
        </div>
        <ol className="dv-list dvl-exp__list">
          {t.items.map((item, i) => (
            <li key={item.title} className="dvl-exp__item">
              <span className="dv-list__n">{String(i + 1).padStart(2, '0')}</span>
              <div className="dvl-exp__body">
                <h3 className="dv-h4">{item.title}</h3>
                <p className="dv-small">{item.text}</p>
                <span className="dv-label dvl-exp__meta">{item.meta}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);
