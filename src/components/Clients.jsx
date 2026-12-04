import { Label } from '@/components/dv';

export const Clients = ({ t }) => (
  <section id="clientes" className="dv-section dv-section--ruled">
    <div className="dv-container">
      <Label className="dv-label--block">{t.label}</Label>
      <div className="dvl-clients">
        {t.items.map((client) => (
          <div key={client.name} className="dvl-client">
            <div className="dvl-client__logo">
              <img src={client.logo} alt={client.name} loading="lazy" />
            </div>
            <Label className="dvl-client__name">{client.sector}</Label>
          </div>
        ))}
      </div>
    </div>
  </section>
);
