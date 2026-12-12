import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BadgeCheck, Code2, Terminal, UserCircle2, Mail, Lock } from 'lucide-react';
import { BrandLogo } from '../../components/layout/BrandLogo';
import { Tabs } from '../../components/ui/Tabs';
import { Button } from '../../components/ui/Button';
import { TextInput } from '../../components/ui/Input';
import { STUDENT_PROFILE } from '../../data/mockData';
import './LoginPage.css';

const AUTH_TABS = [
  { id: 'signin', label: 'Sign in' },
  { id: 'signup', label: 'Create account' },
];

export function LoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('signin');
  const [email, setEmail] = useState(STUDENT_PROFILE.email);
  const [password, setPassword] = useState('••••••••••••');
  const [fullName, setFullName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');

  const handleSignIn = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    navigate('/onboarding');
  };

  return (
    <div className="login-page">
      {/* Left Value Panel */}
      <aside className="login-aside">
        <BrandLogo to="/" />

        <div className="login-aside__body">
          <h1 className="text-headline-lg">
            Your personalized path from campus projects to engineering offers.
          </h1>
          <p className="text-body-lg login-aside__sub">
            Benchmark your skills, audit your GitHub repositories, and get daily AI
            coaching tailored to your target role.
          </p>

          <div className="login-aside__cards">
            <div className="login-aside__card">
              <BadgeCheck
                size={20}
                style={{ color: 'var(--color-indigo-accent)', marginTop: 2, flexShrink: 0 }}
                aria-hidden="true"
              />
              <div>
                <p className="text-label-lg">Calibrated Readiness Score</p>
                <p className="text-body-sm login-aside__sub">
                  Know exactly where you stand against real internship and new-grad rubrics.
                </p>
              </div>
            </div>

            <div className="login-aside__card">
              <Code2
                size={20}
                style={{ color: 'var(--color-primary)', marginTop: 2, flexShrink: 0 }}
                aria-hidden="true"
              />
              <div>
                <p className="text-label-lg">Instant GitHub Repo Insights</p>
                <p className="text-body-sm login-aside__sub">
                  Actionable feedback on code structure, tests, and documentation.
                </p>
              </div>
            </div>
          </div>
        </div>

        <p className="text-body-sm login-aside__sub">
          Trusted by students at 140+ universities.
        </p>
      </aside>

      {/* Right Auth Card */}
      <main className="login-main">
        <div className="login-card">
          <Tabs
            items={AUTH_TABS}
            activeId={mode}
            onChange={setMode}
            ariaLabel="Authentication mode"
          />

          <div className="login-oauth">
            <Button variant="secondary" onClick={() => navigate('/dashboard')}>
              <Terminal size={18} strokeWidth={1.9} aria-hidden="true" />
              <span>GitHub</span>
            </Button>
            <Button variant="secondary" onClick={() => navigate('/dashboard')}>
              <UserCircle2 size={18} strokeWidth={1.9} aria-hidden="true" />
              <span>Google</span>
            </Button>
          </div>

          <div className="login-divider">
            <div className="login-divider__line" />
            <span className="text-body-sm login-divider__text">
              or continue with university email
            </span>
            <div className="login-divider__line" />
          </div>

          {mode === 'signin' ? (
            <form
              id="panel-signin"
              role="tabpanel"
              aria-labelledby="tab-signin"
              className="login-form"
              onSubmit={handleSignIn}
            >
              <TextInput
                label="University email"
                type="email"
                icon={Mail}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@university.edu"
                inputMode="email"
                required
              />

              <TextInput
                label="Password"
                type="password"
                icon={Lock}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                headerRight={
                  <button
                    type="button"
                    className="login-forgot"
                    style={{ background: 'transparent', border: 0, padding: 0 }}
                    onClick={() => setMode('signup')}
                  >
                    Forgot password?
                  </button>
                }
                required
              />

              <Button
                type="submit"
                variant="primary"
                fullWidth
                className="login-submit"
              >
                Sign in to CareerPilot
              </Button>
            </form>
          ) : (
            <form
              id="panel-signup"
              role="tabpanel"
              aria-labelledby="tab-signup"
              className="login-form"
              onSubmit={handleSignUp}
            >
              <TextInput
                label="Full name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Maya Lin"
                required
              />

              <TextInput
                label="University email"
                type="email"
                icon={Mail}
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
                placeholder="maya.lin@berkeley.edu"
                inputMode="email"
                hint="Use your .edu email to unlock free student assessments."
                required
              />

              <TextInput
                label="Create password"
                type="password"
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
                placeholder="At least 8 characters"
                autoComplete="new-password"
                required
              />

              <Button
                type="submit"
                variant="primary"
                fullWidth
                className="login-submit"
              >
                Create Student Account
              </Button>
            </form>
          )}

          <p className="text-body-sm login-legal">
            By continuing, you agree to CareerPilot AI&apos;s Terms of Service and
            Privacy Policy.
          </p>
        </div>
      </main>
    </div>
  );
}
