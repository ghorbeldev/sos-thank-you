import { ShieldCheck } from 'lucide-react';
import { useI18n } from '../lib/i18n';
import { DataIcon } from './DataIcon';

export function Steps() {
  const { copy } = useI18n();

  return (
    <section id="operation" className="section steps-section">
      <div className="container">
        <div className="section-head center reveal">
          <span className="eyebrow">{copy.steps.eyebrow}</span>
          <h2>{copy.steps.title}</h2>
          <p>{copy.steps.description}</p>
        </div>

        <div className="steps-grid">
          {copy.steps.items.map((step, index) => (
            <article
              className={`step-card reveal ${index === 2 ? 'step-navy' : ''}`}
              key={step.number}
              style={{ transitionDelay: `${index * 90}ms` }}
            >
              <span className="step-num">{step.number}</span>
              <span className="step-icon">
                <DataIcon name={step.icon} size={24} aria-hidden="true" />
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <span className="step-chip">{step.chip}</span>
            </article>
          ))}
        </div>

        <div className="assurance reveal">
          <ShieldCheck size={20} aria-hidden="true" />
          <span>
            <strong>{copy.steps.assuranceStrong}</strong> {copy.steps.assuranceText}
          </span>
        </div>
      </div>
    </section>
  );
}
