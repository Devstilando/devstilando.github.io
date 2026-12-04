import { Label, ServiceRow } from '@/components/dv';

export const Services = ({ t, batchPrefix }) => (
  <section id="soluciones" className="dv-section dv-section--ruled">
    <div className="dv-container">
      <Label className="dv-label--block">{t.label}</Label>
      <h2 className="dv-h1 dv-title">{t.title}</h2>
      <div className="dvl-services">
        {t.items.map((item, i) => (
          <ServiceRow key={item.title} index={i + 1} prefix={batchPrefix} {...item} />
        ))}
      </div>
    </div>
  </section>
);
