import { useState } from 'react';
import './Avatar.css';

export function Avatar({
  src,
  alt,
  fallback = 'ML',
  size = 'md',
  shape = 'circle',
  className = '',
}) {
  const [failed, setFailed] = useState(false);
  const classes = [
    'cp-avatar',
    `cp-avatar--${size}`,
    shape === 'square' ? 'cp-avatar--square' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (!src || failed) {
    return (
      <span className={classes} aria-label={alt} role="img">
        {fallback}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={classes}
      onError={() => setFailed(true)}
    />
  );
}
