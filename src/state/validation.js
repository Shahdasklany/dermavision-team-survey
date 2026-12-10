import { ALL_QUESTIONS, getQuestionsOfSection, questionId } from '../data/surveyData.js';
import { getEffectiveAnswer } from './answers.js';
import { normalizeOptions } from '../data/questionTypes.js';
import { toArabicDigits } from './format.js';

/** تحقق من بيانات المستجيب */
export function validateRespondent(respondent) {
  const errors = {};
  const name = (respondent.name ?? '').trim();
  const role = (respondent.role ?? '').trim();

  if (!name) errors.name = 'اكتب اسمك عشان نعرف مين جاوب.';
  else if (name.length < 2) errors.name = 'الاسم قصير أوي، اكتبه كامل.';

  if (!role) errors.role = 'اكتب دورك في الفريق.';

  return errors;
}

/** تحقق من إجابة سؤال واحد، بيرجع رسالة الخطأ أو null */
export function validateAnswer(question, answers) {
  const required = question.required !== false;
  const value = getEffectiveAnswer(question, answers);
  const count = Array.isArray(value) ? value.length : typeof value === 'string' && value.trim() ? 1 : 0;

  if (question.type === 'multi') {
    const min = question.minSelections ?? (required ? 1 : 0);
    const max = question.maxSelections ?? Number.POSITIVE_INFINITY;

    if (count === 0) {
      if (!required) return null;
      return min > 1
        ? `اختار ${toArabicDigits(min)} اختيارات على الأقل.`
        : 'اختار اختيار واحد على الأقل.';
    }
    if (count < min) {
      return min === max
        ? `اختار ${toArabicDigits(min)} بالظبط (اخترت ${toArabicDigits(count)}).`
        : `اختار ${toArabicDigits(min)} على الأقل (اخترت ${toArabicDigits(count)}).`;
    }
    if (count > max) return `الحد الأقصى ${toArabicDigits(max)} اختيارات.`;
    return null;
  }

  if (question.type === 'rating') {
    const options = normalizeOptions(question.options);
    const scaleValues = (question.scale ?? []).map((item) => item.value);
    const rated =
      value && typeof value === 'object' && !Array.isArray(value)
        ? options.filter((option) => scaleValues.includes(value[option.value])).length
        : 0;

    if (rated === options.length) return null;
    if (!required && rated === 0) return null;
    return `صنّف الوظائف كلها الأول (${toArabicDigits(rated)} من ${toArabicDigits(options.length)}).`;
  }

  if (question.type === 'ordering') {
    // لازم تأكيد صريح أو تغيير في الترتيب، الترتيب المبدئي لوحده مش إجابة
    return Array.isArray(value) && value.length > 0
      ? null
      : 'أكّد ترتيب الخطوات أو غيّره الأول قبل ما تكمّل.';
  }

  if (!required) return null;
  if (count === 0) return question.type === 'single' ? 'اختار إجابة واحدة.' : 'السؤال ده مطلوب.';
  return null;
}

/** كل الأسئلة المطلوبة اللي لسه من غير إجابة صحيحة */
export function getMissingRequiredQuestions(answers) {
  return ALL_QUESTIONS.filter(
    (question) => question.required !== false && validateAnswer(question, answers) !== null
  );
}

/** تحقق من كل أسئلة قسم، بيرجع { questionId: message } */
export function validateSection(section, answers) {
  const errors = {};
  getQuestionsOfSection(section).forEach((question) => {
    const message = validateAnswer(question, answers);
    if (message) errors[questionId(question)] = message;
  });
  return errors;
}
