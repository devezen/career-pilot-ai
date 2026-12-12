import './Button.css';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  type = 'button',
  ...props
}) {
  const classes = [
    'cp-btn',
    `cp-btn--${variant}`,
    variant !== 'icon' ? `cp-btn--${size}` : '',
    fullWidth ? 'cp-btn--full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
