import BidiText from '../BidiText.jsx';
import { toArabicDigits } from '../../state/format.js';

/**
 * سؤال تصنيف: كل اختيار بياخد درجة واحدة من مقياس مشترك
 * (مثال: Must-have / Should-have / Could-have).
 *
 * الإجابة كائن شكله: { [نص الاختيار]: قيمة الدرجة }.
 * كل صف مجموعة راديو مستقلة، عشان كل وظيفة تاخد درجة واحدة بس.
 */
export default function RatingInput({ question, options, value, onChange, labelId, describedBy }) {
  const scale = Array.isArray(question.scale) ? question.scale : [];
  const ratings = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  const ratedCount = options.filter((option) => ratings[option.value]).length;

  function setRating(optionValue, scaleValue) {
    onChange({ ...ratings, [optionValue]: scaleValue });
  }

  if (scale.length === 0) {
    return <p className="question__unsupported">السؤال ده من غير مقياس تصنيف، مش ممكن يتعرض.</p>;
  }

  return (
    <div className="rating" aria-describedby={describedBy}>
      <dl className="rating__legend">
        {scale.map((item) => (
          <div className="rating__legend-item" key={item.value}>
            <dt>
              <BidiText>{item.label}</BidiText>
            </dt>
            <dd>{item.description}</dd>
          </div>
        ))}
      </dl>

      <ul className="rating__list">
        {options.map((option, index) => (
          <li className="rating__row" key={option.key}>
            <span className="rating__label">
              <BidiText>{option.label}</BidiText>
            </span>
            <span className="rating__choices" role="radiogroup" aria-label={option.label}>
              {scale.map((item) => {
                const inputId = `q${question.number}-row${index}-${item.value}`;
                const checked = ratings[option.value] === item.value;
                return (
                  <label
                    key={item.value}
                    className={`rating__choice${checked ? ' rating__choice--selected' : ''}`}
                    htmlFor={inputId}
                  >
                    <input
                      id={inputId}
                      className="rating__input"
                      type="radio"
                      name={`q${question.number}-row${index}`}
                      value={item.value}
                      checked={checked}
                      onChange={() => setRating(option.value, item.value)}
                    />
                    <span className="rating__choice-label">
                      <BidiText>{item.label}</BidiText>
                    </span>
                  </label>
                );
              })}
            </span>
          </li>
        ))}
      </ul>

      <p className="rating__counter" aria-live="polite">
        صنّفت {toArabicDigits(ratedCount)} من {toArabicDigits(options.length)} وظائف
      </p>
    </div>
  );
}
