import { ALL_QUESTIONS, SURVEY_META, questionId } from '../data/surveyData.js';
import { getEffectiveAnswer, isAnswered } from '../state/answers.js';
import { formatAnswer, toArabicDigits } from '../state/format.js';

/**
 * ============================================================================
 *  إرسال الاستبيان على Formspree
 * ============================================================================
 *  - عنوان الـendpoint بيتقرأ من متغير البيئة VITE_FORMSPREE_ENDPOINT، ومش
 *    مكتوب في الكود. لو المتغير مش موجود، الإرسال بيتقفل والواجهة بتقول كده
 *    صريح، عشان مفيش إجابات تتبعت لمكان فاضي.
 *  - الإرسال POST بـJSON، وكل سؤال ليه حقلين: السؤال نفسه وحقل الإجابة،
 *    عشان أي حد يقرأ الردود يعرف كل إجابة بتاعة أنهي سؤال من غير ما يرجع للكود.
 * ============================================================================
 */

export const ENDPOINT_ENV_NAME = 'VITE_FORMSPREE_ENDPOINT';

/** الحالة الحالية لإعدادات الإرسال: { endpoint, problem } */
export function readEndpoint(rawValue = import.meta.env.VITE_FORMSPREE_ENDPOINT) {
  const value = typeof rawValue === 'string' ? rawValue.trim() : '';

  if (!value) return { endpoint: null, problem: 'missing' };
  if (!/^https?:\/\/[^\s]+$/i.test(value)) return { endpoint: null, problem: 'invalid' };

  return { endpoint: value, problem: null };
}

export function isSubmissionConfigured(rawValue) {
  return readEndpoint(rawValue).problem === null;
}

/** نص الإجابة الواحدة زي ما بيتبعت في الطلب */
function answerText(question, value) {
  const parts = formatAnswer(question, value);
  if (parts.length === 0) return '';
  if (question.type === 'ordering') {
    // الترتيب معناه الرقم، فلازم يبان في الطلب
    return parts.map((part, index) => `${toArabicDigits(index + 1)}. ${part}`).join(' | ');
  }
  return parts.join(' | ');
}

/**
 * جسم الطلب اللي بيتبعت لـFormspree.
 * دالة نقية (بتاخد الحالة والتاريخ) عشان تتختبر لوحدها.
 */
export function buildSubmissionPayload(state, { now = new Date() } = {}) {
  const name = String(state?.respondent?.name ?? '').trim();
  const role = String(state?.respondent?.role ?? '').trim();
  const answers = state?.answers ?? {};

  const answeredCount = ALL_QUESTIONS.filter((question) => isAnswered(question, answers)).length;

  const payload = {
    _subject: `${SURVEY_META.productName} survey: ${name || 'بدون اسم'}`,
    survey: SURVEY_META.title,
    schemaVersion: 2,
    submittedAt: now.toISOString(),
    respondentName: name,
    respondentRole: role,
    questionCount: ALL_QUESTIONS.length,
    answeredCount,
  };

  // كل سؤال: نص السؤال + الإجابة، بمفتاح ثابت q<رقم السؤال>
  ALL_QUESTIONS.forEach((question) => {
    const key = questionId(question);
    payload[`${key}_question`] = question.prompt;
    payload[key] = answerText(question, getEffectiveAnswer(question, answers));
  });

  return payload;
}

/** أخطاء الإرسال، كل واحد معاه رسالة جاهزة للمستخدم بالعربي */
export class SubmissionError extends Error {
  constructor(code, message, { status = null } = {}) {
    super(message);
    this.name = 'SubmissionError';
    this.code = code;
    this.status = status;
  }
}

export const SUBMIT_MESSAGES = {
  network: 'مقدرناش نوصل بسيرفر الإرسال. اتأكد من اتصال الإنترنت وجرّب تاني.',
  timeout: 'الإرسال خد وقت أطول من المتوقع. جرّب تاني.',
  rejected: 'سيرفر الإرسال رفض الإجابات. جرّب تاني، ولو المشكلة كملت كلّم فريق المشروع.',
  rejectedWithStatus: (status) =>
    `سيرفر الإرسال رفض الإجابات (كود ${toArabicDigits(status)}). جرّب تاني، ولو المشكلة كملت كلّم فريق المشروع.`,
  unexpected: 'حصلت مشكلة وإحنا بنبعت إجاباتك. جرّب تاني.',
};

const REQUEST_TIMEOUT_MS = 20000;

/**
 * بيبعت الإجابات فعليًا. بيرجع { ok: true, data } لو السيرفر قبِلها،
 * وبيرمي SubmissionError لو فشلت.
 */
export async function submitSurvey({ endpoint, payload, timeoutMs = REQUEST_TIMEOUT_MS }) {
  if (!endpoint) {
    throw new SubmissionError('not-configured', 'الإرسال مش متفعّل: إعدادات الإرسال مش مكتملة.');
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  let response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
  } catch (error) {
    throw error?.name === 'AbortError'
      ? new SubmissionError('timeout', SUBMIT_MESSAGES.timeout)
      : new SubmissionError('network', SUBMIT_MESSAGES.network);
  } finally {
    clearTimeout(timer);
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok || data?.ok === false) {
    const message =
      response.status >= 400
        ? SUBMIT_MESSAGES.rejectedWithStatus(response.status)
        : SUBMIT_MESSAGES.rejected;
    throw new SubmissionError('rejected', message, { status: response.status });
  }

  return { ok: true, data };
}
