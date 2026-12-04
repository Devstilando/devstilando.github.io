import { Label, ProcessTimeline, Heading } from '@/components/dv';

export const Process = ({ t }) => (
  <section id="proceso" className="dv-section dv-section--flush">
    <div className="dv-container">
      <Label className="dv-label--block">{t.label}</Label>
      <Heading className="dv-h1 dv-title">{t.title}</Heading>
      {t.intro && <p className="dv-lead dvl-process__intro">{t.intro}</p>}
      <ProcessTimeline steps={t.steps} />
      {t.promise && (
        <div className="dvl-process__promise">
          <Heading as="h3" className="dv-h2">{t.promise.title}</Heading>
          <p className="dv-lead">{t.promise.text}</p>
        </div>
      )}
    </div>
  </section>
);
