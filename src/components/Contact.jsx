import { Button, Cursor, Field, Heading, Label, Logo } from '@/components/dv';

const FORM_ACTION = 'https://formsubmit.co/contacto@devstilando.com';
const FORM_SUBJECT = 'Contacto devstilando.com';
const FORM_NEXT = 'https://devstilando.com/?messageSent=success';

export const Contact = ({ t, footer }) => {
  const f = t.form;
  const year = new Date().getFullYear();

  return (
    <section id="contacto" className="dv-section dv-inverse">
      <div className="dv-container">
        <Label tone="accent">{t.label}</Label>
        <Heading className="dv-display dvl-contact__title">{t.title}<Cursor /></Heading>

        <div className="dvl-contact__body">
          <div className="dvl-contact__info">
            <div>
              <Label className="dv-label--tight">{t.email}</Label>
              <a className="dvl-contact__value" href="mailto:contacto@devstilando.com">contacto@devstilando.com</a>
            </div>
            <div>
              <Label className="dv-label--tight">{t.linkedin}</Label>
              <a className="dvl-contact__value" href="https://www.linkedin.com/company/devstilando" target="_blank" rel="noopener noreferrer">/devstilando</a>
            </div>
            <div>
              <Label className="dv-label--tight">{t.location}</Label>
              <p className="dvl-contact__value">CDMX, México</p>
            </div>
          </div>

          <div className="dvl-contact__form-wrap">
            <form action={FORM_ACTION} method="POST" className="dvl-form">
              <input type="hidden" name="_subject" value={FORM_SUBJECT} />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_next" value={FORM_NEXT} />
              <div className="dvl-form__row">
                <Field label={f.name} id="name" required>
                  <input className="dv-input" id="name" name="name" type="text" autoComplete="name" placeholder={f.namePh} required />
                </Field>
                <Field label={f.email} id="email" required>
                  <input className="dv-input" id="email" name="email" type="email" autoComplete="email" placeholder={f.emailPh} required />
                </Field>
              </div>
              <Field label={f.service} id="service">
                <div className="dv-select-wrap">
                  <select className="dv-select" id="service" name="service" defaultValue="">
                    <option value="" disabled>{f.servicePh}</option>
                    {f.options.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                </div>
              </Field>
              <Field label={f.message} id="message" required>
                <textarea className="dv-input" id="message" name="message" rows="4" placeholder={f.messagePh} required />
              </Field>
              <div className="dvl-form__actions">
                <Button type="submit" variant="accent" size="lg">{f.submit}</Button>
              </div>
            </form>
          </div>
        </div>

        <hr className="dvl-footer__rule" />
        <div className="dvl-footer__row">
          <Logo size={22} />
          <div className="dvl-footer__links">
            {footer.links.map((link) => (
              <a key={link.label} className="dv-label dvl-footer__link" href={link.href}>{link.label}</a>
            ))}
          </div>
        </div>
        <div className="dvl-footer__legal">
          <p className="dv-label">© {year} Devstilando · {footer.rights}</p>
          <p className="dv-label">{footer.tagline}</p>
        </div>
      </div>
    </section>
  );
};
