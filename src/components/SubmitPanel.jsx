import { useMemo, useRef, useState } from 'react';
import Button from './Button.jsx';
import { useSurvey } from '../state/SurveyContext.jsx';
import { getMissingRequiredQuestions } from '../state/validation.js';
import { questionsUnit, toArabicDigits } from '../state/format.js';
import {
  ENDPOINT_ENV_NAME,
  SUBMIT_MESSAGES,
  SubmissionError,
  buildSubmissionPayload,
  readEndpoint,
  submitSurvey,
} from '../services/formspree.js';

/**
 * بطاقة الإرسال في آخر المراجعة.
 *
 * - الزرار بيتقفل لو في سؤال مطلوب ناقص، أو لو عنوان الإرسال مش مضبوط.
 * - أثناء الإرسال بيتقفل وبيتحول لـ«بيتبعت…»، ومفيش طلب تاني بيطلع مهما
 *   اتداس عليه تاني (الحماية في ref مش في الواجهة بس).
 * - رسالة النجاح بتظهر بس بعد رد فعلي من السيرفر، والخطأ بيقول إيه اللي حصل.
 */
export default function SubmitPanel() {
  const { state } = useSurvey();
  const config = useMemo(() => readEndpoint(), []);
  const [status, setStatus] = useState('idle'); // idle | sending | error | success
  const [errorMessage, setErrorMessage] = useState('');
  const inFlight = useRef(false);

  const missing = getMissingRequiredQuestions(state.answers);
  const sending = status === 'sending';
  const canSubmit = Boolean(config.endpoint) && missing.length === 0 && !sending;

  async function handleSubmit() {
    if (inFlight.current || !config.endpoint) return;
    inFlight.current = true;
    setStatus('sending');
    setErrorMessage('');

    try {
      await submitSurvey({
        endpoint: config.endpoint,
        payload: buildSubmissionPayload(state),
      });
      setStatus('success');
    } catch (error) {
      setErrorMessage(error instanceof SubmissionError ? error.message : SUBMIT_MESSAGES.unexpected);
      setStatus('error');
    } finally {
      inFlight.current = false;
    }
  }

  if (status === 'success') {
    return (
      <section className="card submit" aria-labelledby="review-submit">
        <h2 className="card__title" id="review-submit">
          إرسال الإجابات
        </h2>
        <div className="submit__status submit__status--success" role="status">
          <p className="submit__status-title">تم إرسال إجاباتك.</p>
          <p>
            وصلت إجاباتك باسم «{state.respondent.name.trim() || 'بدون اسم'}» وكل الأسئلة اللي جاوبت عليها.
            مش محتاج تعمل حاجة تانية.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="card submit" aria-labelledby="review-submit">
      <h2 className="card__title" id="review-submit">
        إرسال الإجابات
      </h2>

      {status === 'error' ? null : !config.endpoint ? (
        <p className="submit__note submit__note--warning">
          الإرسال مش متفعّل في النسخة اللي بتشتغل دي، لأن <code>{ENDPOINT_ENV_NAME}</code> مش مضبوط.
          ضيف عنوان Formspree في ملف <code>.env</code>، وبعدين اعمل بناء جديد بـ{' '}
          <code>npm run build</code>، والزرار هيفتح.
        </p>
      ) : missing.length > 0 ? (
        <p className="submit__note">
          فاضل {toArabicDigits(missing.length)} {questionsUnit(missing.length)} مطلوب. ارجع للأقسام
          اللي فيها نواقص وكمّلها، وبعدها الإرسال هيفتح.
        </p>
      ) : (
        <p className="submit__note">
          إجاباتك هتتبعت مرة واحدة بعد ما تدوس إرسال. تقدر ترجع وتعدّل أي إجابة قبل كده.
        </p>
      )}

      {status === 'error' ? (
        <p className="submit__status submit__status--error" role="alert">
          {errorMessage}
        </p>
      ) : null}

      <Button variant="primary" disabled={!canSubmit} aria-busy={sending} onClick={handleSubmit}>
        {sending ? 'بيتبعت…' : status === 'error' ? 'جرّب الإرسال تاني' : 'إرسال الإجابات'}
      </Button>
    </section>
  );
}
