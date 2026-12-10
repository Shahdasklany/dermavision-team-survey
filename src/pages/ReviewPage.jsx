import { Link } from 'react-router-dom';
import AppShell from '../components/AppShell.jsx';
import BidiText from '../components/BidiText.jsx';
import StepNav from '../components/StepNav.jsx';
import SubmitPanel from '../components/SubmitPanel.jsx';
import {
  ALL_QUESTIONS,
  SURVEY_META,
  SURVEY_SECTIONS,
  getQuestionsOfSection,
} from '../data/surveyData.js';
import { getPrevStep } from '../data/steps.js';
import { getEffectiveAnswer, isAnswered, sectionProgress } from '../state/answers.js';
import { useSurvey } from '../state/SurveyContext.jsx';
import { answeredLabel, formatAnswer, questionsUnit, toArabicDigits } from '../state/format.js';

export default function ReviewPage() {
  const { state } = useSurvey();
  const answeredCount = ALL_QUESTIONS.filter((question) => isAnswered(question, state.answers)).length;
  const prevStep = getPrevStep('review');

  return (
    <AppShell stepKey="review" footer={<StepNav prev={prevStep} />}>
      <header className="page-head">
        <p className="page-head__kicker">الخطوة الأخيرة</p>
        <h1 className="page-head__title">مراجعة إجاباتك</h1>
        <p className="page-head__intro">
          راجع إجاباتك، ولو حابب تعدّل حاجة ارجع للقسم بتاعها. جاوبت على{' '}
          {toArabicDigits(answeredCount)} من {toArabicDigits(ALL_QUESTIONS.length)}{' '}
          {questionsUnit(ALL_QUESTIONS.length)}.
        </p>
      </header>

      <section className="card" aria-labelledby="review-respondent">
        <div className="card__head">
          <h2 className="card__title" id="review-respondent">
            بياناتك
          </h2>
          <Link className="card__action" to="/respondent">
            تعديل
          </Link>
        </div>
        <dl className="facts">
          <div className="facts__row">
            <dt>الاسم</dt>
            <dd>{state.respondent.name.trim() || '—'}</dd>
          </div>
          <div className="facts__row">
            <dt>الدور في الفريق</dt>
            <dd>{state.respondent.role.trim() || '—'}</dd>
          </div>
        </dl>
      </section>

      {SURVEY_SECTIONS.map((section) => {
        const questions = getQuestionsOfSection(section);
        const progress = sectionProgress(section, state.answers);

        return (
          <section className="card review-section" key={section.id} aria-labelledby={`review-${section.id}`}>
            <div className="card__head">
              <h2 className="card__title" id={`review-${section.id}`}>
                <span className="card__num" aria-hidden="true">
                  {toArabicDigits(section.number)}
                </span>
                {section.title}
              </h2>
              <Link className="card__action" to={`/section/${section.id}`}>
                تعديل
              </Link>
            </div>

            {questions.length === 0 ? (
              <p className="review__empty">مفيش أسئلة في القسم ده.</p>
            ) : (
              <ol className="review">
                {questions.map((question) => {
                  const answers = formatAnswer(question, getEffectiveAnswer(question, state.answers));
                  return (
                    <li className="review__item" key={question.number}>
                      <p className="review__question">
                        <span className="review__num" aria-hidden="true">
                          {toArabicDigits(question.number)}
                        </span>
                        {question.prompt}
                      </p>
                      {answers.length === 0 ? (
                        <p className="review__empty">لسه من غير إجابة</p>
                      ) : answers.length === 1 ? (
                        <p className="review__answer">
                          <BidiText>{answers[0]}</BidiText>
                        </p>
                      ) : (
                        <ul
                          className={`review__answers${
                            question.type === 'ordering' ? ' review__answers--ordered' : ''
                          }`}
                        >
                          {answers.map((answer, index) => (
                            <li key={index}>
                              {question.type === 'ordering' ? (
                                <span className="review__rank">{toArabicDigits(index + 1)}</span>
                              ) : null}
                              <BidiText>{answer}</BidiText>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ol>
            )}

            <p className="review-section__count">
              {answeredLabel(progress.answered, progress.total)}
            </p>
          </section>
        );
      })}

      <section className="card note" aria-labelledby="review-closing">
        <h2 className="card__title" id="review-closing">
          آخر حاجة
        </h2>
        <p>{SURVEY_META.closing}</p>
      </section>

      <SubmitPanel />
    </AppShell>
  );
}
