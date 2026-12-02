import { Info, Share, Smartphone, X } from 'lucide-react';
import { useDialogLock } from '../lib/hooks';
import { useI18n } from '../lib/i18n';

export function InstallModal({ open, onClose, isIOS }) {
  const { copy } = useI18n();
  useDialogLock(open, onClose);
  if (!open) return null;

  const steps = isIOS ? copy.install.iosSteps : copy.install.androidSteps;

  return (
    <div
      className="modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="install-title">
        <div className="modal-top">
          <span className="modal-icon">
            <Smartphone size={26} aria-hidden="true" />
          </span>
          <button type="button" className="modal-close" onClick={onClose} aria-label={copy.install.close}>
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <h3 id="install-title">{copy.install.title}</h3>

        <p>{isIOS ? copy.install.iosIntro : copy.install.androidIntro}</p>

        <ol className="install-steps">
          {steps.map((step, index) => (
            <li className="install-step" key={step.title}>
              <span className="step-bullet">{index + 1}</span>
              <div>
                <b>
                  {step.title}
                  {isIOS && index === 1 ? (
                    <Share size={14} aria-hidden="true" />
                  ) : null}
                </b>
                <span>{step.text}</span>
              </div>
            </li>
          ))}
        </ol>

        <p className="modal-note">
          <Info size={15} aria-hidden="true" />
          {copy.install.note}
        </p>

        <button type="button" className="btn btn-primary modal-cta" onClick={onClose}>
          {copy.install.cta}
        </button>

        <p className="modal-disclaimer">{copy.install.disclaimer}</p>
      </div>
    </div>
  );
}
