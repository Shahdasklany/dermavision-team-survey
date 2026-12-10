import Button from './Button.jsx';

/**
 * شريط التنقل بين الخطوات: السابق / التالي.
 * لو اتبعت onNext بيتنفذ قبل الانتقال (للتحقق من الإجابات).
 */
export default function StepNav({ prev, next, onNext, nextLabel = 'التالي', hint }) {
  return (
    <nav className="stepnav" aria-label="التنقل بين خطوات الاستبيان">
      {hint ? <p className="stepnav__hint">{hint}</p> : null}
      <div className="stepnav__row">
        <span className="stepnav__start">
          {prev ? (
            <Button variant="ghost" to={prev.path}>
              السابق
            </Button>
          ) : null}
        </span>
        <span className="stepnav__end">
          {next ? (
            onNext ? (
              <Button variant="primary" onClick={onNext}>
                {nextLabel}
              </Button>
            ) : (
              <Button variant="primary" to={next.path}>
                {nextLabel}
              </Button>
            )
          ) : null}
        </span>
      </div>
    </nav>
  );
}
