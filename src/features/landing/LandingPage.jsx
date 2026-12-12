import { Link } from 'react-router-dom';
import {
  Sparkles,
  Rocket,
  CheckCircle2,
  ArrowRight,
  ClipboardCheck,
  Code2,
  Route,
  Target,
  BarChart3,
  Briefcase,
} from 'lucide-react';
import { MarketingHeader } from '../../components/layout/MarketingHeader';
import { BrandLogo } from '../../components/layout/BrandLogo';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { Avatar } from '../../components/ui/Avatar';
import { ProgressBar } from '../../components/ui/Progress';
import { STUDENT_PROFILE } from '../../data/mockData';
import './LandingPage.css';

const FEATURES = [
  {
    icon: ClipboardCheck,
    title: 'Skill Assessments',
    description:
      'Role-specific technical diagnostics that pinpoint exact knowledge gaps in 20 minutes.',
  },
  {
    icon: Code2,
    title: 'GitHub Analysis',
    description:
      'Automated audits of commit quality, test coverage, and README clarity across your repos.',
  },
  {
    icon: Route,
    title: 'Adaptive Roadmaps',
    description:
      'Weekly milestones tailored to your semester schedule and target engineering roles.',
  },
  {
    icon: Sparkles,
    title: 'AI Career Coach',
    description:
      '24/7 mock interviews, resume bullet critiques, and personalized job match explanations.',
  },
];

const STEPS = [
  {
    icon: Target,
    color: 'var(--color-primary)',
    title: 'Set your target role & connect GitHub',
    description:
      'Choose Frontend, Backend, Full-Stack, or ML Engineer and import your public repositories in one click.',
  },
  {
    icon: BarChart3,
    color: 'var(--color-indigo-accent)',
    title: 'Close verified skill gaps',
    description:
      'Follow daily 30-minute tasks and build portfolio-grade projects that raise your Readiness Score.',
  },
  {
    icon: Briefcase,
    color: 'var(--color-success)',
    title: 'Apply to high-match internships & new-grad roles',
    description:
      'See transparent match percentages and tailored prep briefs before every interview.',
  },
];

