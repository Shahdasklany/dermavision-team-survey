import { Link } from 'react-router-dom';

/**
 * زرار واحد لكل الاستخدامات.
 * لو اتبعتله to بيرندر Link، غير كده بيرندر button.
 */
export default function Button({ variant = 'primary', to, className = '', children, ...rest }) {
  const classes = `btn btn--${variant}${className ? ` ${className}` : ''}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
