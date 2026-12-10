import { useState } from 'react';
import AppShell from '../components/AppShell.jsx';
import Button from '../components/Button.jsx';
import Question from '../components/Question.jsx';
import { getEffectiveAnswer } from '../state/answers.js';
import { questionId } from '../data/surveyData.js';
import { validateAnswer } from '../state/validation.js';
import { PREVIEW_QUESTIONS } from './QUESTION_COMPONENT_PREVIEW.js';

/** صفحة معاينة للمطوّر فقط: بتعرض مكوّن السؤال بكل أنواعه */
export default function QuestionPreviewPage() {
  const [answers, setAnswers] = useState({});
  const [errors, setErrors] = useState({});

  function handleChange(question, value) {
    setAnswers((previous) => ({ ...previous, [questionId(question)]: value }));
    setErrors((previous) => {
      const next = { ...previous };
      delete next[questionId(question)];
      return next;
    });
  }

  function handleValidate() {
    const nextErrors = {};
    PREVIEW_QUESTIONS.forEach((question) => {
      const message = validateAnswer(question, answers);
      if (message) nextErrors[questionId(question)] = message;
    });
    setErrors(nextErrors);
  }

  return (
    <AppShell>
      <header className="page-head">
        <p className="page-head__kicker">معاينة للمطوّر · وضع التطوير فقط</p>
        <h1 className="page-head__title">مكوّن السؤال بكل أنواعه</h1>
        <p className="page-head__intro">
          النصوص هنا مؤقتة ومش أسئلة من الاستبيان. الغرض إننا نشوف شكل كل نوع إدخال قبل ما محتوى
          الاستبيان يتضاف.
        </p>
      </header>

      <div className="card">
        <div className="questions">
          {PREVIEW_QUESTIONS.map((question) => (
            <Question
              key={question.number}
              question={question}
              value={getEffectiveAnswer(question, answers)}
              onChange={(value) => handleChange(question, value)}
              error={errors[questionId(question)]}
            />
          ))}
        </div>
        <div className="preview__actions">
          <Button onClick={handleValidate}>تحقق من الإجابات</Button>
        </div>
      </div>
    </AppShell>
  );
}
