import { toArabicDigits } from '../../state/format.js';

export default function LongText({ question, value, onChange, labelId, describedBy, invalid }) {
  const text = typeof value === 'string' ? value : '';
  const max = question.maxLength;

  return (
    <div className="textarea">
      <textarea
        id={`q${question.number}-input`}
        className="field__input field__input--area"
        rows={question.rows ?? 4}
        value={text}
        placeholder={question.placeholder ?? 'اكتب إجابتك هنا…'}
        maxLength={max}
        onChange={(event) => onChange(event.target.value)}
        aria-labelledby={labelId}
        aria-describedby={describedBy}
        aria-invalid={invalid ? true : undefined}
      />
      {max ? (
        <span className="textarea__counter">
          {toArabicDigits(text.length)} / {toArabicDigits(max)}
        </span>
      ) : null}
    </div>
  );
}
