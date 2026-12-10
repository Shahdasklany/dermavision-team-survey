import { normalizeOptions } from '../data/questionTypes.js';
import { getQuestionsOfSection, questionId } from '../data/surveyData.js';

/**
 * الإجابة المخزّنة للسؤال.
 *
 * سؤال الترتيب (ordering) مش ليه إجابة افتراضية: الترتيب المكتوب في محتوى
 * الاستبيان بيتعرض في الواجهة كترتيب مبدئي، لكنه مش إجابة، والسؤال ما بيتحسبش
 * متجاوب لحد ما المستخدم يأكّده أو يغيّره بنفسه.
 */
export function getEffectiveAnswer(question, answers) {
  return answers[questionId(question)];
}

/** ترتيب مبدئي للعرض فقط (مش إجابة) */
export function getOrderingDefault(question) {
  return normalizeOptions(question.options).map((option) => option.value);
}

export function isAnswered(question, answers) {
  const value = getEffectiveAnswer(question, answers);
  switch (question.type) {
    case 'single':
      return typeof value === 'string' && value.length > 0;
    case 'multi':
      return Array.isArray(value) && value.length > 0;
    case 'ordering': {
      // لازم ترتيب مخزّن، وفيه كل الاختيارات، وكل واحد مرة واحدة
      if (!Array.isArray(value)) return false;
      const all = getOrderingDefault(question);
      if (value.length !== all.length) return false;
      return all.every((optionValue) => value.includes(optionValue));
    }
    case 'rating': {
      // لازم كل اختيار واخد درجة من مقياس السؤال
      if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
      const scaleValues = (question.scale ?? []).map((item) => item.value);
      return normalizeOptions(question.options).every((option) => scaleValues.includes(value[option.value]));
    }
    case 'shortText':
    case 'longText':
      return typeof value === 'string' && value.trim().length > 0;
    default:
      return false;
  }
}

export function sectionProgress(section, answers) {
  const questions = getQuestionsOfSection(section);
  const answered = questions.filter((question) => isAnswered(question, answers)).length;
  return { answered, total: questions.length, complete: questions.length > 0 && answered === questions.length };
}
