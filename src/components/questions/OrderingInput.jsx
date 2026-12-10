import BidiText from '../BidiText.jsx';
import { toArabicDigits } from '../../state/format.js';

/**
 * سؤال ترتيب: أسهم لفوق ولتحت، من غير سحب ولا حركات زيادة.
 *
 * الترتيب المبدئي (ترتيب الاختيارات في محتوى الاستبيان) بيتعرض، لكنه مش إجابة.
 * الإجابة بتتسجّل لما المستخدم يأكّد الترتيب بزر «أكّد الترتيب ده»، أو لما يحرّك
 * أي خطوة بالأسهم. في الحالتين بنخزّن كل الاختيارات بترتيبها.
 */
export default function OrderingInput({ question, options, value, onChange, labelId, describedBy }) {
  const labels = options.reduce((accumulator, option) => {
    accumulator[option.value] = option.label;
    return accumulator;
  }, {});

  const allValues = options.map((option) => option.value);
  const confirmed = Array.isArray(value) && value.length === allValues.length;
  const order = confirmed ? value : allValues;

  function move(fromIndex, toIndex) {
    if (toIndex < 0 || toIndex >= order.length) return;
    const next = [...order];
    const [moved] = next.splice(fromIndex, 1);
    next.splice(toIndex, 0, moved);
    onChange(next);
  }

  return (
    <div className="ordering" role="group" aria-labelledby={labelId} aria-describedby={describedBy}>
      <ol className="ordering__list">
        {order.map((optionValue, index) => (
          <li key={optionValue} className="ordering__item">
            <span className="ordering__num" aria-hidden="true">
              {toArabicDigits(index + 1)}
            </span>
            <span className="ordering__label">
              <BidiText>{labels[optionValue]}</BidiText>
            </span>
            <span className="ordering__actions">
              <button
                type="button"
                className="ordering__btn"
                onClick={() => move(index, index - 1)}
                disabled={index === 0}
                aria-label={`حرّك "${labels[optionValue]}" لفوق`}
              >
                <span aria-hidden="true">▲</span>
              </button>
              <button
                type="button"
                className="ordering__btn"
                onClick={() => move(index, index + 1)}
                disabled={index === order.length - 1}
                aria-label={`حرّك "${labels[optionValue]}" لتحت`}
              >
                <span aria-hidden="true">▼</span>
              </button>
            </span>
          </li>
        ))}
      </ol>

      {confirmed ? (
        <p className="ordering__status ordering__status--done">
          الترتيب ده محسوب إجابتك. تقدر تعدّله بالأسهم في أي وقت.
        </p>
      ) : (
        <div className="ordering__status">
          <p className="ordering__hint">
            الترتيب اللي فوق هو ترتيب الاختيارات زي ما هو مكتوب في الاستبيان، ومش محسوب إجابة
            لحد ما تأكّده أو تغيّره.
          </p>
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => onChange(allValues)}>
            أكّد الترتيب ده
          </button>
        </div>
      )}
    </div>
  );
}
