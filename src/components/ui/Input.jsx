import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import './Input.css';

export function TextInput({
  label,
  hint,
  icon: Icon,
  headerRight,
  mono = false,
  className = '',
  inputClassName = '',
  type = 'text',
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const resolvedType = isPassword ? (showPassword ? 'text' : 'password') : type;

  const inputClasses = [
    'cp-field__input',
    mono ? 'cp-field__input--mono' : '',
    Icon ? 'cp-field__input--with-left-icon' : '',
    isPassword ? 'cp-field__input--with-right-action' : '',
    inputClassName,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <label className={`cp-field ${className}`}>
      {(label || headerRight) && (
        <div className="cp-field__header">
          {label && <span className="cp-field__label">{label}</span>}
          {headerRight}
        </div>
      )}
      <div className="cp-field__control-wrap">
        {Icon && (
          <span className="cp-field__icon-left" aria-hidden="true">
            <Icon size={18} strokeWidth={1.8} />
          </span>
        )}
        <input type={resolvedType} className={inputClasses} {...props} />
        {isPassword && (
          <button
            type="button"
            className="cp-field__action-right"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={18} strokeWidth={1.8} /> : <Eye size={18} strokeWidth={1.8} />}
          </button>
        )}
      </div>
      {hint && <span className="cp-field__hint">{hint}</span>}
    </label>
  );
}

export function SelectInput({ label, children, className = '', ...props }) {
  return (
    <label className={`cp-field ${className}`}>
      {label && <span className="cp-field__label">{label}</span>}
      <select className="cp-field__input" {...props}>
        {children}
      </select>
    </label>
  );
}
