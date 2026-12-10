/**
 * أنواع الأسئلة المدعومة في مكوّن السؤال.
 * أي سؤال جديد لازم يكون نوعه واحد من القيم دي.
 */
export const QUESTION_TYPES = {
  /** اختيار واحد من عدة اختيارات (Radio) */
  SINGLE: 'single',
  /** اختيار متعدد (Checkbox)، ممكن يكون له حد أقصى maxSelections */
  MULTI: 'multi',
  /** ترتيب عناصر (Up / Down) - قيمة الإجابة مصفوفة بالترتيب */
  ORDERING: 'ordering',
  /** تصنيف كل اختيار على مقياس واحد (مثال: Must / Should / Could) - الإجابة كائن */
  RATING: 'rating',
  /** إجابة نصية قصيرة (سطر واحد) */
  SHORT_TEXT: 'shortText',
  /** إجابة نصية طويلة (عدة سطور) */
  LONG_TEXT: 'longText',
};

export const QUESTION_TYPE_LABELS = {
  [QUESTION_TYPES.SINGLE]: 'اختيار واحد',
  [QUESTION_TYPES.MULTI]: 'اختيار متعدد',
  [QUESTION_TYPES.ORDERING]: 'ترتيب',
  [QUESTION_TYPES.RATING]: 'تصنيف حسب الأهمية',
  [QUESTION_TYPES.SHORT_TEXT]: 'إجابة قصيرة',
  [QUESTION_TYPES.LONG_TEXT]: 'إجابة طويلة',
};

/** الاختيارات ممكن تتكتب كنص بسيط أو كـ { value, label } */
export function normalizeOptions(options) {
  if (!Array.isArray(options)) return [];
  return options.map((option, index) =>
    typeof option === 'string'
      ? { value: option, label: option, key: `opt-${index}` }
      : {
          value: String(option.value),
          label: option.label ?? String(option.value),
          key: option.key ?? `opt-${index}`,
        }
  );
}

export function getOptionLabel(question, value) {
  const match = normalizeOptions(question.options).find((option) => option.value === value);
  return match ? match.label : String(value);
}
