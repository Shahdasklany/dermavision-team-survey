import { normalizeOptions } from '../data/questionTypes.js';
import BidiText from './BidiText.jsx';
import FieldError from './FieldError.jsx';
import SingleChoice from './questions/SingleChoice.jsx';
import MultipleChoice from './questions/MultipleChoice.jsx';
import OrderingInput from './questions/OrderingInput.jsx';
import RatingInput from './questions/RatingInput.jsx';
import ShortText from './questions/ShortText.jsx';
import LongText from './questions/LongText.jsx';
import { toArabicDigits } from '../state/format.js';

const INPUT_BY_TYPE = {
  single: SingleChoice,
  multi: MultipleChoice,
  ordering: OrderingInput,
  rating: RatingInput,
  shortText: ShortText,
  longText: LongText,
};

/**
 * مكوّن السؤال القابل لإعادة الاستخدام.
 * بيختار شكل الإدخال حسب question.type، وبيتعامل مع نص السؤال والإرشاد والخطأ.
 */
export default function Question({ question, value, onChange, error }) {
  const Input = INPUT_BY_TYPE[question.type];
  const options = normalizeOptions(question.options);
  const labelId = `q${question.number}-label`;
  const helpId = `q${question.number}-help`;
  const errorId = `q${question.number}-error`;
  const describedBy = [question.instruction ? helpId : null, error ? errorId : null].filter(Boolean).join(' ') || undefined;
  const required = question.required !== false;

  return (
    <div className={`question${error ? ' question--error' : ''}`} id={`q${question.number}`}>
      <div className="question__head">
        <p className="question__text" id={labelId}>
          <span className="question__num" aria-hidden="true">
            {toArabicDigits(question.number)}
          </span>
          <span className="question__prompt">
            <BidiText>{question.prompt}</BidiText>
            {required ? (
              <span className="question__required" aria-hidden="true">
                {' '}
                *
              </span>
            ) : null}
            {required ? <span className="visually-hidden"> (سؤال مطلوب)</span> : null}
            {required ? null : <span className="question__optional">اختياري</span>}
          </span>
        </p>
        {question.instruction ? (
          <p className="question__instruction" id={helpId}>
            {question.instruction}
          </p>
        ) : null}
      </div>

      {Input ? (
        <Input
          question={question}
          options={options}
          value={value}
          onChange={onChange}
          labelId={labelId}
          describedBy={describedBy}
          invalid={Boolean(error)}
        />
      ) : (
        <p className="question__unsupported">
          نوع السؤال «{question.type}» غير مدعوم في الواجهة. الأنواع المتاحة: اختيار واحد، اختيار متعدد،
          ترتيب، تصنيف حسب الأهمية، إجابة قصيرة، إجابة طويلة.
        </p>
      )}

      <FieldError id={errorId} message={error} />
    </div>
  );
}
