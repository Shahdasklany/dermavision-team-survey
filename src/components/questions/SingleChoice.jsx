import BidiText from '../BidiText.jsx';

export default function SingleChoice({ question, options, value, onChange, labelId, describedBy, invalid }) {
  return (
    <div
      className="options"
      role="radiogroup"
      aria-labelledby={labelId}
      aria-describedby={describedBy}
      aria-invalid={invalid ? true : undefined}
    >
      {options.map((option, index) => {
        const inputId = `q${question.number}-option-${index}`;
        const checked = value === option.value;
        return (
          <label key={option.key} className={`option${checked ? ' option--selected' : ''}`} htmlFor={inputId}>
            <input
              id={inputId}
              className="option__input"
              type="radio"
              name={`q${question.number}`}
              value={option.value}
              checked={checked}
              onChange={() => onChange(option.value)}
            />
            <span className="option__label">
              <BidiText>{option.label}</BidiText>
            </span>
          </label>
        );
      })}
    </div>
  );
}
