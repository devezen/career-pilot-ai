import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Circle,
  Code2,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import { BrandLogo } from '../../components/layout/BrandLogo';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { TextInput, SelectInput } from '../../components/ui/Input';
import { ProgressBar } from '../../components/ui/Progress';
import { ONBOARDING_ROLES, STUDENT_PROFILE } from '../../data/mockData';
import './OnboardingPage.css';

export function OnboardingPage() {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState('frontend');
  const [university, setUniversity] = useState(STUDENT_PROFILE.universityAndMajor);
  const [graduation, setGraduation] = useState(STUDENT_PROFILE.expectedGraduation);
  const [githubHandle, setGithubHandle] = useState(STUDENT_PROFILE.githubHandle);

  return (
    <div className="onboarding-page">
      {/* Minimal Onboarding Header */}
      <header className="onboarding-header">
        <div className="onboarding-header__inner">
          <BrandLogo to="/" size="sm" />
          <div className="onboarding-header__right">
            <span className="text-label-md onboarding-header__step tabular-nums">
              Step 2 of 4
            </span>
            <Link to="/dashboard" className="onboarding-header__skip">
              Skip setup
            </Link>
          </div>
        </div>
        <ProgressBar value={50} color="indigo" size="thin" />
      </header>

      {/* Main Step Content */}
      <main className="onboarding-main">
        <div className="onboarding-card">
          <div className="onboarding-intro">
            <Badge variant="indigo">Personalize your roadmap</Badge>
            <h1 className="text-headline-lg">What career role are you aiming for?</h1>
            <p className="text-body-md onboarding-intro__sub">
              We use your target role and GitHub activity to calibrate your Readiness
              Score and weekly study tasks.
            </p>
          </div>

          {/* Role Selection Grid */}
          <div
            className="onboarding-roles"
            role="radiogroup"
            aria-label="Target career role"
          >
            {ONBOARDING_ROLES.map((role) => {
              const isSelected = selectedRole === role.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setSelectedRole(role.id)}
                  className={`onboarding-role ${isSelected ? 'onboarding-role--selected' : ''}`}
                >
                  <div className="onboarding-role__copy">
                    <span className="text-title-md onboarding-role__title">
                      {role.title}
                    </span>
                    <span className="text-body-sm onboarding-role__desc">
                      {role.description}
                    </span>
                  </div>
                  {isSelected ? (
                    <CheckCircle2
                      size={22}
                      style={{ color: 'var(--color-indigo-accent)', flexShrink: 0 }}
                      aria-hidden="true"
                    />
                  ) : (
                    <Circle
                      size={22}
                      style={{ color: 'var(--color-outline-variant)', flexShrink: 0 }}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Academic & GitHub Details */}
          <div className="onboarding-details">
            <TextInput
              label="University & Major"
              value={university}
              onChange={(e) => setUniversity(e.target.value)}
            />

            <SelectInput
              label="Expected Graduation"
              value={graduation}
              onChange={(e) => setGraduation(e.target.value)}
            >
              <option>May 2026</option>
              <option>May 2027 (Junior)</option>
              <option>May 2028 (Sophomore)</option>
              <option>May 2029 (Freshman)</option>
            </SelectInput>

            <div className="onboarding-details__full cp-field">
              <span className="cp-field__label">
                GitHub Username (for portfolio analysis)
              </span>
              <div className="onboarding-github-row">
                <div className="onboarding-github-input">
                  <TextInput
                    icon={Code2}
                    mono
                    value={githubHandle}
                    onChange={(e) => setGithubHandle(e.target.value)}
                    placeholder="your-github-handle"
                    aria-label="GitHub Username"
                  />
                </div>
                <span className="onboarding-github-badge">
                  <CheckCircle2 size={18} strokeWidth={2} aria-hidden="true" />
                  <span>{STUDENT_PROFILE.reposScanned} public repos found</span>
                </span>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="onboarding-actions">
            <Button variant="secondary" onClick={() => navigate('/login')}>
              <ArrowLeft size={18} strokeWidth={1.9} aria-hidden="true" />
              <span>Back</span>
            </Button>

            <Button variant="primary" onClick={() => navigate('/assessments')}>
              <span>Continue to Skills</span>
              <ArrowRight size={18} strokeWidth={1.9} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