export function LandingPage() {
  return (
    <div className="landing-page">
      <MarketingHeader />

      <main className="landing-main">
        {/* Hero Section */}
        <section className="landing-hero">
          <div className="landing-container landing-hero__grid">
            <div className="landing-hero__copy">
              <Badge variant="indigo">
                <Sparkles size={16} strokeWidth={2} aria-hidden="true" />
                <span>Built for CS &amp; Engineering Undergrads</span>
              </Badge>

              <h1 className="text-display-lg">
                Turn your coursework and GitHub into job readiness.
              </h1>

              <p className="text-body-lg landing-hero__subtitle">
                CareerPilot AI benchmarks your technical skills against real entry-level
                roles, analyzes your GitHub repositories, and builds a week-by-week
                roadmap with an AI career coach.
              </p>

              <div className="landing-hero__cta-row">
                <Link to="/onboarding">
                  <Button variant="indigo" size="lg">
                    <Rocket size={18} strokeWidth={2} aria-hidden="true" />
                    <span>Get Your Readiness Score</span>
                  </Button>
                </Link>
                <Link to="/roadmap">
                  <Button variant="secondary" size="lg">
                    <span>Explore Sample Roadmap</span>
                  </Button>
                </Link>
              </div>

              <div className="landing-hero__trust text-body-sm">
                <span className="landing-hero__trust-item">
                  <CheckCircle2 size={18} className="landing-hero__trust-icon" aria-hidden="true" />
                  <span>Free with .edu email</span>
                </span>
                <span className="landing-hero__trust-item">
                  <CheckCircle2 size={18} className="landing-hero__trust-icon" aria-hidden="true" />
                  <span>Read-only GitHub sync</span>
                </span>
                <span className="landing-hero__trust-item">
                  <CheckCircle2 size={18} className="landing-hero__trust-icon" aria-hidden="true" />
                  <span>18,400+ students guided</span>
                </span>
              </div>
            </div>

            {/* Product Preview Card */}
            <div className="landing-hero__preview-col">
              <div className="landing-preview-card">
                <div className="landing-preview-card__head">
                  <div className="landing-preview-card__user">
                    <Avatar
                      src={STUDENT_PROFILE.avatarUrl}
                      alt={STUDENT_PROFILE.name}
                      fallback={STUDENT_PROFILE.initials}
                      size="lg"
                    />
                    <div>
                      <p className="text-title-md">
                        {STUDENT_PROFILE.name} · {STUDENT_PROFILE.university}{' '}
                        {STUDENT_PROFILE.gradShort}
                      </p>
                      <p className="text-body-sm landing-preview-card__sub">
                        Target: {STUDENT_PROFILE.targetRole}
                      </p>
                    </div>
                  </div>
                  <Badge variant="success">
                    {STUDENT_PROFILE.readinessScore}% Job Ready
                  </Badge>
                </div>

                <div className="landing-preview-card__panels">
                  <div className="landing-preview-panel">
                    <div className="landing-preview-panel__head">
                      <span className="text-label-md landing-preview-panel__label">
                        Skill Gap Snapshot
                      </span>
                      <span className="text-label-md landing-preview-panel__accent tabular-nums">
                        4 of 6 Ready
                      </span>
                    </div>
                    <div className="landing-preview-panel__bars">
                      <div>
                        <div className="landing-preview-bar__row text-body-sm">
                          <span>React &amp; TypeScript</span>
                          <span className="tabular-nums landing-preview-panel__label">
                            84%
                          </span>
                        </div>
                        <ProgressBar value={84} color="primary" size="sm" />
                      </div>
                      <div>
                        <div className="landing-preview-bar__row text-body-sm">
                          <span>Testing &amp; CI/CD</span>
                          <span
                            className="tabular-nums"
                            style={{ color: 'var(--color-warning)' }}
                          >
                            52%
                          </span>
                        </div>
                        <ProgressBar value={52} color="indigo" size="sm" />
                      </div>
                    </div>
                  </div>

                  <div className="landing-preview-panel landing-preview-panel--between">
                    <div className="landing-preview-panel__head">
                      <span className="text-label-md landing-preview-panel__label">
                        GitHub Analysis
                      </span>
                      <span className="text-mono-md landing-preview-panel__handle">
                        @{STUDENT_PROFILE.githubHandle}
                      </span>
                    </div>
                    <p className="text-body-md">
                      {STUDENT_PROFILE.reposScanned} repos scanned. Strong component
                      architecture; add unit tests to{' '}
                      <span className="text-mono-md">campus-map-ui</span>.
                    </p>
                    <span className="text-label-md landing-preview-panel__accent">
                      +9% match lift on completion
                    </span>
                  </div>
                </div>

                <Link to="/coach" className="landing-preview-coach">
                  <div className="landing-preview-coach__left">
                    <Sparkles
                      size={22}
                      style={{ color: 'var(--color-indigo-accent)', flexShrink: 0 }}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-label-lg">AI Coach Next Step</p>
                      <p className="text-body-sm">
                        Complete the 20-min Vitest &amp; React Testing Library lab before
                        applying to Linear.
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    size={20}
                    style={{ color: 'var(--color-indigo-accent)', flexShrink: 0 }}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="landing-features">
          <div className="landing-container landing-features__inner">
            <div className="landing-features__intro">
              <h2 className="text-headline-lg landing-features__title">
                Everything required to bridge campus to full-time offers
              </h2>
              <p className="text-body-lg landing-preview-card__sub">
                Replace scattered spreadsheets and generic tutorials with calibrated
                assessments and real-time portfolio feedback.
              </p>
            </div>

            <div className="landing-features__grid">
              {FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <Card
                    key={feature.title}
                    as="article"
                    radius="lg"
                    className="landing-feature-card"
                  >
                    <span className="landing-feature-card__icon">
                      <Icon size={22} strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <h3 className="text-headline-sm">{feature.title}</h3>
                    <p className="text-body-md landing-preview-card__sub">
                      {feature.description}
                    </p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works + Outcomes */}
        <section id="how-it-works" className="landing-how">
          <div className="landing-container landing-how__grid">
            <div className="landing-how__steps-col">
              <h2 className="text-headline-lg">
                From baseline check to confident applications in 3 steps
              </h2>
              <div className="landing-how__steps">
                {STEPS.map((step) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.title} className="landing-step-card">
                      <Icon
                        size={24}
                        strokeWidth={1.9}
                        className="landing-step-card__icon"
                        style={{ color: step.color }}
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="text-title-md">{step.title}</h3>
                        <p className="text-body-md landing-preview-card__sub">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div id="outcomes" className="landing-outcomes-card">
              <h3 className="text-headline-md">Measured student outcomes</h3>
              <div className="landing-outcomes__stats">
                <div>
                  <p
                    className="text-display-sm tabular-nums"
                    style={{ color: 'var(--color-primary)' }}
                  >
                    2.4x
                  </p>
                  <p className="text-body-sm landing-preview-card__sub">
                    More interview callbacks after 6 weeks
                  </p>
                </div>
                <div>
                  <p
                    className="text-display-sm tabular-nums"
                    style={{ color: 'var(--color-indigo-accent)' }}
                  >
                    84%
                  </p>
                  <p className="text-body-sm landing-preview-card__sub">
                    Students land internships by junior spring
                  </p>
                </div>
              </div>
              <div className="landing-outcomes__quote">
                <p className="text-body-md">
                  &ldquo;CareerPilot showed me my React skills were strong, but my repos
                  lacked tests and CI. Fixing that got me three final-round
                  interviews.&rdquo;
                </p>
                <p className="text-label-md landing-preview-card__sub">
                  Devon Patel · Georgia Tech CS &apos;26
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="landing-container landing-footer__inner">
          <BrandLogo to="/" size="xs" />
          <p className="text-body-sm landing-preview-card__sub">
            © 2026 CareerPilot AI. Built for college students.
          </p>
        </div>
      </footer>
    </div>
  );
}
