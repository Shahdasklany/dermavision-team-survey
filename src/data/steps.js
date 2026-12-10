import { SURVEY_SECTIONS } from './surveyData.js';

/**
 * خطوات الاستبيان بالترتيب:
 * بيانات المستجيب ← الأقسام الستة ← المراجعة
 */
export const STEPS = [
  { key: 'respondent', kind: 'respondent', path: '/respondent', title: 'بياناتك' },
  ...SURVEY_SECTIONS.map((section) => ({
    key: section.id,
    kind: 'section',
    path: `/section/${section.id}`,
    title: section.title,
    sectionId: section.id,
  })),
  { key: 'review', kind: 'review', path: '/review', title: 'المراجعة' },
];

export const TOTAL_STEPS = STEPS.length;

export function getStepIndex(key) {
  return STEPS.findIndex((step) => step.key === key);
}

export function getStep(key) {
  return STEPS.find((step) => step.key === key) ?? null;
}

export function getNextStep(key) {
  const index = getStepIndex(key);
  return index >= 0 && index < STEPS.length - 1 ? STEPS[index + 1] : null;
}

export function getPrevStep(key) {
  const index = getStepIndex(key);
  return index > 0 ? STEPS[index - 1] : null;
}

export function getStepBySectionId(sectionId) {
  return STEPS.find((step) => step.kind === 'section' && step.sectionId === sectionId) ?? null;
}
