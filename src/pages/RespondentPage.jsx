import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppShell from '../components/AppShell.jsx';
import FieldError from '../components/FieldError.jsx';
import StepNav from '../components/StepNav.jsx';
import { SURVEY_SECTIONS } from '../data/surveyData.js';
import { getNextStep } from '../data/steps.js';
import { useSurvey } from '../state/SurveyContext.jsx';
import { validateRespondent } from '../state/validation.js';

export default function RespondentPage() {
  const { state, setRespondentField } = useSurvey();
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const nextStep = getNextStep('respondent');

  function handleNext() {
    const nextErrors = validateRespondent(state.respondent);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    navigate(nextStep.path);
  }

  function handleChange(field, value) {
    setRespondentField(field, value);
    if (errors[field]) {
      setErrors((previous) => {
        const next = { ...previous };
        delete next[field];
        return next;
      });
    }
  }

  return (
    <AppShell
      stepKey="respondent"
      footer={<StepNav prev={{ path: '/' }} next={nextStep} onNext={handleNext} nextLabel="التالي" />}
    >
      <header className="page-head">
        <p className="page-head__kicker">نبدأ بتعريف بسيط</p>
        <h1 className="page-head__title">مين اللي بيجاوب؟</h1>
        <p className="page-head__intro">
          الاسم والدور بس، عشان نعرف مين جاوب على الاستبيان لما نراجع الإجابات مع بعض.
        </p>
      </header>

      <div className="card">
        <div className={`field${errors.name ? ' field--error' : ''}`}>
          <label className="field__label" htmlFor="respondent-name">
            اسمك
          </label>
          <input
            id="respondent-name"
            className="field__input"
            type="text"
            autoComplete="name"
            placeholder="اكتب اسمك"
            value={state.respondent.name}
            onChange={(event) => handleChange('name', event.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? 'respondent-name-error' : undefined}
          />
          <FieldError id="respondent-name-error" message={errors.name} />
        </div>

        <div className={`field${errors.role ? ' field--error' : ''}`}>
          <label className="field__label" htmlFor="respondent-role">
            دورك في الفريق
          </label>
          <input
            id="respondent-role"
            className="field__input"
            type="text"
            placeholder="مثال: AI Developer، UI/UX Designer، Backend Developer"
            value={state.respondent.role}
            onChange={(event) => handleChange('role', event.target.value)}
            aria-invalid={errors.role ? true : undefined}
            aria-describedby={errors.role ? 'respondent-role-error' : 'respondent-role-help'}
          />
          <p className="field__help" id="respondent-role-help">
            اكتب دورك زي ما بتحبه، مفيش قايمة محددة.
          </p>
          <FieldError id="respondent-role-error" message={errors.role} />
        </div>
      </div>

      <p className="hint">
        بعد كده هيبدأ الاستبيان: {SURVEY_SECTIONS.length} أقسام، وتقدر ترجع لأي خطوة في أي وقت.
      </p>
    </AppShell>
  );
}
