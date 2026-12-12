import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { Button } from '../ui/Button';
import './MarketingHeader.css';

export function MarketingHeader() {
  return (
    <header className="cp-mkt-header">
      <div className="cp-mkt-header__inner">
        <BrandLogo to="/" />

        <nav aria-label="Primary" className="cp-mkt-header__nav">
          <a href="#features" className="cp-mkt-header__link">
            Features
          </a>
          <a href="#how-it-works" className="cp-mkt-header__link">
            How it works
          </a>
          <a href="#outcomes" className="cp-mkt-header__link">
            Student outcomes
          </a>
        </nav>

        <div className="cp-mkt-header__actions">
          <Link to="/login" className="cp-mkt-header__signin">
            Sign in
          </Link>
          <Link to="/onboarding">
            <Button variant="primary" size="md">
              Get Started
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
