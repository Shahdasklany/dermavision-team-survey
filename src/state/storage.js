/**
 * مسودات محفوظة على جهاز المستخدم (localStorage).
 *
 * كل مستجيب ليه مفتاح مستقل مبني على اسمه، عشان شخصين على نفس الجهاز ما
 * يشاركوش نفس المسودة. مفيش حفظ قبل ما الاسم يتكتب.
 */
const PREFIX = 'dermavision-survey:v2:';
const INDEX_KEY = `${PREFIX}index`;
const LEGACY_KEY = 'dermavision-team-survey-draft-v1';

export function normalizeName(name) {
  return (name ?? '').replace(/\s+/g, ' ').trim();
}

/** مفتاح الاسم، أو null لو الاسم لسه مش صالح */
export function draftSlug(name) {
  const normalized = normalizeName(name).toLowerCase();
  if (normalized.length < 2) return null;
  return encodeURIComponent(normalized);
}

function draftKey(slug) {
  return `${PREFIX}draft:${slug}`;
}

/** فهرس المسودات الموجودة على الجهاز، الأحدث الأول */
export function readDraftIndex() {
  try {
    const raw = window.localStorage.getItem(INDEX_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => item && typeof item.slug === 'string' && typeof item.name === 'string');
  } catch {
    return [];
  }
}

function writeDraftIndex(list) {
  try {
    window.localStorage.setItem(INDEX_KEY, JSON.stringify(list.slice(0, 20)));
  } catch {
    /* ignore */
  }
}

/** مسودة النسخة القديمة (مفتاح واحد للكل) - بنشيلها لأنها مش منسوبة لحد */
export function removeLegacyDraft() {
  try {
    window.localStorage.removeItem(LEGACY_KEY);
  } catch {
    /* ignore */
  }
}

export function saveDraft(state) {
  const name = normalizeName(state?.respondent?.name);
  const slug = draftSlug(name);
  if (!slug) return; // مفيش اسم => مفيش حفظ

  try {
    const payload = {
      respondent: { name, role: String(state?.respondent?.role ?? '') },
      answers: state?.answers && typeof state.answers === 'object' ? state.answers : {},
      updatedAt: state?.updatedAt ?? new Date().toISOString(),
    };
    window.localStorage.setItem(draftKey(slug), JSON.stringify(payload));

    const index = readDraftIndex().filter((item) => item.slug !== slug);
    index.unshift({ slug, name, updatedAt: payload.updatedAt });
    writeDraftIndex(index);
  } catch {
    /* التخزين مش متاح، مش مشكلة */
  }
}

export function loadDraft(slug) {
  if (!slug) return null;
  try {
    const raw = window.localStorage.getItem(draftKey(slug));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return {
      respondent: {
        name: String(parsed?.respondent?.name ?? ''),
        role: String(parsed?.respondent?.role ?? ''),
      },
      answers: parsed?.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      updatedAt: parsed?.updatedAt ?? null,
    };
  } catch {
    return null;
  }
}

export function deleteDraft(slug) {
  if (!slug) return;
  try {
    window.localStorage.removeItem(draftKey(slug));
    writeDraftIndex(readDraftIndex().filter((item) => item.slug !== slug));
  } catch {
    /* ignore */
  }
}

export function deleteAllDrafts() {
  readDraftIndex().forEach((item) => deleteDraft(item.slug));
  try {
    window.localStorage.removeItem(INDEX_KEY);
  } catch {
    /* ignore */
  }
}
