import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Check,
  Play,
  Clock,
  CheckCircle2,
  Disc,
  Circle,
} from 'lucide-react';
import { AppShell } from '../../components/layout/AppShell';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { ROADMAP_PHASES } from '../../data/mockData';
import './RoadmapPage.css';

export function RoadmapPage() {
  const navigate = useNavigate();
  const [sprintWeeks, setSprintWeeks] = useState(8);
  const [paceUpdated, setPaceUpdated] = useState(false);

  const handleTogglePace = () => {
    setSprintWeeks((prev) => (prev === 8 ? 12 : 8));
    setPaceUpdated(true);
  };

  return (
    <AppShell title="Personalized Roadmap">
      {/* Roadmap Summary Header */}
      <Card as="section" radius="xl" className="roadmap-summary">
        <div className="roadmap-summary__info">
          <div className="roadmap-summary__tags">
            <Badge variant="indigo">Frontend Engineer Track</Badge>
            <span className="text-body-sm roadmap-summary__sub tabular-nums">
              {sprintWeeks}-week internship sprint
            </span>
          </div>
          <h2 className="text-headline-md">Spring 2027 Job-Readiness Plan</h2>
          <p className="text-body-md roadmap-summary__sub">
            Tailored to close your Testing &amp; CI and Frontend System Design gaps
            before March recruiting.
          </p>
        </div>

        <div className="roadmap-summary__right">
          <div>
            <p className="text-body-sm roadmap-summary__sub">Overall Completion</p>
            <p className="text-headline-lg roadmap-summary__pct tabular-nums">62%</p>
          </div>
          <Button variant="primary" onClick={handleTogglePace}>
            <Sparkles size={18} strokeWidth={1.9} aria-hidden="true" />
            <span>Adjust Pace</span>
          </Button>
        </div>
      </Card>

      {paceUpdated && (
        <div className="roadmap-pace-banner" role="status">
          <span>
            Roadmap cadence updated to a {sprintWeeks}-week sprint (
            {sprintWeeks === 8 ? '5.0 hrs/week' : '3.5 hrs/week'} recommended).
          </span>
        </div>
      )}

      {/* Phases */}
      <section className="roadmap-phases">
        {ROADMAP_PHASES.map((phase) => {
          const isCompleted = phase.status === 'Completed';
          const isActive = phase.status === 'In Progress';

          return (
            <Card
              key={phase.id}
              as="article"
              featured={isActive}
              className={`roadmap-phase ${isActive ? 'roadmap-phase--active' : ''}`}
            >
              <header
                className={`roadmap-phase__head ${
                  isActive ? 'roadmap-phase__head--bordered' : ''
                }`}
              >
                <div className="roadmap-phase__title-wrap">
                  <span
                    className={`roadmap-phase__icon ${
                      isCompleted
                        ? 'roadmap-phase__icon--done'
                        : isActive
                        ? 'roadmap-phase__icon--active'
                        : 'roadmap-phase__icon--upcoming'
                    }`}
                  >
                    {isCompleted ? (
                      <Check size={18} strokeWidth={2.2} aria-hidden="true" />
                    ) : isActive ? (
                      <Play size={16} strokeWidth={2.2} fill="currentColor" aria-hidden="true" />
                    ) : (
                      <Clock size={18} strokeWidth={1.9} aria-hidden="true" />
                    )}
                  </span>

                  <div>
                    <h3 className="text-headline-sm">{phase.title}</h3>
                    <p className="text-body-sm roadmap-summary__sub tabular-nums">
                      {phase.subtitle}
                    </p>
                  </div>
                </div>

                <Badge
                  variant={
                    isCompleted ? 'success' : isActive ? 'indigo' : 'neutral'
                  }
                >
                  {phase.status}
                </Badge>
              </header>

              {phase.milestones.length > 0 && (
                <div className="roadmap-milestones">
                  {phase.milestones.map((m) => {
                    const isDone = m.state === 'done';
                    const isMilestoneActive = m.state === 'active';

                    return (
                      <div
                        key={m.id}
                        className={`roadmap-milestone ${
                          isDone
                            ? 'roadmap-milestone--done'
                            : isMilestoneActive
                            ? 'roadmap-milestone--active'
                            : 'roadmap-milestone--default'
                        }`}
                      >
                        <div className="roadmap-milestone__left">
                          {isDone ? (
                            <CheckCircle2
                              size={20}
                              style={{
                                color: 'var(--color-success)',
                                marginTop: 2,
                                flexShrink: 0,
                              }}
                              aria-hidden="true"
                            />
                          ) : isMilestoneActive ? (
                            <Disc
                              size={20}
                              style={{
                                color: 'var(--color-indigo-accent)',
                                marginTop: 2,
                                flexShrink: 0,
                              }}
                              aria-hidden="true"
                            />
                          ) : (
                            <Circle
                              size={20}
                              style={{
                                color: 'var(--color-outline)',
                                marginTop: 2,
                                flexShrink: 0,
                              }}
                              aria-hidden="true"
                            />
                          )}
                          <div>
                            <p className="text-label-lg">{m.title}</p>
                            <p className="text-body-sm roadmap-summary__sub">
                              {m.subtitle}
                            </p>
                          </div>
                        </div>

                        {isMilestoneActive ? (
                          <button
                            type="button"
                            className="roadmap-milestone__resume"
                            onClick={() => navigate('/assessments')}
                          >
                            {m.statusLabel}
                          </button>
                        ) : (
                          <span
                            className="text-label-sm tabular-nums"
                            style={{
                              color: isDone
                                ? 'var(--color-success)'
                                : 'var(--color-on-surface-variant)',
                              flexShrink: 0,
                            }}
                          >
                            {m.statusLabel}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>
          );
        })}
      </section>
    </AppShell>
  );
}
