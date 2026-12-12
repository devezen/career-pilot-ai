import './Badge.css';

export function Badge({
  children,
  variant = 'neutral',
  shape = 'pill',
  size = 'md',
  className = '',
}) {
  const classes = [
    'cp-badge',
    `cp-badge--${variant}`,
    shape === 'tag' ? 'cp-badge--tag' : '',
    size === 'lg' ? 'cp-badge--pill-lg' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <span className={classes}>{children}</span>;
}
