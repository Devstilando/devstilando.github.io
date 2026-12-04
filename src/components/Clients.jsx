import { Heading, Label } from '@/components/dv';

export const Clients = ({ t }) => (
  <section id="clientes" className="dv-section dv-section--ruled">
    <div className="dv-container">
      <Label className="dv-label--block">{t.label}</Label>
      <Heading className="dv-h1 dv-title">{t.title}<span className="dv-dot">.</span></Heading>
      <div className="dvl-clients">
        {t.items.map((client) => (
          <div key={client.name} className="dvl-client">
            <span
              className="dvl-client__logo"
              role="img"
              aria-label={client.name}
              style={{
                '--logo-src': `url(${client.logo})`,
                '--logo-h': `${client.height}px`,
                '--logo-ratio': client.ratio,
              }}
            />
            <Label className="dvl-client__name">{client.sector}</Label>
          </div>
        ))}
      </div>
    </div>
  </section>
);
