const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

/** تحويل الأرقام لأرقام عربية-هندية (١٢٣) المستخدمة في الواجهة */
export function toArabicDigits(input) {
  return String(input).replace(/[0-9]/g, (digit) => ARABIC_DIGITS[Number(digit)]);
}

/** تنسيق الإجابة للعرض في شاشة المراجعة */
export function formatAnswer(question, value) {
  if (value === undefined || value === null || value === '') return [];
  switch (question.type) {
    case 'single':
      return [getOptionLabelSafe(question, value)];
    case 'multi':
      return Array.isArray(value) ? value.map((item) => getOptionLabelSafe(question, item)) : [];
    case 'ordering':
      // الترتيب بيتعرض في المراجعة كرقم في بادج جنب النص، مش جزء من النص نفسه
      return Array.isArray(value) ? value.map((item) => getOptionLabelSafe(question, item)) : [];
    case 'rating': {
      if (!value || typeof value !== 'object' || Array.isArray(value)) return [];
      const scale = Array.isArray(question.scale) ? question.scale : [];
      const options = Array.isArray(question.options) ? question.options : [];
      return options
        .map((option) => (typeof option === 'string' ? { value: option, label: option } : option))
        .filter((option) => value[option.value])
        .map((option) => {
          const bucket = scale.find((item) => item.value === value[option.value]);
          return `${option.label} · ${bucket ? bucket.label : value[option.value]}`;
        });
    }
    default:
      return [String(value)];
  }
}

function getOptionLabelSafe(question, value) {
  const options = Array.isArray(question.options) ? question.options : [];
  const match = options
    .map((option) => (typeof option === 'string' ? { value: option, label: option } : option))
    .find((option) => option.value === value);
  return match ? match.label : String(value);
}

/** صيغة الجمع الصح للأسئلة: ٣-١٠ => أسئلة، غير كده => سؤال */
export function questionsUnit(count) {
  const value = Number(count);
  return value >= 3 && value <= 10 ? 'أسئلة' : 'سؤال';
}

/** "تمت الإجابة على ٣ من ٥ أسئلة" / "لسه مفيش إجابات" */
export function answeredLabel(answered, total) {
  if (answered === 0) return 'لسه مفيش إجابات';
  return `تمت الإجابة على ${toArabicDigits(answered)} من ${toArabicDigits(total)} ${questionsUnit(total)}`;
}

/** وقت مقروء بالعربي، للعرض في شريط المسودة المحفوظة */
export function formatDateTime(iso) {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  try {
    return new Intl.DateTimeFormat('ar-EG', { dateStyle: 'medium', timeStyle: 'short' }).format(date);
  } catch {
    return date.toLocaleString();
  }
}
