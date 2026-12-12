import './Card.css';

export function Card({
  children,
  as: Component = 'div',
  radius = 'md',
  featured = false,
  compact = false,
  fullHeight = false,
  className = '',
  ...props
}) {
  const classes = [
    'cp-card',
    radius === 'xl' ? 'cp-card--xl' : '',
    featured ? 'cp-card--featured' : '',
    compact ? 'cp-card--compact' : '',
    fullHeight ? 'cp-card--full-height' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  );
}
