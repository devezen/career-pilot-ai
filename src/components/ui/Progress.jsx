import './Progress.css';

export function ProgressBar({
  value = 0,
  color = 'primary',
  size = 'sm',
  className = '',
}) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div
      className={`cp-progress-track cp-progress-track--${size} ${className}`}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={`cp-progress-fill cp-progress-fill--${color} ${size === 'thin' ? 'cp-progress-fill--thin' : ''}`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}

export function CircularProgress({ value = 78 }) {
  const clamped = Math.max(0, Math.min(100, value));
  const circumference = 2 * Math.PI * 15.5;
  const dashOffset = circumference * (1 - clamped / 100);

  return (
    <div className="cp-ring">
      <svg className="cp-ring__svg" viewBox="0 0 36 36" aria-hidden="true">
        <circle cx="18" cy="18" r="15.5" className="cp-ring__track" />
        <circle
          cx="18"
          cy="18"
          r="15.5"
          className="cp-ring__value"
          strokeDasharray={circumference.toFixed(1)}
          strokeDashoffset={dashOffset.toFixed(1)}
        />
      </svg>
      <span className="cp-ring__label">{clamped}%</span>
    </div>
  );
}
