import { Label, ProcessTimeline } from '@/components/dv';

export const Process = ({ t }) => (
  <section id="proceso" className="dv-section dv-section--flush">
    <div className="dv-container">
      <Label className="dv-label--block">{t.label}</Label>
      <h2 className="dv-h1 dv-title">{t.title}</h2>
      <ProcessTimeline steps={t.steps} />
    </div>
  </section>
);
