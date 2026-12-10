import BidiText from '../BidiText.jsx';
import { toArabicDigits } from '../../state/format.js';

export default function MultipleChoice({ question, options, value, onChange, labelId, describedBy, invalid }) {
  const selected = Array.isArray(value) ? value : [];
  const max = question.maxSelections ?? Number.POSITIVE_INFINITY;
  const atMax = selected.length >= max;

  function toggle(optionValue) {
    if (selected.includes(optionValue)) {
      onChange(selected.filter((item) => item !== optionValue));
      return;
    }
    if (selected.length >= max) return; // الحد الأقصى
    onChange([...selected, optionValue]);
  }

  return (
    <div>
      <div
        className="options"
        role="group"
        aria-labelledby={labelId}
        aria-describedby={describedBy}
        aria-invalid={invalid ? true : undefined}
      >
        {options.map((option, index) => {
          const inputId = `q${question.number}-option-${index}`;
          const checked = selected.includes(option.value);
          const disabled = !checked && atMax;

          return (
            <label
              key={option.key}
              className={`option${checked ? ' option--selected' : ''}${disabled ? ' option--disabled' : ''}`}
              htmlFor={inputId}
            >
              <input
                id={inputId}
                className="option__input"
                type="checkbox"
                value={option.value}
                checked={checked}
                disabled={disabled}
                onChange={() => toggle(option.value)}
              />
              <span className="option__label">
                <BidiText>{option.label}</BidiText>
              </span>
            </label>
          );
        })}
      </div>

      {Number.isFinite(max) ? (
        <p className={`options__counter${atMax ? ' options__counter--full' : ''}`} aria-live="polite">
          اخترت {toArabicDigits(selected.length)} من {toArabicDigits(max)}
        </p>
      ) : null}
    </div>
  );
}
