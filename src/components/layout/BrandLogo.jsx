import { Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import './BrandLogo.css';

export function BrandLogo({ to = '/', size = 'md', asLink = true }) {
  const iconSize = size === 'xs' ? 16 : size === 'sm' ? 18 : 20;
  const markClass =
    size === 'xs'
      ? 'cp-brand__mark cp-brand__mark--xs'
      : size === 'sm'
      ? 'cp-brand__mark cp-brand__mark--sm'
      : 'cp-brand__mark';
  const textClass =
    size === 'sm' || size === 'xs'
      ? 'cp-brand__text cp-brand__text--sm'
      : 'cp-brand__text';

  const content = (
    <>
      <span className={markClass}>
        <Compass size={iconSize} strokeWidth={2} aria-hidden="true" />
      </span>
      <span className={textClass}>CareerPilot AI</span>
    </>
  );

  if (!asLink) {
    return <div className="cp-brand">{content}</div>;
  }

  return (
    <Link to={to} className="cp-brand">
      {content}
    </Link>
  );
}
