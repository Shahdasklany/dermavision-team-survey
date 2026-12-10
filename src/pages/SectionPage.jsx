import { useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import AppShell from '../components/AppShell.jsx';
import EmptyState from '../components/EmptyState.jsx';
import Question from '../components/Question.jsx';
import StepNav from '../components/StepNav.jsx';
import {
  SURVEY_SECTIONS,
  getQuestionsOfSection,
  getSectionById,
  questionId,
} from '../data/surveyData.js';
import { getNextStep, getPrevStep, getStepBySectionId } from '../data/steps.js';
import { getEffectiveAnswer, sectionProgress } from '../state/answers.js';
import { useSurvey } from '../state/SurveyContext.jsx';
import { answeredLabel, toArabicDigits } from '../state/format.js';
import { validateSection } from '../state/validation.js';

export default function SectionPage() {
  const { sectionId } = useParams();
  const navigate = useNavigate();
  const { state, setAnswer } = useSurvey();
  const [errors, setErrors] = useState({});

  const step = getStepBySectionId(sectionId);
  const section = getSectionById(sectionId);

  if (!step || !section) return <Navigate to="/" replace />;

  const questions = getQuestionsOfSection(section);
  const progress = sectionProgress(section, state.answers);
  const prevStep = getPrevStep(step.key);
  const nextStep = getNextStep(step.key);
  const nextLabel = nextStep?.kind === 'review' ? 'المراجعة' : 'التالي';

  function handleAnswer(question, value) {
    setAnswer(question, value);
    const id = questionId(question);
    if (errors[id]) {
      setErrors((previous) => {
        const next = { ...previous };
        delete next[id];
        return next;
      });
    }
  }

  function handleNext() {
    const nextErrors = validateSection(section, state.answers);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      navigate(nextStep.path);
      return;
    }
    // نودّي المستخدم لأول سؤال فيه خطأ
    const firstId = Object.keys(nextErrors)[0];
    const target = document.getElementById(firstId) ?? document.querySelector('.question--error');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  return (
    <AppShell
      stepKey={step.key}
      footer={<StepNav prev={prevStep} next={nextStep} onNext={handleNext} nextLabel={nextLabel} />}
    >
      <header className="page-head">
        <p className="page-head__kicker">
          القسم {toArabicDigits(section.number)} من {toArabicDigits(SURVEY_SECTIONS.length)} ·{' '}
          {answeredLabel(progress.answered, progress.total)}
        </p>
        <h1 className="page-head__title">{section.title}</h1>
        <p className="page-head__en">{section.titleEn}</p>
        {section.intro ? <p className="page-head__intro">{section.intro}</p> : null}
      </header>

      {questions.length === 0 ? (
        <EmptyState title="مفيش أسئلة في القسم ده لحد الآن.">
          <p>محتوى القسم هيتضاف في ملف بيانات الاستبيان، والواجهة هتقراه من غير أي تعديل في الكود.</p>
        </EmptyState>
      ) : (
        section.groups.map((group) => (
          <section className="group" key={group.id} aria-labelledby={group.title ? `${group.id}-title` : undefined}>
            {group.title ? (
              <h2 className="group__title" id={`${group.id}-title`}>
                {group.title}
                {group.titleEn ? <span className="group__en">{group.titleEn}</span> : null}
              </h2>
            ) : null}

            <div className="questions">
              {group.questions.map((question) => (
                <Question
                  key={question.number}
                  question={question}
                  value={getEffectiveAnswer(question, state.answers)}
                  onChange={(value) => handleAnswer(question, value)}
                  error={errors[questionId(question)]}
                />
              ))}
            </div>
          </section>
        ))
      )}
    </AppShell>
  );
}
