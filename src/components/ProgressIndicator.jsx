import { toArabicDigits } from '../state/format.js';

export default function ProgressIndicator({ current, total }) {
  const stepNumber = current + 1;
  const percent = Math.round((stepNumber / total) * 100);

  return (
    <div className="progress">
      <div className="progress__meta">
        <span className="progress__step">
          الخطوة {toArabicDigits(stepNumber)} من {toArabicDigits(total)}
        </span>
        <span className="progress__percent">{toArabicDigits(percent)}٪</span>
      </div>
      <div
        className="progress__track"
        role="progressbar"
        aria-label="نسبة إنجاز الاستبيان"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-valuetext={`${toArabicDigits(percent)}٪`}
      >
        <div className="progress__fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
