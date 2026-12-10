import { SURVEY_META } from '../data/surveyData.js';
import { getStepIndex, TOTAL_STEPS } from '../data/steps.js';
import ProgressIndicator from './ProgressIndicator.jsx';
import ResumeDraftBar from './ResumeDraftBar.jsx';

/**
 * الهيكل العام لكل الصفحات: هيدر فيه اسم المشروع وشريط التقدم، ثم المحتوى،
 * ثم شريط التنقل اللي بيفضل ملزوق تحت.
 */
export default function AppShell({ stepKey, footer, children }) {
  const stepIndex = stepKey ? getStepIndex(stepKey) : -1;

  return (
    <div className="app">
      <header className="app__header">
        <div className="container app__header-inner">
          <div className="brand">
            <span className="brand__mark" aria-hidden="true">
              D
            </span>
            <span className="brand__text">
              <span className="brand__name">{SURVEY_META.productName}</span>
              <span className="brand__sub">{SURVEY_META.subtitle}</span>
            </span>
          </div>
          {stepIndex >= 0 ? <ProgressIndicator current={stepIndex} total={TOTAL_STEPS} /> : null}
        </div>
      </header>

      <ResumeDraftBar />

      <main className="app__main">
        <div className="container">{children}</div>
      </main>

      {footer ? (
        <div className="app__footer">
          <div className="container">{footer}</div>
        </div>
      ) : null}
    </div>
  );
}
