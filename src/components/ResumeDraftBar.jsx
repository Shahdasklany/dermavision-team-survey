import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { formatDateTime } from '../state/format.js';
import { normalizeName } from '../state/storage.js';
import { useSurvey } from '../state/SurveyContext.jsx';

const DISMISS_KEY = 'dermavision-survey:v2:resume-dismissed';

/**
 * شريط بيظهر لما الجهاز يكون فيه مسودة محفوظة والجلسة الحالية فاضية.
 * بيسأل صراحةً: تكمّل مسودة صاحبها فلان، ولا تبدأ بنفسك؟
 * مفيش أي مسودة بتتحمل من غير ما المستخدم يختار.
 */
export default function ResumeDraftBar() {
  const { state, drafts, resumeDraft } = useSurvey();
  const navigate = useNavigate();
  const [dismissed, setDismissed] = useState(() => {
    try {
      return window.sessionStorage.getItem(DISMISS_KEY) === '1';
    } catch {
      return false;
    }
  });

  const isBlank = !normalizeName(state.respondent.name) && Object.keys(state.answers).length === 0;
  const latest = drafts[0] ?? null;

  if (!latest || !isBlank || dismissed) return null;

  function handleDismiss() {
    try {
      window.sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      /* ignore */
    }
    setDismissed(true);
  }

  function handleResume() {
    if (resumeDraft(latest.slug)) navigate('/respondent');
  }

  return (
    <div className="resume" role="region" aria-label="مسودة محفوظة">
      <div className="container resume__inner">
        <p className="resume__text">
          في مسودة محفوظة على الجهاز ده باسم «{latest.name}»
          {latest.updatedAt ? ` — آخر تحديث ${formatDateTime(latest.updatedAt)}` : ''}. مش بتاعتك؟
          ابدأ باسمك من غير ما تلمسها.
        </p>
        <div className="resume__actions">
          <button type="button" className="btn btn--primary btn--sm" onClick={handleResume}>
            كمّل المسودة
          </button>
          <button type="button" className="btn btn--ghost btn--sm" onClick={handleDismiss}>
            تجاهل
          </button>
        </div>
      </div>
    </div>
  );
}
