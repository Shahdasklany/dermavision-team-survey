export default function ShortText({ question, value, onChange, labelId, describedBy, invalid }) {
  return (
    <input
      id={`q${question.number}-input`}
      className="field__input"
      type="text"
      value={typeof value === 'string' ? value : ''}
      placeholder={question.placeholder ?? ''}
      maxLength={question.maxLength}
      onChange={(event) => onChange(event.target.value)}
      aria-labelledby={labelId}
      aria-describedby={describedBy}
      aria-invalid={invalid ? true : undefined}
    />
  );
}
