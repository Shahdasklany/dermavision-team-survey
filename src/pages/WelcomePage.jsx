import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppShell from '../components/AppShell.jsx';
import Button from '../components/Button.jsx';
import {
  SURVEY_META,
  SURVEY_SECTIONS,
  TOTAL_QUESTIONS,
  getQuestionsOfSection,
} from '../data/surveyData.js';
import { useSurvey } from '../state/SurveyContext.jsx';
import { questionsUnit, toArabicDigits } from '../state/format.js';

export default function WelcomePage() {
  const { drafts, startFreshAll } = useSurvey();
  const navigate = useNavigate();
  const [confirming, setConfirming] = useState(false);

  function handleFreshStart() {
    startFreshAll();
    setConfirming(false);
    navigate('/respondent');
  }

  return (
    <AppShell>
      <section className="hero">
        <p className="hero__kicker">مشروع التخرّج · قبل التنفيذ</p>
        <h1 className="hero__title">رؤية الفريق وتوحيد الـFeatures</h1>
        <p className="hero__title-en">{SURVEY_META.title}</p>

        <div className="hero__intro">
          {SURVEY_META.intro.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <dl className="hero__facts">
          <div className="hero__fact">
            <dt>عدد الأقسام</dt>
            <dd>{toArabicDigits(SURVEY_SECTIONS.length)}</dd>
          </div>
          <div className="hero__fact">
            <dt>عدد الأسئلة</dt>
            <dd>{toArabicDigits(TOTAL_QUESTIONS)}</dd>
          </div>
          <div className="hero__fact">
            <dt>الوقت المتوقع</dt>
            <dd>١٠–١٥ دقيقة</dd>
          </div>
        </dl>

        <div className="hero__cta">
          <Button to="/respondent">يلا نبدأ</Button>
          <p className="hero__note">
            إجاباتك بتتحفظ على الجهاز ده بس وباسمك، مش على أي سيرفر. تقدر تمسحها في أي وقت من تحت.
          </p>
        </div>
      </section>

      <section className="card" aria-labelledby="overview-title">
        <h2 className="card__title" id="overview-title">
          إيه اللي هنسأل فيه؟
        </h2>
        <ol className="section-list">
          {SURVEY_SECTIONS.map((section) => (
            <li className="section-list__item" key={section.id}>
              <span className="section-list__num" aria-hidden="true">
                {toArabicDigits(section.number)}
              </span>
              <span className="section-list__body">
                <span className="section-list__title">{section.title}</span>
                <span className="section-list__en">{section.titleEn}</span>
              </span>
              <span className="section-list__count">
                {toArabicDigits(getQuestionsOfSection(section).length)}{' '}
                {questionsUnit(getQuestionsOfSection(section).length)}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="card fresh" aria-labelledby="fresh-title">
        <h2 className="card__title" id="fresh-title">
          استبيان جديد
        </h2>
        <p className="fresh__text">
          لو الجهاز ده مشترك بين أكتر من شخص، ابدأ من هنا قبل ما تدي الجهاز للي بعده. كل مستجيب
          ليه مسودته لوحده، ومحدش بيشوف إجابات حد تاني.
        </p>
        <p className="fresh__text fresh__text--muted">
          المسودات المحفوظة على الجهاز بتتمسح في حالتين بس: لما تبدأ استبيان جديد وتأكد من هنا، أو
          لما تمسح بيانات المتصفح بنفسك.
        </p>

        {confirming ? (
          <div className="fresh__confirm">
            <p className="fresh__confirm-text">
              {drafts.length > 0
                ? `هتتمسح ${toArabicDigits(drafts.length)} مسودة محفوظة على الجهاز (${drafts
                    .map((draft) => `«${draft.name}»`)
                    .join('، ')}). متأكد؟`
                : 'مفيش مسودات محفوظة على الجهاز دلوقتي. هنبدأ استبيان فاضي. متأكد؟'}
            </p>
            <div className="fresh__confirm-actions">
              <Button variant="ghost" onClick={() => setConfirming(false)}>
                إلغاء
              </Button>
              <Button onClick={handleFreshStart}>
                {drafts.length > 0 ? 'امسح وابدأ من جديد' : 'ابدأ من جديد'}
              </Button>
            </div>
          </div>
        ) : (
          <Button variant="ghost" onClick={() => setConfirming(true)}>
            بدء استبيان جديد
          </Button>
        )}
      </section>
    </AppShell>
  );
}
